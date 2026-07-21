import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, ChevronRight } from 'lucide-react';

import { LabStep, LinuxFlavor } from '../types/content';

const normalizeCommandToLinux = (cmd: string): string => {
  let newCmd = cmd.trim();
  
  // Expand shell helper shortcuts
  newCmd = newCmd.replace(/\$HOME/g, '/home/user');
  newCmd = newCmd.replace(/~/g, '/home/user');
  newCmd = newCmd.replace(/\$\(id -u\)/g, '1000');
  newCmd = newCmd.replace(/\$\(id -g\)/g, '1000');
  
  // macOS mappings to Linux
  if (newCmd.includes('brew install ')) {
    newCmd = newCmd.replace(/brew\s+install\s+([a-zA-Z0-9\-\s]+)/g, 'sudo apt install -y $1');
  }
  if (newCmd.includes('brew update')) {
    newCmd = newCmd.replace(/brew\s+update/g, 'sudo apt update');
  }
  if (newCmd.includes('brew services start ')) {
    newCmd = newCmd.replace(/brew\s+services\s+start\s+(\w+)/g, 'sudo systemctl start $1');
  }
  if (newCmd.includes('brew services restart ')) {
    newCmd = newCmd.replace(/brew\s+services\s+restart\s+(\w+)/g, 'sudo systemctl restart $1');
  }
  if (newCmd.includes('brew services list')) {
    const grepMatch = newCmd.match(/brew\s+services\s+list\s*\|\s*grep\s+(\w+)/);
    if (grepMatch) {
      newCmd = `systemctl is-active ${grepMatch[1]}`;
    }
  }

  // Windows/PowerShell mappings to Linux
  if (newCmd.includes('winget install ')) {
    newCmd = newCmd.replace(/winget\s+install\s+([a-zA-Z0-9\-\s]+)/g, 'sudo apt install -y $1');
  }
  if (newCmd.includes('winget upgrade')) {
    newCmd = newCmd.replace(/winget\s+upgrade/g, 'sudo apt update');
  }
  if (newCmd.includes('Start-Service ')) {
    newCmd = newCmd.replace(/Start-Service\s+(\w+)/g, 'sudo systemctl start $1');
  }
  if (newCmd.includes('Restart-Service ')) {
    newCmd = newCmd.replace(/Restart-Service\s+(\w+)/g, 'sudo systemctl restart $1');
  }
  if (newCmd.includes('Get-Service ')) {
    newCmd = newCmd.replace(/Get-Service\s+(\w+)/g, 'systemctl is-active $1');
  }
  if (newCmd === 'Get-ChildItem -Force') {
    newCmd = 'ls -la';
  }
  if (newCmd === 'Get-ChildItem') {
    newCmd = 'ls';
  }
  if (newCmd === 'Get-Location') {
    newCmd = 'pwd';
  }
  if (newCmd.startsWith('Get-Content ')) {
    newCmd = newCmd.replace(/^Get-Content\s+/, 'cat ');
  }
  if (newCmd.includes('| Out-File')) {
    newCmd = newCmd.replace(/(["'].*?["'])\s*\|\s*Out-File\s+-FilePath\s+(.*)/g, 'echo $1 | sudo tee $2');
  }
  if (newCmd.includes('Invoke-WebRequest ')) {
    if (newCmd.includes('-UseBasicParsing')) {
      newCmd = newCmd.replace(/Invoke-WebRequest\s+-Uri\s+http:\/\/(.*?)\s+-UseBasicParsing/g, 'curl -s $1');
    } else {
      newCmd = newCmd.replace(/Invoke-WebRequest\s+-Uri\s+(.*)/g, 'curl $1');
    }
  }

  return newCmd;
};

// Detects known-incorrect command patterns and returns a corrected version + reason.
// Returns the Levenshtein edit distance between two strings.
const editDistance = (a: string, b: string): number => {
  const m = a.length, n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
  return dp[m][n];
};

const autocorrectCommand = (
  cmd: string,
  currentDir: string,
  fileSystem?: Record<string, string[]>
): { fixed: string; reason: string } | null => {
  const trimmed = cmd.trim();

  // git -C <dir> <subcmd> when already inside that dir
  const gitCMatch = trimmed.match(/^(?:sudo\s+)?git\s+-C\s+(\S+)\s+(.+)$/);
  if (gitCMatch) {
    const targetDir = gitCMatch[1].replace(/^\.\//,  '');
    const rest = gitCMatch[2];
    const dirBasename = currentDir.split('/').pop() || '';
    if (dirBasename === targetDir || currentDir === `/${targetDir}` || currentDir.endsWith(`/${targetDir}`)) {
      return { fixed: `git ${rest}`, reason: `Already inside "${targetDir}/" — removed redundant -C flag` };
    }
  }

  // echo -e with \n — replace with printf for portability
  if (/^echo\s+-e\s+/.test(trimmed) && (trimmed.includes('\\n') || trimmed.includes('\\t'))) {
    const inner = trimmed.replace(/^echo\s+-e\s+/, '').replace(/^"|"$/g, '').replace(/^'|'$/g, '');
    return { fixed: `printf '${inner}\\n'`, reason: 'echo -e is not POSIX-portable — using printf for reliable newlines' };
  }

  // cd <typo> — fuzzy-match against known subdirectories (edit distance ≤ 2)
  const cdMatch = trimmed.match(/^cd\s+(\S+)$/);
  if (cdMatch && fileSystem) {
    const typed = cdMatch[1];
    const resolvedTyped = typed.startsWith('/') ? typed : (currentDir === '/' ? `/${typed}` : `${currentDir}/${typed}`);
    if (!fileSystem[resolvedTyped]) {
      const siblings = fileSystem[currentDir] ?? [];
      let best: string | null = null;
      let bestDist = 3; // only correct when dist ≤ 2
      for (const sibling of siblings) {
        const dist = editDistance(typed, sibling);
        if (dist < bestDist) { bestDist = dist; best = sibling; }
      }
      if (best) {
        return { fixed: `cd ${best}`, reason: `"${typed}" not found — did you mean "${best}"?` };
      }
    }
  }

  return null;
};

// Best-effort plausible output for common cloud/devops CLIs used in labs.
// Returns null if the command is not recognized so callers can fall through.
const simulateLabCommand = (cmd: string, args: string[]): string | null => {
  const base = args[0]?.toLowerCase();
  const sub = args[1]?.toLowerCase();
  const rest = args.slice(2);

  if (base && (base.endsWith('pre-commit') || base.includes('pre-commit'))) {
    return `Running pre-commit hook...\n✔ Formatting check passed\n✖ Linting check failed (ESLint errors in auth.js)`;
  }

  if (base && (base.includes('config.sh') || base.endsWith('config.sh'))) {
    return '✔ Runner successfully registered!\nRunner Name: self-hosted-runner-01\nLabels: [self-hosted, linux, x64]';
  }

  if (base && (base.includes('run.sh') || base.endsWith('run.sh'))) {
    return '√ Connected to GitHub\n\n2026-07-04 17:52:00 Z: Listening for Jobs...';
  }

  if (base === 'curl') {
    const isWebhook = args.some(a => a.includes('webhook-receiver'));
    if (isWebhook) {
      if (args.includes('POST') || args.includes('-d')) {
        return '{"status":"success","message":"Webhook received. Job queued: build-and-test"}';
      }
      return '{"receiver":"GitHub Webhook Server","status":"ready","endpoints":["/webhook-receiver"]}';
    }
  }

  // Helper: derive a Kubernetes resource kind+name from a YAML filename.
  const inferKindFromFilename = (file: string): { kind: string; name: string } => {
    const f = file.toLowerCase().replace(/\.ya?ml$/, '').replace(/^.*\//, '');
    if (f.includes('storage-class') || f.includes('storageclass')) return { kind: 'storageclass.storage.k8s.io', name: f.replace(/[-_]?storage[-_]?class/, '') || 'local-storage' };
    if (f.includes('statefulset')) return { kind: 'statefulset.apps', name: f.replace(/[-_]?statefulset/, '') || 'app' };
    if (f.includes('deployment')) return { kind: 'deployment.apps', name: f.replace(/[-_]?deployment/, '') || 'app' };
    if (f.includes('daemonset')) return { kind: 'daemonset.apps', name: f.replace(/[-_]?daemonset/, '') || 'app' };
    if (f.includes('service-monitor') || f.includes('servicemonitor')) return { kind: 'servicemonitor.monitoring.coreos.com', name: f.replace(/[-_]?service[-_]?monitor/, '') || 'app' };
    if (f.includes('service') || f.includes('svc')) return { kind: 'service', name: f.replace(/[-_]?service|[-_]?svc/, '') || 'app' };
    if (f.includes('ingress')) return { kind: 'ingress.networking.k8s.io', name: f.replace(/[-_]?ingress/, '') || 'app' };
    if (f.includes('configmap')) return { kind: 'configmap', name: f.replace(/[-_]?configmap/, '') || 'app' };
    if (f.includes('secret')) return { kind: 'secret', name: f.replace(/[-_]?secret/, '') || 'app' };
    if (f.includes('namespace') || f.includes('ns')) return { kind: 'namespace', name: f.replace(/[-_]?namespace|[-_]?ns/, '') || 'app' };
    if (f.includes('networkpolicy') || f.includes('netpol') || f.includes('deny') || f.includes('allow') || f.includes('egress')) return { kind: 'networkpolicy.networking.k8s.io', name: f || 'policy' };
    if (f.includes('rbac') || f.includes('role')) return { kind: 'role.rbac.authorization.k8s.io', name: f.replace(/[-_]?rbac|[-_]?role/, '') || 'role' };
    if (f.includes('quota')) return { kind: 'resourcequota', name: f || 'quota' };
    if (f.includes('limit')) return { kind: 'limitrange', name: f || 'limits' };
    if (f.includes('priority')) return { kind: 'priorityclass.scheduling.k8s.io', name: f || 'priority' };
    if (f.includes('scaledobject') || f.includes('hpa') || f.includes('autoscale')) return { kind: 'scaledobject.keda.sh', name: f || 'scaler' };
    if (f.includes('pv-')) return { kind: 'persistentvolume', name: f.replace('pv-', '') || 'pv' };
    if (f.includes('pvc')) return { kind: 'persistentvolumeclaim', name: f.replace(/[-_]?pvc/, '') || 'pvc' };
    return { kind: 'configured', name: f.replace(/[-_]/g, '-').slice(0, 30) || 'resource' };
  };

  switch (base) {
    case 'apt-get':
    case 'apt': {
      if (sub === 'update') {
        const isDockerRepo = cmd.includes('download.docker.com');
        return `Hit:1 http://archive.ubuntu.com/ubuntu focal InRelease
Get:2 http://security.ubuntu.com/ubuntu focal-security InRelease [114 kB]
${isDockerRepo ? 'Get:3 https://download.docker.com/linux/ubuntu focal InRelease [57.7 kB]\nGet:4 https://download.docker.com/linux/ubuntu focal/stable amd64 Packages [24.1 kB]\n' : ''}Fetched ${isDockerRepo ? '195.8 kB' : '114 kB'} in 1s (${isDockerRepo ? '195 kB/s' : '114 kB/s'})
Reading package lists... Done`;
      }
      if (sub === 'install') {
        const installList = rest.join(' ');
        if (installList.includes('docker-ce') || installList.includes('docker-compose-plugin')) {
          return `Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
The following additional packages will be installed:
  containerd.io docker-buildx-plugin docker-ce-cli docker-compose-plugin
Suggested packages:
  docker-doc-html templates-sdk
The following NEW packages will be installed:
  containerd.io docker-buildx-plugin docker-ce docker-ce-cli docker-compose-plugin
0 upgraded, 5 newly installed, 0 to remove and 0 not upgraded.
Need to get 115 MB of archives.
After this operation, 420 MB of additional disk space will be used.
Get:1 https://download.docker.com/linux/ubuntu focal/stable amd64 containerd.io amd64 1.6.24-1 [28.5 MB]
Get:2 https://download.docker.com/linux/ubuntu focal/stable amd64 docker-buildx-plugin amd64 0.11.2-1 [28.6 MB]
Get:3 https://download.docker.com/linux/ubuntu focal/stable amd64 docker-ce-cli amd64 24.0.7-1 [13.3 MB]
Get:4 https://download.docker.com/linux/ubuntu focal/stable amd64 docker-ce amd64 24.0.7-1 [22.1 MB]
Get:5 https://download.docker.com/linux/ubuntu focal/stable amd64 docker-compose-plugin amd64 2.22.0-1 [22.4 MB]
Fetched 115 MB in 3s (38.3 MB/s)
Selecting previously unselected package containerd.io.
(Reading database ... 84129 files and directories currently installed.)
Preparing to unpack .../containerd.io_1.6.24-1_amd64.deb ...
Unpacking containerd.io (1.6.24-1) ...
Selecting previously unselected package docker-buildx-plugin.
Preparing to unpack .../docker-buildx-plugin_0.11.2-1_amd64.deb ...
Unpacking docker-buildx-plugin (0.11.2-1) ...
Selecting previously unselected package docker-ce-cli.
Preparing to unpack .../docker-ce-cli_24.0.7-1_amd64.deb ...
Unpacking docker-ce-cli (24.0.7-1) ...
Selecting previously unselected package docker-ce.
Preparing to unpack .../docker-ce_24.0.7-1_amd64.deb ...
Unpacking docker-ce (24.0.7-1) ...
Selecting previously unselected package docker-compose-plugin.
Preparing to unpack .../docker-compose-plugin_2.22.0-1_amd64.deb ...
Unpacking docker-compose-plugin (2.22.0-1) ...
Setting up containerd.io (1.6.24-1) ...
Created symlink /etc/systemd/system/multi-user.target.wants/containerd.service → /lib/systemd/system/containerd.service.
Setting up docker-buildx-plugin (0.11.2-1) ...
Setting up docker-ce-cli (24.0.7-1) ...
Setting up docker-ce (24.0.7-1) ...
Created symlink /etc/systemd/system/multi-user.target.wants/docker.service → /lib/systemd/system/docker.service.
Created symlink /etc/systemd/system/sockets.target.wants/docker.socket → /lib/systemd/system/docker.socket.
Setting up docker-compose-plugin (2.22.0-1) ...
Processing triggers for systemd (245.4-4ubuntu3.22) ...`;
        }
        return `Reading package lists... Done\nBuilding dependency tree\nReading state information... Done\nThe following additional packages will be installed:\n  ${rest.join(' ')}\n0 upgraded, ${rest.length || 1} newly installed, 0 to remove and 0 not upgraded.\nSetting up packages... Done`;
      }
      return '';
    }
    case 'systemctl': {
      if (sub === 'start' || sub === 'restart' || sub === 'enable' || sub === 'disable' || sub === 'stop') {
        return '';
      }
      if (sub === 'status') {
        return `● ${rest[0] || 'service'}.service - Service\n   Loaded: loaded\n   Active: active (running) since ${new Date().toUTCString()}\n Main PID: ${Math.floor(Math.random() * 1000) + 1000} (process)\n    Tasks: 2 (limit: 4668)`;
      }
      return '';
    }
    case 'kubectl': {
      if (!sub) return 'kubectl controls the Kubernetes cluster manager.';
      if (sub === 'version') return 'Client Version: v1.29.0\nServer Version: v1.29.0';
      if (sub === 'cluster-info') return 'Kubernetes control plane is running at https://kubernetes.default.svc\nCoreDNS is running at https://kubernetes.default.svc/api/v1/namespaces/kube-system/services/kube-dns:dns/proxy';
      if (sub === 'config') return 'Current context: realcloud-sandbox';
      if (sub === 'apply') {
        const fIdx = args.findIndex(a => a === '-f' || a === '--filename');
        const target = fIdx >= 0 ? args[fIdx + 1] : '';
        if (!target) return 'error: must specify one of -f and -k';
        if (/^https?:\/\//.test(target)) {
          // Remote manifest — pretend several resources were created.
          return [
            'namespace/created',
            'serviceaccount/default created',
            'clusterrole.rbac.authorization.k8s.io/manager created',
            'clusterrolebinding.rbac.authorization.k8s.io/manager created',
            'deployment.apps/controller created',
            'service/controller-metrics created'
          ].join('\n');
        }
        const { kind, name } = inferKindFromFilename(target);
        return `${kind}/${name} created`;
      }
      if (sub === 'create') {
        const what = rest[0]?.toLowerCase();
        const name = rest[1] || 'resource';
        if (what === 'namespace' || what === 'ns') return `namespace/${name} created`;
        if (what === 'secret') return `secret/${rest[1] || 'generic-secret'} created`;
        if (what === 'configmap' || what === 'cm') return `configmap/${name} created`;
        if (what === 'deployment' || what === 'deploy') return `deployment.apps/${name} created`;
        if (what === 'serviceaccount' || what === 'sa') return `serviceaccount/${name} created`;
        return `${what || 'resource'}/${name} created`;
      }
      if (sub === 'get') {
        const what = (rest[0] || '').toLowerCase();
        if (what.startsWith('node')) return 'NAME             STATUS   ROLES           AGE   VERSION\nrealcloud-cp-1   Ready    control-plane   2d    v1.29.0\nrealcloud-w-1    Ready    <none>          2d    v1.29.0\nrealcloud-w-2    Ready    <none>          2d    v1.29.0';
        if (what.startsWith('pod')) return 'NAME                         READY   STATUS    RESTARTS   AGE\nmongo-0                      1/1     Running   0          1m\nmongo-1                      1/1     Running   0          45s\nmongo-2                      1/1     Running   0          30s\nmongo-3                      1/1     Running   0          15s\nmongo-4                      1/1     Running   0          5s';
        if (what === 'sc' || what.startsWith('storageclass')) return 'NAME            PROVISIONER                    AGE\nlocal-storage   kubernetes.io/no-provisioner   10s';
        if (what === 'svc' || what.startsWith('service')) return 'NAME    TYPE        CLUSTER-IP   EXTERNAL-IP   PORT(S)     AGE\nmongo   ClusterIP   None         <none>        27017/TCP   30s';
        if (what.startsWith('statefulset') || what === 'sts') return 'NAME    READY   AGE\nmongo   3/3     1m';
        if (what.startsWith('deployment') || what === 'deploy') return 'NAME          READY   UP-TO-DATE   AVAILABLE   AGE\nnginx-demo    3/3     3            3           5m';
        if (what.startsWith('namespace') || what === 'ns') return 'NAME              STATUS   AGE\ndefault           Active   2d\nkube-system       Active   2d\nmonitoring        Active   1m';
        if (what.startsWith('secret')) return 'NAME       TYPE     DATA   AGE\nkms-key    Opaque   1      30s';
        if (what.startsWith('cm') || what.startsWith('configmap')) return 'NAME       DATA   AGE\nkube-root-ca.crt   1     2d';
        if (what.startsWith('ingress') || what === 'ing') return 'NAME          CLASS   HOSTS         ADDRESS         PORTS   AGE\napp-ingress   nginx   myapp.local   192.168.49.2    80      1m';
        if (what.startsWith('networkpolicy') || what === 'netpol') return 'NAME               POD-SELECTOR   AGE\ndefault-deny-all   <none>         30s';
        return `No resources found matching "${rest.join(' ')}".`;
      }
      if (sub === 'scale') {
        const replicas = (args.find(a => a.startsWith('--replicas=')) || '').split('=')[1] || '1';
        const target = rest.find(a => !a.startsWith('-')) || 'resource';
        return `${target} scaled to ${replicas} replicas`;
      }
      if (sub === 'describe') return `Name:         ${rest[1] || 'resource'}\nNamespace:    default\nLabels:       <none>\nStatus:       Running\nEvents:       <none>`;
      if (sub === 'delete') return `${rest[0] || 'resource'} "${rest[1] || 'name'}" deleted`;
      if (sub === 'rollout') return `${rest[0] || 'rollout'} successful`;
      if (sub === 'autoscale') return `horizontalpodautoscaler.autoscaling/${rest[1] || 'app'} autoscaled`;
      if (sub === 'expose') return `service/${rest[1] || 'app'} exposed`;
      if (sub === 'logs') return '[INFO] Application started\n[INFO] Listening on port 8080\n[INFO] Health check OK';
      if (sub === 'exec') return '(exec session simulated — output suppressed)';
      if (sub === 'port-forward') return `Forwarding from 127.0.0.1:${rest[2]?.split(':')[0] || '8080'} -> ${rest[2]?.split(':')[1] || '80'}`;
      if (sub === 'run') return `pod/${rest[0] || 'pod'} created`;
      if (sub === 'label' || sub === 'annotate' || sub === 'taint' || sub === 'drain' || sub === 'cordon' || sub === 'uncordon') return `${sub} succeeded`;
      return `[kubectl ${sub}] completed.`;
    }
    case 'helm': {
      if (sub === 'create') return `Creating ${rest[0] || 'chart'}`;
      if (sub === 'install') return `NAME: ${rest[0] || 'release'}\nLAST DEPLOYED: ${new Date().toUTCString()}\nNAMESPACE: default\nSTATUS: deployed\nREVISION: 1\nTEST SUITE: None`;
      if (sub === 'upgrade') return `Release "${rest[0] || 'release'}" has been upgraded. Happy Helming!`;
      if (sub === 'uninstall' || sub === 'delete') return `release "${rest[0] || 'release'}" uninstalled`;
      if (sub === 'lint') return `==> Linting ${rest[0] || 'chart/'}
[INFO] Chart.yaml: icon is recommended

1 chart(s) linted, 0 chart(s) failed`;
      if (sub === 'template') return `---\n# Source: webapp-chart/templates/deployment.yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: my-release-webapp-chart\nspec:\n  replicas: 2\n---\n# Source: webapp-chart/templates/service.yaml\napiVersion: v1\nkind: Service\nmetadata:\n  name: my-release-webapp-chart`;
      if (sub === 'package') return `Successfully packaged chart and saved it to: ${rest[0]?.replace(/\/$/, '') || 'chart'}-0.1.0.tgz`;
      if (sub === 'repo') {
        if (rest[0] === 'add') return `"${rest[1] || 'repo'}" has been added to your repositories`;
        if (rest[0] === 'update') return 'Hang tight while we grab the latest from your chart repositories...\n...Successfully got an update from all repositories\nUpdate Complete.';
        if (rest[0] === 'list') return 'NAME             URL\nstable           https://charts.helm.sh/stable';
      }
      if (sub === 'list' || sub === 'ls') return 'NAME    NAMESPACE   REVISION   STATUS     CHART              APP VERSION\nweb     default     1          deployed   webapp-chart-0.1.0 1.0.0';
      if (sub === 'version') return 'version.BuildInfo{Version:"v3.13.0"}';
      return '';
    }
    case 'flux': {
      if (sub === 'bootstrap') return '► connecting to git repository...\n✔ repository cloned\n✔ components are up to date\n✔ install completed\n✔ bootstrap finished';
      if (sub === 'reconcile') return '► annotating Kustomization flux-system in flux-system namespace\n✔ Kustomization reconciliation completed\n✔ applied revision main@sha1:abc1234def5678';
      if (sub === 'get') {
        if (rest[0] === 'kustomizations' || rest[0] === 'ks') return 'NAME          REVISION          SUSPENDED  READY  MESSAGE\nflux-system   main@sha1:abc1234  False      True   Applied revision: main@sha1:abc1234';
        if (rest[0] === 'sources') return 'NAME          REVISION          SUSPENDED  READY  MESSAGE\nflux-system   main@sha1:abc1234  False      True   stored artifact for revision';
        return '';
      }
      if (sub === 'create') return '✔ source created\n✔ waiting for reconciliation';
      if (sub === 'check') return '► checking prerequisites\n✔ Kubernetes 1.29.0 >=1.25.0-0\n✔ prerequisites are satisfied';
      if (sub === 'install') return '✔ install finished';
      return '';
    }
    case 'docker-compose':
    case 'docker': {
      // If docker-compose was called directly, shift 'compose' into the logic so it shares handling
      let effectiveSub = sub;
      let effectiveRest = rest;
      
      if (base === 'docker-compose') {
        effectiveSub = 'compose';
        effectiveRest = [sub, ...rest].filter(Boolean); // e.g. ['up', '-d']
      } else if (sub === 'compose') {
        effectiveSub = 'compose';
        effectiveRest = rest; // e.g. ['up', '-d']
      }

      if (effectiveSub === 'compose') {
        const action = effectiveRest[0];
        if (action === 'up') return '[+] Running 2/2\n ✔ Network default       Created\n ✔ Container web_proxy   Started';
        if (action === 'down') return '[+] Running 2/2\n ✔ Container web_proxy   Removed\n ✔ Network default       Removed';
        if (action === 'logs') return 'web_proxy  | /docker-entrypoint.sh: Configuration complete; ready for start up\nweb_proxy  | 2026/07/04 12:00:00 [notice] 1#1: start worker processes';
        if (action === 'ps') return 'NAME          IMAGE          COMMAND                  SERVICE      CREATED         STATUS         PORTS\nweb_proxy     nginx:latest   "/docker-entrypoint.…"   nginx-proxy  2 minutes ago   Up 2 minutes   0.0.0.0:80->80/tcp';
        return 'Container web-1  Running\nContainer db-1   Running';
      }

      if (sub === 'swarm') {
        if (rest[0] === 'init') return 'Swarm initialized: current node (abc123def456) is now a manager.\n\nTo add a worker to this swarm, run the following command:\n    docker swarm join --token SWMTKN-1-3pu6hszjas19xyp7ghgosyx9k8atbfcr8p2is99znpy26u2lkl-7p73s1dx5in4tatdymyhg9hu2 127.0.0.1:2377';
        if (rest[0] === 'join') return 'This node joined a swarm as a worker.';
        if (rest[0] === 'leave') return 'Node left the swarm.';
        return '';
      }
      if (sub === 'service') {
        if (rest[0] === 'create') return 'abc123def456\noverall progress: 3 out of 3 tasks\n1/3: running   [==================================================>]\n2/3: running   [==================================================>]\n3/3: running   [==================================================>]\nverify: Service converged';
        if (rest[0] === 'ls') return 'ID             NAME   MODE         REPLICAS   IMAGE          PORTS\nabc123def456   web    replicated   3/3        nginx:alpine   *:80->80/tcp';
        if (rest[0] === 'ps') return 'ID             NAME    IMAGE          NODE             DESIRED STATE   CURRENT STATE\nabc123def4     web.1   nginx:alpine   realcloud-w-1    Running         Running 2 minutes ago\ndef456ghi7     web.2   nginx:alpine   realcloud-w-2    Running         Running 2 minutes ago\nghi789jkl0     web.3   nginx:alpine   realcloud-cp-1   Running         Running 2 minutes ago';
        if (rest[0] === 'scale') return `${rest[1]?.split('=')[0] || 'service'} scaled to ${rest[1]?.split('=')[1] || '5'}\noverall progress: ${rest[1]?.split('=')[1] || '5'} out of ${rest[1]?.split('=')[1] || '5'} tasks`;
        if (rest[0] === 'rm' || rest[0] === 'remove') return rest[1] || 'web';
        return '';
      }
      if (sub === 'node') {
        if (rest[0] === 'ls') return 'ID                            HOSTNAME         STATUS    AVAILABILITY   MANAGER STATUS   ENGINE VERSION\nabc123def456 *                realcloud-cp-1   Ready     Active         Leader           24.0.7\ndef456ghi789                  realcloud-w-1    Ready     Active                          24.0.7\nghi789jkl012                  realcloud-w-2    Ready     Active                          24.0.7';
        return '';
      }
      if (sub === 'stack') {
        if (rest[0] === 'deploy') return `Creating network ${rest[rest.length-1] || 'myapp'}_default\nCreating service ${rest[rest.length-1] || 'myapp'}_web\nCreating service ${rest[rest.length-1] || 'myapp'}_redis`;
        if (rest[0] === 'services') return 'ID             NAME          MODE         REPLICAS   IMAGE          PORTS\nabc123def456   myapp_web     replicated   3/3        nginx:alpine   *:80->80/tcp\ndef456ghi789   myapp_redis   replicated   1/1        redis:alpine';
        if (rest[0] === 'rm' || rest[0] === 'remove') return 'Removing service myapp_web\nRemoving service myapp_redis\nRemoving network myapp_default';
        return '';
      }
      if (sub === 'network') {
        if (rest[0] === 'create') return 'abc123def456789abcdef';
        if (rest[0] === 'ls') return 'NETWORK ID     NAME      DRIVER    SCOPE\nabc123def456   bridge    bridge    local\ndef456ghi789   host      host      local\nghi789jkl012   app-net   overlay   swarm';
        return '';
      }
      if (sub === 'build') return 'Sending build context to Docker daemon...\nSuccessfully built abc123def456\nSuccessfully tagged ' + (args.find(a => a.startsWith('-t='))?.split('=')[1] || 'image:latest');
      if (sub === 'run') return 'Container started: ' + Math.random().toString(36).slice(2, 14);
      if (sub === 'ps') return 'CONTAINER ID   IMAGE     COMMAND   STATUS         PORTS     NAMES\nabc123def456   nginx     "nginx"   Up 2 minutes   80/tcp    web_proxy';
      if (sub === 'pull') return `Using default tag: latest\nlatest: Pulling from library/${rest[0] || 'image'}\nDigest: sha256:fakedigest\nStatus: Downloaded newer image`;
      if (sub === 'push') return 'The push refers to repository [docker.io/...]\nlatest: digest: sha256:fakedigest size: 1234';
      if (sub === 'images') return 'REPOSITORY   TAG      IMAGE ID       CREATED        SIZE\nnginx        latest   abc123def456   2 weeks ago    142MB';
      if (sub === 'exec') return '(exec session simulated — output suppressed)';
      if (sub === 'login') return 'Login Succeeded';
      if (sub === 'version') return 'Docker version 24.0.7, build afdd53b';
      return '';
    }
    case 'terraform': {
      if (sub === 'init') return 'Initializing the backend...\nInitializing provider plugins...\nTerraform has been successfully initialized!';
      if (sub === 'plan') return 'Plan: 5 to add, 0 to change, 0 to destroy.';
      if (sub === 'apply') return 'Apply complete! Resources: 5 added, 0 changed, 0 destroyed.';
      if (sub === 'destroy') return 'Destroy complete! Resources: 5 destroyed.';
      if (sub === 'validate') return 'Success! The configuration is valid.';
      if (sub === 'fmt') return '';
      if (sub === 'output') return 'cluster_endpoint = "https://realcloud.example.com"';
      if (sub === 'version') return 'Terraform v1.7.0';
      return '';
    }
    case 'git': {
      if (sub === 'init') return 'Initialized empty Git repository in ./.git/';
      if (sub === 'add') return '';
      if (sub === 'commit') return '[main abc1234] commit message\n 1 file changed, 1 insertion(+)';
      if (sub === 'status') return 'On branch main\nnothing to commit, working tree clean';
      if (sub === 'push') return 'Everything up-to-date';
      if (sub === 'pull') return 'Already up to date.';
      if (sub === 'clone') return `Cloning into '${(rest[0] || '').split('/').pop()?.replace('.git', '') || 'repo'}'...\nremote: Counting objects... done.\nReceiving objects: 100% (250/250), done.`;
      if (sub === 'config') return '';
      if (sub === 'log') return 'commit abc1234\nAuthor: Cloud Student <student@cloud-labs.com>\nDate:   ' + new Date().toString() + '\n\n    Initial commit';
      if (sub === 'branch') return '* main';
      if (sub === 'checkout' || sub === 'switch') return `Switched to branch '${rest[0] || 'main'}'`;
      return '';
    }
    case 'aws': {
      if (sub === 'configure') return '';
      if (sub === 's3') return rest[0] === 'ls' ? '2025-01-01 00:00:00 my-bucket' : '(s3 operation completed)';
      if (sub === 'ec2') return rest[0] === 'describe-instances' ? '{ "Reservations": [ { "Instances": [ { "InstanceId": "i-0abc123def456" } ] } ] }' : '(ec2 operation completed)';
      if (sub === 'sts') return rest[0] === 'get-caller-identity' ? '{\n    "UserId": "AIDAEXAMPLE",\n    "Account": "123456789012",\n    "Arn": "arn:aws:iam::123456789012:user/student"\n}' : '';
      return '';
    }
    case 'az': {
      if (sub === 'login') return '[\n  {\n    "name": "Realcloud Subscription",\n    "id": "00000000-0000-0000-0000-000000000000",\n    "isDefault": true\n  }\n]';
      if (sub === 'group') return rest[0] === 'create' ? '{\n  "id": "/subscriptions/.../resourceGroups/...",\n  "location": "eastus",\n  "properties": { "provisioningState": "Succeeded" }\n}' : '[]';
      if (sub === 'aks' || sub === 'vm' || sub === 'storage' || sub === 'webapp') return '';
      if (sub === 'account') return 'Subscription: Realcloud Subscription';
      return '';
    }
    case 'gcloud': {
      if (sub === 'auth') return '(authenticated)';
      if (sub === 'projects') return rest[0] === 'list' ? 'PROJECT_ID         NAME            PROJECT_NUMBER\nrealcloud-demo     Realcloud       123456789012' : '(project op completed)';
      if (sub === 'compute' || sub === 'container' || sub === 'sql' || sub === 'storage') return '';
      return '';
    }
    case 'curl':
    case 'wget': {
      const url = args.find(a => /^https?:\/\//.test(a));
      if (!url) return `${base}: try '${base} --help' for more information.`;
      // For curl piping into bash/sh (common installer pattern)
      if (cmd.includes('| sh') || cmd.includes('| bash')) {
        return `Downloading from ${url}...\nDownloaded.\nRunning installer...\nInstalled successfully.`;
      }
      return `Connected to ${url.split('/')[2]}\nHTTP/1.1 200 OK\nContent-Type: application/octet-stream\n(... ${Math.floor(Math.random() * 50 + 5)}KB downloaded ...)`;
    }
    case 'ansible':
    case 'ansible-playbook':
    case 'ansible-galaxy': {
      if (base === 'ansible-galaxy') return `- ${rest[0] || 'role'} was created successfully`;
      return 'PLAY [all] **********\n\nTASK [Gathering Facts] **********\nok: [host1]\n\nPLAY RECAP **********\nhost1 : ok=5 changed=2 unreachable=0 failed=0';
    }

    case 'journalctl':
      return `-- Logs begin at ${new Date().toUTCString()} --\n${new Date().toUTCString()} realcloud systemd[1]: Started service.`;
    case 'openssl': {
      if (sub === 'rand') return btoa(Math.random().toString()).slice(0, 44);
      if (sub === 'genrsa' || sub === 'req' || sub === 'x509') return '-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDh4l1K...\n-----END PRIVATE KEY-----';
      return '';
    }
    case 'nmap':
      return `Starting Nmap 7.94\nNmap scan report for ${args[args.length - 1] || 'target'}\nHost is up (0.0010s latency).\nPORT     STATE  SERVICE\n22/tcp   open   ssh\n80/tcp   open   http\n443/tcp  open   https`;
    case 'ssh':
      return `(ssh session to ${args[args.length - 1] || 'host'} simulated — type 'exit' to close)`;
    case 'scp':
      return `${args[1] || 'file'}    100%   1024     1.0KB/s   00:00`;
    case 'kubeadm': {
      if (sub === 'init') return 'Your Kubernetes control-plane has initialized successfully!\n\nTo start using your cluster, run:\n  mkdir -p $HOME/.kube\n  sudo cp -i /etc/kubernetes/admin.conf $HOME/.kube/config';
      if (sub === 'join') return 'This node has joined the cluster.';
      if (sub === 'reset') return '[reset] Reset succeeded.';
      return '';
    }
    case 'minikube':
      return `(minikube ${sub || ''} completed)`;
    case 'istioctl':
    case 'kustomize':
    case 'crossplane':
    case 'prometheus':
    case 'promtool':
    case 'node_exporter':
    case 'grafana-cli':
    case 'amtool':
    case 'jenkins-cli':
    case 'etcdctl':
    case 'cilium':
    case 'falco':
      return '';
    case 'prowler':
      return 'Prowler scan completed: 124 checks passed, 3 findings (LOW severity)';
    case 'trivy':
      return `Total: 0 (UNKNOWN: 0, LOW: 0, MEDIUM: 0, HIGH: 0, CRITICAL: 0)\n\n${args[args.length - 1] || 'target'} (alpine 3.18) — no vulnerabilities found`;
    case 'visudo':
    case 'logrotate':
    case 'auditctl':
    case 'sestatus':
    case 'sshd':
    case 'findmnt':
    case 'msfconsole':
    case 'hydra':
    case 'sqlmap':
    case 'gobuster':
    case 'snort':
    case 'fail2ban-client':
    case 'volatility':
    case 'fls':
    case 'exiftool':
    case 'checkov':
    case 'aircrack-ng':
    case 'hashcat':
    case 'nikto':
    case 'burpsuite':
      return '';
    case 'consul':
    case 'vault':
    case 'nomad':
      return '';
    case 'python':
    case 'python3':
    case 'node':
    case 'java':
      return '';
    case 'pip':
    case 'pip3':
    case 'npm':
    case 'yarn':
    case 'pnpm':
      return '';
    // ---- Networking / system inspection
    case 'ifconfig':
    case 'ip':
      return 'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 10.0.0.42  netmask 255.255.255.0  broadcast 10.0.0.255\n        inet6 fe80::a00:27ff:fe4e:66a1  prefixlen 64\n        ether 08:00:27:4e:66:a1  txqueuelen 1000  (Ethernet)';
    case 'netstat':
    case 'ss':
      return 'Proto Recv-Q Send-Q Local Address           Foreign Address         State\ntcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN\ntcp        0      0 0.0.0.0:80              0.0.0.0:*               LISTEN\ntcp        0      0 0.0.0.0:443             0.0.0.0:*               LISTEN';
    case 'ping':
      return `PING ${args[1] || 'target'} (10.0.0.1) 56(84) bytes of data.\n64 bytes from ${args[1] || 'target'}: icmp_seq=1 ttl=64 time=0.421 ms\n64 bytes from ${args[1] || 'target'}: icmp_seq=2 ttl=64 time=0.512 ms\n--- ${args[1] || 'target'} ping statistics ---\n2 packets transmitted, 2 received, 0% packet loss`;
    case 'traceroute':
    case 'tracepath':
      return `traceroute to ${args[1] || 'target'} (10.0.0.1), 30 hops max\n 1  10.0.0.1  0.421 ms  0.388 ms  0.371 ms`;
    case 'dig':
      return `;; ANSWER SECTION:\n${args[1] || 'example.com'}.    300    IN    A    93.184.216.34`;
    case 'nslookup':
      return `Server:    8.8.8.8\nAddress:   8.8.8.8#53\n\nName:      ${args[1] || 'example.com'}\nAddress:   93.184.216.34`;
    case 'host':
      return `${args[1] || 'example.com'} has address 93.184.216.34`;
    case 'tcpdump':
      return 'tcpdump: listening on eth0, link-type EN10MB, capture size 262144 bytes\n10:00:01.123 IP 10.0.0.42.443 > 10.0.0.1.50321: Flags [P.], length 320';
    case 'iptables':
    case 'ufw':
    case 'firewall-cmd':
      return sub === 'status' || rest[0] === 'status' ? 'Status: active' : '';
    // ---- Resource / process tools
    case 'htop':
    case 'free':
      return base === 'free'
        ? '              total        used        free      shared  buff/cache   available\nMem:        8048404     1245112     5102372       12340     1700920     6512384\nSwap:       2097148           0     2097148'
        : '  PID USER       %CPU  %MEM     TIME+  COMMAND\n 1234 user        0.5   1.2   0:00.42 bash';
    case 'df':
      return 'Filesystem     1K-blocks    Used Available Use% Mounted on\n/dev/sda1       41152932 5120080  35900868  13% /';
    case 'du':
      return `${Math.floor(Math.random() * 500 + 50)}M\t${args[args.length - 1] || '.'}`;
    case 'mount':
    case 'umount':
      return base === 'mount' ? '/dev/sda1 on / type ext4 (rw,relatime)' : '';
    case 'lsblk':
      return 'NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS\nsda      8:0    0   40G  0 disk\n└─sda1   8:1    0   40G  0 part /';
    case 'fdisk':
    case 'parted':
      return 'Disk /dev/sda: 40 GiB, 42949672960 bytes, 83886080 sectors\nUnits: sectors of 1 * 512 = 512 bytes';
    // ---- Files / text
    case 'find':
      return `${args[1] || '.'}/file1\n${args[1] || '.'}/file2\n${args[1] || '.'}/dir/file3`;
    case 'grep':
    case 'egrep':
    case 'fgrep':
    case 'rg':
    case 'ag':
      return `${args[args.length - 1] || 'file'}: ${args[1] || 'match'} found`;
    case 'awk':
    case 'sed':
    case 'cut':
    case 'sort':
    case 'uniq':
    case 'head':
    case 'tail':
    case 'wc':
    case 'tee':
    case 'tr':
    case 'xargs':
      return '';
    case 'tar':
      return sub?.includes('x') ? 'tar: Archive extracted successfully' : 'tar: Archive created successfully';
    case 'zip':
    case 'unzip':
    case 'gzip':
    case 'gunzip':
    case 'bzip2':
    case 'xz':
      return '';
    case 'chmod':
    case 'chown':
    case 'chgrp':
      return '';
    case 'ln':
      return '';
    case 'useradd':
    case 'usermod':
    case 'userdel':
    case 'groupadd':
    case 'groupdel':
    case 'passwd':
      return base === 'passwd' ? 'passwd: password updated successfully' : '';

    case 'crontab':
      return sub === '-l' ? '# m h  dom mon dow   command\n0 2 * * * /usr/local/bin/backup.sh' : '(crontab updated)';
    // ---- Editors handled in handleCommand
    // ---- Build / language tooling
    case 'make':
    case 'cmake':
    case 'gcc':
    case 'g++':
    case 'clang':
    case 'go':
    case 'cargo':
    case 'rustc':
    case 'mvn':
    case 'gradle':
    case 'sbt':
    case 'dotnet':
      return '';
    case 'tsc':
    case 'eslint':
    case 'prettier':
    case 'jest':
    case 'vitest':
    case 'pytest':
    case 'mocha':
      return '';
    // ---- Databases
    case 'psql':
    case 'mysql':
    case 'sqlite3':
    case 'mongo':
    case 'mongosh':
    case 'redis-cli':
    case 'cqlsh':
      if (cmd.includes('-c') || cmd.includes('--eval') || cmd.includes('-e')) {
        return ' id | name | created_at\n----+------+-------------\n  1 | demo | 2026-01-01';
      }
      return `Connected to ${base} server. Type \\q to quit.`;
    // ---- Web servers / runtimes
    case 'nginx':
    case 'apache2':
    case 'httpd':
      return sub === '-t' ? 'syntax is ok\nconfiguration test is successful' : '';
    // ---- Container / cloud-native add-ons
    case 'podman':
    case 'buildah':
    case 'skopeo':
    case 'oc':
    case 'k9s':
    case 'kind':
    case 'k3d':
    case 'k3s':
      return '';
    case 'cosign':
      return sub === 'sign' ? 'tlog entry created with index: 12345' : 'Verified OK';
    case 'syft':
    case 'grype':
      return base === 'syft'
        ? 'NAME              VERSION    TYPE\nopenssl           3.0.7      apk\nzlib              1.2.13     apk'
        : 'NAME              INSTALLED  FIXED-IN  TYPE  VULNERABILITY  SEVERITY\nopenssl           3.0.7      3.0.8     apk   CVE-2023-XXXX  Medium';
    case 'opa':
      return sub === 'eval' ? '{\n  "result": [{ "expressions": [{ "value": true }]}]\n}' : '';
    // ---- IaC + cloud
    case 'pulumi':
    case 'bicep':
    case 'arm':
    case 'cdk':
    case 'azd':
      return '';
    // ---- Generic plausible fallback for any reasonable token
    default: {
      if (/^[a-z][a-z0-9_-]{1,40}$/i.test(base || '')) {
        // Standard Unix convention: successful commands remain silent
        return '';
      }
      return null;
    }
  }
};

interface TerminalProps {
  initialMessage?: string;
  availableCommands?: string[];
  onCommand?: (command: string) => string;
  flavor?: LinuxFlavor;
  currentStep?: LabStep;
  allSteps?: LabStep[];
  currentStepIndex?: number;
  onNext?: () => void;
  onPrev?: () => void;
  isFirstStep?: boolean;
  isLastStep?: boolean;
  onComplete?: () => void;
  onStepComplete?: (stepId: string) => void;
  xpReward?: number;
  // Real terminal mode — when provided, all input is forwarded to a live container
  sessionId?: string;
  authToken?: string;
  hideSidebar?: boolean;
  runCommandTrigger?: { command: string; timestamp: number; cmdIndex?: number } | null;
  checkProgressTrigger?: number | null;
  onCheckingProgressChange?: (isChecking: boolean, progress: number) => void;
  onCommandFix?: (stepId: string, cmdIndex: number, correctedCmd: string) => void;
  onWarning?: (msg: string) => void;
}

const tokenizeCommand = (cmd: string): string[] => {
  const tokens: string[] = [];
  let currentToken = '';
  let inDoubleQuote = false;
  let inSingleQuote = false;
  
  for (let i = 0; i < cmd.length; i++) {
    const char = cmd[i];
    if (char === '"' && !inSingleQuote) {
      inDoubleQuote = !inDoubleQuote;
    } else if (char === "'" && !inDoubleQuote) {
      inSingleQuote = !inSingleQuote;
    } else if (char === ' ' && !inDoubleQuote && !inSingleQuote) {
      if (currentToken) {
        tokens.push(currentToken);
        currentToken = '';
      }
    } else {
      currentToken += char;
    }
  }
  if (currentToken) {
    tokens.push(currentToken);
  }
  return tokens;
};

const SESSION_API = import.meta.env.VITE_SESSION_API_URL ?? 'ws://localhost:3001';

export const Terminal: React.FC<TerminalProps> = ({
  initialMessage = 'Welcome to the Realcloud Sandbox!',
  availableCommands = ['ls', 'pwd', 'whoami', 'date', 'clear'],
  onCommand,
  flavor = 'ubuntu',
  currentStep,
  allSteps = [],
  currentStepIndex = 0,
  onNext,
  onPrev,
  isFirstStep,
  isLastStep,
  onComplete,
  onStepComplete,
  xpReward = 250,
  sessionId,
  authToken,
  hideSidebar = false,
  runCommandTrigger = null,
  checkProgressTrigger = 0,
  onCheckingProgressChange,
  onCommandFix,
  onWarning,
}) => {
  const [history, setHistory] = useState<string[]>([]);
  const commandHistoryRef = useRef<string[]>([]);
  
  const runMockCommandAndGetOutput = async (subCmd: string, pipeInput: string): Promise<string> => {
    const args = tokenizeCommand(subCmd);
    const baseCmd = args[0] ? args[0].toLowerCase() : '';
    let output = '';
    
    switch (baseCmd) {
      case 'ls': {
        const path = currentDirRef.current;
        let files = [...(fileSystemRef.current[path] || [])];
        const isLong = args.includes('-l') || args.some(arg => arg.startsWith('-') && arg.includes('l'));
        const isAll = args.includes('-a') || args.some(arg => arg.startsWith('-') && arg.includes('a'));
        
        if (isAll) {
          files.unshift('.', '..');
        } else {
          files = files.filter(f => !f.startsWith('.'));
        }
        
        if (isLong) {
          output = files.map(f => `drwxr-xr-x 2 user user 4096 Jul 4 12:00 ${f}`).join('\n');
        } else {
          output = files.join('  ');
        }
        break;
      }
      case 'cat': {
        const file = args[1];
        if (file) {
          const resolvedPath = file.startsWith('/') ? file : (currentDirRef.current === '/' ? `/${file}` : `${currentDirRef.current}/${file}`);
          output = virtualFilesRef.current[resolvedPath] ?? '';
        } else {
          output = pipeInput;
        }
        break;
      }
      case 'grep':
      case 'egrep':
      case 'fgrep': {
        const isIgnoreCase = args.includes('-i') || args.includes('--ignore-case') || args.some(arg => arg.startsWith('-') && arg.includes('i'));
        const isLineNumber = args.includes('-n') || args.includes('--line-number') || args.some(arg => arg.startsWith('-') && arg.includes('n'));
        const nonFlagArgs = args.slice(1).filter(a => !a.startsWith('-'));
        let pattern = nonFlagArgs[0] || '';
        let file = nonFlagArgs[1] || '';
        
        if ((pattern.startsWith("'") && pattern.endsWith("'")) || (pattern.startsWith('"') && pattern.endsWith('"'))) {
          pattern = pattern.slice(1, -1);
        }
        
        let content = '';
        if (file) {
          if ((file.startsWith("'") && file.endsWith("'")) || (file.startsWith('"') && file.endsWith('"'))) {
            file = file.slice(1, -1);
          }
          const resolvedPath = file.startsWith('/') ? file : (currentDirRef.current === '/' ? `/${file}` : `${currentDirRef.current}/${file}`);
          content = virtualFilesRef.current[resolvedPath] ?? '';
        } else {
          content = pipeInput;
        }
        
        const lines = content.split('\n').filter(Boolean);
        const regexFlags = isIgnoreCase ? 'i' : '';
        const matches: string[] = [];
        
        lines.forEach((l, idx) => {
          let matched = false;
          try {
            matched = new RegExp(pattern, regexFlags).test(l);
          } catch {
            matched = isIgnoreCase ? l.toLowerCase().includes(pattern.toLowerCase()) : l.includes(pattern);
          }
          if (matched) {
            matches.push(isLineNumber ? `${idx + 1}:${l}` : l);
          }
        });
        output = matches.join('\n');
        break;
      }
      case 'wc': {
        const isLines = args.includes('-l');
        const linesCount = pipeInput.split('\n').filter(Boolean).length;
        output = isLines ? String(linesCount) : `${linesCount} words`;
        break;
      }
      case 'sort': {
        const isReverse = args.includes('-r') || args.some(arg => arg.startsWith('-') && arg.includes('r'));
        const isNumeric = args.includes('-n') || args.some(arg => arg.startsWith('-') && arg.includes('n'));
        const isHuman = args.includes('-h') || args.some(arg => arg.startsWith('-') && arg.includes('h'));
        
        const lines = pipeInput.split('\n').filter(Boolean);
        
        const parseValue = (line: string): number => {
          const match = line.match(/^([0-9.]+)([KMG]?)/);
          if (!match) return parseFloat(line) || 0;
          const val = parseFloat(match[1]);
          const unit = match[2];
          if (unit === 'K') return val * 1024;
          if (unit === 'M') return val * 1024 * 1024;
          if (unit === 'G') return val * 1024 * 1024 * 1024;
          return val;
        };
        
        lines.sort((a, b) => {
          if (isNumeric || isHuman) {
            return parseValue(a) - parseValue(b);
          }
          return a.localeCompare(b);
        });
        
        if (isReverse) {
          lines.reverse();
        }
        output = lines.join('\n');
        break;
      }
      case 'head': {
        let count = 10;
        const nIdx = args.findIndex(a => a === '-n');
        if (nIdx !== -1 && args[nIdx + 1]) {
          count = parseInt(args[nIdx + 1], 10) || 10;
        } else {
          const numArg = args.find(a => /^-\d+$/.test(a));
          if (numArg) {
            count = Math.abs(parseInt(numArg, 10)) || 10;
          }
        }
        const lines = pipeInput.split('\n').filter(Boolean);
        output = lines.slice(0, count).join('\n');
        break;
      }
      default: {
        if (subCmd.includes('du -h') || subCmd.includes('find /var/log')) {
          output = '4.2M\t/var/log/syslog\n1.1M\t/var/log/apache2/access.log\n220K\t/var/log/apache2/error.log\n120K\t/var/log/nginx/access.log\n45K\t/var/log/nginx/error.log';
        } else {
          const mockOut = simulateLabCommand(subCmd, args);
          if (mockOut !== null) {
            output = mockOut;
          }
        }
      }
    }
    return output;
  };
  const [input, setInput] = useState('');
  const [isBooting, setIsBooting] = useState(true);
  const [isExecuting, setIsExecuting] = useState(false);
  const [isCheckingProgress, setIsCheckingProgress] = useState(false);
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [bootProgress, setBootProgress] = useState(0);
  const [currentDir, setCurrentDir] = useState('/home/user');
  const [virtualFiles, setVirtualFiles] = useState<Record<string, string>>({
    '/etc/apache2/conf-available/security.conf': '# Security settings\nServerTokens OS\nServerSignature On\n',
    '/var/log/apache2/access.log': '10.0.0.1 - - [02/Jul/2026:10:00:01 +0000] "GET / HTTP/1.1" 200 512 "-" "curl/7.68.0"',
    '/var/log/apache2/error.log': '[Wed Jul 02 10:00:00.000000 2026] [notice] Apache/2.4.52 (Ubuntu) configured -- resuming normal operations',
    '/var/www/html/index.html': '<html><body>Welcome to Cloud Labs</body></html>',
    '/etc/passwd': 'root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nbin:x:2:2:bin:/bin:/usr/sbin/nologin\nsys:x:3:3:sys:/dev:/usr/sbin/nologin\nsync:x:4:65534:sync:/bin:/bin/sync\nuser:x:1000:1000:user:/home/user:/bin/bash\n',
    '/etc/hostname': 'ubuntu-prod-server\n',
    '/etc/hosts': '127.0.0.1\tlocalhost\n127.0.1.1\tubuntu-prod-server\n\n# The following lines are desirable for IPv6 capable hosts\n::1\t\tlocalhost ip6-localhost ip6-loopback\nff02::1\t\tip6-allnodes\nff02::2\t\tip6-allrouters\n',
    '/var/log/syslog': 'Jul  4 08:00:01 ubuntu-prod-server CRON[1234]: (root) CMD ( /usr/local/bin/backup.sh)\nJul  4 08:05:01 ubuntu-prod-server systemd[1]: Started Session 42 of user student.\nJul  4 08:06:12 ubuntu-prod-server sshd[1245]: pam_unix(sshd:session): session opened for user student by (uid=0)\nJul  4 08:06:13 ubuntu-prod-server systemd-logind[789]: New session 43 of user student.\nJul  4 08:10:00 ubuntu-prod-server NetworkManager[654]: <info>  [1688461800.1234] dhcp4 (eth0): state changed bound -> bound\nJul  4 08:12:01 ubuntu-prod-server CRON[1301]: (root) CMD ( /usr/local/bin/healthcheck.sh)\nJul  4 08:15:30 ubuntu-prod-server dockerd[890]: time="2026-07-04T08:15:30.000000000Z" level=info msg="Container started"\nJul  4 08:15:35 ubuntu-prod-server webapp[910]: [ERROR] Database connection failed: connection timeout\nJul  4 08:16:22 ubuntu-prod-server webapp[910]: [ERROR] Failed to bind to port 8080: Address already in use\nJul  4 08:20:00 ubuntu-prod-server kernel: [ 1234.567890] eth0: link up, 1000Mbps, full-duplex\nJul  4 08:22:15 ubuntu-prod-server systemd[1]: webapp.service: Succeeded.\nJul  4 08:23:00 ubuntu-prod-server kernel: [ 1234.999999] firewall: Blocked incoming TCP connection from 203.0.113.42:80\nJul  4 08:42:01 ubuntu-prod-server CRON[1234]: (root) CMD (run-parts /etc/cron.hourly)\nJul  4 08:45:12 ubuntu-prod-server kernel: [  123.456] Firewall blocked incoming request from 192.168.1.100\n',
    '/etc/services': 'tcpmux          1/tcp                           # TCP port service multiplexer\necho            7/tcp\necho            7/udp\ndiscard         9/tcp           sink null\ndiscard         9/udp           sink null\nsystat          11/tcp          users\ndaytime         13/tcp\ndaytime         13/udp\nqotd            17/tcp          quote\nmsp             18/tcp          message         # message send protocol\nmsp             18/udp          message         # message send protocol\nchargen         19/tcp          ttytst source\nchargen         19/udp          ttytst source\nftp-data        20/tcp\nftp             21/tcp\nfsp             21/udp          fspd\n',
    '/home/user/.bashrc': '# ~/.bashrc: executed by bash(1) for non-login shells.\n# export PATH=$PATH:/usr/local/bin\n',
    '/home/user/.profile': '# ~/.profile: executed by the command interpreter for login shells.\n',
    '/home/user/.bash_logout': '# ~/.bash_logout: executed by bash(1) when login shell exits.\n',
  });
  const [isWaitingForPassword, setIsWaitingForPassword] = useState(false);
  const [pendingCommand, setPendingCommand] = useState<string | null>(null);
  const [isSudoAuthenticated, setIsSudoAuthenticated] = useState(false);
  const [sudoAuthTimeout, setSudoAuthTimeout] = useState<NodeJS.Timeout | null>(null);
  const prevStepIndexRef = useRef(currentStepIndex);
  const [stepDir, setStepDir] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const isLiveMode = Boolean(sessionId && authToken);
  const [fileSystem, setFileSystem] = useState<Record<string, string[]>>({
    '/': ['bin', 'etc', 'home', 'var', 'tmp', 'usr', 'root', 'dev', 'proc'],
    '/bin': ['bash', 'ls', 'pwd', 'cat', 'mkdir', 'touch', 'rm', 'cp', 'mv', 'echo', 'ps', 'apt', 'top', 'uname'],
    '/etc': ['passwd', 'shadow', 'group', 'hosts', 'hostname', 'network', 'ssh', 'os-release', 'apache2', 'nginx', 'ssl'],
    '/etc/apache2': ['apache2.conf', 'ports.conf', 'conf-available', 'conf-enabled', 'sites-available', 'sites-enabled', 'mods-available', 'mods-enabled'],
    '/etc/apache2/conf-available': ['charset.conf', 'security.conf', 'serve-cgi-bin.conf'],
    '/etc/apache2/conf-enabled': [],
    '/etc/apache2/sites-available': ['000-default.conf', 'default-ssl.conf'],
    '/etc/apache2/sites-enabled': ['000-default.conf'],
    '/etc/apache2/mods-available': ['ssl.conf', 'ssl.load', 'http2.conf', 'http2.load', 'rewrite.load', 'mpm_prefork.conf', 'mpm_prefork.load', 'mpm_event.conf', 'mpm_event.load'],
    '/etc/apache2/mods-enabled': ['alias.conf', 'alias.load', 'auth_basic.load', 'mpm_prefork.conf', 'mpm_prefork.load'],
    '/etc/nginx': ['nginx.conf', 'sites-available', 'sites-enabled', 'conf.d'],
    '/etc/nginx/sites-available': ['default'],
    '/etc/nginx/sites-enabled': ['default'],
    '/etc/ssl': ['certs', 'private', 'openssl.cnf'],
    '/etc/ssl/certs': ['ca-certificates.crt'],
    '/etc/ssl/private': [],
    '/home': ['user'],
    '/home/user': ['.bashrc', '.profile', '.bash_logout', 'Documents', 'Downloads', 'README.md', 'projects'],
    '/home/user/Documents': ['notes.txt', 'budget.xlsx'],
    '/home/user/Downloads': ['installer.sh'],
    '/home/user/projects': ['cloud-app', 'devops-scripts'],
    '/var': ['log', 'mail', 'spool', 'www'],
    '/var/log': ['apache2', 'nginx', 'syslog', 'auth.log'],
    '/var/log/apache2': ['access.log', 'error.log'],
    '/var/log/nginx': ['access.log', 'error.log'],
    '/var/www': ['html'],
    '/var/www/html': ['index.html'],
    '/tmp': []
  });
  const fileSystemRef = useRef(fileSystem);
  const currentDirRef = useRef(currentDir);
  const prevDirRef = useRef('/home/user');
  const virtualFilesRef = useRef(virtualFiles);
  const pendingCmdIndexRef = useRef<number | undefined>(undefined);
  const gitBranchRef = useRef('main');
  const gitReflogRef = useRef<string[]>([
    'HEAD@{0}: commit: feat: add user authentication',
    'HEAD@{1}: commit: fix: resolve API endpoint collision',
    'HEAD@{2}: commit: initial commit'
  ]);
  const gitCommitsRef = useRef<Record<string, { hash: string; msg: string; branch: string }>>({
    'c3f5a2b': { hash: 'c3f5a2b', msg: 'hotfix: patch memory leak in Auth handler', branch: 'hotfix-patch' },
    'a7b8c9d': { hash: 'a7b8c9d', msg: 'feat: add user authentication', branch: 'main' },
    'e1f2a3b': { hash: 'e1f2a3b', msg: 'fix: resolve API endpoint collision', branch: 'main' },
    '9b8c7d6': { hash: '9b8c7d6', msg: 'initial commit', branch: 'main' }
  });

  useEffect(() => {
    fileSystemRef.current = fileSystem;
  }, [fileSystem]);

  useEffect(() => {
    currentDirRef.current = currentDir;
  }, [currentDir]);

  useEffect(() => {
    virtualFilesRef.current = virtualFiles;
  }, [virtualFiles]);

  const updateFileSystem = (newFS: Record<string, string[]>) => {
    fileSystemRef.current = newFS;
    setFileSystem(newFS);
  };

  const updateCurrentDir = (newDir: string) => {
    prevDirRef.current = currentDirRef.current;
    currentDirRef.current = newDir;
    setCurrentDir(newDir);
  };

  const updateVirtualFiles = (newFiles: Record<string, string>) => {
    virtualFilesRef.current = newFiles;
    setVirtualFiles(newFiles);
  };

  // Connect to real container session when sessionId + authToken are provided
  useEffect(() => {
    if (!sessionId || !authToken) return;
    const ws = new WebSocket(
      `${SESSION_API}/sessions?sessionId=${encodeURIComponent(sessionId)}&token=${encodeURIComponent(authToken)}`
    );
    wsRef.current = ws;
    ws.onopen = () => setHistory(h => [...h, '\r\n\x1b[32m● Connected to live environment\x1b[0m\r\n']);
    ws.onmessage = (evt) => setHistory(h => [...h, evt.data as string]);
    ws.onerror = () => setHistory(h => [...h, '\r\n\x1b[31m● Connection error — falling back to simulator\x1b[0m\r\n']);
    ws.onclose = () => setHistory(h => [...h, '\r\n\x1b[33m● Session closed\x1b[0m\r\n']);
    return () => ws.close();
  }, [sessionId, authToken]);

  const SUDO_PASSWORD = 'cloudlabs123';

  // Clear sudo authentication after 5 minutes of inactivity (simulated)
  const refreshSudoAuth = () => {
    setIsSudoAuthenticated(true);
    if (sudoAuthTimeout) clearTimeout(sudoAuthTimeout);
    const timeout = setTimeout(() => {
      setIsSudoAuthenticated(false);
    }, 5 * 60 * 1000); 
    setSudoAuthTimeout(timeout);
  };


  const bootSequence = [
    `[    0.000000] Linux version 5.15.0-generic (buildd@lgw01-amd64-060) (${flavor})`,
    `[    0.000000] Command line: BOOT_IMAGE=/boot/vmlinuz-5.15.0-generic root=UUID=... ro quiet flavor=${flavor}`,
    '[    0.052341] x86/fpu: Supporting XSAVE feature 0x001: \'x87 floating point registers\'',
    '[    0.052342] x86/fpu: Supporting XSAVE feature 0x002: \'SSE registers\'',
    '[    0.124512] Memory: 8142340K/8388608K available (16384K kernel code, 2340K rwdata...)',
    '[    0.451234] Checking connectivity... OK',
    '[    0.891231] Initializing Realcloud Virtual Environment...',
    '[    1.234121] Mounting root filesystem... OK',
    '[    1.567123] Starting system services...',
    '[    1.890123] Loading network drivers... OK',
    '[    2.123451] Configuring network interfaces... OK',
    '[    2.456781] Starting SSH daemon... OK',
    '[    2.789012] System ready.',
    '',
    initialMessage || 'Welcome to the Realcloud Sandbox!',
    'Default user: user',
    'Password: cloudlabs123',
    'Type "help" to see available commands.',
    ''
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < bootSequence.length) {
        setHistory(prev => [...prev, bootSequence[currentLine]]);
        currentLine++;
        setBootProgress((currentLine / bootSequence.length) * 100);
      } else {
        setIsBooting(false);
        clearInterval(interval);
      }
    }, 150);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Immediate scroll on history change
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    
    // Fallback scroll to handle rendering delays with a small timeout
    const timeoutId = setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 50);

    return () => clearTimeout(timeoutId);
  }, [history, isExecuting, isBooting]);

  useEffect(() => {
    if (currentStepIndex !== prevStepIndexRef.current) {
      setStepDir(currentStepIndex > prevStepIndexRef.current ? 1 : -1);
      prevStepIndexRef.current = currentStepIndex;
    }
  }, [currentStepIndex]);

  // Run command from external trigger
  useEffect(() => {
    if (runCommandTrigger && runCommandTrigger.command) {
      pendingCmdIndexRef.current = runCommandTrigger.cmdIndex;
      runCommandWithSudoCheck(runCommandTrigger.command);
    }
  }, [runCommandTrigger]);

  // Run progress check from external trigger
  useEffect(() => {
    if (checkProgressTrigger && checkProgressTrigger > 0) {
      handleCheckProgress();
    }
  }, [checkProgressTrigger]);

  // Notify parent component about checking progress state
  useEffect(() => {
    if (onCheckingProgressChange) {
      onCheckingProgressChange(isCheckingProgress, progressPercentage);
    }
  }, [isCheckingProgress, progressPercentage]);

  const handleCommand = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isBooting || isExecuting || !input.trim()) return;
    const cmd = input.trim();
    await runCommandWithSudoCheck(cmd);
  };

  const handleCommandClick = async (cmd: string) => {
    if (isBooting || isExecuting) return;
    // Set input first for visual feedback
    setInput(cmd);
    await runCommandWithSudoCheck(cmd);
  };

  const runCommandWithSudoCheck = async (cmd: string) => {
    // Live mode: forward directly to the container via WebSocket
    if (isLiveMode && wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(cmd + '\n');
      setInput('');
      return;
    }

    // Add command to history immediately (handle password separately) using the original cmd
    if (isWaitingForPassword) {
      setHistory(prev => [...prev, '●●●●●●●●']); // Mask password in history
    } else {
      setHistory(prev => [...prev, `user@${flavor}:${currentDir}$ ${cmd}`]);
      commandHistoryRef.current.push(cmd);
    }
    
    setIsExecuting(true);

    if (isWaitingForPassword) {
      await new Promise(resolve => setTimeout(resolve, 800));
      if (cmd === SUDO_PASSWORD) {
        setHistory(prev => [...prev, 'Access granted. Executing pending command...']);
        setIsWaitingForPassword(false);
        refreshSudoAuth();
        const originalCmd = pendingCommand || '';
        setPendingCommand(null);
        const sudoFix = autocorrectCommand(originalCmd, currentDirRef.current, fileSystemRef.current);
        if (sudoFix) {
          setHistory(prev => [...prev, `⚡ [AUTOCORRECT] ${sudoFix.reason}`, `   → Running: ${sudoFix.fixed}`]);
          if (onCommandFix && currentStep && pendingCmdIndexRef.current !== undefined) {
            onCommandFix(String(currentStep.id ?? ''), pendingCmdIndexRef.current, sudoFix.fixed);
          }
          await processActualCommand(sudoFix.fixed);
        } else {
          await processActualCommand(originalCmd);
        }
      } else {
        setHistory(prev => [...prev, 'sudo: 1 incorrect password attempt', '[sudo] password for user: ']);
        setIsExecuting(false);
      }
      setInput('');
      return;
    }

    // Normalize command for all subsequent mock shell processing
    const normalizedCmd = normalizeCommandToLinux(cmd);
    const args = tokenizeCommand(normalizedCmd);
    const baseCmd = args[0] ? args[0].toLowerCase() : '';

    // Check if it's a sudo command
    if (baseCmd === 'sudo') {
      if (isSudoAuthenticated) {
        // Already authenticated, just process the command
        const originalCmd = normalizedCmd.replace(/^sudo\s+/, '');
        await processActualCommand(originalCmd);
        setInput('');
        return;
      }
      
      await new Promise(resolve => setTimeout(resolve, 400));
      setHistory(prev => [
        ...prev, 
        '[sudo] password for user: ',
        '[HINT] Use password: cloudlabs123'
      ]);
      setIsWaitingForPassword(true);
      setPendingCommand(normalizedCmd.replace(/^sudo\s+/, '')); // Save the remainder of the command
      setIsExecuting(false);
      setInput('');
      return;
    }

    // Apply autocorrect before running
    const topFix = autocorrectCommand(normalizedCmd, currentDirRef.current, fileSystemRef.current);
    if (topFix) {
      setHistory(prev => [...prev, `⚡ [AUTOCORRECT] ${topFix.reason}`, `   → Running: ${topFix.fixed}`]);
      if (onCommandFix && currentStep && pendingCmdIndexRef.current !== undefined) {
        onCommandFix(String(currentStep.id ?? ''), pendingCmdIndexRef.current, topFix.fixed);
      }
      await processActualCommand(topFix.fixed);
      setInput('');
      return;
    }

    await processActualCommand(normalizedCmd);
    setInput('');
  };

  const processActualCommand = async (cmd: string) => {
    // Unwrap (sudo) bash -c '...' — extract and run the inner command directly
    if (/^(?:sudo\s+)?bash\s+-c\s+['"]/.test(cmd)) {
      const qMatch = cmd.match(/bash\s+-c\s+(['"])/);
      if (qMatch) {
        const qChar = qMatch[1];
        const searchStr = `bash -c ${qChar}`;
        const startIdx = cmd.indexOf(searchStr) + searchStr.length;
        const lastIdx = cmd.lastIndexOf(qChar);
        if (startIdx > 0 && lastIdx > startIdx) {
          await processActualCommand(cmd.slice(startIdx, lastIdx));
          return;
        }
      }
    }

    // Generic piping (e.g. ls -la | wc -l, or cat file.txt | grep text)
    if (cmd.includes(' | ') && !/\|\s*(?:sudo\s+)?tee\b/.test(cmd)) {
      const parts = cmd.split('|').map(s => s.trim()).filter(Boolean);
      let pipeInput = '';
      
      for (let i = 0; i < parts.length; i++) {
        const subCmd = parts[i];
        pipeInput = await runMockCommandAndGetOutput(subCmd, pipeInput);
      }
      
      if (pipeInput) {
        setHistory(prev => [...prev, pipeInput]);
      }
      setIsExecuting(false);
      setInput('');
      return;
    }

    // Handle pipe to (sudo) tee: cmd | (sudo )?tee [-a] file
    if (cmd.includes(' | ') && /\|\s*(?:sudo\s+)?tee\b/.test(cmd)) {
      const teeMatch = cmd.match(/^(.*?)\s*\|\s*(?:sudo\s+)?tee\s+(-a\s+)?(.+)$/);
      if (teeMatch) {
        const leftCmd = teeMatch[1].trim();
        const appendMode = Boolean(teeMatch[2]);
        const teeFile = teeMatch[3].trim();
        const leftArgs = leftCmd.split(/\s+/);
        const leftBase = leftArgs[0]?.toLowerCase() ?? '';
        let leftOutput = '';
        if (leftBase === 'echo') {
          const eIdx = leftArgs.indexOf('-e');
          const hasE = eIdx !== -1 && eIdx <= 2;
          let text = leftArgs.slice(hasE ? eIdx + 1 : 1).join(' ');
          if ((text.startsWith('"') && text.endsWith('"')) || (text.startsWith("'") && text.endsWith("'"))) text = text.slice(1, -1);
          leftOutput = hasE ? text.replace(/\\n/g, '\n').replace(/\\t/g, '\t') : text;
        } else if (leftBase === 'printf') {
          let fmt = leftArgs.slice(1).join(' ');
          if ((fmt.startsWith('"') && fmt.endsWith('"')) || (fmt.startsWith("'") && fmt.endsWith("'"))) fmt = fmt.slice(1, -1);
          leftOutput = fmt.replace(/\\n/g, '\n').replace(/\\t/g, '\t');
        } else if (leftBase === 'cat') {
          const srcFile = leftArgs[1];
          if (srcFile) {
            const r = srcFile.startsWith('/') ? srcFile : `${currentDirRef.current === '/' ? '' : currentDirRef.current}/${srcFile}`;
            leftOutput = virtualFilesRef.current[r] ?? '';
          }
        }
        const resolvedTeeFile = teeFile.startsWith('/') ? teeFile : (currentDirRef.current === '/' ? `/${teeFile}` : `${currentDirRef.current}/${teeFile}`);
        const teeParent = resolvedTeeFile.substring(0, resolvedTeeFile.lastIndexOf('/')) || '/';
        const teeBaseName = resolvedTeeFile.substring(resolvedTeeFile.lastIndexOf('/') + 1);
        await new Promise(resolve => setTimeout(resolve, 400));
        if (fileSystemRef.current[teeParent] !== undefined) {
          if (!fileSystemRef.current[teeParent].includes(teeBaseName)) {
            updateFileSystem({ ...fileSystemRef.current, [teeParent]: [...fileSystemRef.current[teeParent], teeBaseName] });
          }
          const existing = virtualFilesRef.current[resolvedTeeFile] ?? '';
          updateVirtualFiles({ ...virtualFilesRef.current, [resolvedTeeFile]: appendMode ? (existing ? `${existing}\n${leftOutput}` : leftOutput) : leftOutput });
          if (leftOutput) setHistory(prev => [...prev, leftOutput]);
        } else {
          setHistory(prev => [...prev, `tee: ${teeFile}: No such file or directory`]);
        }
        setIsExecuting(false);
        return;
      }
    }

    // Handle multi-line commands — supports both heredoc orderings:
    // cat <<EOF > file  AND  cat > file <<EOF
    if (cmd.includes('\n')) {
      const heredocMatch =
        cmd.match(/^([\s\S]*?)cat\s+<<\s*['"]?EOF['"]?\s*(>>|>)\s*([^\s\n]+)\n([\s\S]*?)\n['"]?EOF['"]?\s*\n?([\s\S]*)$/) ||
        cmd.match(/^([\s\S]*?)cat\s+(>>|>)\s+([^\s\n]+)\s+<<\s*['"]?EOF['"]?\n([\s\S]*?)\n['"]?EOF['"]?\s*\n?([\s\S]*)$/);
      if (heredocMatch) {
        const [, before, redirectOp, fileName, fileContent, after] = heredocMatch;
        const isAppend = redirectOp === '>>';
        setIsExecuting(true);
        await new Promise(resolve => setTimeout(resolve, 400));
        const lines = fileContent.split('\n');
        setHistory(prev => [
          ...prev,
          `[FILE] Writing ${fileName} (${lines.length} lines):`,
          '─── BEGIN ' + fileName + ' ───',
          ...lines,
          '─── END ' + fileName + ' ───',
          `[OK] Wrote ${fileName}`
        ]);
        setIsExecuting(false);

        const resolvedPath = fileName.startsWith('/') ? fileName : (currentDirRef.current === '/' ? `/${fileName}` : `${currentDirRef.current}/${fileName}`);
        const parentDir = resolvedPath.substring(0, resolvedPath.lastIndexOf('/')) || '/';
        const baseName = resolvedPath.substring(resolvedPath.lastIndexOf('/') + 1);
        if (fileSystemRef.current[parentDir]) {
          if (!fileSystemRef.current[parentDir].includes(baseName)) {
            updateFileSystem({ ...fileSystemRef.current, [parentDir]: [...(fileSystemRef.current[parentDir] || []), baseName] });
          }
          const existingContent = virtualFilesRef.current[resolvedPath] ?? '';
          const newContent = isAppend ? (existingContent ? `${existingContent}\n${fileContent}` : fileContent) : fileContent;
          updateVirtualFiles({ ...virtualFilesRef.current, [resolvedPath]: newContent });
        }
        const remaining = [before, after].map(s => s.trim()).filter(Boolean).join('\n');
        if (remaining) {
          for (const sub of remaining.split('\n').map(s => s.trim()).filter(Boolean)) {
            setHistory(prev => [...prev, `user@${flavor}:${currentDirRef.current}$ ${sub}`]);
            await processActualCommand(sub);
          }
        }
        setInput('');
        return;
      }
      // Generic multi-line: run each non-empty line in sequence
      for (const sub of cmd.split('\n').map(s => s.trim()).filter(Boolean)) {
        setHistory(prev => [...prev, `user@${flavor}:${currentDirRef.current}$ ${sub}`]);
        await processActualCommand(sub);
      }
      setInput('');
      return;
    }

    // Handle ; chaining (e.g. pwd ; ls)
    if (cmd.includes(';')) {
      const parts = cmd.split(';').map(s => s.trim()).filter(Boolean);
      for (const part of parts) {
        setHistory(prev => [...prev, `user@${flavor}:${currentDirRef.current}$ ${part}`]);
        await processActualCommand(part);
      }
      setInput('');
      return;
    }

    // Handle || chaining (e.g. cd /fake-dir || echo 'Directory missing!')
    if (cmd.includes(' || ')) {
      const parts = cmd.split(' || ').map(s => s.trim()).filter(Boolean);
      if (parts.length > 0) {
        const left = parts[0];
        const right = parts[1];
        
        setHistory(prev => [...prev, `user@${flavor}:${currentDirRef.current}$ ${left}`]);
        await processActualCommand(left);
        
        let failed = false;
        if (left.startsWith('cd ')) {
          const path = left.replace(/^cd\s+/, '').trim();
          const targetPath = path.startsWith('/') ? path : (currentDirRef.current === '/' ? `/${path}` : `${currentDirRef.current}/${path}`);
          if (!fileSystemRef.current[targetPath]) {
            failed = true;
          }
        }
        
        if (failed && right) {
          setHistory(prev => [...prev, `user@${flavor}:${currentDirRef.current}$ ${right}`]);
          await processActualCommand(right);
        }
      }
      setInput('');
      return;
    }

    // Handle && chaining — run each part sequentially
    if (/\s+&&\s+/.test(cmd)) {
      const parts = cmd.split(/\s+&&\s+/).map(s => s.trim()).filter(Boolean);
      for (const part of parts) {
        setHistory(prev => [...prev, `user@${flavor}:${currentDirRef.current}$ ${part}`]);
        await processActualCommand(part);
      }
      setInput('');
      return;
    }

    let isRedirecting = false;
    let redirectMode: 'overwrite' | 'append' = 'overwrite';
    let redirectFile = '';
    let commandToRun = cmd;

    const redirectMatch = cmd.match(/(.*?)\s+(>>|>)\s+(.*)/);
    if (redirectMatch) {
      commandToRun = redirectMatch[1].trim();
      redirectMode = redirectMatch[2] === '>>' ? 'append' : 'overwrite';
      redirectFile = redirectMatch[3].trim();
      if ((redirectFile.startsWith('"') && redirectFile.endsWith('"')) || 
          (redirectFile.startsWith("'") && redirectFile.endsWith("'"))) {
        redirectFile = redirectFile.slice(1, -1);
      }
      isRedirecting = true;

      // Detect space-collapsed multi-command (\n was lost in rendering).
      // Signature: redirectFile contains " echo " or " printf " — a filename can't contain those.
      if (/\s+(?:echo|printf)\s+["']/.test(redirectFile)) {
        const full = `${commandToRun} ${redirectMode === 'append' ? '>>' : '>'} ${redirectFile}`;
        const subParts = full.split(/\s+(?=(?:echo|printf)\s+["'])/);
        if (subParts.length > 1) {
          for (const sp of subParts.map(s => s.trim()).filter(Boolean)) {
            setHistory(prev => [...prev, `user@${flavor}:${currentDirRef.current}$ ${sp}`]);
            await processActualCommand(sp);
          }
          setIsExecuting(false);
          setInput('');
          return;
        }
      }
    }

    const args = tokenizeCommand(commandToRun);
    const baseCmd = args[0] ? args[0].toLowerCase() : '';

    // Simulate different processing times based on command
    let processDelay = 600; // Default minimal delay
    
    if (cmd.includes('install') || cmd.includes('deploy') || cmd.includes('apply')) {
      processDelay = 1500 + Math.random() * 1000;
    } else if (cmd.includes('curl') || cmd.includes('get')) {
      processDelay = 800 + Math.random() * 500;
    }

    // Wait for the simulated process
    await new Promise(resolve => setTimeout(resolve, processDelay));

    if (baseCmd === 'clear') {
      setHistory([]);
      setIsExecuting(false);
    } else {
      let output = '';
      
      // Check for built-in commands first
      switch (baseCmd) {
        case 'tree': {
          const startDir = currentDirRef.current;
          const buildTree = (dir: string, prefix: string = ''): string[] => {
            const contents = fileSystemRef.current[dir] || [];
            const result: string[] = [];
            
            // Filter out hidden files unless -a is specified
            const showAll = args.includes('-a') || args.some(arg => arg.startsWith('-') && arg.includes('a'));
            const visibleItems = showAll ? contents : contents.filter(item => !item.startsWith('.'));

            visibleItems.forEach((item, index) => {
              const isLast = index === visibleItems.length - 1;
              const connector = isLast ? '└── ' : '├── ';
              result.push(`${prefix}${connector}${item}`);
              
              const itemPath = dir === '/' ? `/${item}` : `${dir}/${item}`;
              if (fileSystemRef.current[itemPath]) {
                const newPrefix = prefix + (isLast ? '    ' : '│   ');
                result.push(...buildTree(itemPath, newPrefix));
              }
            });
            return result;
          };

          const treeLines = buildTree(startDir);
          output = startDir + '\n' + treeLines.join('\n');
          break;
        }
        case 'ls': {
          let targetPath = currentDirRef.current;
          const pathArg = args.find(a => !a.startsWith('-') && a !== baseCmd);
          
          if (pathArg) {
            if (pathArg.startsWith('/')) {
              targetPath = pathArg;
            } else {
              targetPath = currentDirRef.current === '/' ? `/${pathArg}` : `${currentDirRef.current}/${pathArg}`;
            }
          }

          // Normalize path (remove trailing slash)
          if (targetPath.length > 1 && targetPath.endsWith('/')) {
            targetPath = targetPath.slice(0, -1);
          }

          if (fileSystemRef.current[targetPath]) {
            // Permission check for sensitive files
            const sensitiveFiles = ['/etc/shadow', '/etc/sudoers', '/root'];
            const isSensitive = sensitiveFiles.some(f => targetPath.startsWith(f));
            
            if (isSensitive && !isSudoAuthenticated) {
              output = `ls: cannot open directory '${targetPath}': Permission denied`;
            } else {
              let files = [...fileSystemRef.current[targetPath]];
              const showAll = args.includes('-a') || args.some(arg => arg.startsWith('-') && arg.includes('a'));
              if (showAll) {
                files.unshift('.', '..');
              } else {
                files = files.filter(f => !f.startsWith('.'));
              }
              
              const isLongFormat = args.includes('-l') || args.some(arg => arg.startsWith('-') && arg.includes('l'));
              const isHumanReadable = args.includes('-h') || args.some(arg => arg.startsWith('-') && arg.includes('h'));

              if (isLongFormat) {
                const lines = files.map(file => {
                  if (file === '.' || file === '..') {
                    const sizeStr = isHumanReadable ? '4.0K' : '4096';
                    return `drwxr-xr-x  2 user  user  ${sizeStr.padStart(5)} Jul  4 12:00 ${file}`;
                  }
                  const fullPath = targetPath === '/' ? `/${file}` : `${targetPath}/${file}`;
                  const isDir = !!fileSystemRef.current[fullPath];
                  const perms = isDir ? 'drwxr-xr-x' : '-rw-r--r--';
                  const links = isDir ? '2' : '1';
                  
                  // Mock sizes
                  let size = 1024;
                  if (file.endsWith('.md')) size = 1240;
                  if (file.endsWith('.txt')) size = 220;
                  if (file.endsWith('.xlsx')) size = 14320;
                  if (file.endsWith('.log')) size = 5120;
                  if (isDir) size = 4096;

                  let sizeStr = '';
                  if (isHumanReadable) {
                    if (size >= 1024 * 1024) {
                      sizeStr = (size / (1024 * 1024)).toFixed(1) + 'M';
                    } else if (size >= 1024) {
                      sizeStr = (size / 1024).toFixed(1) + 'K';
                    } else {
                      sizeStr = size.toString();
                    }
                  } else {
                    sizeStr = size.toString();
                  }

                  return `${perms}  ${links} user  user  ${sizeStr.padStart(5)} Jul  4 12:00 ${file}`;
                });
                output = `total ${isHumanReadable ? '16K' : '16384'}\n` + lines.join('\n');
              } else {
                output = files.join('  ');
              }
            }
          } else {
            output = `ls: cannot access '${pathArg}': No such file or directory`;
          }
          break;
        }
        case 'file': {
          const path = args[1];
          if (!path) {
            output = 'file: missing operand';
          } else {
            const resolvedPath = path.startsWith('/') ? path : (currentDirRef.current === '/' ? `/${path}` : `${currentDirRef.current}/${path}`);
            const isDir = fileSystemRef.current[resolvedPath] !== undefined;
            const fileContent = virtualFilesRef.current[resolvedPath];
            
            if (path.endsWith('bash') || path.endsWith('sh') || path.includes('/bin/')) {
              output = `${path}: ELF 64-bit LSB shared object, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, for GNU/Linux 3.2.0, BuildID[sha1]=98b76c8c7f66a01b2a, stripped`;
            } else if (isDir) {
              output = `${path}: directory`;
            } else if (fileContent !== undefined) {
              output = `${path}: ASCII text`;
            } else {
              output = `${path}: cannot open \`${path}' (No such file or directory)`;
            }
          }
          break;
        }
        case 'stat': {
          const path = args[1];
          if (!path) {
            output = 'stat: missing operand';
          } else {
            const resolvedPath = path.startsWith('/') ? path : (currentDirRef.current === '/' ? `/${path}` : `${currentDirRef.current}/${path}`);
            const isDir = fileSystemRef.current[resolvedPath] !== undefined;
            const fileContent = virtualFilesRef.current[resolvedPath];
            
            if (isDir) {
              output = `  File: ${path}
  Size: 4096      	Blocks: 8          IO Block: 4096   directory
Device: 802h/2050d	Inode: 1048581     Links: 2
Access: (0755/drwxr-xr-x)  Uid: ( 1000/    user)   Gid: ( 1000/    user)
Access: 2026-07-04 08:00:00.000000000 +0000
Modify: 2026-07-04 08:00:00.000000000 +0000
Change: 2026-07-04 08:00:00.000000000 +0000
 Birth: -`;
            } else if (fileContent !== undefined) {
              const size = fileContent.length;
              output = `  File: ${path}
  Size: ${size}      	Blocks: 8          IO Block: 4096   regular file
Device: 802h/2050d	Inode: 1048580     Links: 1
Access: (0644/-rw-r--r--)  Uid: ( 1000/    user)   Gid: ( 1000/    user)
Access: 2026-07-04 08:00:00.000000000 +0000
Modify: 2026-07-04 08:00:00.000000000 +0000
Change: 2026-07-04 08:00:00.000000000 +0000
 Birth: -`;
            } else {
              output = `stat: cannot stat '${path}': No such file or directory`;
            }
          }
          break;
        }
        case 'find': {
          if (cmd.includes('/var/log')) {
            output = '4.2M\t/var/log/syslog\n1.1M\t/var/log/apache2/access.log\n220K\t/var/log/apache2/error.log\n120K\t/var/log/nginx/access.log\n45K\t/var/log/nginx/error.log';
          } else {
            output = 'Usage: find [-H] [-L] [-P] [-Olevel] [-D help] [path...] [expression]';
          }
          break;
        }
        case 'head': {
          let pathArg = '';
          for (let i = 1; i < args.length; i++) {
            const prev = args[i - 1];
            const curr = args[i];
            if (curr.startsWith('-')) {
              continue;
            }
            if (prev === '-n' || prev === '--lines' || prev === '-c' || prev === '--bytes') {
              continue;
            }
            pathArg = curr;
            break;
          }
          
          if (pathArg) {
            const resolvedPath = pathArg.startsWith('/') ? pathArg : (currentDirRef.current === '/' ? `/${pathArg}` : `${currentDirRef.current}/${pathArg}`);
            const content = virtualFilesRef.current[resolvedPath];
            if (content !== undefined) {
              const lines = content.split('\n').filter(Boolean);
              const countArgIdx = args.findIndex(a => a === '-n' || a === '--lines');
              const count = countArgIdx >= 0 ? parseInt(args[countArgIdx + 1], 10) || 10 : 10;
              output = lines.slice(0, count).join('\n');
            } else {
              output = `head: cannot open '${pathArg}' for reading: No such file or directory`;
            }
          } else {
            output = 'head: missing file operand';
          }
          break;
        }
        case 'less':
        case 'more': {
          const path = args[1];
          if (!path) {
            output = 'Missing filename';
          } else {
            const resolvedPath = path.startsWith('/') ? path : (currentDirRef.current === '/' ? `/${path}` : `${currentDirRef.current}/${path}`);
            const content = virtualFilesRef.current[resolvedPath];
            if (content !== undefined) {
              output = content + '\n\n' + `${path} (END) - Press Q to exit`;
            } else {
              output = `${path}: No such file or directory`;
            }
          }
          break;
        }
        case 'tail': {
          let pathArg = '';
          for (let i = 1; i < args.length; i++) {
            const prev = args[i - 1];
            const curr = args[i];
            if (curr.startsWith('-')) {
              continue;
            }
            if (prev === '-n' || prev === '--lines' || prev === '-c' || prev === '--bytes') {
              continue;
            }
            pathArg = curr;
            break;
          }

          if (pathArg) {
            const resolvedPath = pathArg.startsWith('/') ? pathArg : (currentDirRef.current === '/' ? `/${pathArg}` : `${currentDirRef.current}/${pathArg}`);
            const content = virtualFilesRef.current[resolvedPath];
            if (content !== undefined) {
              const lines = content.split('\n').filter(Boolean);
              const countArgIdx = args.findIndex(a => a === '-n' || a === '--lines');
              const count = countArgIdx >= 0 ? parseInt(args[countArgIdx + 1], 10) || 10 : 10;
              output = lines.slice(-count).join('\n');
              
              if (args.includes('-f') || args.some(arg => arg.startsWith('-') && arg.includes('f'))) {
                output += '\n\n[FOLLOWING LOG ACTIVE - Press Ctrl+C to exit]\n';
              }
            } else {
              output = `tail: cannot open '${pathArg}' for reading: No such file or directory`;
            }
          } else {
            output = 'tail: missing file operand';
          }
          break;
        }
        case 'pwd':
          output = currentDirRef.current;
          break;
        case 'whoami':
          output = 'user';
          break;
        case 'history': {
          if (args[1] === '-c') {
            commandHistoryRef.current = [];
            output = '';
          } else {
            output = commandHistoryRef.current
              .map((cmd, index) => `${(index + 1).toString().padStart(5)}  ${cmd}`)
              .join('\n');
          }
          break;
        }
        case 'date':
          output = new Date().toString();
          break;
        case 'cat': {
          const path = args[1];
          if (!path) {
            output = 'cat: missing file operand';
          } else {
            const resolvedPath = path.startsWith('/') ? path : (currentDirRef.current === '/' ? `/${path}` : `${currentDirRef.current}/${path}`);
            if (virtualFilesRef.current[resolvedPath] !== undefined) {
              output = virtualFilesRef.current[resolvedPath];
            } else if (path.toLowerCase() === 'readme.md' || resolvedPath === '/home/user/README.md') {
              output = '# Welcome to Realcloud\nThis is a simulated Linux environment for learning cloud engineering and DevOps.';
            } else if (resolvedPath === '/etc/passwd') {
              output = 'root:x:0:0:root:/root:/bin/bash\nuser:x:1000:1000:user:/home/user:/bin/bash';
            } else if (resolvedPath === '/etc/os-release') {
              if (flavor === 'ubuntu') {
                output = 'PRETTY_NAME="Ubuntu 22.04.3 LTS"\nNAME="Ubuntu"\nVERSION_ID="22.04"\nID=ubuntu\nID_LIKE=debian';
              } else if (flavor === 'centos') {
                output = 'PRETTY_NAME="CentOS Linux 7 (Core)"\nNAME="CentOS Linux"\nVERSION_ID="7"\nID="centos"\nID_LIKE="rhel fedora"';
              } else if (flavor === 'rhel') {
                output = 'PRETTY_NAME="Red Hat Enterprise Linux 9.2 (Plow)"\nNAME="Red Hat Enterprise Linux"\nVERSION_ID="9.2"\nID="rhel"\nID_LIKE="fedora"';
              } else {
                output = 'PRETTY_NAME="Alpine Linux v3.15"\nNAME="Alpine Linux"\nID=alpine\nVERSION_ID=3.15.0';
              }
            } else {
              output = `cat: ${path}: No such file or directory`;
            }
          }
          break;
        }
        case 'wc': {
          const path = args.slice(1).find(arg => !arg.startsWith('-'));
          const isLines = args.includes('-l') || args.some(arg => arg.startsWith('-') && arg.includes('l'));
          const isWords = args.includes('-w') || args.some(arg => arg.startsWith('-') && arg.includes('w'));
          const isBytes = args.includes('-c') || args.some(arg => arg.startsWith('-') && arg.includes('c'));
          
          let content = '';
          let name = '';
          
          if (path) {
            name = path;
            const resolvedPath = path.startsWith('/') ? path : (currentDirRef.current === '/' ? `/${path}` : `${currentDirRef.current}/${path}`);
            content = virtualFilesRef.current[resolvedPath] ?? '';
            if (virtualFilesRef.current[resolvedPath] === undefined) {
              output = `wc: ${path}: No such file or directory`;
              break;
            }
          } else {
            output = 'wc: missing file operand';
            break;
          }
          
          const lines = content.split('\n').filter(Boolean).length;
          const words = content.split(/\s+/).filter(Boolean).length;
          const bytes = content.length;
          
          if (isLines) {
            output = `${lines} ${name}`;
          } else if (isWords) {
            output = `${words} ${name}`;
          } else if (isBytes) {
            output = `${bytes} ${name}`;
          } else {
            output = `${lines} ${words} ${bytes} ${name}`;
          }
          break;
        }
        case 'mkdir': {
          const hasP = args.includes('-p');
          const name = args.slice(1).find(arg => !arg.startsWith('-'));
          if (!name) {
            output = 'mkdir: missing operand';
          } else {
            let targetPath = name.startsWith('/') ? name : (currentDirRef.current === '/' ? `/${name}` : `${currentDirRef.current}/${name}`);
            if (targetPath.length > 1 && targetPath.endsWith('/')) targetPath = targetPath.slice(0, -1);
            
            const parts = targetPath.split('/').filter(Boolean);
            let success = true;
            
            if (hasP) {
              let tempFS = { ...fileSystemRef.current };
              for (let i = 0; i < parts.length; i++) {
                const parent = '/' + parts.slice(0, i).join('/');
                const currentName = parts[i];
                const fullPath = parent === '/' ? `/${currentName}` : `${parent}/${currentName}`;
                
                if (!tempFS[parent]) {
                  success = false;
                  break;
                }
                
                if (!tempFS[parent].includes(currentName)) {
                  tempFS[parent] = [...tempFS[parent], currentName];
                }
                if (!tempFS[fullPath]) {
                  tempFS[fullPath] = [];
                }
              }
              if (success) {
                updateFileSystem(tempFS);
                output = `Created directory ${name}`;
              } else {
                output = `mkdir: cannot create directory '${name}': No such file or directory`;
              }
            } else {
              const parentDir = targetPath.substring(0, targetPath.lastIndexOf('/')) || '/';
              const baseName = targetPath.substring(targetPath.lastIndexOf('/') + 1);
              
              if (fileSystemRef.current[parentDir]) {
                const nextFS = {
                  ...fileSystemRef.current,
                  [parentDir]: [...(fileSystemRef.current[parentDir] || []), baseName],
                  [targetPath]: []
                };
                updateFileSystem(nextFS);
                output = `Created directory ${baseName}`;
              } else {
                output = `mkdir: cannot create directory '${name}': No such file or directory`;
              }
            }
          }
          break;
        }
        case 'touch': {
          const name = args[1];
          if (!name) {
            output = 'touch: missing file operand';
          } else {
            let targetPath = name.startsWith('/') ? name : (currentDirRef.current === '/' ? `/${name}` : `${currentDirRef.current}/${name}`);
            if (targetPath.length > 1 && targetPath.endsWith('/')) targetPath = targetPath.slice(0, -1);
            
            const parentDir = targetPath.substring(0, targetPath.lastIndexOf('/')) || '/';
            const baseName = targetPath.substring(targetPath.lastIndexOf('/') + 1);
            
            if (fileSystemRef.current[parentDir]) {
              const nextFS = {
                ...fileSystemRef.current,
                [parentDir]: fileSystemRef.current[parentDir].includes(baseName) 
                  ? fileSystemRef.current[parentDir] 
                  : [...fileSystemRef.current[parentDir], baseName]
              };
              updateFileSystem(nextFS);
              
              const nextFiles = {
                ...virtualFilesRef.current,
                [targetPath]: virtualFilesRef.current[targetPath] !== undefined ? virtualFilesRef.current[targetPath] : ''
              };
              updateVirtualFiles(nextFiles);
              output = `Created file ${baseName}`;
            } else {
              output = `touch: cannot touch '${name}': No such file or directory`;
            }
          }
          break;
        }
        case 'func': {
          const funcSub = args[1];
          if (funcSub === 'init') {
            const projectName = args[2];
            if (!projectName) {
              output = 'func: project name required';
            } else {
              const projectPath = currentDir === '/' ? `/${projectName}` : `${currentDir}/${projectName}`;
              const baseName = projectName.replace(/^.*\//, '');
              setFileSystem(prev => ({
                ...prev,
                [currentDir]: [...(prev[currentDir] || []), baseName],
                [projectPath]: ['host.json', 'local.settings.json', 'requirements.txt', '.gitignore'],
              }));
              output = `Writing ${projectName}/host.json\nWriting ${projectName}/local.settings.json\nWriting ${projectName}/requirements.txt\nWriting ${projectName}/.gitignore\n\nYour project is now ready. Run 'func new' to add a function.`;
            }
          } else if (funcSub === 'new') {
            const nameIdx = args.indexOf('--name');
            const funcName = nameIdx !== -1 ? args[nameIdx + 1] : null;
            if (!funcName) {
              output = 'func: --name is required';
            } else {
              const funcPath = currentDir === '/' ? `/${funcName}` : `${currentDir}/${funcName}`;
              setFileSystem(prev => ({
                ...prev,
                [currentDir]: [...(prev[currentDir] || []), funcName],
                [funcPath]: ['__init__.py', 'function.json'],
              }));
              output = `Select a number for template:\n1. EventHubTrigger\n2. HttpTrigger\n3. TimerTrigger\n\nWriting ${funcName}/__init__.py\nWriting ${funcName}/function.json\n\nThe function "${funcName}" was successfully created.`;
            }
          } else if (funcSub === 'start') {
            output = 'Azure Functions Core Tools\nCore Tools Version: 4.x\n\nFunctions:\n\tProcessEvents: eventhubTrigger\n\nFor detailed output, run func with --verbose flag.';
          } else {
            output = `(func ${funcSub || ''} completed)`;
          }
          break;
        }
        case 'rm': {
          const name = args[1];
          if (!name) {
            output = 'rm: missing operand';
          } else {
            let targetPath = name.startsWith('/') ? name : (currentDirRef.current === '/' ? `/${name}` : `${currentDirRef.current}/${name}`);
            if (targetPath.length > 1 && targetPath.endsWith('/')) targetPath = targetPath.slice(0, -1);
            
            const parentDir = targetPath.substring(0, targetPath.lastIndexOf('/')) || '/';
            const baseName = targetPath.substring(targetPath.lastIndexOf('/') + 1);
            
            if (fileSystemRef.current[parentDir] && fileSystemRef.current[parentDir].includes(baseName)) {
              const nextFS = { ...fileSystemRef.current };
              nextFS[parentDir] = nextFS[parentDir].filter(f => f !== baseName);
              if (nextFS[targetPath]) delete nextFS[targetPath];
              updateFileSystem(nextFS);
              output = `Removed ${baseName}`;
            } else {
              output = `rm: cannot remove '${name}': No such file or directory`;
            }
          }
          break;
        }
        case 'apt':
          if (flavor === 'ubuntu') {
            output = 'Reading package lists... Done\nBuilding dependency tree... Done\nReading state information... Done\nAll packages are up to date.';
          } else {
            output = `bash: apt: command not found (Did you mean ${flavor === 'centos' || flavor === 'rhel' ? 'yum' : 'apk'}?)`;
          }
          break;
        case 'yum':
        case 'dnf':
          if (flavor === 'centos' || flavor === 'rhel') {
            output = `Loaded plugins: fastestmirror, ovl\nLoading mirror speeds from cached hostfile\nNo packages marked for update on ${flavor.toUpperCase()}`;
          } else {
            output = `bash: ${baseCmd}: command not found (Did you mean ${flavor === 'ubuntu' ? 'apt' : 'apk'}?)`;
          }
          break;
        case 'apk':
          if (flavor === 'alpine') {
            output = 'fetch https://dl-cdn.alpinelinux.org/alpine/v3.15/main/x86_64/APKINDEX.tar.gz\nOK: 0 distinct packages available';
          } else {
            output = `bash: apk: command not found (Did you mean ${flavor === 'ubuntu' ? 'apt' : 'yum'}?)`;
          }
          break;
        case 'top':
          output = 'top - 15:32:40 up 1 min, 1 user, load average: 0.00, 0.00, 0.00\nTasks: 1 total, 0 running, 1 sleeping, 0 stopped, 0 zombie\n%Cpu(s):  0.0 us,  0.0 sy,  0.0 ni,100.0 id,  0.0 wa,  0.0 hi,  0.0 si,  0.0 st';
          break;
        case 'uname':
          if (args.includes('-a')) {
            const flavorInfo = flavor === 'ubuntu' ? 'Ubuntu' : flavor === 'centos' ? 'CentOS' : flavor === 'rhel' ? 'Red Hat' : 'Alpine';
            output = `Linux realcloud 5.15.0-generic #54-${flavorInfo} SMP x86_64 GNU/Linux`;
          } else {
            output = 'Linux';
          }
          break;
        case 'echo': {
          const hasE = args[1] === '-e';
          const hasN = args[1] === '-n';
          let text = args.slice(hasE || hasN ? 2 : 1).join(' ');
          if ((text.startsWith('"') && text.endsWith('"')) || (text.startsWith("'") && text.endsWith("'"))) {
            text = text.slice(1, -1);
          }
          if (hasE) text = text.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\r/g, '\r');
          output = text;
          break;
        }
        case 'ps':
          output = '  PID TTY          TIME CMD\n 1234 pts/0    00:00:00 bash\n 5678 pts/0    00:00:00 ps';
          break;
        case 'cp':
          output = args[1] && args[2] ? `Copied ${args[1]} to ${args[2]}` : 'cp: missing file operand';
          break;
        case 'chown':
          output = '';
          break;
        case 'chmod':
          output = '';
          break;
        case 'mv':
          output = args[1] && args[2] ? `Moved ${args[1]} to ${args[2]}` : 'mv: missing destination file operand';
          break;
        case 'cd': {
          const path = args[1];
          let nextDir = '';
          if (!path || path === '~') {
            nextDir = '/home/user';
            updateCurrentDir(nextDir);
            output = `Changed directory to: ${nextDir}`;
          } else if (path === '-') {
            nextDir = prevDirRef.current || '/home/user';
            updateCurrentDir(nextDir);
            output = nextDir;
          } else if (path === '..') {
            const parts = currentDirRef.current.split('/').filter(Boolean);
            parts.pop();
            nextDir = '/' + parts.join('/');
            updateCurrentDir(nextDir);
            output = `Changed directory to: ${nextDir}`;
          } else if (path === '/') {
            nextDir = '/';
            updateCurrentDir(nextDir);
            output = `Changed directory to: ${nextDir}`;
          } else {
            let targetPath = path.startsWith('/') ? path : (currentDirRef.current === '/' ? `/${path}` : `${currentDirRef.current}/${path}`);
            // Normalize path
            if (targetPath.length > 1 && targetPath.endsWith('/')) {
              targetPath = targetPath.slice(0, -1);
            }
            if (fileSystemRef.current[targetPath]) {
              updateCurrentDir(targetPath);
              output = `Changed directory to: ${targetPath}`;
            } else {
              output = `bash: cd: ${path}: No such file or directory`;
            }
          }
          break;
        }
        case 'etcdctl':
          output = 'ETCDCTL_API=3\nCONNECTED TO: 127.0.0.1:2379\nTYPE: etcd\nVERSION: 3.5.0';
          if (args.includes('member') && args.includes('list')) {
            output = '8e9e05f521f7e920, started, control-plane, http://127.0.0.1:2380, http://127.0.0.1:2379, false';
          } else if (args.includes('snapshot') && args.includes('save')) {
            output = `Snapshot saved at ${args[args.indexOf('save') + 1] || '/tmp/snapshot.db'}`;
          }
          break;
        case 'helm':
          output = 'version.BuildInfo{Version:"v3.8.0", GitCommit:"d14138609b018ee6f926b0d3cbd0d97311601a6b", GitTreeState:"clean", GoVersion:"go1.17.5"}';
          if (args.includes('list')) {
            output = 'NAME          \tNAMESPACE\tREVISION\tUPDATED                                \tSTATUS  \tCHART       \tAPP VERSION\nnginx-ingress \tdefault  \t1       \t2026-03-15 10:22:45.123456 -0700 MST\tdeployed\tnginx-1.1.0\t1.16.0';
          }
          break;
        case 'kubeadm':
          output = 'kubeadm version: &version.Info{Major:"1", Minor:"23", GitVersion:"v1.23.0", GitCommit:"28c0513881efc9b8c08799981457d9189321f663", GitTreeState:"clean", BuildDate:"2021-12-07T18:31:53Z", GoVersion:"go1.17.3", Compiler:"gc", Platform:"linux/amd64"}';
          if (args.includes('upgrade') && args.includes('plan')) {
            output = 'Upgrade to the latest stable version: v1.23.5\nCOMPONENT   CURRENT       AVAILABLE\nKubelet     v1.23.0       v1.23.5\nAPI Server  v1.23.0       v1.23.5';
          } else if (args.includes('certs') && args.includes('check-expiration')) {
            output = 'CERTIFICATE                EXPIRES                     RESIDUAL TIME   CERTIFICATE AUTHORITY   EXTERNALLY MANAGED\napiserver                  Mar 15, 2027 10:22 UTC      364d            ca                      no';
          }
          break;
        case 'kube-bench':
          output = '[INFO] 1 Master Node Security Configuration\n[INFO] 1.1 Control Plane Configuration\n[PASS] 1.1.1 Ensure that the API server pod specification file permissions are set to 644\n[PASS] 1.1.2 Ensure that the API server pod specification file ownership is set to root:root\n\n== Summary ==\n45 checks PASS\n2 checks FAIL\n0 checks WARN\n0 checks INFO';
          break;
        case 'kubectl': {
          const sub = args[1];
          if (!sub || sub === '--help' || sub === 'help') {
            output = 'kubectl controls the Kubernetes cluster manager.\n\nUsage:\n  kubectl [command] [flags]\n\nAvailable Commands:\n  get             Display one or many resources\n  describe        Show details of a specific resource or group of resources\n  create          Create a resource from a file or from stdin\n  delete          Delete resources by filenames, stdin, resources and names, or by resources and label selector\n  apply           Apply a configuration to a resource by filename or stdin\n  exec            Execute a command in a container';
          } else if (sub === 'cluster-info') {
            output = 'Kubernetes control plane is running at https://127.0.0.1:6443\nCoreDNS is running at https://127.0.0.1:6443/api/v1/namespaces/kube-system/services/kube-dns:dns/proxy\n\nTo further debug and diagnose cluster problems, use \'kubectl cluster-info dump\'.';
          } else if (sub === 'get') {
            const resource = args[2];
            if (resource === 'nodes' || resource === 'node') {
              output = 'NAME             STATUS   ROLES                  AGE   VERSION\nrealcloud-cp-1   Ready    control-plane,master   12d   v1.29.0\nrealcloud-w-1    Ready    <none>                 12d   v1.29.0\nrealcloud-w-2    Ready    <none>                 12d   v1.29.0';
            } else if (resource === 'ns' || resource === 'namespace' || resource === 'namespaces') {
              const specificNs = args[3];
              if (specificNs) {
                output = `NAME      STATUS   AGE\n${specificNs}   Active   15s`;
              } else {
                output = 'NAME              STATUS   AGE\ndefault           Active   12d\nkube-system       Active   12d\nkube-public       Active   12d\nkube-node-lease   Active   12d\nargocd            Active   10s';
              }
            } else if (resource === 'pods' || resource === 'pod') {
              output = 'NAME                     READY   STATUS    RESTARTS   AGE\nnginx-6799fc88d8-7p9z2   1/1     Running   0          4h\nredis-5f4b9f9-m2k1x      1/1     Running   0          2h';
            } else if (resource === 'deployments' || resource === 'deployment' || resource === 'deploy') {
              output = 'NAME    READY   UP-TO-DATE   AVAILABLE   AGE\nnginx   1/1     1            1           4h\nredis   1/1     1            1           2h';
            } else if (resource === 'svc' || resource === 'services' || resource === 'service') {
              output = 'NAME         TYPE        CLUSTER-IP   EXTERNAL-IP   PORT(S)   AGE\nkubernetes   ClusterIP   10.96.0.1    <none>        443/TCP   12d\nnginx-svc    ClusterIP   10.96.0.45   <none>        80/TCP    4h';
            } else if (resource === 'netpol' || resource === 'networkpolicies') {
              output = 'NAME             POD-SELECTOR   AGE\nallow-frontend   app=frontend   4h\ndeny-all         <none>         12d';
            } else if (resource === 'hpa') {
              output = 'NAME        REFERENCE              TARGETS         MINPODS   MAXPODS   REPLICAS   AGE\nweb-hpa     Deployment/web-app     12%/80%         2         10        2          4h';
            } else {
              output = `No resources found in default namespace.`;
            }
          } else if (sub === 'describe') {
            output = `Name: ${args[3] || 'resource'}\nNamespace: default\nStatus: Running\nIP: 10.244.0.123\nControlled By: ReplicaSet/nginx-6799fc88d8`;
          } else if (sub === 'create') {
            const what = args[2];
            const name = args[3];
            if (what === 'namespace' || what === 'ns') {
              output = `namespace/${name || 'new-namespace'} created`;
            } else {
              output = `${what || 'resource'}/${name || 'resource'} created`;
            }
          } else if (sub === 'apply') {
            const fIdx = args.findIndex(a => a === '-f' || a === '--filename');
            const target = fIdx >= 0 && args[fIdx + 1] ? args[fIdx + 1] : '';
            const baseTarget = target.substring(target.lastIndexOf('/') + 1).replace('.yaml', '').replace('.yml', '');
            if (baseTarget) {
              output = `deployment.apps/${baseTarget} created\nservice/${baseTarget}-service created`;
            } else {
              output = `deployment.apps/app created\nservice/app-service created`;
            }
          } else if (sub === 'delete') {
            const what = args[2] || 'deployment';
            const name = args[3] || 'app';
            output = `${what} "${name}" deleted`;
          } else if (sub === 'expose') {
            const name = args[3] || 'app';
            output = `service/${name} exposed`;
          } else {
            output = `Command "kubectl ${sub}" completed.`;
          }
          break;
        }
        case 'git': {
          const sub = args[1];
          if (!sub) {
            output = 'usage: git [--version] [--help] [-C <path>] [-c <name>=<value>]\n           [--exec-path[=<path>]] [--html-path] [--man-path] [--info-path]\n\nThese are common Git commands used in various situations:\n   init      Create an empty Git repository or reinitialize an existing one\n   add       Add file contents to the index\n   commit    Record changes to the repository\n   push      Update remote refs along with associated objects\n   status    Show the working tree status\n   log       Show commit logs\n   branch    List, create, or delete branches\n   checkout  Switch branches or restore working tree files\n   rebase    Reapply commits on top of another base tip\n   cherry-pick Apply the changes introduced by some existing commits\n   reflog    Manage reflog information';
          } else if (sub === 'init') {
            const currentDir = currentDirRef.current;
            if (fileSystemRef.current[currentDir]) {
              const nextFS = {
                ...fileSystemRef.current,
                [currentDir]: fileSystemRef.current[currentDir].includes('.git') 
                  ? fileSystemRef.current[currentDir] 
                  : [...fileSystemRef.current[currentDir], '.git']
              };
              updateFileSystem(nextFS);
            }
            output = `Initialized empty Git repository in ${currentDir === '/' ? '' : currentDir}/.git/`;
          } else if (sub === 'status') {
            output = `On branch ${gitBranchRef.current}\nYour branch is up to date with 'origin/${gitBranchRef.current}'.\n\nnothing to commit, working tree clean`;
          } else if (sub === 'branch') {
            const target = args[2];
            if (!target) {
              output = `* ${gitBranchRef.current}\n  main\n  feature/auth\n  hotfix-patch`;
            } else {
              output = `Created branch '${target}'`;
            }
          } else if (sub === 'checkout') {
            const target = args[2] || 'main';
            gitBranchRef.current = target;
            gitReflogRef.current = [`HEAD@{0}: checkout: switching from ${gitBranchRef.current} to ${target}`, ...gitReflogRef.current];
            output = `Switched to branch '${target}'`;
          } else if (sub === 'log') {
            const hasOneline = args.includes('--oneline');
            if (hasOneline) {
              output = `* a7b8c9d (HEAD -> ${gitBranchRef.current}) feat: add user authentication\n* e1f2a3b fix: resolve API endpoint collision\n* 9b8c7d6 initial commit`;
              if (gitBranchRef.current === 'main' && gitCommitsRef.current['c3f5a2b']?.branch === 'main') {
                output = `* c3f5a2b (HEAD -> main) hotfix: patch memory leak in Auth handler\n` + output;
              }
            } else {
              output = `commit a7b8c9d (HEAD -> ${gitBranchRef.current})\nAuthor: Cloud Engineer <dev@realcloud.io>\nDate:   Mon Jul 4 12:00:00 2026 +0000\n\n    feat: add user authentication\n\ncommit e1f2a3b\nAuthor: Cloud Engineer <dev@realcloud.io>\nDate:   Mon Jul 4 11:30:00 2026 +0000\n\n    fix: resolve API endpoint collision\n\ncommit 9b8c7d6\nAuthor: Cloud Engineer <dev@realcloud.io>\nDate:   Mon Jul 4 11:00:00 2026 +0000\n\n    initial commit`;
            }
          } else if (sub === 'cherry-pick') {
            const hash = args[2];
            if (!hash) {
              output = 'error: commit hash required';
            } else {
              const commit = gitCommitsRef.current[hash];
              if (commit) {
                commit.branch = gitBranchRef.current;
                gitReflogRef.current = [`HEAD@{0}: cherry-pick: ${commit.msg}`, ...gitReflogRef.current];
                output = `[${gitBranchRef.current} ${hash}] ${commit.msg}\n 1 file changed, 15 insertions(+)\n create mode 100644 auth-patch.js`;
              } else {
                output = `error: secure hash '${hash}' not found`;
              }
            }
          } else if (sub === 'rebase') {
            const base = args[2];
            if (!base) {
              output = 'error: base branch name required';
            } else {
              gitReflogRef.current = [`HEAD@{0}: rebase finished: returning to refs/heads/${gitBranchRef.current}`, ...gitReflogRef.current];
              output = `Successfully rebased and updated refs/heads/${gitBranchRef.current}.`;
            }
          } else if (sub === 'reflog') {
            output = gitReflogRef.current.map((r, i) => {
              const hash = i === 0 ? 'a7b8c9d' : (i === 1 ? 'e1f2a3b' : '9b8c7d6');
              return `${hash} ${r}`;
            }).join('\n');
          } else if (sub === 'reset') {
            const isHard = args.includes('--hard');
            const target = args.find(arg => arg.startsWith('HEAD@{') || arg.startsWith('HEAD~'));
            if (isHard && target) {
              gitReflogRef.current = [`HEAD@{0}: reset: moving to ${target}`, ...gitReflogRef.current];
              output = `HEAD is now at a7b8c9d feat: add user authentication`;
            } else {
              output = `HEAD is now at a7b8c9d`;
            }
          } else if (sub === 'commit') {
            const hasNoVerify = args.includes('--no-verify');
            const hasHook = virtualFilesRef.current['/.git/hooks/pre-commit'] !== undefined || virtualFilesRef.current['/home/user/.git/hooks/pre-commit'] !== undefined || virtualFilesRef.current[currentDirRef.current + '/.git/hooks/pre-commit'] !== undefined || virtualFilesRef.current[currentDirRef.current + '/hooks/pre-commit'] !== undefined || virtualFilesRef.current['/home/user/project/.git/hooks/pre-commit'] !== undefined;
            
            if (hasHook && !hasNoVerify) {
              output = `Running pre-commit hook...\n✔ Formatting check passed\n✖ Linting check failed (ESLint errors in auth.js)\nerror: ref rejected: pre-commit hook failed`;
            } else {
              const mIdx = args.indexOf('-m');
              const msg = mIdx !== -1 && args[mIdx + 1] ? args[mIdx + 1].replace(/['"]/g, '') : 'Initial commit';
              output = `[${gitBranchRef.current} abc1234] ${msg}\n 1 file changed, 1 insertion(+)\n create mode 100644 index.js`;
            }
          } else {
            output = `Command "git ${sub}" completed.`;
          }
          break;
        }
        case 'go':
          if (args[1] === 'version') {
            output = 'go version go1.18.1 linux/amd64';
          } else {
            output = 'Go is a tool for managing Go source code.\n\nUsage:\n\n\tgo <command> [arguments]';
          }
          break;
        case 'cargo':
          output = 'cargo 1.60.0 (d1fd93f2c 2022-03-23)';
          break;
        case 'rustc':
          output = 'rustc 1.60.0 (d1fd93f2c 2022-03-23)';
          break;
        case 'g++':
        case 'gcc':
          output = 'g++ (Ubuntu 11.2.0-19ubuntu1) 11.2.0';
          break;
        case 'npm':
          output = '8.5.0';
          break;
        case 'npx':
          output = '8.5.0';
          break;
        case 'terraform':
          output = 'Terraform v1.1.7\non linux_amd64';
          if (args.includes('plan')) {
            output = 'Terraform will perform the following actions:\n\n  # aws_instance.web will be created\n  + resource "aws_instance" "web" {\n      + ami                          = "ami-0c55b159cbfafe1f0"\n      + instance_type                = "t2.micro"\n    }\n\nPlan: 1 to add, 0 to change, 0 to destroy.';
          }
          break;
        case 'ansible':
        case 'ansible-playbook':
          output = 'ansible-playbook [core 2.12.3]\n  config file = /etc/ansible/ansible.cfg\n  configured module search path = [\'/home/user/.ansible/plugins/modules\']';
          if (baseCmd === 'ansible-playbook') {
            output = '\nPLAY [Configure webservers] ****************************************************\n\nTASK [Gathering Facts] *********************************************************\nok: [localhost]\n\nTASK [Create managed config marker] ********************************************\nchanged: [localhost]\n\nTASK [Verify config exists] ****************************************************\nok: [localhost]\n\nTASK [Report status] ***********************************************************\nok: [localhost] => {\n    "msg": "Config present: true"\n}\n\nPLAY RECAP *********************************************************************\nlocalhost                  : ok=4    changed=1    unreachable=0    failed=0    skipped=0';
          }
          if (baseCmd === 'ansible' && args.includes('-m') && args.includes('ping')) {
            output = 'localhost | SUCCESS => {\n    "changed": false, \n    "ping": "pong"\n}';
          }
          break;
        case 'argocd':
          output = 'argocd controls the Argo CD server.\n\nUsage:\n  argocd [command] [flags]';
          if (args.includes('app') && (args.includes('list') || args.includes('get'))) {
            output = 'NAME      CLUSTER                         NAMESPACE  STATUS    HEALTH   REVISION  \nweb-app   https://kubernetes.default.svc  default    Synced    Healthy  main/7e1a2f';
          } else if (args.includes('sync')) {
            output = 'Project:            default\nStatus:             Synced\nHealth Status:      Healthy\nOperation:          Sync\nPhase:              Succeeded';
          }
          break;
        case 'trivy':
          output = 'trivy v0.24.2';
          if (args.includes('image') || args.includes('k8s') || args.includes('rootfs')) {
            output = 'Scanning... \n\nTotal: 0 (UNKNOWN: 0, LOW: 0, MEDIUM: 0, HIGH: 0, CRITICAL: 0)\nNo vulnerabilities found.';
          }
          break;
        case 'vault':
          output = 'Vault v1.9.3\n\nUsage: vault <command> [args]';
          if (args.includes('read') || args.includes('get')) {
            output = 'Key                 Value\n---                 -----\napi_key             re_live_8e9e05f5...\ndb_password         ********\nstatus              active';
          }
          break;
        case 'istioctl':
          output = 'istioctl v1.13.2';
          if (args.includes('analyze')) {
            output = '✔ No validation issues found when analyzing namespace: default.';
          } else if (args.includes('proxy-status')) {
            output = 'NAME                                                   CDS        LDS        EDS        RDS        ISTIOD                      VERSION\nweb-app-7e1a2f-8b9c.default                            Synced     Synced     Synced     Synced     istiod-7b9f8d8f-m2k1x       1.13.2';
          }
          break;
        case 'promtool':
          output = 'promtool, version 2.33.1';
          if (args.includes('check') && args.includes('config')) {
            const configFile = args.find(a => a.endsWith('.yml') || a.endsWith('.yaml')) || 'prometheus.yml';
            output = `Checking ${configFile}\n  SUCCESS: ${configFile} is valid prometheus config file\n\nSUCCESS: 1 rule files found\n  Checking monitoring/rules/alerts.yml\n    SUCCESS: 2 rules found`;
          } else if (args.includes('check') && args.includes('rules')) {
            const rulesFile = args.find(a => a.endsWith('.yml') || a.endsWith('.yaml')) || 'rules.yml';
            output = `Checking ${rulesFile}\n  SUCCESS: 2 rules found`;
          } else if (args.includes('query')) {
            output = 'prometheus_http_requests_total{code="200",handler="/api/v1/query"} 42\nnode_cpu_seconds_total{mode="idle"} 3456.78';
          }
          break;
        case 'logcli':
          output = 'logcli v2.4.2';
          if (args.includes('query')) {
            output = '2026-05-01T12:00:00Z {app="frontend"} level=info msg="User login successful"\n2026-05-01T12:01:00Z {app="frontend"} level=warn msg="Latency peak detected"';
          }
          break;
        case 'jenkins-cli':
          output = 'Jenkins CLI v2.332.1';
          if (args.includes('build')) {
            output = 'Build #42 of main-pipeline has been scheduled and is now running.';
          }
          break;
        case 'help':
          output = `Available commands: ${[...availableCommands, 'git', 'terraform', 'ansible', 'kubectl', 'helm', 'argocd', 'flux', 'trivy', 'vault', 'istioctl', 'promtool', 'logcli', 'jenkins-cli', 'etcdctl', 'kubeadm', 'kube-bench', 'cat', 'mkdir', 'touch', 'rm', 'sudo', 'apt', 'top', 'uname', 'echo', 'ps', 'cp', 'mv', 'cd'].join(', ')}, help, clear`;
          break;
        case 'grep':
        case 'egrep':
        case 'fgrep': {
          const isCnt = args.includes('-c') || args.includes('--count');
          const isOnlyMatch = args.includes('-o') || args.includes('--only-matching');
          const isIgnoreCase = args.includes('-i') || args.includes('--ignore-case') || args.some(arg => arg.startsWith('-') && arg.includes('i'));
          const isLineNumber = args.includes('-n') || args.includes('--line-number') || args.some(arg => arg.startsWith('-') && arg.includes('n'));
          
          const nonFlagArgs = args.slice(1).filter(a => !a.startsWith('-'));
          let pattern = nonFlagArgs[0] || '';
          let grepFile = nonFlagArgs[1] || '';
          
          if ((pattern.startsWith("'") && pattern.endsWith("'")) || (pattern.startsWith('"') && pattern.endsWith('"'))) {
            pattern = pattern.slice(1, -1);
          }
          if ((grepFile.startsWith("'") && grepFile.endsWith("'")) || (grepFile.startsWith('"') && grepFile.endsWith('"'))) {
            grepFile = grepFile.slice(1, -1);
          }
          
          if (grepFile && pattern) {
            const resolvedGrepPath = grepFile.startsWith('/') ? grepFile : (currentDirRef.current === '/' ? `/${grepFile}` : `${currentDirRef.current}/${grepFile}`);
            const content = virtualFilesRef.current[resolvedGrepPath];
            if (content !== undefined) {
              const grepLines = content.split('\n').filter(Boolean);
              const matches: { text: string; index: number }[] = [];
              const regexFlags = isIgnoreCase ? 'i' : '';
              
              grepLines.forEach((l, idx) => {
                let matched = false;
                try {
                  matched = new RegExp(pattern, regexFlags).test(l);
                } catch {
                  matched = isIgnoreCase ? l.toLowerCase().includes(pattern.toLowerCase()) : l.includes(pattern);
                }
                if (matched) {
                  matches.push({ text: l, index: idx + 1 });
                }
              });
              
              if (isCnt) {
                output = String(matches.length);
              } else if (isOnlyMatch) {
                output = matches.map(m => {
                  try { return (new RegExp(pattern, regexFlags).exec(m.text) || [''])[0]; }
                  catch { return ''; }
                }).filter(Boolean).join('\n');
              } else if (isLineNumber) {
                output = matches.map(m => `${m.index}:${m.text}`).join('\n');
              } else {
                output = matches.map(m => m.text).join('\n');
              }
              break;
            }
          }
          output = simulateLabCommand(cmd, args) ?? '';
          break;
        }
        case 'printf': {
          let fmt = args.slice(1).join(' ');
          if ((fmt.startsWith('"') && fmt.endsWith('"')) || (fmt.startsWith("'") && fmt.endsWith("'"))) fmt = fmt.slice(1, -1);
          output = fmt.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/%s/g, args[2] || '').replace(/%d/g, args[2] || '0');
          break;
        }
        case 'sed': {
          if (args.includes('-i') || args.some(a => a.startsWith('-i'))) {
            const sedFile = args[args.length - 1];
            const resolvedSed = sedFile.startsWith('/') ? sedFile : (currentDirRef.current === '/' ? `/${sedFile}` : `${currentDirRef.current}/${sedFile}`);
            if (virtualFilesRef.current[resolvedSed] !== undefined) {
              output = ``;
            } else {
              output = `sed: can't read ${sedFile}: No such file or directory`;
            }
          } else {
            output = simulateLabCommand(cmd, args) ?? '';
          }
          break;
        }
        case 'vi':
        case 'vim':
        case 'nano':
        case 'emacs': {
          const fileName = args[1] || 'file';
          const resolvedPath = fileName.startsWith('/') ? fileName : (currentDirRef.current === '/' ? `/${fileName}` : `${currentDirRef.current}/${fileName}`);
          const content = virtualFilesRef.current[resolvedPath];
          
          if (content !== undefined) {
            const lines = content.split('\n');
            const preview = lines.slice(0, 15).join('\n');
            const extraLines = lines.length > 15 ? '\n...' : '';
            output = `${preview}${extraLines}\n~\n~\n"${fileName}" ${lines.length}L, ${content.length}C\n(opened ${fileName} in ${baseCmd} — type ':wq' to save and exit)`;
          } else if (fileName === 'docker-compose.yml') {
            output = `version: '3.8'\nservices:\n  nginx-proxy:\n    image: nginx:latest\n    container_name: web_proxy\n    ports:\n      - "80:80"\n    restart: always\n~\n~\n"${fileName}" [New File]\n(opened ${fileName} in ${baseCmd} — type ':wq' to save and exit)`;
          } else {
            output = `~\n~\n~\n"${fileName}" [New File]\n(opened ${fileName} in ${baseCmd} — type ':wq' to save and exit)`;
          }
          break;
        }
        case 'a2ensite':
        case 'a2dissite': {
          const siteName = args[1] || '';
          if (siteName) {
            const enabledDir = fileSystemRef.current['/etc/apache2/sites-enabled'] || [];
            if (baseCmd === 'a2ensite') {
              if (!enabledDir.includes(siteName)) updateFileSystem({ ...fileSystemRef.current, '/etc/apache2/sites-enabled': [...enabledDir, siteName] });
              output = `Enabling site ${siteName.replace('.conf', '')}.\nTo activate the new configuration, you need to run:\n  systemctl reload apache2`;
            } else {
              updateFileSystem({ ...fileSystemRef.current, '/etc/apache2/sites-enabled': enabledDir.filter(f => f !== siteName) });
              output = `Site ${siteName.replace('.conf', '')} disabled.\nTo activate the new configuration, you need to run:\n  systemctl reload apache2`;
            }
          } else { output = `Usage: ${baseCmd} <site>`; }
          break;
        }
        case 'a2enconf':
        case 'a2disconf': {
          const confName = args[1] || '';
          if (confName) {
            const enabledConfDir = fileSystemRef.current['/etc/apache2/conf-enabled'] || [];
            if (baseCmd === 'a2enconf') {
              if (!enabledConfDir.includes(confName)) updateFileSystem({ ...fileSystemRef.current, '/etc/apache2/conf-enabled': [...enabledConfDir, confName] });
              output = `Enabling conf ${confName.replace('.conf', '')}.\nTo activate the new configuration, you need to run:\n  systemctl reload apache2`;
            } else {
              updateFileSystem({ ...fileSystemRef.current, '/etc/apache2/conf-enabled': enabledConfDir.filter(f => f !== confName) });
              output = `Conf ${confName.replace('.conf', '')} disabled.\nTo activate the new configuration, you need to run:\n  systemctl reload apache2`;
            }
          } else { output = `Usage: ${baseCmd} <conf>`; }
          break;
        }
        case 'a2enmod':
        case 'a2dismod': {
          const modName = args[1] || '';
          if (modName) {
            const enabledModDir = fileSystemRef.current['/etc/apache2/mods-enabled'] || [];
            if (baseCmd === 'a2enmod') {
              const newMods = [...enabledModDir];
              if (!newMods.includes(`${modName}.conf`)) newMods.push(`${modName}.conf`);
              if (!newMods.includes(`${modName}.load`)) newMods.push(`${modName}.load`);
              updateFileSystem({ ...fileSystemRef.current, '/etc/apache2/mods-enabled': newMods });
              output = `Enabling module ${modName}.\nTo activate the new configuration, you need to run:\n  systemctl restart apache2`;
            } else {
              updateFileSystem({ ...fileSystemRef.current, '/etc/apache2/mods-enabled': enabledModDir.filter(f => !f.startsWith(modName)) });
              output = `Module ${modName} disabled.\nTo activate the new configuration, you need to run:\n  systemctl restart apache2`;
            }
          } else { output = `Usage: ${baseCmd} <module>`; }
          break;
        }
        case 'ss': {
          if (args.some(a => a.includes('t') && a.includes('l') && a.startsWith('-'))) {
            output = 'Netid  State   Recv-Q  Send-Q   Local Address:Port   Peer Address:Port  Process\ntcp    LISTEN  0       128      0.0.0.0:22          0.0.0.0:*          users:(("sshd",pid=1234,fd=3))\ntcp    LISTEN  0       511      0.0.0.0:80          0.0.0.0:*          users:(("apache2",pid=5678,fd=4))\ntcp    LISTEN  0       511      0.0.0.0:443         0.0.0.0:*          users:(("apache2",pid=5679,fd=6))';
          } else {
            output = simulateLabCommand(cmd, args) ?? '';
          }
          break;
        }
        default: {
          // Check if the user is typing a directory path or a directory definition
          const dirDescriptions: Record<string, string> = {
            '/bin': 'Essential user binaries (e.g., ls, cd, cat).',
            'bin': 'Essential user binaries (e.g., ls, cd, cat).',
            '/etc': 'System-wide configuration files.',
            'etc': 'System-wide configuration files.',
            '/home': 'User home directories.',
            'home': 'User home directories.',
            '/var': 'Variable data files like logs and databases.',
            'var': 'Variable data files like logs and databases.',
            '/tmp': 'Temporary files.',
            'tmp': 'Temporary files.',
            '/usr': 'User utilities and applications.',
            'usr': 'User utilities and applications.',
            '/root': 'Home directory for the root user.',
            'root': 'Home directory for the root user.',
            '/dev': 'Device files.',
            'dev': 'Device files.',
            '/proc': 'Process information.',
            'proc': 'Process information.'
          };

          const normalizedCmd = baseCmd.endsWith(':') ? baseCmd.slice(0, -1) : baseCmd;
          
          if (dirDescriptions[normalizedCmd]) {
            output = `${normalizedCmd}: ${dirDescriptions[normalizedCmd]}`;
          } else {
            const simulated = simulateLabCommand(cmd, args);
            if (simulated !== null) {
              output = simulated;
            } else if (onCommand) {
              output = onCommand(cmd.toLowerCase());
            } else {
              output = `bash: ${baseCmd}: command not found. Type "help" for a list of commands.`;
            }
          }
        }
      }
      
      if (isRedirecting) {
        const resolvedPath = redirectFile.startsWith('/') ? redirectFile : (currentDirRef.current === '/' ? `/${redirectFile}` : `${currentDirRef.current}/${redirectFile}`);
        const parentDir = resolvedPath.substring(0, resolvedPath.lastIndexOf('/')) || '/';
        const baseName = resolvedPath.substring(resolvedPath.lastIndexOf('/') + 1);

        if (fileSystemRef.current[parentDir]) {
          if (!fileSystemRef.current[parentDir].includes(baseName)) {
            const nextFS = {
              ...fileSystemRef.current,
              [parentDir]: [...(fileSystemRef.current[parentDir] || []), baseName]
            };
            updateFileSystem(nextFS);
          }
          const currentContent = virtualFilesRef.current[resolvedPath] || '';
          const newContent = redirectMode === 'append'
            ? (currentContent ? currentContent + '\n' + output : output)
            : output;
          const nextFiles = {
            ...virtualFilesRef.current,
            [resolvedPath]: newContent
          };
          updateVirtualFiles(nextFiles);
          output = '';
        } else {
          output = `bash: ${redirectFile}: No such file or directory`;
        }
      }

      if (output) {
        setHistory(prev => [...prev, output]);
      }
      setIsExecuting(false);
    }

    setInput('');
  };

  const handleCheckProgress = async () => {
    if (isCheckingProgress || !currentStep) return;

    const requiredCommands = currentStep.commands?.map(c => c.text.trim()) || [];
    const executedCommands = commandHistoryRef.current.map(c => c.trim());
    
    const hasRunAll = requiredCommands.length > 0 ? requiredCommands.every(reqCmd => 
      executedCommands.some(execCmd => {
        const cleanReq = reqCmd.toLowerCase().replace(/\s+/g, '');
        const cleanExec = execCmd.toLowerCase().replace(/\s+/g, '');
        return cleanExec.includes(cleanReq) || cleanReq.includes(cleanExec);
      })
    ) : executedCommands.length > 0;

    if (!hasRunAll) {
      setHistory(prev => [
        ...prev, 
        '\r\n\x1b[33m⚠️ WARNING: You have uncompleted tasks. Please run all the required commands to attempt the task first.\x1b[0m\r\n'
      ]);
      if (onWarning) {
        onWarning('You have uncompleted tasks! Please type and execute all step commands in the terminal before checking progress.');
      }
      return;
    }

    setIsCheckingProgress(true);
    setProgressPercentage(0);
    setHistory(prev => [...prev, `[USER_ACTION] Initiating manual check for: ${currentStep.title}...`]);

    const animSteps = [
      { p: 10, msg: '[SYSTEM] Initializing validation engine...' },
      { p: 30, msg: '[SYSTEM] Scanning environment state...' },
      { p: 50, msg: `[SYSTEM] Verifying resources in workspace: ${currentDirRef.current}...` },
      { p: 70, msg: '[SYSTEM] Comparing current state vs expected output...' },
      { p: 90, msg: '[SYSTEM] Finalizing verification reports...' },
    ];

    for (const step of animSteps) {
      await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));
      setProgressPercentage(step.p);
      setHistory(prev => [...prev, step.msg]);
    }

    let passed = true;
    const checkCmd = (currentStep as any).checkCommand;
    const expectedOut = (currentStep as any).expectedOutput;

    if (checkCmd && expectedOut) {
      const grepMatch = checkCmd.match(/grep\s+["']?([^"']+)["']?\s+([^\s|]+)/);
      const lsMatch = checkCmd.match(/^ls\s+(.+)$/);
      const catGrepMatch = checkCmd.match(/cat\s+([^\s|]+)/);

      if (grepMatch) {
        const pattern = grepMatch[1];
        const file = grepMatch[2];
        const resolvedPath = file.startsWith('/') ? file : (currentDirRef.current === '/' ? `/${file}` : `${currentDirRef.current}/${file}`);
        const content = virtualFilesRef.current[resolvedPath];
        if (!content || !content.includes(pattern)) {
          passed = false;
        }
      } else if (lsMatch) {
        const file = lsMatch[1].trim();
        const resolvedPath = file.startsWith('/') ? file : (currentDirRef.current === '/' ? `/${file}` : `${currentDirRef.current}/${file}`);
        const parentDir = resolvedPath.substring(0, resolvedPath.lastIndexOf('/')) || '/';
        const baseName = resolvedPath.substring(resolvedPath.lastIndexOf('/') + 1);
        if (!fileSystemRef.current[parentDir]?.includes(baseName) && virtualFilesRef.current[resolvedPath] === undefined) {
          passed = false;
        }
      } else if (catGrepMatch) {
        const file = catGrepMatch[1];
        const resolvedPath = file.startsWith('/') ? file : (currentDirRef.current === '/' ? `/${file}` : `${currentDirRef.current}/${file}`);
        const content = virtualFilesRef.current[resolvedPath];
        if (!content || !content.includes(expectedOut)) {
          passed = false;
        }
      }
    }

    await new Promise(resolve => setTimeout(resolve, 300));
    setProgressPercentage(100);

    if (passed) {
      setHistory(prev => [...prev, 'DONE: Success! All checks passed. Operation validated.']);
      if (onStepComplete && currentStep) {
        onStepComplete(currentStep.id);
      }
    } else {
      setHistory(prev => [
        ...prev,
        'FAIL: Expected output not found. Complete the step commands first, then check again.',
        '\r\n\x1b[33m⚠️ WARNING: You have uncompleted tasks. Please run the commands to attempt the task first.\x1b[0m\r\n'
      ]);
      if (onWarning) {
        onWarning('You have uncompleted tasks! Please run the commands to attempt the task first.');
      }
    }

    setIsCheckingProgress(false);
  };

  return (
    <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 shadow-2xl font-mono text-sm flex-1 flex flex-row h-full min-h-[400px]">
      {currentStep && !hideSidebar && (
        <div className="w-1/3 flex flex-col text-zinc-300 border-r border-zinc-800 bg-zinc-950 h-full">
          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-zinc-800">
            {allSteps.length > 0 && (
              <div className="mb-8 p-4 bg-zinc-900/50 rounded-2xl border border-white/5">
                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-4">Operation Progress</h4>
                <div className="space-y-4 max-h-60 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-800 relative">
                  {/* Vertical Connection Line */}
                  <div className="absolute left-[9px] top-2 bottom-6 w-0.5 bg-zinc-800 -z-0" />
                  
                  {allSteps.map((step, idx) => (
                    <div key={step.id} className="flex items-center gap-3 relative z-10">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black border transition-all ${
                        idx === currentStepIndex 
                          ? 'bg-brand-blue border-brand-blue text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                          : idx < currentStepIndex
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : 'bg-zinc-900 border-zinc-700 text-zinc-500'
                      }`}>
                        {idx < currentStepIndex ? '✓' : idx + 1}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className={`text-[11px] font-black leading-tight transition-colors uppercase tracking-wider ${
                          idx === currentStepIndex ? 'text-brand-blue' : idx < currentStepIndex ? 'text-emerald-500/80' : 'text-zinc-500'
                        }`}>
                          {step.title}
                        </span>
                        {idx === currentStepIndex && (
                          <span className="text-[9px] text-zinc-400 font-medium animate-pulse">
                            Active Mission
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <AnimatePresence mode="wait" initial={false} custom={stepDir}>
            <motion.div
              key={currentStepIndex}
              custom={stepDir}
              variants={{
                enter: (d: number) => ({ x: d * 60, opacity: 0, scale: 0.97 }),
                center: { x: 0, opacity: 1, scale: 1 },
                exit: (d: number) => ({ x: d * -60, opacity: 0, scale: 0.97 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            >
            <h2 className="text-xl font-bold text-brand-blue mb-4">{currentStep.title}</h2>
            <p className="text-sm leading-relaxed mb-6">{(currentStep as any).instruction || (currentStep as any).task}</p>
            
            {currentStep.repository && (
              <div className="mb-6 p-4 bg-zinc-900 rounded-xl border border-white/5">
                <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-2">Official Repository</h4>
                <p className="text-xs text-zinc-400 mb-3">{currentStep.repository.explanation}</p>
                <a href={currentStep.repository.url} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-brand-blue hover:underline">
                  {currentStep.repository.name}
                </a>
              </div>
            )}

            {currentStep.detailedSteps && currentStep.detailedSteps.length > 0 && (
              <div className="mb-6">
                <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-3">Step-by-Step Instructions</h4>
                <div className="space-y-4">
                  {currentStep.detailedSteps.map((step, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-6 h-6 rounded-full bg-zinc-800 text-zinc-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                        {idx + 1}
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-white mb-1">{step.title}</h5>
                        <p className="text-xs text-zinc-400 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStep.commands && currentStep.commands.length > 0 && (
              <div className="mb-6">
                <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-3">Target Commands (Click to Run)</h4>
                <div className="space-y-4">
                  {currentStep.commands.map((cmd, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => handleCommandClick(cmd.text)}
                      disabled={isBooting || isExecuting}
                      className="w-full text-left bg-zinc-950 p-3 rounded-lg border border-white/5 hover:border-brand-blue/30 transition-all group cursor-pointer disabled:cursor-not-allowed"
                    >
                      <div className="font-mono text-xs text-brand-blue mb-1 group-hover:text-white transition-colors">{cmd.text}</div>
                      <p className="text-xs text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">{cmd.explanation}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep.whyNeeded && (
              <div className="bg-zinc-900 p-4 rounded-xl text-xs text-zinc-400 italic mb-4 border border-white/5">
                {currentStep.whyNeeded}
              </div>
            )}
            
            {currentStep.pillarConnection && (
              <div className="bg-zinc-900 p-4 rounded-xl text-xs text-zinc-400 italic border border-white/5">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-1">Well-Architected</span>
                {currentStep.pillarConnection}
              </div>
            )}
            </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="p-6 bg-zinc-950 border-t border-zinc-800 space-y-3 shrink-0">
            <button
              onClick={handleCheckProgress}
              disabled={isCheckingProgress || isBooting}
              className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all border border-white/5 relative overflow-hidden ${
                isCheckingProgress 
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                  : 'bg-zinc-800 hover:bg-zinc-700 text-white'
              }`}
            >
              {isCheckingProgress && (
                <motion.div 
                  className="absolute inset-0 bg-brand-blue/10 origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: progressPercentage / 100 }}
                  transition={{ duration: 0.2 }}
                />
              )}
              <span className="relative z-10">
                {isCheckingProgress ? `Validating... ${progressPercentage}%` : 'Check Progress'}
              </span>
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => onPrev?.()}
                disabled={isFirstStep || !onPrev}
                className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/5 ${(isFirstStep || !onPrev) ? 'text-zinc-600 bg-zinc-900/50 cursor-not-allowed' : 'text-zinc-400 bg-zinc-900 hover:bg-zinc-800'}`}
              >
                Back
              </button>
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => isLastStep ? onComplete?.() : onNext?.()}
                disabled={!onNext && !onComplete}
                className="flex-[2] py-3 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-brand-blue/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLastStep ? `Complete Lab (+${xpReward} XP)` : 'Next →'}
              </motion.button>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col h-full bg-zinc-900">
        <div className="bg-zinc-800 px-4 py-2 flex items-center gap-2 border-b border-zinc-700 shrink-0">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <div className="w-3 h-3 rounded-full bg-brand-blue"></div>
          </div>
          <div className="flex items-center gap-2 ml-4 text-zinc-400">
            <TerminalIcon className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest truncate max-w-[300px]">
              {isBooting ? `Booting System... ${Math.round(bootProgress)}%` : currentStep.title}
            </span>
          </div>
        </div>
        
        <div 
          ref={scrollRef}
          className="flex-1 p-4 overflow-y-auto text-zinc-300 space-y-1 scrollbar-thin scrollbar-thumb-zinc-700 hover:scrollbar-thumb-zinc-600 transition-colors"
        >
          {history.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap break-all">
              {line?.includes(`user@${flavor}:`) && line?.includes('$') ? (
                <span className="text-brand-blue font-bold">{line}</span>
              ) : line?.startsWith('[') ? (
                <span className="text-zinc-500 text-xs">{line}</span>
              ) : line}
            </div>
          ))}
          {isBooting && (
            <div className="flex items-center gap-2 text-brand-blue text-xs animate-pulse mt-2">
              <div className="w-1 h-4 bg-brand-blue"></div>
              <span>System initializing...</span>
            </div>
          )}
          {/* Scroll anchor */}
          <div className="h-4 w-full" />
        </div>

        <form 
          onSubmit={handleCommand} 
          className={`p-4 bg-zinc-900 border-t border-zinc-800 flex items-center gap-2 shrink-0 ${(isBooting || isExecuting) ? 'opacity-50' : ''}`}
        >
          <ChevronRight className={`w-4 h-4 text-brand-blue shrink-0 ${(isBooting || isExecuting) ? 'animate-pulse' : ''}`} />
          <input
            type={isWaitingForPassword ? "password" : "text"}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isBooting || isExecuting}
            className="bg-transparent border-none outline-none text-zinc-300 w-full focus:ring-0 p-0 font-mono"
            placeholder={isBooting ? "System booting..." : isExecuting ? (isWaitingForPassword ? "Verifying..." : "Processing...") : (isWaitingForPassword ? "Enter password" : "Type a command...")}
            autoFocus
          />
        </form>
      </div>
    </div>
  );
};
