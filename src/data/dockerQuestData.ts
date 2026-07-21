import { WorldDistrict, CosmeticItem, PlayerStats } from '../types/dockerQuest';

export const INITIAL_PLAYER_STATS: PlayerStats = {
  rank: 'Intern',
  xp: 0,
  nextRankXp: 500,
  cloudCredits: 250,
  districtsUnlocked: 1,
  incidentsCompleted: 0,
  bossesDefeated: 0,
  activeWhaleSkin: 'Cyber Neon Whale',
  activeTerminalTheme: 'matrix-neon',
  equippedCosmetics: ['whale-neon', 'theme-matrix'],
  commandHistoryCount: 0,
};

export const COSMETICS_CATALOG: CosmeticItem[] = [
  {
    id: 'whale-neon',
    name: 'Cyber Neon Whale',
    type: 'whale_skin',
    description: 'A glowing cyan cyberpunk Docker whale companion with floating holographic particle trails.',
    icon: '🐳',
    costCredits: 0,
    unlocked: true,
    equipped: true
  },
  {
    id: 'whale-gold',
    name: 'Legendary Golden Whale',
    type: 'whale_skin',
    description: 'Forged from pure solar data crystals. Awarded to top DevOps architects.',
    icon: '🐋',
    costCredits: 1000,
    unlocked: false
  },
  {
    id: 'whale-mecha',
    name: 'Mecha-Armor Whale',
    type: 'whale_skin',
    description: 'Armored titanium cyber-whale equipped with automated container repair blasters.',
    icon: '⚙️',
    costCredits: 1500,
    unlocked: false
  },
  {
    id: 'theme-matrix',
    name: 'Matrix Cyber Neon',
    type: 'terminal_theme',
    description: 'Deep obsidian terminal background with glowing neon cyan text and magenta highlights.',
    icon: '💻',
    costCredits: 0,
    unlocked: true,
    equipped: true
  },
  {
    id: 'theme-synthwave',
    name: 'Synthwave Sunset',
    type: 'terminal_theme',
    description: 'Retro 80s pink, magenta, and deep purple gradient aesthetic.',
    icon: '🌆',
    costCredits: 800,
    unlocked: false
  },
  {
    id: 'theme-solarized',
    name: 'Solarized Dark Cyber',
    type: 'terminal_theme',
    description: 'Ultra high-contrast dark theme engineered for long late-night production debugging.',
    icon: '⚡',
    costCredits: 600,
    unlocked: false
  }
];

