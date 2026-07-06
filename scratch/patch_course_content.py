import json

# Define the lessons for the three Docker courses
docker_fundamentals_lessons = [
    {
        "id": "intro-containerization",
        "title": "Introduction to Containerization",
        "content": "# Introduction to Containerization\n\nContainerization packages application code and all its dependencies (runtime, system tools, libraries) into a single unit called a container. Unlike virtual machines, containers share the host OS kernel, making them lightweight and fast.\n\n## Tasks\nRun the hello-world container to verify the runtime is operational.",
        "task": "Run the hello-world container.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run hello-world", "explanation": "Pulls and executes the minimal test container from Docker Hub."}
        ]
    },
    {
        "id": "installing-docker",
        "title": "Installing Docker Engine",
        "content": "# Installing Docker Engine\n\nDocker Engine runs as a background service (dockerd) that listens for API requests and manages container lifecycles on the host machine.\n\n## Tasks\nCheck the Docker engine status and active configurations.",
        "task": "Check Docker system status.",
        "demoType": "terminal",
        "commands": [
            {"text": "sudo systemctl status docker", "explanation": "Check if the dockerd system daemon is actively running."}
        ]
    },
    {
        "id": "docker-cli-arch",
        "title": "The Docker CLI & Architecture",
        "content": "# The Docker CLI & Architecture\n\nDocker utilizes a client-server architecture. The Docker CLI client communicates with the daemon (dockerd) via UNIX sockets or a REST API.\n\n## Tasks\nDisplay detailed system-wide information about your Docker host.",
        "task": "Print Docker system details.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker info", "explanation": "Lists active containers, storage drivers, kernel versions, and hardware stats."}
        ]
    },
    {
        "id": "images-layers",
        "title": "Docker Images & Layers",
        "content": "# Docker Images & Layers\n\nDocker images are read-only templates composed of stacked filesystem layers. Each layer represents an instruction in the Dockerfile. Layer caching speeds up builds and saves storage.\n\n## Tasks\nInspect the build layers of the official Alpine image.",
        "task": "Inspect image history.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker history alpine:latest", "explanation": "Displays the layer stacks, commands, and size footprint of the Alpine image."}
        ]
    },
    {
        "id": "first-dockerfile",
        "title": "Writing Your First Dockerfile",
        "content": "# Writing Your First Dockerfile\n\nA Dockerfile is a text document containing instructions to assemble a container image. Key directives include `FROM`, `WORKDIR`, `COPY`, and `CMD`.\n\n## Tasks\nCreate a basic Dockerfile for a Python static server.",
        "task": "Write and build a basic Dockerfile.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > Dockerfile\nFROM alpine:latest\nRUN apk add --no-cache python3\nCMD [\"python3\", \"-m\", \"http.server\", \"8000\"]\nEOF", "explanation": "Creates a Dockerfile utilizing Alpine Linux with python3 installed, routing to web server daemon."},
            {"text": "docker build -t my-first-app .", "explanation": "Compiles the Dockerfile into a localized container image."}
        ]
    },
    {
        "id": "managing-containers",
        "title": "Managing Container Lifecycles",
        "content": "# Managing Container Lifecycles\n\nContainers run isolated processes. Use lifecycle commands to spin up, suspend, list, and clean up active containers.\n\n## Tasks\nRun, inspect, and prune active container processes.",
        "task": "Manage active containers.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run -d --name test-run alpine sleep 1000", "explanation": "Runs container in background (detached mode)."},
            {"text": "docker ps", "explanation": "Lists currently running containers on the host."},
            {"text": "docker stop test-run && docker rm test-run", "explanation": "Stops container execution and removes its runtime record."}
        ]
    },
    {
        "id": "logging-troubleshooting",
        "title": "Container Logging & Troubleshooting",
        "content": "# Container Logging & Troubleshooting\n\nDocker redirects container standard output (stdout) and standard error (stderr) streams to JSON log files on the host system.\n\n## Tasks\nInspect logs of a background container.",
        "task": "Verify container logs.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run -d --name logger alpine sh -c \"while true; do echo 'HEARTBEAT'; sleep 1; done\"", "explanation": "Starts background log emitter."},
            {"text": "docker logs --tail 10 logger", "explanation": "Inspects the last 10 log line outputs."},
            {"text": "docker rm -f logger", "explanation": "Force removes the log container."}
        ]
    },
    {
        "id": "port-redirection",
        "title": "Port Redirection & Networking",
        "content": "# Port Redirection & Networking\n\nBy default, containers are isolated. Mapping ports links host networking interfaces to specific container ports.\n\n## Tasks\nMap host port 8080 to NGINX container port 80.",
        "task": "Verify mapped port routing.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run -d --name web-server -p 8080:80 nginx:alpine", "explanation": "Maps host port 8080 to container port 80."},
            {"text": "curl -I http://localhost:8080", "explanation": "Queries the local web server port to check response header status."}
        ]
    },
    {
        "id": "bind-mounts",
        "title": "Data Persistence with Bind Mounts",
        "content": "# Data Persistence with Bind Mounts\n\nBind mounts map an absolute host directory to a container path, providing convenient real-time file sharing between development systems and containers.\n\n## Tasks\nMount host folder paths inside a container.",
        "task": "Test file bindings.",
        "demoType": "terminal",
        "commands": [
            {"text": "echo \"Shared Data\" > shared.txt", "explanation": "Creates local file."},
            {"text": "docker run --rm -v $(pwd)/shared.txt:/app/shared.txt alpine cat /app/shared.txt", "explanation": "Mounts the host shared.txt directly into the container and outputs it."}
        ]
    },
    {
        "id": "named-volumes",
        "title": "Named Volumes for Databases",
        "content": "# Named Volumes for Databases\n\nNamed volumes are managed storage directories in the host disk namespace managed directly by the Docker service daemon.\n\n## Tasks\nCreate a named storage volume.",
        "task": "Configure named storage volume.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker volume create app-db-vol", "explanation": "Provisions a named volume managed by Docker."}
        ]
    },
    {
        "id": "resource-limits",
        "title": "Restricting Container CPU & RAM",
        "content": "# Restricting Container CPU & RAM\n\nDocker integrates cgroups to restrict CPU cycles and memory allocations for runtime container stability.\n\n## Tasks\nLaunch container with constrained memory configurations.",
        "task": "Run memory limited container.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run -d --name limited-mem --memory=\"256m\" alpine sleep 100", "explanation": "Configures maximum memory allocations to 256MB."}
        ]
    },
    {
        "id": "tagging-pushing",
        "title": "Image Tagging & Docker Hub",
        "content": "# Image Tagging & Docker Hub\n\nTags assign human-readable names and versions to immutable image layer hash IDs for simple organization and distribution.\n\n## Tasks\nAssign namespace tags and version names to local images.",
        "task": "Create local alias tag.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker tag my-first-app:latest myusername/first-app:1.0", "explanation": "Creates a versioned registry tag pointing to the build target image."}
        ]
    }
]

