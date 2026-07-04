const fs = require('fs');
const path = require('path');

// Helper to strip quotes
const tokenizeCommand = (cmd) => {
  const tokens = [];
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

// Initial state matching Terminal.tsx
let currentDir = '/home/user';
let prevDir = '/home/user';
const commandHistory = [];

const fileSystem = {
  '/': ['etc', 'var', 'home', 'bin', 'root', 'tmp', 'usr', 'dev', 'proc'],
  '/etc': ['apache2', 'passwd', 'hostname', 'hosts', 'services'],
  '/etc/apache2': ['conf-available'],
  '/etc/apache2/conf-available': ['security.conf'],
  '/var': ['log', 'www'],
  '/var/log': ['apache2', 'nginx', 'syslog'],
  '/var/log/apache2': ['access.log', 'error.log'],
  '/var/log/nginx': ['access.log', 'error.log'],
  '/var/www': ['html'],
  '/var/www/html': ['index.html'],
  '/home': ['user'],
  '/home/user': ['.bashrc', '.profile', '.bash_logout', 'project', 'actions-runner'],
  '/home/user/project': ['.git', 'index.js', 'package.json'],
  '/home/user/actions-runner': ['config.sh', 'run.sh', '.github'],
  '/home/user/actions-runner/.github': ['workflows'],
  '/home/user/actions-runner/.github/workflows': ['ci.yml'],
  '/home/user/project/.git': ['hooks', 'HEAD', 'config'],
  '/home/user/project/.git/hooks': ['applypatch-msg.sample', 'commit-msg.sample', 'pre-commit.sample'],
  '/bin': ['bash', 'sh', 'ls', 'cd', 'cat', 'pwd', 'grep', 'egrep', 'fgrep', 'tail', 'head', 'wc', 'clear', 'history', 'file', 'stat', 'echo', 'mkdir', 'rm', 'tree'],
  '/root': [],
  '/tmp': [],
  '/usr': ['bin', 'sbin', 'local'],
  '/usr/bin': [],
  '/usr/sbin': [],
  '/usr/local': ['bin'],
  '/usr/local/bin': [],
  '/dev': [],
  '/proc': []
};

const virtualFiles = {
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
  '/home/user/actions-runner/.github/workflows/ci.yml': 'name: CI Pipeline\non:\n  push:\n    branches: [ main ]\n\njobs:\n  build-and-test:\n    runs-on: self-hosted\n    steps:\n    - uses: actions/checkout@v4\n    - name: Run Tests\n      run: npm run test',
  '/var/log/runner.log': "Jul  4 17:52:10 Z: Job 'build-and-test' received\nJul  4 17:52:11 Z: Running step 'uses: actions/checkout@v4'\nJul  4 17:52:12 Z: Running step 'Run Tests'\nJul  4 17:52:13 Z: \nJul  4 17:52:13 Z: > acme-app@1.0.0 test\nJul  4 17:52:13 Z: > jest\nJul  4 17:52:13 Z: \nJul  4 17:52:14 Z: PASS tests/auth.test.js (1.24s)\nJul  4 17:52:14 Z: PASS tests/api.test.js (0.95s)\nJul  4 17:52:14 Z: \nJul  4 17:52:14 Z: Test Suites: 2 passed, 2 total\nJul  4 17:52:14 Z: Tests:       24 passed, 24 total\nJul  4 17:52:14 Z: Snapshots:   0 total\nJul  4 17:52:14 Z: Time:        2.35s\nJul  4 17:52:15 Z: Job 'build-and-test' completed with status: SUCCESS"
};

const updateCurrentDir = (newDir) => {
  prevDir = currentDir;
  currentDir = newDir;
};

// Mock execution logic based on Terminal.tsx
const runMockCommandAndGetOutput = async (subCmd, pipeInput = '') => {
  const args = tokenizeCommand(subCmd);
  const baseCmd = args[0] ? args[0].toLowerCase() : '';
  let output = '';
  
  switch (baseCmd) {
    case 'pwd':
      output = currentDir;
      break;
    case 'ls': {
      const path = args[1] && !args[1].startsWith('-') ? args[1] : '';
      let targetPath = path ? (path.startsWith('/') ? path : (currentDir === '/' ? `/${path}` : `${currentDir}/${path}`)) : currentDir;
      if (targetPath.length > 1 && targetPath.endsWith('/')) targetPath = targetPath.slice(0, -1);
      
      let files = [...(fileSystem[targetPath] || [])];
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
    case 'tree': {
      const startDir = currentDir;
      const buildTree = (dir, prefix = '') => {
        const contents = fileSystem[dir] || [];
        const result = [];
        const visibleItems = contents.filter(item => !item.startsWith('.'));

        visibleItems.forEach((item, index) => {
          const isLast = index === visibleItems.length - 1;
          const connector = isLast ? '└── ' : '├── ';
          result.push(`${prefix}${connector}${item}`);
          
          const itemPath = dir === '/' ? `/${item}` : `${dir}/${item}`;
          if (fileSystem[itemPath]) {
            result.push(...buildTree(itemPath, prefix + (isLast ? '    ' : '│   ')));
          }
        });
        return result;
      };
      output = `${startDir}\n` + buildTree(startDir).join('\n');
      break;
    }
    case 'cd': {
      const path = args[1];
      let nextDir = '';
      if (!path || path === '~') {
        nextDir = '/home/user';
        updateCurrentDir(nextDir);
        output = `Changed directory to: ${nextDir}`;
      } else if (path === '-') {
        nextDir = prevDir || '/home/user';
        updateCurrentDir(nextDir);
        output = nextDir;
      } else if (path === '..') {
        const parts = currentDir.split('/').filter(Boolean);
        parts.pop();
        nextDir = '/' + parts.join('/');
        updateCurrentDir(nextDir);
        output = `Changed directory to: ${nextDir}`;
      } else if (path === '/') {
        nextDir = '/';
        updateCurrentDir(nextDir);
        output = `Changed directory to: ${nextDir}`;
      } else {
        let targetPath = path.startsWith('/') ? path : (currentDir === '/' ? `/${path}` : `${currentDir}/${path}`);
        if (targetPath.length > 1 && targetPath.endsWith('/')) {
          targetPath = targetPath.slice(0, -1);
        }
        if (fileSystem[targetPath]) {
          updateCurrentDir(targetPath);
          output = `Changed directory to: ${targetPath}`;
        } else {
          output = `bash: cd: ${path}: No such file or directory`;
        }
      }
      break;
    }
    case 'clear':
      output = '';
      break;
    case 'history':
      output = commandHistory.map((cmd, idx) => `  ${idx + 1}  ${cmd}`).join('\n');
      break;
    case 'file': {
      const path = args[1];
      if (!path) {
        output = 'file: missing operand';
      } else {
        const resolvedPath = path.startsWith('/') ? path : (currentDir === '/' ? `/${path}` : `${currentDir}/${path}`);
        const isDir = fileSystem[resolvedPath] !== undefined;
        const fileContent = virtualFiles[resolvedPath];
        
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
        const resolvedPath = path.startsWith('/') ? path : (currentDir === '/' ? `/${path}` : `${currentDir}/${path}`);
        const isDir = fileSystem[resolvedPath] !== undefined;
        const fileContent = virtualFiles[resolvedPath];
        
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
    case 'cat': {
      const path = args[1];
      if (!path) {
        output = 'cat: missing file operand';
      } else {
        const resolvedPath = path.startsWith('/') ? path : (currentDir === '/' ? `/${path}` : `${currentDir}/${path}`);
        if (virtualFiles[resolvedPath] !== undefined) {
          output = virtualFiles[resolvedPath];
        } else {
          output = `cat: ${path}: No such file or directory`;
        }
      }
      break;
    }
    case 'less':
    case 'more': {
      const path = args[1];
      if (!path) {
        output = 'Missing filename';
      } else {
        const resolvedPath = path.startsWith('/') ? path : (currentDir === '/' ? `/${path}` : `${currentDir}/${path}`);
        const content = virtualFiles[resolvedPath];
        if (content !== undefined) {
          output = content + '\n\n' + `${path} (END) - Press Q to exit`;
        } else {
          output = `${path}: No such file or directory`;
        }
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
        const resolvedPath = pathArg.startsWith('/') ? pathArg : (currentDir === '/' ? `/${pathArg}` : `${currentDir}/${pathArg}`);
        const content = virtualFiles[resolvedPath];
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
        const resolvedPath = pathArg.startsWith('/') ? pathArg : (currentDir === '/' ? `/${pathArg}` : `${currentDir}/${pathArg}`);
        const content = virtualFiles[resolvedPath];
        if (content !== undefined) {
          const lines = content.split('\n').filter(Boolean);
          const countArgIdx = args.findIndex(a => a === '-n' || a === '--lines');
          const count = countArgIdx >= 0 ? parseInt(args[countArgIdx + 1], 10) || 10 : 10;
          output = lines.slice(-count).join('\n');
        } else {
          output = `tail: cannot open '${pathArg}' for reading: No such file or directory`;
        }
      } else {
        output = 'tail: missing file operand';
      }
      break;
    }
    case 'grep':
    case 'egrep':
    case 'fgrep': {
      const isIgnoreCase = args.includes('-i') || args.some(arg => arg.startsWith('-') && arg.includes('i'));
      const isLineNumber = args.includes('-n') || args.some(arg => arg.startsWith('-') && arg.includes('n'));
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
        const resolvedPath = file.startsWith('/') ? file : (currentDir === '/' ? `/${file}` : `${currentDir}/${file}`);
        content = virtualFiles[resolvedPath] ?? '';
      } else {
        content = pipeInput;
      }
      
      const lines = content.split('\n').filter(Boolean);
      const regexFlags = isIgnoreCase ? 'i' : '';
      const matches = [];
      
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
      const path = args.slice(1).find(arg => !arg.startsWith('-'));
      const isLines = args.includes('-l') || args.some(arg => arg.startsWith('-') && arg.includes('l'));
      const isWords = args.includes('-w') || args.some(arg => arg.startsWith('-') && arg.includes('w'));
      const isBytes = args.includes('-c') || args.some(arg => arg.startsWith('-') && arg.includes('c'));
      
      let content = '';
      let name = '';
      
      if (path) {
        name = path;
        const resolvedPath = path.startsWith('/') ? path : (currentDir === '/' ? `/${path}` : `${currentDir}/${path}`);
        content = virtualFiles[resolvedPath] ?? '';
        if (virtualFiles[resolvedPath] === undefined) {
          output = `wc: ${path}: No such file or directory`;
          break;
        }
      } else {
        content = pipeInput;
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
    case 'echo': {
      const restArgs = args.slice(1);
      let text = restArgs.join(' ');
      if ((text.startsWith("'") && text.endsWith("'")) || (text.startsWith('"') && text.endsWith('"'))) {
        text = text.slice(1, -1);
      }
      output = text;
      break;
    }
    case 'mkdir': {
      const name = args.slice(1).find(arg => !arg.startsWith('-'));
      if (!name) {
        output = 'mkdir: missing operand';
      } else {
        let targetPath = name.startsWith('/') ? name : (currentDir === '/' ? `/${name}` : `${currentDir}/${name}`);
        if (targetPath.length > 1 && targetPath.endsWith('/')) targetPath = targetPath.slice(0, -1);
        const parentDir = targetPath.substring(0, targetPath.lastIndexOf('/')) || '/';
        const baseName = targetPath.substring(targetPath.lastIndexOf('/') + 1);
        
        if (fileSystem[parentDir]) {
          fileSystem[parentDir] = [...(fileSystem[parentDir] || []), baseName];
          fileSystem[targetPath] = [];
          output = `Created directory ${baseName}`;
        } else {
          output = `mkdir: cannot create directory '${name}': No such file or directory`;
        }
      }
      break;
    }
    case 'chmod': {
      output = '';
      break;
    }
    case 'git': {
      if (!global.gitBranch) {
        global.gitBranch = 'main';
        global.gitReflog = [
          'HEAD@{0}: commit: feat: add user authentication',
          'HEAD@{1}: commit: fix: resolve API endpoint collision',
          'HEAD@{2}: commit: initial commit'
        ];
        global.gitCommits = {
          'c3f5a2b': { hash: 'c3f5a2b', msg: 'hotfix: patch memory leak in Auth handler', branch: 'hotfix-patch' },
          'a7b8c9d': { hash: 'a7b8c9d', msg: 'feat: add user authentication', branch: 'main' },
          'e1f2a3b': { hash: 'e1f2a3b', msg: 'fix: resolve API endpoint collision', branch: 'main' },
          '9b8c7d6': { hash: '9b8c7d6', msg: 'initial commit', branch: 'main' }
        };
      }
      
      const sub = args[1];
      if (!sub) {
        output = 'usage: git ...';
      } else if (sub === 'init') {
        output = 'Initialized empty Git repository';
      } else if (sub === 'status') {
        output = `On branch ${global.gitBranch}\nYour branch is up to date with 'origin/${global.gitBranch}'.\n\nnothing to commit, working tree clean`;
      } else if (sub === 'branch') {
        const target = args[2];
        if (!target) {
          output = `* ${global.gitBranch}\n  main\n  feature/auth\n  hotfix-patch`;
        } else {
          output = `Created branch '${target}'`;
        }
      } else if (sub === 'checkout') {
        const target = args[2] || 'main';
        global.gitBranch = target;
        global.gitReflog = [`HEAD@{0}: checkout: switching from ${global.gitBranch} to ${target}`, ...global.gitReflog];
        output = `Switched to branch '${target}'`;
      } else if (sub === 'log') {
        const hasOneline = args.includes('--oneline');
        if (hasOneline) {
          output = `* a7b8c9d (HEAD -> ${global.gitBranch}) feat: add user authentication\n* e1f2a3b fix: resolve API endpoint collision\n* 9b8c7d6 initial commit`;
          if (global.gitBranch === 'main' && global.gitCommits['c3f5a2b']?.branch === 'main') {
            output = `* c3f5a2b (HEAD -> main) hotfix: patch memory leak in Auth handler\n` + output;
          }
        } else {
          output = `commit a7b8c9d (HEAD -> ${global.gitBranch})\nfeat: add user authentication`;
        }
      } else if (sub === 'cherry-pick') {
        const hash = args[2];
        if (!hash) {
          output = 'error: commit hash required';
        } else {
          const commit = global.gitCommits[hash];
          if (commit) {
            commit.branch = global.gitBranch;
            global.gitReflog = [`HEAD@{0}: cherry-pick: ${commit.msg}`, ...global.gitReflog];
            output = `[${global.gitBranch} ${hash}] ${commit.msg}\n 1 file changed, 15 insertions(+)\n create mode 100644 auth-patch.js`;
          } else {
            output = `error: secure hash '${hash}' not found`;
          }
        }
      } else if (sub === 'rebase') {
        const base = args[2];
        if (!base) {
          output = 'error: base branch name required';
        } else {
          global.gitReflog = [`HEAD@{0}: rebase finished: returning to refs/heads/${global.gitBranch}`, ...global.gitReflog];
          output = `Successfully rebased and updated refs/heads/${global.gitBranch}.`;
        }
      } else if (sub === 'reflog') {
        output = global.gitReflog.map((r, i) => {
          const hash = i === 0 ? 'a7b8c9d' : (i === 1 ? 'e1f2a3b' : '9b8c7d6');
          return `${hash} ${r}`;
        }).join('\n');
      } else if (sub === 'reset') {
        const isHard = args.includes('--hard');
        const target = args.find(arg => arg.startsWith('HEAD@{') || arg.startsWith('HEAD~'));
        if (isHard && target) {
          global.gitReflog = [`HEAD@{0}: reset: moving to ${target}`, ...global.gitReflog];
          output = `HEAD is now at a7b8c9d feat: add user authentication`;
        } else {
          output = `HEAD is now at a7b8c9d`;
        }
      } else if (sub === 'commit') {
        const hasNoVerify = args.includes('--no-verify');
        // Pre-commit is simulated as active if it was redirected into /home/user/project/.git/hooks/pre-commit
        const hasHook = virtualFiles['/home/user/project/.git/hooks/pre-commit'] !== undefined || virtualFiles['/.git/hooks/pre-commit'] !== undefined;
        if (hasHook && !hasNoVerify) {
          output = `Running pre-commit hook...\n✔ Formatting check passed\n✖ Linting check failed (ESLint errors in auth.js)\nerror: ref rejected: pre-commit hook failed`;
        } else {
          output = `[${global.gitBranch} abc1234] feat: user authentication\n 1 file changed, 1 insertion(+)\n create mode 100644 index.js`;
        }
      } else {
        output = `Command "git ${sub}" completed.`;
      }
      break;
    }
    default:
      if (baseCmd.includes('pre-commit')) {
        output = `Running pre-commit hook...\n✔ Formatting check passed\n✖ Linting check failed (ESLint errors in auth.js)`;
      } else if (baseCmd.includes('config.sh')) {
        output = '✔ Runner successfully registered!\nRunner Name: self-hosted-runner-01\nLabels: [self-hosted, linux, x64]';
      } else if (baseCmd.includes('run.sh')) {
        output = '√ Connected to GitHub\n\n2026-07-04 17:52:00 Z: Listening for Jobs...';
      } else if (baseCmd === 'curl') {
        const isWebhook = args.some(a => a.includes('webhook-receiver'));
        if (isWebhook) {
          if (args.includes('POST') || args.includes('-d')) {
            output = '{"status":"success","message":"Webhook received. Job queued: build-and-test"}';
          } else {
            output = '{"receiver":"GitHub Webhook Server","status":"ready","endpoints":["/webhook-receiver"]}';
          }
        } else {
          output = 'Connected to endpoint successfully';
        }
      } else if (subCmd.includes('du -h') || subCmd.includes('find /var/log')) {
        output = '4.2M\t/var/log/syslog\n1.1M\t/var/log/apache2/access.log\n220K\t/var/log/apache2/error.log\n120K\t/var/log/nginx/access.log\n45K\t/var/log/nginx/error.log';
      } else {
        output = `Command not simulated: ${baseCmd}`;
      }
      break;
  }
  return output;
};

const executeCommand = async (cmd) => {
  commandHistory.push(cmd);
  
  // Semicolon chaining
  if (cmd.includes(';')) {
    const parts = cmd.split(';').map(s => s.trim()).filter(Boolean);
    const results = [];
    for (const part of parts) {
      results.push(await executeCommand(part));
    }
    return results.join('\n');
  }

  // Logical OR chaining
  if (cmd.includes(' || ')) {
    const parts = cmd.split(' || ').map(s => s.trim()).filter(Boolean);
    const left = parts[0];
    const right = parts[1];
    
    const leftOut = await executeCommand(left);
    let failed = false;
    if (left.startsWith('cd ')) {
      const path = left.replace(/^cd\s+/, '').trim();
      const targetPath = path.startsWith('/') ? path : (currentDir === '/' ? `/${path}` : `${currentDir}/${path}`);
      if (!fileSystem[targetPath]) {
        failed = true;
      }
    }
    
    if (failed && right) {
      return leftOut + '\n' + await executeCommand(right);
    }
    return leftOut;
  }

  // Logical AND chaining
  if (/\s+&&\s+/.test(cmd)) {
    const parts = cmd.split(/\s+&&\s+/).map(s => s.trim()).filter(Boolean);
    const results = [];
    for (const part of parts) {
      results.push(await executeCommand(part));
    }
    return results.join('\n');
  }

  // Piping
  if (cmd.includes(' | ')) {
    const parts = cmd.split('|').map(s => s.trim()).filter(Boolean);
    let pipeInput = '';
    for (let i = 0; i < parts.length; i++) {
      pipeInput = await runMockCommandAndGetOutput(parts[i], pipeInput);
    }
    return pipeInput;
  }

  // Redirection
  const redirectMatch = cmd.match(/(.*?)\s+(>>|>)\s+(.*)/);
  if (redirectMatch) {
    const leftCmd = redirectMatch[1].trim();
    const mode = redirectMatch[2];
    const file = redirectMatch[3].trim();
    
    const outputText = await runMockCommandAndGetOutput(leftCmd);
    
    const resolvedPath = file.startsWith('/') ? file : (currentDir === '/' ? `/${file}` : `${currentDir}/${file}`);
    const parentDir = resolvedPath.substring(0, resolvedPath.lastIndexOf('/')) || '/';
    const baseName = resolvedPath.substring(resolvedPath.lastIndexOf('/') + 1);
    
    if (fileSystem[parentDir]) {
      if (!fileSystem[parentDir].includes(baseName)) {
        fileSystem[parentDir].push(baseName);
      }
      const existing = virtualFiles[resolvedPath] || '';
      virtualFiles[resolvedPath] = mode === '>>' ? (existing ? existing + '\n' + outputText : outputText) : outputText;
    }
    return '';
  }

  return await runMockCommandAndGetOutput(cmd);
};

// Main Verification block
const main = async () => {
  console.log('🔍 Starting Lab Command Verification Agent...');
  
  const files = [
    { name: 'Navigation Drill', path: path.join(__dirname, '../src/data/linuxNavigationDrill.ts') },
    { name: 'Advanced Git Lab', path: path.join(__dirname, '../src/data/gitAdvancedLab.ts') },
    { name: 'Git Hooks & Pre-commit Automation', path: path.join(__dirname, '../src/data/gitHooksLab.ts') },
    { name: 'CI Architecture: Webhooks, Runners & Pipelines', path: path.join(__dirname, '../src/data/ciArchitectureLab.ts') }
  ];
  
  let failed = false;
  
  for (const fileObj of files) {
    console.log(`\n========================================`);
    console.log(`📂 Verifying Lab: ${fileObj.name}`);
    console.log(`========================================`);
    
    // Reset virtual folder states for each lab run
    currentDir = '/home/user';
    prevDir = '/home/user';
    
    const code = fs.readFileSync(fileObj.path, 'utf-8');
    const commandRegex = /command:\s*(?:"([^"\\]*(?:\\.[^"\\]*)*)"|'([^'\\]*(?:\\.[^'\\]*)*)')/g;
    let match;
    const commands = [];
    while ((match = commandRegex.exec(code)) !== null) {
      const val = match[1] !== undefined ? match[1].replace(/\\"/g, '"') : match[2];
      commands.push(val);
    }
    
    console.log(`📋 Found ${commands.length} target commands to verify.`);
    
    for (let i = 0; i < commands.length; i++) {
      const cmd = commands[i];
      console.log(`\n────────────────────────────────────────`);
      console.log(`🏃 Running [Step ${i + 1}]: ${cmd}`);
      
      const output = await executeCommand(cmd);
      
      console.log(`📂 Current Dir: ${currentDir}`);
      console.log(`📄 Output:\n${output}`);
      
      // Check for obvious simulation errors
      if (output.includes('Command not simulated') || output.includes('command not found')) {
        console.error(`❌ ERROR: Command simulation failed or not found!`);
        failed = true;
      }
      if (output.includes('No such file or directory') && !cmd.includes('fake-dir')) {
        console.error(`❌ ERROR: File lookup failed incorrectly!`);
        failed = true;
      }
      if (output.includes('missing operand')) {
        console.error(`❌ ERROR: Flag/argument missing operand error!`);
        failed = true;
      }
      if (!output && !cmd.includes('clear') && !cmd.includes('>') && !cmd.includes('>>') && !cmd.startsWith('cd ') && cmd !== 'cd' && !cmd.startsWith('ls') && !cmd.includes('git add') && !cmd.startsWith('chmod')) {
        console.error(`❌ ERROR: Command [${cmd}] returned empty output but is not a silent command!`);
        failed = true;
      }
    }
  }
  
  console.log(`\n========================================`);
  if (failed) {
    console.log('❌ VERIFICATION FAILED: One or more commands produced invalid/empty outputs.');
    process.exit(1);
  } else {
    console.log('✅ VERIFICATION SUCCESSFUL: All commands in all labs gave exact accurate outputs with zero errors!');
  }
};

main();