export const INITIAL_WORLDS: WorldDistrict[] = [
  {
    id: 'world-1',
    worldNumber: 1,
    name: 'District 1: The Broken Computer',
    subtitle: 'Dependency Hell & The Birth of Containers',
    iconName: 'Laptop',
    description: 'The Cloud Provider hospital system is collapsing! Node.js version 14 works on Machine A, Python 3.8 breaks on Machine B, and C++ libraries are missing everywhere. Experience dependency hell and discover why Docker exists.',
    conceptMetaphor: 'A messy workshop where tools are constantly breaking and conflicting.',
    requiredRank: 'Intern',
    colorTheme: 'from-amber-500 to-red-600',
    isUnlocked: true,
    isCompleted: false,
    incidents: [
      {
        id: 'inc-101',
        districtId: 'world-1',
        incidentNumber: 1,
        title: 'Production Incident #1: Dependency Hell',
        subtitle: 'Emergency Hospital Dispatch Failing',
        briefing: 'Dispatch server #9 has failed because Python 2.7 and Python 3.11 are conflicting on the host operating system.',
        problemStatement: 'Run a system diagnostics query to identify host environmental breakdown.',
        visualMetaphor: 'Host server sparking with conflicting blue and red electricity.',
        objectives: [
          { id: 'obj-1', description: 'Check running system environment using "docker --version"', completed: false },
          { id: 'obj-2', description: 'Inspect available system containers using "docker ps -a"', completed: false }
        ],
        hintTree: [
          'Type "docker --version" to verify your Docker engine status.',
          'Type "docker ps -a" to view all containers, active or stopped.'
        ],
        solutionCommandHelp: 'Try running: docker --version && docker ps -a',
        rewardXp: 150,
        rewardCredits: 100,
        isUnlocked: true,
        isCompleted: false
      },
      {
        id: 'inc-102',
        districtId: 'world-1',
        incidentNumber: 2,
        title: 'Production Incident #2: The Missing Library',
        subtitle: 'Airline Baggage Routing Crashed',
        briefing: 'A baggage routing application crashed because a specific Linux C++ library (libssl.so.1.1) is missing on host B.',
        problemStatement: 'Inspect why bare-metal deployment fails while containerized images carry all required libraries inside.',
        visualMetaphor: 'Robot lugging heavy loose parts vs a sleek self-contained package.',
        objectives: [
          { id: 'obj-3', description: 'Run test diagnostic container using "docker run hello-world"', completed: false }
        ],
        hintTree: [
          'Run your very first isolated test container with "docker run hello-world".'
        ],
        solutionCommandHelp: 'docker run hello-world',
        rewardXp: 200,
        rewardCredits: 150,
        isUnlocked: false,
        isCompleted: false
      }
    ]
  },
  {
    id: 'world-2',
    worldNumber: 2,
    name: 'District 2: The Shipping Port',
    subtitle: 'The Standard Container Metaphor',
    iconName: 'Ship',
    description: 'Welcome to Neo-Hong Kong Cyber Port. Before standard containers, cargo ships took days to manually load mismatched crates. Standardized shipping containers revolutionized physical trade—and Docker does the same for software.',
    conceptMetaphor: 'Giant automated cranes loading uniform steel containers onto cyber cargo ships.',
    requiredRank: 'Intern',
    colorTheme: 'from-blue-500 to-cyan-600',
    isUnlocked: false,
    isCompleted: false,
    incidents: [
      {
        id: 'inc-201',
        districtId: 'world-2',
        incidentNumber: 3,
        title: 'Production Incident #3: Standardized Cargo',
        subtitle: 'Package App into Transport Pod',
        briefing: 'The port manager needs a standardized web server container deployed immediately to handle global shipping traffic.',
        problemStatement: 'Launch an official NGINX web server container pod named "web-port".',
        visualMetaphor: 'A neon blue shipping crate locking into the harbor bay.',
        objectives: [
          { id: 'obj-4', description: 'Pull and run Nginx with "docker run -d --name web-port nginx"', completed: false }
        ],
        hintTree: [
          'Use the -d flag to run in detached background mode.',
          'Use --name web-port to give your container pod a memorable identifier.'
        ],
        solutionCommandHelp: 'docker run -d --name web-port nginx',
        rewardXp: 250,
        rewardCredits: 200,
        isUnlocked: false,
        isCompleted: false
      }
    ]
  },
  {
    id: 'world-3',
    worldNumber: 3,
    name: 'District 3: First Container Operations',
    subtitle: 'Lifecycle: Run, Stop, Restart, Remove & Inspect',
    iconName: 'Play',
    description: 'Learn the lifecycle of a Container. Spawn, inspect, pause, enter inside via interactive shell, and safely terminate container pods without affecting the host city.',
    conceptMetaphor: 'Remote controlling cyber-robots on the city power grid.',
    requiredRank: 'Junior Engineer',
    colorTheme: 'from-emerald-500 to-teal-600',
    isUnlocked: false,
    isCompleted: false,
    incidents: [
      {
        id: 'inc-301',
        districtId: 'world-3',
        incidentNumber: 4,
        title: 'Production Incident #4: Overheating Pod',
        subtitle: 'Stop & Restart Unresponsive Container',
        briefing: 'Web pod "web-port" has experienced a high CPU spike. Safely inspect, stop, and restart it.',
        problemStatement: 'Check running status, stop "web-port", and then start it again.',
        visualMetaphor: 'Robot cooling fans turning off and rebooting back online.',
        objectives: [
          { id: 'obj-5', description: 'Stop container using "docker stop web-port"', completed: false },
          { id: 'obj-6', description: 'Restart container using "docker start web-port"', completed: false }
        ],
        hintTree: [
          'Type "docker stop web-port" to gracefully shut down the container.',
          'Type "docker start web-port" to bring it back to active state.'
        ],
        solutionCommandHelp: 'docker stop web-port && docker start web-port',
        rewardXp: 300,
        rewardCredits: 250,
        isUnlocked: false,
        isCompleted: false
      },
      {
        id: 'inc-302',
        districtId: 'world-3',
        incidentNumber: 5,
        title: 'Production Incident #5: Inside the Matrix',
        subtitle: 'Execute Interactive Terminal Inside Container',
        briefing: 'Security division needs an inside inspection of container "web-port" to read its internal Linux environment.',
        problemStatement: 'Execute an interactive bash/sh session inside container "web-port".',
        visualMetaphor: 'Holographic camera zooming inside the container core.',
        objectives: [
          { id: 'obj-7', description: 'Run exec command using "docker exec -it web-port sh"', completed: false }
        ],
        hintTree: [
          'Use "docker exec -it <container_name> <command>" to enter interactive shell.'
        ],
        solutionCommandHelp: 'docker exec -it web-port sh',
        rewardXp: 350,
        rewardCredits: 300,
        isUnlocked: false,
        isCompleted: false
      }
    ]
  },
  {
    id: 'world-4',
    worldNumber: 4,
    name: 'District 4: Image Vaults',
    subtitle: 'Blueprints vs Active Robots',
    iconName: 'Box',
    description: 'Understand the difference between a Docker Image (an immutable blueprint stored in a vault) and a Container (an active instance created from that blueprint). Destroy 10 containers—the blueprint image remains untouched!',
    conceptMetaphor: 'Architectural blueprint vault creating endless identical worker bots.',
    requiredRank: 'Junior Engineer',
    colorTheme: 'from-purple-500 to-indigo-600',
    isUnlocked: false,
    isCompleted: false,
    incidents: [
      {
        id: 'inc-401',
        districtId: 'world-4',
        incidentNumber: 6,
        title: 'Production Incident #6: Blueprint Replication',
        subtitle: 'Pull Images & Spawn Multiple Instances',
        briefing: 'Bank database backup requires pulling the official Redis image and launching 2 separate container pods: "cache-1" and "cache-2".',
        problemStatement: 'Pull redis image and launch cache-1 and cache-2 from the single blueprint image.',
        visualMetaphor: 'Vault projector scanning blueprint and spawning twin robotic cache stations.',
        objectives: [
          { id: 'obj-8', description: 'Pull image using "docker pull redis:alpine"', completed: false },
          { id: 'obj-9', description: 'Run container "cache-1" using "docker run -d --name cache-1 redis:alpine"', completed: false },
          { id: 'obj-10', description: 'Run container "cache-2" using "docker run -d --name cache-2 redis:alpine"', completed: false }
        ],
        hintTree: [
          'Pull image: docker pull redis:alpine',
          'Run first pod: docker run -d --name cache-1 redis:alpine',
          'Run second pod: docker run -d --name cache-2 redis:alpine'
        ],
        solutionCommandHelp: 'docker pull redis:alpine && docker run -d --name cache-1 redis:alpine && docker run -d --name cache-2 redis:alpine',
        rewardXp: 400,
        rewardCredits: 350,
        isUnlocked: false,
        isCompleted: false
      }
    ]
  },
  {
    id: 'world-5',
    worldNumber: 5,
    name: 'District 5: Dockerfile Factory',
    subtitle: 'Automated Assembly Line & Layer Cache',
    iconName: 'Factory',
    description: 'Every Dockerfile instruction becomes an automated machine on a high-speed factory floor: FROM sets base layer, RUN installs packages, COPY transfers files, WORKDIR sets execution floor, EXPOSE opens security doors, CMD launches app.',
    conceptMetaphor: 'Multi-tiered robotic assembly line stacking laser-welded floors.',
    requiredRank: 'DevOps Engineer',
    colorTheme: 'from-violet-600 to-fuchsia-600',
    isUnlocked: false,
    isCompleted: false,
    incidents: [
      {
        id: 'inc-501',
        districtId: 'world-5',
        incidentNumber: 7,
        title: 'Production Incident #7: Building Custom Image',
        subtitle: 'Assemble Microservice Image with Dockerfile',
        briefing: 'The Cloud Finance service needs a custom Node.js application image compiled with exact instructions.',
        problemStatement: 'Build custom image "finance-api:v1" using Docker build.',
        visualMetaphor: 'Robot arms assembling layer 1 (FROM node), layer 2 (WORKDIR), layer 3 (COPY), layer 4 (RUN npm install).',
        objectives: [
          { id: 'obj-11', description: 'Build image with tag using "docker build -t finance-api:v1 ."', completed: false }
        ],
        hintTree: [
          'Run "docker build -t finance-api:v1 ." to compile current directory Dockerfile into image.'
        ],
        solutionCommandHelp: 'docker build -t finance-api:v1 .',
        rewardXp: 450,
        rewardCredits: 400,
        isUnlocked: false,
        isCompleted: false
      }
    ]
  },
  {
    id: 'world-6',
    worldNumber: 6,
    name: 'District 6: Volume Underground Vaults',
    subtitle: 'Data Persistence & Bind Mounts',
    iconName: 'Database',
    description: 'Containers are ephemeral—when deleted, internal memory vanishes! Discover how Docker Volumes act as indestructible underground storage vaults and Bind Mounts act as cables bridging local host files to live containers.',
    conceptMetaphor: 'Glowing subterranean vault elevator keeping data crystals safe even if surface pods explode.',
    requiredRank: 'DevOps Engineer',
    colorTheme: 'from-amber-600 to-yellow-500',
    isUnlocked: false,
    isCompleted: false,
    incidents: [
      {
        id: 'inc-601',
        districtId: 'world-6',
        incidentNumber: 8,
        title: 'Production Incident #8: Data Loss Catastrophe',
        subtitle: 'Create Volume Vault for Postgres DB',
        briefing: 'PostgreSQL database container crashed and lost patient medical records because data was stored in volatile container memory!',
        problemStatement: 'Create a persistent Docker volume "db-data" and attach it to postgres container "db-pod".',
        visualMetaphor: 'Data crystal dropping into secure underground vault slot.',
        objectives: [
          { id: 'obj-12', description: 'Create volume using "docker volume create db-data"', completed: false },
          { id: 'obj-13', description: 'Run postgres with volume using "docker run -d --name db-pod -v db-data:/var/lib/postgresql/data postgres:15"', completed: false }
        ],
        hintTree: [
          'Create volume: docker volume create db-data',
          'Mount volume: docker run -d --name db-pod -v db-data:/var/lib/postgresql/data postgres:15'
        ],
        solutionCommandHelp: 'docker volume create db-data && docker run -d --name db-pod -v db-data:/var/lib/postgresql/data postgres:15',
        rewardXp: 500,
        rewardCredits: 450,
        bossBattle: {
          id: 'boss-volume',
          name: 'Volume Destroyer',
          title: 'BOSS: Volume Destroyer',
          description: 'A giant corrupted data serpent attempting to wipe ephemeral container storage!',
          maxHp: 100,
          currentHp: 100,
          avatar: '🐍',
          attackPattern: 'Wipes unmounted container storage every 10 seconds.',
          weaknessHint: 'Attack by mounting a persistent Docker volume to safeguard database data!',
          requiredCommands: ['docker volume create db-data', 'docker run -d --name db-pod -v db-data:/var/lib/postgresql/data postgres:15'],
          rewardXp: 600,
          rewardCredits: 500,
          rewardCosmeticId: 'theme-synthwave'
        },
        isUnlocked: false,
        isCompleted: false
      }
    ]
  },
  {
    id: 'world-7',
    worldNumber: 7,
    name: 'District 7: Glowing Highways (Networking)',
    subtitle: 'Bridges, Ports & Inter-Container DNS',
    iconName: 'Network',
    description: 'Containers live in isolated networks. Build custom bridge highways, bind host port 8080 to container port 80, and leverage embedded DNS resolution so services talk by container name instead of IP addresses.',
    conceptMetaphor: 'Glowing cyan laser bridges illuminating between skyscraper server towers.',
    requiredRank: 'Senior Engineer',
    colorTheme: 'from-cyan-500 to-blue-600',
    isUnlocked: false,
    isCompleted: false,
    incidents: [
      {
        id: 'inc-701',
        districtId: 'world-7',
        incidentNumber: 9,
        title: 'Production Incident #9: Island Containers',
        subtitle: 'Create Custom Network Bridge & Connect Apps',
        briefing: 'Frontend container cannot reach API container because they are on default separate networks.',
        problemStatement: 'Create network "cloud-net", launch "api-service", and connect web frontend.',
        visualMetaphor: 'Laser highway snapping into place between two neon towers.',
        objectives: [
          { id: 'obj-14', description: 'Create bridge network using "docker network create cloud-net"', completed: false },
          { id: 'obj-15', description: 'Run app on network using "docker run -d --name api-service --net cloud-net -p 8080:80 nginx"', completed: false }
        ],
        hintTree: [
          'Create network: docker network create cloud-net',
          'Attach container to network with -p port mapping: docker run -d --name api-service --net cloud-net -p 8080:80 nginx'
        ],
        solutionCommandHelp: 'docker network create cloud-net && docker run -d --name api-service --net cloud-net -p 8080:80 nginx',
        rewardXp: 550,
        rewardCredits: 500,
        bossBattle: {
          id: 'boss-hydra',
          name: 'Network Hydra',
          title: 'BOSS: Network Hydra',
          description: 'A multi-headed cyber entity severing API communication channels between server districts!',
          maxHp: 150,
          currentHp: 150,
          avatar: '🐉',
          attackPattern: 'Drops packets between unbridged container ports.',
          weaknessHint: 'Synthesize custom bridge network and map container ports to expose services!',
          requiredCommands: ['docker network create cloud-net', 'docker run -d --name api-service --net cloud-net -p 8080:80 nginx'],
          rewardXp: 750,
          rewardCredits: 600,
          rewardCosmeticId: 'whale-gold'
        },
        isUnlocked: false,
        isCompleted: false
      }
    ]
  },
  {
    id: 'world-8',
    worldNumber: 8,
    name: 'District 8: Docker Compose City',
    subtitle: 'Orchestrating Multi-Service Architecture',
    iconName: 'Layers',
    description: 'Instead of typing 20 individual CLI commands... define your entire city architecture in a single declarative docker-compose.yml blueprint! Spin up Frontend, Backend, Redis, Postgres DB, and Celery Workers with one command: docker compose up -d.',
    conceptMetaphor: 'A master holographic city blueprint erecting entire neon districts simultaneously.',
    requiredRank: 'Platform Engineer',
    colorTheme: 'from-pink-500 to-rose-600',
    isUnlocked: false,
    isCompleted: false,
    incidents: [
      {
        id: 'inc-801',
        districtId: 'world-8',
        incidentNumber: 10,
        title: 'Production Incident #10: Full Stack City Deployment',
        subtitle: 'Launch Multi-Container Stack with Docker Compose',
        briefing: 'The entire global trading exchange stack (Frontend + Backend + DB + Redis) must be orchestrated seamlessly.',
        problemStatement: 'Run docker compose up -d to orchestrate the entire multi-service infrastructure stack.',
        visualMetaphor: 'Massive holographic blueprint expanding into 4 glowing interconnected skyscrapers.',
        objectives: [
          { id: 'obj-16', description: 'Deploy compose stack with "docker compose up -d"', completed: false },
          { id: 'obj-17', description: 'Verify running compose services with "docker compose ps"', completed: false }
        ],
        hintTree: [
          'Run "docker compose up -d" to launch all services declared in docker-compose.yml.',
          'Verify status with "docker compose ps".'
        ],
        solutionCommandHelp: 'docker compose up -d && docker compose ps',
        rewardXp: 700,
        rewardCredits: 600,
        bossBattle: {
          id: 'boss-dragon',
          name: 'Broken Compose Dragon',
          title: 'BOSS: Broken Compose Dragon',
          description: 'A colossal mechanical dragon soaring over the cloud city destroying un-orchestrated services!',
          maxHp: 200,
          currentHp: 200,
          avatar: '🐲',
          attackPattern: 'Unleashes dependency failure waves across isolated containers.',
          weaknessHint: 'Deploy full-stack orchestrated architecture using Docker Compose!',
          requiredCommands: ['docker compose up -d', 'docker compose ps'],
          rewardXp: 1000,
          rewardCredits: 800,
          rewardCosmeticId: 'whale-mecha'
        },
        isUnlocked: false,
        isCompleted: false
      }
    ]
  },
  {
    id: 'world-9',
    worldNumber: 9,
    name: 'District 9: Production Engineering',
    subtitle: 'Logs, Health Checks, Restart Policies & Memory Limits',
    iconName: 'ShieldAlert',
    description: 'Welcome to enterprise production! Real engineers monitor container logs (`docker logs -f`), set health checks, configure automatic restart policies (`--restart unless-stopped`), inject environment secrets, and enforce strict CPU & memory limits.',
    conceptMetaphor: 'Cyberpunk security monitoring room with live diagnostic holographic screens.',
    requiredRank: 'Cloud Architect',
    colorTheme: 'from-orange-500 to-amber-600',
    isUnlocked: false,
    isCompleted: false,
    incidents: [
      {
        id: 'inc-901',
        districtId: 'world-9',
        incidentNumber: 11,
        title: 'Production Incident #11: Memory Leak Monster',
        subtitle: 'Container Crashing under High Load',
        briefing: 'Payment gateway pod keeps crashing due to unmonitored memory consumption.',
        problemStatement: 'Inspect logs with "docker logs payment-pod", then deploy with resource limits and restart policy.',
        visualMetaphor: 'Monster overflowing water tank gauge on server tower.',
        objectives: [
          { id: 'obj-18', description: 'Inspect container logs using "docker logs payment-pod"', completed: false },
          { id: 'obj-19', description: 'Deploy resilient container using "docker run -d --name payment-pod --memory=512m --restart=always nginx"', completed: false }
        ],
        hintTree: [
          'Read logs: docker logs payment-pod',
          'Deploy with memory limit: docker run -d --name payment-pod --memory=512m --restart=always nginx'
        ],
        solutionCommandHelp: 'docker logs payment-pod && docker run -d --name payment-pod --memory=512m --restart=always nginx',
        rewardXp: 850,
        rewardCredits: 750,
        bossBattle: {
          id: 'boss-leak',
          name: 'Memory Leak Monster',
          title: 'BOSS: Memory Leak Monster',
          description: 'A grotesque amorphous slime monster absorbing server RAM and causing OOM crashes!',
          maxHp: 250,
          currentHp: 250,
          avatar: '👾',
          attackPattern: 'Consumes 100MB RAM every second until server explodes.',
          weaknessHint: 'Set strict --memory resource limits and restart policies on containers!',
          requiredCommands: ['docker logs payment-pod', 'docker run -d --name payment-pod --memory=512m --restart=always nginx'],
          rewardXp: 1200,
          rewardCredits: 1000,
          rewardCosmeticId: 'theme-solarized'
        },
        isUnlocked: false,
        isCompleted: false
      }
    ]
  },
  {
    id: 'world-10',
    worldNumber: 10,
    name: 'District 10: The Container Master',
    subtitle: 'Zero-Instruction Production Deployment',
    iconName: 'Crown',
    description: 'The final trial. You are handed raw unbuilt polyglot source code. No instructions. You must craft production-optimized multi-stage Dockerfiles, configure persistent volume stores, set up custom encrypted networks, and launch a complete resilient cloud region to claim the rank of Legendary Container Master.',
    conceptMetaphor: 'The central citadel tower radiating golden light across the restored global cloud city.',
    requiredRank: 'Principal Engineer',
    colorTheme: 'from-amber-400 via-yellow-500 to-amber-600',
    isUnlocked: false,
    isCompleted: false,
    incidents: [
      {
        id: 'inc-1001',
        districtId: 'world-10',
        incidentNumber: 12,
        title: 'Production Incident #12: Master Cloud Restoration',
        subtitle: 'Rebuild the Global Infrastructure',
        briefing: 'Final Master Challenge: Restore the primary global cloud provider network to 100% capacity.',
        problemStatement: 'Build production image, create network, mount volume, and launch master production stack.',
        visualMetaphor: 'The Citadel lights turning 100% online as fireworks illuminate the Cyberpunk skyline.',
        objectives: [
          { id: 'obj-20', description: 'Build production image using "docker build -t master-app:latest ."', completed: false },
          { id: 'obj-21', description: 'Create production network using "docker network create master-net"', completed: false },
          { id: 'obj-22', description: 'Launch master stack using "docker run -d --name master-prod --net master-net -p 80:80 master-app:latest"', completed: false }
        ],
        hintTree: [
          'Build image: docker build -t master-app:latest .',
          'Create network: docker network create master-net',
          'Deploy master stack: docker run -d --name master-prod --net master-net -p 80:80 master-app:latest'
        ],
        solutionCommandHelp: 'docker build -t master-app:latest . && docker network create master-net && docker run -d --name master-prod --net master-net -p 80:80 master-app:latest',
        rewardXp: 2000,
        rewardCredits: 2500,
        isUnlocked: false,
        isCompleted: false
      }
    ]
  }
];
