import { ContainerState, ImageState, VolumeState, NetworkState, ComposeService } from '../types/dockerQuest';

export interface SimulatorState {
  containers: ContainerState[];
  images: ImageState[];
  volumes: VolumeState[];
  networks: NetworkState[];
  composeServices: ComposeService[];
}

export const INITIAL_SIMULATOR_STATE: SimulatorState = {
  containers: [],
  images: [
    {
      id: 'sha256:a1b2c3d4e5f6',
      repository: 'nginx',
      tag: 'latest',
      sizeMb: 142,
      layers: ['Layer 1/3 (Debian Base)', 'Layer 2/3 (Nginx Binary)', 'Layer 3/3 (Default Config)'],
      created: '2 days ago'
    },
    {
      id: 'sha256:9f8e7d6c5b4a',
      repository: 'redis',
      tag: 'alpine',
      sizeMb: 32,
      layers: ['Layer 1/2 (Alpine Linux)', 'Layer 2/2 (Redis Server)'],
      created: '5 days ago'
    },
    {
      id: 'sha256:7a8b9c0d1e2f',
      repository: 'postgres',
      tag: '15',
      sizeMb: 379,
      layers: ['Layer 1/4 (Debian Base)', 'Layer 2/4 (PostgreSQL Core)', 'Layer 3/4 (PG Utilities)', 'Layer 4/4 (Default Database)'],
      created: '1 week ago'
    }
  ],
  volumes: [],
  networks: [
    {
      id: 'net-bridge-0',
      name: 'bridge',
      driver: 'bridge',
      containersAttached: []
    },
    {
      id: 'net-host-0',
      name: 'host',
      driver: 'host',
      containersAttached: []
    },
    {
      id: 'net-none-0',
      name: 'none',
      driver: 'none',
      containersAttached: []
    }
  ],
  composeServices: []
};

export interface CommandResult {
  output: string;
  type: 'output' | 'error' | 'system';
  updatedState: SimulatorState;
  executedCommand: string;
}