docker_compose_lessons = [
    {
        "id": "why-compose",
        "title": "Why Docker Compose?",
        "content": "# Why Docker Compose?\n\nDocker Compose abstracts Docker run commands by defining multi-container configurations declaratively inside a single `docker-compose.yml` file.\n\n## Tasks\nCheck your docker-compose command availability.",
        "task": "Verify docker-compose system version.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker compose version", "explanation": "Checks if the docker-compose CLI plugin is active."}
        ]
    },
    {
        "id": "compose-anatomy",
        "title": "Anatomy of docker-compose.yml",
        "content": "# Anatomy of docker-compose.yml\n\nCompose files utilize YAML structure declaring `services`, `networks`, and `volumes` configuration scopes.\n\n## Tasks\nWrite a basic multi-service compose layout template.",
        "task": "Write simple docker-compose file.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"\nEOF", "explanation": "Writes standard compose YAML declaring one NGINX web service."}
        ]
    },
    {
        "id": "orchestrating-services",
        "title": "Orchestrating Web & DB Services",
        "content": "# Orchestrating Web & DB Services\n\nReal-world applications require multiple linked container services, like web frontends, API servers, and datastore databases.\n\n## Tasks\nExpand your compose file to add database service parameters.",
        "task": "Configure multi-service compose file.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"\n  db:\n    image: redis:alpine\nEOF", "explanation": "Declares web proxy service running alongside a redis db backend service."}
        ]
    },
    {
        "id": "service-dependencies",
        "title": "Managing Service Dependencies",
        "content": "# Managing Service Dependencies\n\nService start order can be controlled using the `depends_on` directive, preventing app crashes if databases boot slowly.\n\n## Tasks\nConfigure startup dependencies inside compose.",
        "task": "Add depends_on directive.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"\n    depends_on:\n      - db\n  db:\n    image: redis:alpine\nEOF", "explanation": "Ensures the redis db service boots completely before NGINX service daemon is initialized."}
        ]
    },
    {
        "id": "compose-port-bindings",
        "title": "Port Bindings in Docker Compose",
        "content": "# Port Bindings in Docker Compose\n\nPort mappings bind host interfaces to specific container network ports, allowing public access routes to frontends.\n\n## Tasks\nModify mapped port variables inside compose file.",
        "task": "Map host port 9000 to web service.",
        "demoType": "terminal",
        "commands": [
            {"text": "sed -i 's/8080:80/9000:80/g' docker-compose.yml", "explanation": "Modifies ports binding in docker-compose.yml to expose port 9000."}
        ]
    },
    {
        "id": "compose-data-volumes",
        "title": "Data Volumes in Docker Compose",
        "content": "# Data Volumes in Docker Compose\n\nCompose volume directives manage persistent storage drives across service restarts and scale tasks.\n\n## Tasks\nConfigure named volume bindings inside compose file.",
        "task": "Add named volume configuration.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  db:\n    image: redis:alpine\n    volumes:\n      - db-data:/data\nvolumes:\n  db-data:\nEOF", "explanation": "Registers persistent db-data named storage volume mapping it to /data internal storage paths."}
        ]
    },
    {
        "id": "compose-bridge-networks",
        "title": "Custom Bridge Networks in Compose",
        "content": "# Custom Bridge Networks in Compose\n\nBy default, Compose links services under one default network interface. Declaring custom networks restricts access boundaries.\n\n## Tasks\nIsolate services inside separate custom network scopes.",
        "task": "Configure custom compose networks.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    networks:\n      - frontend-net\n  db:\n    image: redis:alpine\n    networks:\n      - backend-net\nnetworks:\n  frontend-net:\n  backend-net:\nEOF", "explanation": "Isolates NGINX and Redis containers inside isolated networks, blocking direct routes."}
        ]
    },
    {
        "id": "env-vars-compose",
        "title": "Injecting Environment Variables",
        "content": "# Injecting Environment Variables\n\nInject configurations and parameters into container spaces dynamically using the `environment` directive or external env files.\n\n## Tasks\nInject env parameters inside a compose service.",
        "task": "Declare environment configurations.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    environment:\n      - APP_ENV=production\n      - DEBUG=false\nEOF", "explanation": "Passes production configuration variables to the web process environment."}
        ]
    },
    {
        "id": "build-vs-image",
        "title": "Build vs Image Directives",
        "content": "# Build vs Image Directives\n\nCompose can load pre-built registry images directly, or compile local source directories dynamically using a `build` context parameter.\n\n## Tasks\nInstruct compose to build local Dockerfiles.",
        "task": "Add build directive context.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    build: .\n    ports:\n      - \"8080:80\"\nEOF", "explanation": "Commands compose to build custom docker images using Dockerfile in current directory path."}
        ]
    },
    {
        "id": "scaling-replicas",
        "title": "Scaling Replicas with Compose",
        "content": "# Scaling Replicas with Compose\n\nHorizontally scale active microservices instances using scale commands to handle heavy processing requests.\n\n## Tasks\nScale database client services replicas.",
        "task": "Scale service to 3 instances.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker compose up -d --scale web=3", "explanation": "Spins up 3 parallel container instances load balanced under compose mesh interfaces."}
        ]
    },
    {
        "id": "healthchecks-compose",
        "title": "Healthchecks in Docker Compose",
        "content": "# Healthchecks in Docker Compose\n\nCustom healthchecks instruct service schedulers to continuously audit application daemon health, automating recovery tasks.\n\n## Tasks\nDeclare web server daemon health checks.",
        "task": "Configure custom service healthcheck.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    healthcheck:\n      test: [\"CMD\", \"curl\", \"-f\", \"http://localhost\"]\n      interval: 10s\n      timeout: 5s\n      retries: 3\nEOF", "explanation": "Adds automated health audits executing curl requests to localhost every 10 seconds."}
        ]
    },
    {
        "id": "restart-policies-compose",
        "title": "Restart Policies for Services",
        "content": "# Restart Policies for Services\n\nRestart rules guide container engine behaviors when containers exit due to host crashes, out-of-memory errors, or daemon restarts.\n\n## Tasks\nImplement automatic reboot recovery rules.",
        "task": "Configure unless-stopped policies.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    restart: unless-stopped\nEOF", "explanation": "Configures container automatic reboot schedules unless manually halted by system admins."}
        ]
    },
    {
        "id": "multi-compose-files",
        "title": "Using Multiple Compose Files",
        "content": "# Using Multiple Compose Files\n\nSplit staging and production environment parameters using compose config overrides to maintain configuration clean sheets.\n\n## Tasks\nExamine docker-compose file configurations merging.",
        "task": "Check configuration layout.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker compose config", "explanation": "Compiles and merges current workspace YAML config elements to display the final parsed blueprint."}
        ]
    },
    {
        "id": "secrets-compose",
        "title": "Secret Management in Compose",
        "content": "# Secret Management in Compose\n\nAvoid committing credentials to code. Docker Compose maps system files into containers secure mount spaces `/run/secrets` dynamically.\n\n## Tasks\nMount a mock secure database key file dynamically.",
        "task": "Mount secure local secrets.",
        "demoType": "terminal",
        "commands": [
            {"text": "echo \"prod-db-key-123\" > db_password.txt", "explanation": "Creates a secure password source file."},
            {"text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  db:\n    image: redis:alpine\n    secrets:\n      - db_password\nsecrets:\n  db_password:\n    file: db_password.txt\nEOF", "explanation": "Maps local password file dynamically to container process paths /run/secrets/db_password."}
        ]
    },
    {
        "id": "down-volumes",
        "title": "Compiling and Pruning Compose Stacks",
        "content": "# Compiling and Pruning Compose Stacks\n\nStop stacks, clean up networks, and prune orphaned storage drives to maintain system cleanliness.\n\n## Tasks\nShutdown stack and delete all allocated volumes.",
        "task": "Shutdown compose stacks.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker compose down --volumes", "explanation": "Stops containers, removes custom network configurations, and deletes named volumes database storage spaces."}
        ]
    }
]

docker_security_lessons = [
    {
        "id": "sec-attack-surface",
        "title": "The Container Attack Surface",
        "content": "# The Container Attack Surface\n\nContainers share the host kernel. Securing containers requires minimizing kernel vulnerability surfaces, hardening configuration daemons, and protecting core socket permissions.\n\n## Tasks\nCheck local UNIX socket interface path configurations.",
        "task": "Audit docker socket file permissions.",
        "demoType": "terminal",
        "commands": [
            {"text": "ls -l /var/run/docker.sock", "explanation": "Inspects group permissions of the socket daemon socket, verifying restricted write access parameters."}
        ]
    },
    {
        "id": "sec-privilege-reduction",
        "title": "Stripping Root Execution Privileges",
        "content": "# Stripping Root Execution Privileges\n\nBy default, container processes run as the privileged root user. Restrict container runtime context by configuring non-root user execution paths.\n\n## Tasks\nAudit a Dockerfile running a application under a restricted custom USER profile.",
        "task": "Write secure non-root Dockerfile.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat <<'EOF' > Dockerfile.nonroot\nFROM alpine:latest\nRUN addgroup -S appgroup && adduser -S appuser -G appgroup\nUSER appuser\nCMD [\"whoami\"]\nEOF", "explanation": "Creates user appuser and uses USER directive to drop privileges before launching processes."}
        ]
    },
    {
        "id": "sec-readonly-fs",
        "title": "Read-Only Root Filesystems",
        "content": "# Read-Only Root Filesystems\n\nAttackers who exploit web servers try writing malicious payload scripts to filesystem locations. Enforcing read-only root filesystems prevents modifications.\n\n## Tasks\nRun container with disabled write capabilities.",
        "task": "Enforce read-only container volumes.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run -d --name secure-fs --read-only alpine sleep 100", "explanation": "Restricts all filesystem writes on container root directory."}
        ]
    },
    {
        "id": "sec-linux-capabilities",
        "title": "Disabling Default Linux Capabilities",
        "content": "# Disabling Default Linux Capabilities\n\nRoot processes in containers possess subset system permissions. Strip unnecessary capabilities like net_raw or sys_admin to restrict attacker actions.\n\n## Tasks\nStrip all capabilities from active container processes.",
        "task": "Drop system capabilities.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run -d --name cap-drop --cap-drop=ALL alpine sleep 100", "explanation": "Starts container stripped of all privileges and kernel interactions."}
        ]
    },
    {
        "id": "sec-seccomp-limits",
        "title": "Limiting System Calls with Seccomp",
        "content": "# Limiting System Calls with Seccomp\n\nSeccomp (Secure Computing Mode) filters container systems calls to the host kernel, preventing execution of restricted calls.\n\n## Tasks\nCheck active host Docker seccomp capability.",
        "task": "Verify seccomp support.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker info --format '{{.SecurityOptions}}'", "explanation": "Verifies that seccomp support is active on the Docker host daemon."}
        ]
    },
    {
        "id": "sec-apparmor-profiles",
        "title": "Enforcing AppArmor Security Profiles",
        "content": "# Enforcing AppArmor Security Profiles\n\nAppArmor enforces program capability boundaries by mapping custom security policies to specific executables.\n\n## Tasks\nInspect container profile telemetry details.",
        "task": "Inspect container security profile status.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker inspect --format '{{.AppArmorProfile}}' secure-fs", "explanation": "Verifies if the default docker AppArmor profile is actively protecting the container."}
        ]
    },
    {
        "id": "sec-tls-sockets",
        "title": "Securing the Docker Daemon Socket",
        "content": "# Securing the Docker Daemon Socket\n\nExposing the dockerd socket remotely without TLS allows anyone to gain full root control over the host. Implement mutual TLS authentication.\n\n## Tasks\nCheck configuration files for remote socket declarations.",
        "task": "Review daemon configurations.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat /etc/docker/daemon.json 2>/dev/null || echo 'No daemon configuration file found.'", "explanation": "Inspects daemon configuration keys for custom bindings or encryption options."}
        ]
    },
    {
        "id": "sec-cgroup-limits",
        "title": "Hardening Host cgroups (PIDs Limits)",
        "content": "# Hardening Host cgroups (PIDs Limits)\n\nAttackers can crash hosts by executing fork bombs that consume all process IDs (PIDs). Use cgroup PID limits to mitigate this threat.\n\n## Tasks\nSet process IDs maximum limit parameters.",
        "task": "Limit container processes count.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run -d --name pid-limit --pids-limit=20 alpine sleep 100", "explanation": "Ensures that the container cannot execute more than 20 concurrent threads or subprocesses."}
        ]
    },
    {
        "id": "sec-static-scan",
        "title": "Static Vulnerability Scanning with Trivy",
        "content": "# Static Vulnerability Scanning with Trivy\n\nAuditing images statically locates vulnerable libraries and packages before they are deployed to staging environments.\n\n## Tasks\nAuditing NGINX image security layers.",
        "task": "Scan image for CVEs.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run --rm aquasec/trivy:latest image alpine:latest", "explanation": "Downloads and executes Trivy scanner to check Alpine image layers for vulnerabilities."}
        ]
    },
    {
        "id": "sec-linting-hadolint",
        "title": "Linting Dockerfiles with Hadolint",
        "content": "# Linting Dockerfiles with Hadolint\n\nHadolint lints Dockerfile configuration syntax to ensure compliance with best practices (e.g. pinning package versions, cleaning caches).\n\n## Tasks\nValidate Dockerfile structure conventions.",
        "task": "Lint Dockerfiles.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run --rm -i hadolint/hadolint < Dockerfile.nonroot", "explanation": "Pipes Dockerfile to Hadolint compiler to return configuration warnings."}
        ]
    },
    {
        "id": "sec-multistage-builds",
        "title": "Multi-Stage Build Compilations",
        "content": "# Multi-Stage Build Compilations\n\nEnsure production images contain zero compiler tools or dev dependencies, reducing the overall attack footprint.\n\n## Tasks\nBuild optimized minimal images.",
        "task": "Build multi-stage secure image.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker build -t secure-build -f Dockerfile.nonroot .", "explanation": "Compiles only required components into lightweight secure runtimes."}
        ]
    },
    {
        "id": "sec-env-secrets",
        "title": "Securing Secrets in Environment Variables",
        "content": "# Securing Secrets in Environment Variables\n\nStoring passwords directly in environment variables is unsafe. Passwords can be leaked in logs, process traces, or child tasks. Use environment files with restricted permissions.\n\n## Tasks\nLoad env files securely at runtime.",
        "task": "Run container passing environment credentials.",
        "demoType": "terminal",
        "commands": [
            {"text": "echo \"DB_KEY=sec_key\" > secrets.env && chmod 600 secrets.env", "explanation": "Creates env file and restricts file read permissions to owner only."},
            {"text": "docker run -d --name secure-env --env-file secrets.env alpine sleep 100", "explanation": "Passes credentials to container runtime dynamically."}
        ]
    },
    {
        "id": "sec-registry-credentials",
        "title": "Managing Registry Pull Credentials",
        "content": "# Managing Registry Pull Credentials\n\nRegistry configurations map pull authentication tokens to client domains. Store credential tokens securely using OS credential helpers.\n\n## Tasks\nVerify docker login storage files.",
        "task": "Inspect config login credentials file.",
        "demoType": "terminal",
        "commands": [
            {"text": "cat ~/.docker/config.json", "explanation": "Queries client configuration credentials mapping locations."}
        ]
    },
    {
        "id": "sec-content-trust",
        "title": "Content Trust and Image Signatures",
        "content": "# Content Trust and Image Signatures\n\nDocker Content Trust (DCT) utilizes digital signatures to verify the integrity and publisher identity of container images.\n\n## Tasks\nEnable local content trust signature checks.",
        "task": "Enable content trust enforcement.",
        "demoType": "terminal",
        "commands": [
            {"text": "export DOCKER_CONTENT_TRUST=1", "explanation": "Sets local shell parameters to reject unsigned container images."}
        ]
    },
    {
        "id": "sec-overlay-encryption",
        "title": "Network Traffic Encryption",
        "content": "# Network Traffic Encryption\n\nSwarm overlay networks pass raw packet data. Encrypting overlay networks wraps communication in IPsec tunnels to prevent snooping.\n\n## Tasks\nCreate encrypted swarm network layouts.",
        "task": "Configure encrypted overlay network.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker network create --opt encrypted --driver overlay secure-swarm-net", "explanation": "Provisions encrypted multi-host routing network interfaces."}
        ]
    },
    {
        "id": "sec-icc-disable",
        "title": "Disabling Inter-Container Communication",
        "content": "# Disabling Inter-Container Communication\n\nBy default, all containers on the default bridge network can communicate. Disabling ICC isolates container traffic for zero-trust security.\n\n## Tasks\nDisable default bridge routing capability.",
        "task": "Configure bridge network configurations.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker network create --driver bridge --opt com.docker.network.bridge.enable_icc=false isolated-bridge", "explanation": "Provisions bridge network with blocked inter-container communication routing."}
        ]
    },
    {
        "id": "sec-logging-events",
        "title": "Logging and Auditing Daemon Events",
        "content": "# Logging and Auditing Daemon Events\n\nDocker records daemon events like container creations, deletions, and failures. Auditing these events creates audit trails for forensic analysis.\n\n## Tasks\nQuery live engine telemetry logs.",
        "task": "Inspect docker daemon events.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker events --since 5m --until 0s", "explanation": "Lists all engine actions, states, and operations executed in the last 5 minutes."}
        ]
    },
    {
        "id": "sec-log-size-limits",
        "title": "Limiting Container Log Size",
        "content": "# Limiting Container Log Size\n\nUnrestricted logs can fill host disk space, causing service outages. Limit log size using logging drivers configs.\n\n## Tasks\nLaunch container with maximum log size restrictions.",
        "task": "Configure log file restrictions.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run -d --name restricted-log --log-opt max-size=10m --log-opt max-file=3 alpine sleep 100", "explanation": "Limits container output logs size to 10MB across maximum 3 rotated files."}
        ]
    },
    {
        "id": "sec-dos-mitigation",
        "title": "Mitigating Denial of Service Attacks",
        "content": "# Mitigating Denial of Service Attacks\n\nRestricting container memory and CPU bounds prevents rogue processes from starvation of host resources.\n\n## Tasks\nRun cpu restricted workload container.",
        "task": "Set maximum container CPU limits.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run -d --name cpu-restricted --cpus=\"1.5\" alpine sleep 100", "explanation": "Ensures the container cannot consume more than 1.5 system core allocations."}
        ]
    },
    {
        "id": "sec-docker-bench",
        "title": "Secure Container Deployment Audits",
        "content": "# Secure Container Deployment Audits\n\nDocker Bench for Security audits production hosts against CIS Docker benchmarks, returning security checklists.\n\n## Tasks\nExecute Docker Bench tool audits.",
        "task": "Run Docker Bench host scans.",
        "demoType": "terminal",
        "commands": [
            {"text": "docker run --rm -v /var/run/docker.sock:/var/run/docker.sock -v /usr/lib/systemd:/usr/lib/systemd:ro -v /etc:/etc:ro --label docker_bench_security docker/docker-bench-security:latest", "explanation": "Runs containerized bench audit tool verifying configurations of engine settings."}
        ]
    }
]