export function executeDockerCommand(commandStr: string, currentState: SimulatorState): CommandResult {
  const trimmed = commandStr.trim();
  const newState: SimulatorState = JSON.parse(JSON.stringify(currentState));

  if (!trimmed) {
    return {
      output: '',
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  const parts = trimmed.split(/\s+/);
  const mainCmd = parts[0].toLowerCase();

  if (mainCmd === 'clear') {
    return {
      output: '[[CLEAR]]',
      type: 'system',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  if (mainCmd !== 'docker') {
    return {
      output: `zsh: command not found: ${mainCmd}. Did you mean 'docker'?`,
      type: 'error',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  const subCmd = parts[1] ? parts[1].toLowerCase() : '';

  // 1. docker --version / docker version
  if (subCmd === '--version' || subCmd === 'version' || subCmd === '-v') {
    return {
      output: 'Docker version 26.1.0, build 9b9308f (Docker Quest Engine v2.5 Cyberpunk Edition)',
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // 2. docker ps
  if (subCmd === 'ps') {
    const showAll = trimmed.includes('-a') || trimmed.includes('--all');
    let filtered = newState.containers;
    if (!showAll) {
      filtered = filtered.filter(c => c.status === 'running');
    }

    if (filtered.length === 0) {
      return {
        output: 'CONTAINER ID   IMAGE     COMMAND   CREATED   STATUS    PORTS     NAMES\n(No active containers found)',
        type: 'output',
        updatedState: newState,
        executedCommand: commandStr
      };
    }

    let table = 'CONTAINER ID   IMAGE          COMMAND                  CREATED         STATUS         PORTS                  NAMES\n';
    filtered.forEach(c => {
      const idShort = c.id.substring(0, 12);
      const img = c.image.padEnd(14, ' ');
      const statusStr = (c.status === 'running' ? 'Up 5 minutes' : 'Exited (0) 2 min ago').padEnd(14, ' ');
      const portsStr = (c.ports ? c.ports.join(', ') : '-').padEnd(22, ' ');
      table += `${idShort}   ${img} "docker-entrypoint.s…"   5 minutes ago   ${statusStr} ${portsStr} ${c.name}\n`;
    });

    return {
      output: table.trimEnd(),
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // 3. docker run
  if (subCmd === 'run') {
    const isDetached = trimmed.includes('-d') || trimmed.includes('--detach');
    const nameMatch = trimmed.match(/--name\s+([^\s]+)/);
    const containerName = nameMatch ? nameMatch[1] : `cyber-pod-${Math.floor(Math.random() * 8999 + 1000)}`;

    const portMatch = trimmed.match(/-p\s+([^\s]+)/);
    const ports = portMatch ? [portMatch[1]] : undefined;

    const netMatch = trimmed.match(/--net(?:work)?\s+([^\s]+)/);
    const networkName = netMatch ? netMatch[1] : 'bridge';

    const memoryMatch = trimmed.match(/--memory\s+([^\s]+)/);
    const memoryLimit = memoryMatch ? memoryMatch[1] : undefined;

    const volumeMatch = trimmed.match(/-v\s+([^\s]+)/);
    const volumes = volumeMatch ? [volumeMatch[1]] : undefined;

    // Find image parameter
    let imageArg = 'nginx:latest';
    for (let i = 2; i < parts.length; i++) {
      if (!parts[i].startsWith('-') && (i === 2 || !parts[i - 1].startsWith('-'))) {
        if (parts[i - 1] !== '--name' && parts[i - 1] !== '-p' && parts[i - 1] !== '--net' && parts[i - 1] !== '-v') {
          imageArg = parts[i];
          break;
        }
      }
    }

    const containerId = `c${Math.random().toString(16).substring(2, 14)}`;
    const newContainer: ContainerState = {
      id: containerId,
      name: containerName,
      image: imageArg,
      status: 'running',
      ports,
      networks: [networkName],
      volumes,
      uptime: '1 sec',
      memoryUsageMb: memoryLimit ? 128 : 256,
      cpuPercent: 1.2
    };

    // Ensure container name is unique (replace if existing)
    const existingIdx = newState.containers.findIndex(c => c.name === containerName);
    if (existingIdx !== -1) {
      newState.containers[existingIdx] = newContainer;
    } else {
      newState.containers.push(newContainer);
    }

    // Attach to network
    const netObj = newState.networks.find(n => n.name === networkName);
    if (netObj && !netObj.containersAttached.includes(containerName)) {
      netObj.containersAttached.push(containerName);
    }

    let outMsg = `Unable to find image '${imageArg}' locally...\n`;
    outMsg += `Pulling from library/${imageArg}\n`;
    outMsg += `Digest: sha256:${Math.random().toString(16).substring(2, 32)}\n`;
    outMsg += `Status: Downloaded newer image for ${imageArg}\n`;
    outMsg += `\n[CONTAINER SPAWNED] ${containerId}\nPod '${containerName}' is now active on grid on network [${networkName}].`;
    if (ports) outMsg += ` Exposing ports: ${ports.join(', ')}.`;
    if (memoryLimit) outMsg += ` Memory limit applied: ${memoryLimit}.`;

    return {
      output: isDetached ? containerId : outMsg,
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // 4. docker stop
  if (subCmd === 'stop') {
    const targetName = parts[2];
    if (!targetName) {
      return {
        output: 'Error: "docker stop" requires at least 1 argument.\nUsage: docker stop CONTAINER [CONTAINER...]',
        type: 'error',
        updatedState: newState,
        executedCommand: commandStr
      };
    }

    const found = newState.containers.find(c => c.name === targetName || c.id.startsWith(targetName));
    if (!found) {
      return {
        output: `Error response from daemon: No such container: ${targetName}`,
        type: 'error',
        updatedState: newState,
        executedCommand: commandStr
      };
    }

    found.status = 'stopped';
    return {
      output: `${targetName}\n[CONTAINER SHUTDOWN] Pod '${targetName}' gracefully terminated.`,
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // 5. docker start / restart
  if (subCmd === 'start' || subCmd === 'restart') {
    const targetName = parts[2];
    const found = newState.containers.find(c => c.name === targetName || c.id.startsWith(targetName));
    if (!found) {
      return {
        output: `Error response from daemon: No such container: ${targetName}`,
        type: 'error',
        updatedState: newState,
        executedCommand: commandStr
      };
    }

    found.status = 'running';
    return {
      output: `${targetName}\n[CONTAINER REBOOT] Pod '${targetName}' is back online.`,
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // 6. docker exec
  if (subCmd === 'exec') {
    const targetName = parts.find(p => !p.startsWith('-') && p !== 'docker' && p !== 'exec') || 'web-port';
    return {
      output: `root@${targetName.substring(0, 12)}:/# uname -a\nLinux ${targetName} 6.5.0-35-generic #35-Ubuntu SMP PREEMPT_DYNAMIC x86_64 GNU/Linux\nroot@${targetName.substring(0, 12)}:/# cat /etc/os-release\nNAME="Alpine Linux"\nVERSION_ID=3.19.1\nPRETTY_NAME="Alpine Linux v3.19"\n\n[SUCCESS] Connected to container shell. Type 'exit' to disconnect.`,
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // 7. docker images / rmi / pull
  if (subCmd === 'images') {
    let out = 'REPOSITORY   TAG       IMAGE ID       CREATED        SIZE\n';
    newState.images.forEach(img => {
      out += `${img.repository.padEnd(12, ' ')} ${img.tag.padEnd(9, ' ')} ${img.id.substring(7, 19)}   ${img.created.padEnd(14, ' ')} ${img.sizeMb}MB\n`;
    });
    return {
      output: out.trimEnd(),
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  if (subCmd === 'pull') {
    const imgName = parts[2] || 'redis:alpine';
    const newImg: ImageState = {
      id: `sha256:${Math.random().toString(16).substring(2, 14)}`,
      repository: imgName.split(':')[0],
      tag: imgName.split(':')[1] || 'latest',
      sizeMb: 54,
      layers: ['Layer 1/2 (Base Image)', 'Layer 2/2 (Application Binary)'],
      created: 'Just now'
    };
    newState.images.push(newImg);
    return {
      output: `Using default tag: latest\nlatest: Pulling from library/${imgName}\n8a4073e04746: Pull complete\nDigest: sha256:7f08df9c8a\nStatus: Downloaded newer image for ${imgName}`,
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // 8. docker build
  if (subCmd === 'build') {
    const tagMatch = trimmed.match(/-t\s+([^\s]+)/);
    const tagName = tagMatch ? tagMatch[1] : 'custom-app:latest';

    const newImg: ImageState = {
      id: `sha256:${Math.random().toString(16).substring(2, 14)}`,
      repository: tagName.split(':')[0],
      tag: tagName.split(':')[1] || 'latest',
      sizeMb: 118,
      layers: [
        'Step 1/6 : FROM node:18-alpine',
        'Step 2/6 : WORKDIR /app',
        'Step 3/6 : COPY package*.json ./',
        'Step 4/6 : RUN npm install --production',
        'Step 5/6 : COPY . .',
        'Step 6/6 : CMD ["node", "server.js"]'
      ],
      created: 'Just now'
    };

    newState.images.push(newImg);

    const log = `[+] Building 4.2s (7/7) FINISHED\n => [internal] load build definition from Dockerfile\n => [1/4] FROM docker.io/library/node:18-alpine\n => [2/4] WORKDIR /app\n => [3/4] COPY package*.json ./\n => [4/4] RUN npm install --production\n => exporting to image\n => => naming to docker.io/library/${tagName}\n\n[SUCCESS] Image '${tagName}' assembled successfully!`;
    return {
      output: log,
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // 9. docker volume
  if (subCmd === 'volume') {
    const action = parts[2] ? parts[2].toLowerCase() : 'ls';
    if (action === 'create') {
      const volName = parts[3] || 'db-data';
      newState.volumes.push({
        name: volName,
        driver: 'local',
        scope: 'local',
        sizeMb: 512,
        dataCount: 14200
      });
      return {
        output: `${volName}\n[SUBTERRANEAN VAULT CREATED] Volume '${volName}' secured in persistent storage chamber.`,
        type: 'output',
        updatedState: newState,
        executedCommand: commandStr
      };
    }

    let out = 'DRIVER    VOLUME NAME\n';
    newState.volumes.forEach(v => {
      out += `${v.driver.padEnd(9, ' ')} ${v.name}\n`;
    });
    return {
      output: newState.volumes.length ? out.trimEnd() : 'DRIVER    VOLUME NAME\n(No volumes found)',
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // 10. docker network
  if (subCmd === 'network') {
    const action = parts[2] ? parts[2].toLowerCase() : 'ls';
    if (action === 'create') {
      const netName = parts[3] || 'cloud-net';
      newState.networks.push({
        id: `net-${Math.random().toString(16).substring(2, 10)}`,
        name: netName,
        driver: 'bridge',
        containersAttached: []
      });
      return {
        output: `net-${Math.random().toString(16).substring(2, 10)}\n[LASER HIGHWAY CREATED] Bridge network '${netName}' online. Containers attached to this network communicate via container name.`,
        type: 'output',
        updatedState: newState,
        executedCommand: commandStr
      };
    }

    let out = 'NETWORK ID     NAME        DRIVER    SCOPE\n';
    newState.networks.forEach(n => {
      out += `${n.id.substring(0, 12)}   ${n.name.padEnd(11, ' ')} ${n.driver.padEnd(9, ' ')} local\n`;
    });
    return {
      output: out.trimEnd(),
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // 11. docker compose
  if (subCmd === 'compose') {
    const action = parts[2] ? parts[2].toLowerCase() : 'up';

    if (action === 'up') {
      const services: ComposeService[] = [
        { name: 'frontend', image: 'nginx:alpine', ports: ['80:80'], status: 'running' },
        { name: 'backend-api', image: 'node:18-alpine', ports: ['5000:5000'], status: 'running' },
        { name: 'postgres-db', image: 'postgres:15', volumes: ['db-data:/var/lib/postgresql/data'], status: 'running' },
        { name: 'redis-cache', image: 'redis:alpine', status: 'running' }
      ];
      newState.composeServices = services;

      // Add compose containers to container state list
      services.forEach(s => {
        if (!newState.containers.some(c => c.name === s.name)) {
          newState.containers.push({
            id: `c_${s.name}_${Math.random().toString(16).substring(2, 8)}`,
            name: s.name,
            image: s.image,
            status: 'running',
            ports: s.ports,
            networks: ['docker-compose-default']
          });
        }
      });

      const out = `[+] Building 0.0s (0/0)\n[+] Running 4/4\n ✔ Network docker-compose-default   Created                               0.1s\n ✔ Container postgres-db             Started                               0.4s\n ✔ Container redis-cache             Started                               0.3s\n ✔ Container backend-api             Started                               0.6s\n ✔ Container frontend                Started                               0.8s\n\n[DOCKER COMPOSE CITY EXPANSION COMPLETE] 4 microservice towers online.`;
      return {
        output: out,
        type: 'output',
        updatedState: newState,
        executedCommand: commandStr
      };
    }

    if (action === 'ps') {
      let out = 'NAME                IMAGE           COMMAND                  SERVICE             CREATED         STATUS         PORTS\n';
      newState.composeServices.forEach(s => {
        out += `${s.name.padEnd(19, ' ')} ${s.image.padEnd(15, ' ')} "docker-entrypoint.s…"   ${s.name.padEnd(19, ' ')} 2 minutes ago   Up 2 minutes   ${s.ports ? s.ports.join(', ') : '-'}\n`;
      });
      return {
        output: newState.composeServices.length ? out.trimEnd() : 'NAME  IMAGE  COMMAND  SERVICE  STATUS  PORTS\n(No compose services active)',
        type: 'output',
        updatedState: newState,
        executedCommand: commandStr
      };
    }
  }

  // 12. docker logs
  if (subCmd === 'logs') {
    const target = parts[2] || 'web-port';
    return {
      output: `2026-07-21 18:00:01 [info] Starting NGINX master process v1.25.3\n2026-07-21 18:00:01 [info] 4 worker threads initialized\n2026-07-21 18:00:05 [GET] /api/v1/health 200 OK 4ms\n2026-07-21 18:01:22 [GET] /api/v1/users 200 OK 12ms\n2026-07-21 18:02:14 [info] HealthCheck status: GREEN (CPU: 0.8%, RAM: 24MB)`,
      type: 'output',
      updatedState: newState,
      executedCommand: commandStr
    };
  }

  // Generic fallback response for unrecognized subcommands
  return {
    output: `docker: '${subCmd}' is not a valid docker command.\nSee 'docker --help' for available CLI flags.`,
    type: 'error',
    updatedState: newState,
    executedCommand: commandStr
  };
}