# Write a patch script to insert these three courses into courseContent.ts
with open("/Users/raphaelgab-momoh/rcprojects/src/data/courseContent.ts", "r") as f:
    content = f.read()

# Locate docker-fundamentals block
# We know it starts around courseId: "docker-fundamentals"
start_marker = 'courseId: "docker-fundamentals"'
end_marker = 'courseId: "ckad-design-build"'

start_idx = content.find(start_marker)
if start_idx == -1:
    # Try with single quotes
    start_marker = "courseId: 'docker-fundamentals'"
    start_idx = content.find(start_marker)

end_idx = content.find(end_marker)
if end_idx == -1:
    end_marker = "courseId: 'ckad-design-build'"
    end_idx = content.find(end_marker)

if start_idx == -1 or end_idx == -1:
    print("ERROR: Could not locate markers in courseContent.ts")
    exit(1)

# Find the `{` before start_marker
opening_brace_idx = content.rfind('{', 0, start_idx)

# Find the `{` before end_marker
closing_brace_idx = content.rfind('{', 0, end_idx)

# Prepare the replacement content
replacement_courses = [
    {
        "courseId": "docker-fundamentals",
        "lessons": docker_fundamentals_lessons
    },
    {
        "courseId": "docker-compose",
        "lessons": docker_compose_lessons
    },
    {
        "courseId": "docker-security",
        "lessons": docker_security_lessons
    }
]

# Format as string
formatted_replacement = ""
for course in replacement_courses:
    formatted_replacement += "    " + json.dumps(course, indent=4)[0:-1] + "    },\n"

# Replace the block
new_content = content[:opening_brace_idx] + json.dumps(replacement_courses[0], indent=4) + ",\n    " + json.dumps(replacement_courses[1], indent=4) + ",\n    " + json.dumps(replacement_courses[2], indent=4) + ",\n" + content[closing_brace_idx:]

with open("/Users/raphaelgab-momoh/rcprojects/src/data/courseContent.ts", "w") as f:
    f.write(new_content)

print("SUCCESS: Patched courseContent.ts with three fully fleshed out Docker courses.")
