import { LabContent } from '../types/content';

const baseDockerLabs: LabContent[] = [
    {
        "projectId": "linux-server-setup",
        "environment": "docker",
        "description": "Master the process of containerizing a standard Linux server, setting up service daemons, and configuring automated daemon behaviors.",
        "objective": "Install Docker, write a custom base configuration, dockerize a web daemon, map host network routing, and configure restart policies.",
        "missionNumber": 1,
        "totalMissions": 10,
        "xpReward": 300,
        "steps": [
            {
                "id": "linux-setup-step-1",
                "title": "Install Docker Engine on Ubuntu",
                "instruction": "Initialize the system packages repository and install the official Docker Engine daemon to prepare the host environment.",
                "summary": "Install Docker Engine.",
                "whyNeeded": "Docker Engine is the fundamental runtime runtime environment required to build and host Linux containers.",
                "pillarConnection": "Operational Excellence",
                "commands": [
                    {
                        "text": "sudo apt-get update && sudo apt-get install -y docker.io",
                        "explanation": "Retrieves remote repository updates and installs the docker.io core engine package."
                    },
                    {
                        "text": "sudo systemctl start docker && sudo systemctl enable docker",
                        "explanation": "Starts the Docker background service daemon immediately and registers it to boot automatically with the host system."
                    }
                ],
                "checkCommand": "docker --version",
                "expectedOutput": "Docker version"
            },
            {
                "id": "linux-setup-step-2",
                "title": "Create Web Server Dockerfile",
                "instruction": "Write a clean Dockerfile specifying an NGINX base server and copy a custom home screen configuration into the image workspace.",
                "summary": "Write a server Dockerfile.",
                "whyNeeded": "A Dockerfile provides an immutable blueprint that declares exactly how the Linux web daemon environment is packaged.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "echo \"Hello from Realcloud Linux Server!\" > index.html",
                        "explanation": "Creates a basic static homepage HTML document."
                    },
                    {
                        "text": "cat <<'EOF' > Dockerfile\nFROM nginx:alpine\nCOPY index.html /usr/share/nginx/html/index.html\nEXPOSE 80\nEOF",
                        "explanation": "Specifies a lightweight Alpine-based NGINX server, copies the HTML homepage file, and documents that port 80 is exposed."
                    }
                ],
                "checkCommand": "grep \"FROM nginx:alpine\" Dockerfile",
                "expectedOutput": "FROM nginx:alpine"
            },
            {
                "id": "linux-setup-step-3",
                "title": "Build Server Container Image",
                "instruction": "Compile the Dockerfile template into a localized container image tagged as `linux-web-daemon`.",
                "summary": "Build the server image.",
                "whyNeeded": "Compiling builds the static file layers into a single transportable docker image artifact.",
                "pillarConnection": "Performance",
                "commands": [
                    {
                        "text": "docker build -t linux-web-daemon:1.0 .",
                        "explanation": "Instructs the Docker engine to read the local Dockerfile and build an image tagged as linux-web-daemon version 1.0."
                    }
                ],
                "checkCommand": "docker images",
                "expectedOutput": "linux-web-daemon"
            },
            {
                "id": "linux-setup-step-4",
                "title": "Run Server Container with Host Port Mapping",
                "instruction": "Instantiate the `linux-web-daemon` image as a background container, routing external host traffic on port 8080 to container port 80.",
                "summary": "Run the daemon container.",
                "whyNeeded": "Containers are isolated by default. Port mapping binds host networking ports to the container to expose daemons externally.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker run -d --name web-server-daemon -p 8080:80 linux-web-daemon:1.0",
                        "explanation": "Launches the container in detached background mode (-d) named web-server-daemon mapping host port 8080 to container port 80."
                    }
                ],
                "checkCommand": "docker ps",
                "expectedOutput": "web-server-daemon"
            },
            {
                "id": "linux-setup-step-5",
                "title": "Configure Restart Policies & Verify Routing",
                "instruction": "Set the container to auto-restart on system reboots or crash failures, then verify port routing responses.",
                "summary": "Configure restart policies and test routing.",
                "whyNeeded": "Configuring automatic restart policies ensures the web daemon automatically recovers from daemon crashes or system shutdowns.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker update --restart unless-stopped web-server-daemon",
                        "explanation": "Updates the container configuration to automatically reboot the container unless it was manually stopped by an administrator."
                    },
                    {
                        "text": "curl http://localhost:8080",
                        "explanation": "Issues an HTTP request to the host mapping port to confirm the server daemon responds with the custom homepage content."
                    }
                ],
                "checkCommand": "docker inspect web-server-daemon | grep -i unless-stopped",
                "expectedOutput": "unless-stopped"
            }
        ]
    },
    {
        "projectId": "private-docker-registry",
        "environment": "docker",
        "description": "Establish a secure, localized registry service to store, tag, and distribute custom container images privately.",
        "objective": "Deploy a local Registry container, tag an upstream image, push it to the private registry, delete local cache copies, and pull it to test distribution.",
        "missionNumber": 1,
        "totalMissions": 11,
        "xpReward": 250,
        "steps": [
            {
                "id": "registry-step-install",
                "title": "Install Docker from the Official Repository",
                "instruction": "Configure the official Docker repository and install Docker Engine, CLI, and plugins on your Linux server.",
                "summary": "Install Docker from the official repository.",
                "whyNeeded": "Prior to deploying a private registry, Docker Engine must be installed and configured on the server.",
                "pillarConnection": "Security/Reliability",
                "commands": [
                    {
                        "text": "sudo apt-get update",
                        "explanation": "Update the package index to prepare for new package installations."
                    },
                    {
                        "text": "sudo apt-get install -y ca-certificates curl",
                        "explanation": "Install prerequisites to fetch and install the Docker GPG key securely."
                    },
                    {
                        "text": "sudo install -m 0755 -d /etc/apt/keyrings",
                        "explanation": "Create a secure directory for the GPG keyring."
                    },
                    {
                        "text": "sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc",
                        "explanation": "Download Docker's official GPG key for package signature verification."
                    },
                    {
                        "text": "sudo chmod a+r /etc/apt/keyrings/docker.asc",
                        "explanation": "Set read permissions on the downloaded GPG key."
                    },
                    {
                        "text": "echo \"deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo \"$VERSION_CODENAME\") stable\" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null",
                        "explanation": "Add the official Docker repository to your APT sources list."
                    },
                    {
                        "text": "sudo apt-get update",
                        "explanation": "Update the package list to index the newly added Docker repository."
                    },
                    {
                        "text": "sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin",
                        "explanation": "Install the official Docker Engine, CLI, Containerd, and Compose plugins."
                    },
                    {
                        "text": "sudo systemctl start docker",
                        "explanation": "Start the Docker service to enable container creation and management."
                    }
                ],
                "checkCommand": "docker --version",
                "expectedOutput": "Docker version"
            },
            {
                "id": "registry-step-1",
                "title": "Launch the Private Registry Container",
                "instruction": "Launch an official Docker Registry server running in the background, listening on port 5000 with persistent data mapping.",
                "summary": "Deploy a private registry container.",
                "whyNeeded": "Hosting a registry locally allows storage of private enterprise images without public network exposure.",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "docker run -d -p 5000:5000 --restart=always --name private-registry registry:2",
                        "explanation": "Starts the official Registry v2 container, mapping port 5000 to the host, and setting it to restart always on failure."
                    }
                ],
                "checkCommand": "docker ps",
                "expectedOutput": "private-registry"
            },
            {
                "id": "registry-step-2",
                "title": "Pull and Tag Upstream Image",
                "instruction": "Pull a tiny Alpine Linux image from Docker Hub, then tag it to point to your private registry address on localhost:5000.",
                "summary": "Pull and tag image.",
                "whyNeeded": "Docker determines image destination endpoints based on the repository hostname prefix in the image tag.",
                "pillarConnection": "Operational Excellence",
                "commands": [
                    {
                        "text": "docker pull alpine:latest",
                        "explanation": "Downloads the official lightweight Alpine image from Docker Hub."
                    },
                    {
                        "text": "docker tag alpine:latest localhost:5000/internal-alpine:1.0",
                        "explanation": "Creates an alias tag targeting the private local registry listening on localhost:5000."
                    }
                ],
                "checkCommand": "docker images",
                "expectedOutput": "localhost:5000/internal-alpine"
            },
            {
                "id": "registry-step-3",
                "title": "Push Image to the Local Registry",
                "instruction": "Upload your tagged image to the local private registry catalog database.",
                "summary": "Push image to private registry.",
                "whyNeeded": "Pushing uploads the image layers to the local registry filesystem so other nodes can fetch it.",
                "pillarConnection": "Performance",
                "commands": [
                    {
                        "text": "docker push localhost:5000/internal-alpine:1.0",
                        "explanation": "Uploads the image metadata and filesystem layers to localhost:5000."
                    }
                ],
                "checkCommand": "docker push localhost:5000/internal-alpine:1.0",
                "expectedOutput": "Pushed"
            },
            {
                "id": "registry-step-4",
                "title": "Clear Local Image Cache",
                "instruction": "Remove the tagged local image cache to prepare for a clean remote distribution verification.",
                "summary": "Remove local cached images.",
                "whyNeeded": "Deleting the local copy ensures that the subsequent run pulls the image from the registry rather than using disk cache.",
                "pillarConnection": "Operational Excellence",
                "commands": [
                    {
                        "text": "docker rmi localhost:5000/internal-alpine:1.0 alpine:latest",
                        "explanation": "Deletes the cached tags from your local Docker Engine cache storage."
                    }
                ],
                "checkCommand": "docker images",
                "expectedOutput": "localhost:5000/internal-alpine"
            },
            {
                "id": "registry-step-5",
                "title": "Pull from Private Registry & Inspect Catalog",
                "instruction": "Pull the image back down from your private registry endpoint and query the registry catalog API.",
                "summary": "Pull image and inspect registry catalog.",
                "whyNeeded": "Querying the registry catalog REST API confirms that the registry database is storing images correctly.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker pull localhost:5000/internal-alpine:1.0",
                        "explanation": "Pulls the image from the private registry v2 API endpoint."
                    },
                    {
                        "text": "curl http://localhost:5000/v2/_catalog",
                        "explanation": "Queries the local registry REST catalog API to return the JSON list of hosted repositories."
                    }
                ],
                "checkCommand": "curl http://localhost:5000/v2/_catalog",
                "expectedOutput": "internal-alpine"
            }
        ]
    },
    {
        "projectId": "load-balancing-with-swarm",
        "environment": "docker",
        "description": "Configure load balancing and high availability routing by bootstraping a multi-node Docker Swarm cluster.",
        "objective": "Initialize Docker Swarm mode, configure an overlay cluster network, deploy a load-balanced microservices stack, scale replicas, and inspect routing meshes.",
        "missionNumber": 1,
        "totalMissions": 10,
        "xpReward": 300,
        "steps": [
            {
                "id": "swarm-step-1",
                "title": "Initialize Docker Swarm",
                "instruction": "Instruct Docker to initialize Swarm manager mode to bootstrap cluster orchestration capabilities.",
                "summary": "Initialize Docker Swarm mode.",
                "whyNeeded": "Swarm mode configures Docker engines to act as a unified, coordinated virtual machine cluster.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker swarm init --advertise-addr 127.0.0.1",
                        "explanation": "Initializes the Docker engine as a Swarm Manager node, advertising its control address on localhost."
                    }
                ],
                "checkCommand": "docker info | grep Swarm",
                "expectedOutput": "active"
            },
            {
                "id": "swarm-step-2",
                "title": "Create a Swarm Overlay Network",
                "instruction": "Provision a multi-host overlay network driver to let service task containers communicate securely across nodes.",
                "summary": "Create a swarm overlay network.",
                "whyNeeded": "Overlay networks enable transparent cluster routing and secure encryption between distributed task containers.",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "docker network create --driver overlay swarm-overlay-net",
                        "explanation": "Creates a secure cluster network named swarm-overlay-net using the overlay provider driver."
                    }
                ],
                "checkCommand": "docker network ls",
                "expectedOutput": "swarm-overlay-net"
            },
            {
                "id": "swarm-step-3",
                "title": "Deploy Load-Balanced Service Stack",
                "instruction": "Write a compose stack file representing a load-balanced NGINX service with replication config, and deploy it to the Swarm.",
                "summary": "Deploy service stack.",
                "whyNeeded": "Defining a declarative stack ensures Swarm schedules, links, and manages container groups uniformly.",
                "pillarConnection": "Operational Excellence",
                "commands": [
                    {
                        "text": "cat <<'EOF' > stack-config.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8000:80\"\n    deploy:\n      replicas: 3\n      update_config:\n        parallelism: 1\n        delay: 5s\nEOF",
                        "explanation": "Writes a Swarm-compliant configuration declaring a web service mapped to port 8000 with 3 replicas."
                    },
                    {
                        "text": "docker stack deploy -c stack-config.yml my-web-stack",
                        "explanation": "Deploys the compose stack file to the active Swarm cluster manager."
                    }
                ],
                "checkCommand": "grep \"replicas: 3\" stack-config.yml",
                "expectedOutput": "replicas: 3"
            },
            {
                "id": "swarm-step-4",
                "title": "Scale Service Replicas Dynamically",
                "instruction": "Instantly scale up the web stack service replicas to handle additional traffic demands.",
                "summary": "Scale service replicas.",
                "whyNeeded": "Scaling replicas allows the application cluster to scale up capacity horizontally in response to spike loads.",
                "pillarConnection": "Performance",
                "commands": [
                    {
                        "text": "docker service scale my-web-stack_web=6",
                        "explanation": "Commands Swarm scheduler to provision 3 additional replica containers, increasing the total count to 6."
                    }
                ],
                "checkCommand": "docker service ls",
                "expectedOutput": "6/6"
            },
            {
                "id": "swarm-step-5",
                "title": "Verify Swarm Routing Mesh",
                "instruction": "Inspect active container tasks and verify the routing load balancer mesh using local endpoint requests.",
                "summary": "Verify load balancing routing.",
                "whyNeeded": "Validating the ingress routing mesh confirms Swarm successfully redirects host port 8000 traffic across all replicas.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker service ps my-web-stack_web",
                        "explanation": "Lists the running tasks, their hosting node locations, and their operational status."
                    },
                    {
                        "text": "curl http://localhost:8000",
                        "explanation": "Issues requests to the mesh entry port to test responsive server routing."
                    }
                ],
                "checkCommand": "docker service ps my-web-stack_web --format '{{.CurrentState}}' | head -1",
                "expectedOutput": "Running"
            }
        ]
    },
    {
        "projectId": "multi-stage-build-optimization",
        "environment": "docker",
        "description": "Optimize Dockerfiles using multi-stage builds to create tiny, high-security, high-performance container images.",
        "objective": "Build a single-stage Node image, rewrite it using a multi-stage Dockerfile to isolate runtime dependencies, cache npm modules efficiently, and verify image footprint.",
        "missionNumber": 1,
        "totalMissions": 10,
        "xpReward": 250,
        "steps": [
            {
                "id": "opt-step-1",
                "title": "Inspect Single-Stage Build Footprint",
                "instruction": "Create a dummy Node application file and a basic single-stage Dockerfile that builds the entire environment in one image.",
                "summary": "Create single-stage image.",
                "whyNeeded": "Single-stage builds bundle heavy developer toolchains (npm, source code, node_modules) into the production image, increasing vulnerability surface and load times.",
                "pillarConnection": "Cost",
                "commands": [
                    {
                        "text": "echo \"console.log('App running!');\" > server.js",
                        "explanation": "Creates a minimal JavaScript source file."
                    },
                    {
                        "text": "cat <<'EOF' > Dockerfile.fat\nFROM node:20\nWORKDIR /app\nCOPY . .\nRUN npm install express\nCMD [\"node\", \"server.js\"]\nEOF",
                        "explanation": "Declares a traditional Dockerfile based on the full Node image (~1 GB) which copies everything and installs dependencies."
                    },
                    {
                        "text": "docker build -t app-fat -f Dockerfile.fat .",
                        "explanation": "Builds the fat image from Dockerfile.fat."
                    }
                ],
                "checkCommand": "grep \"FROM node:20\" Dockerfile.fat",
                "expectedOutput": "FROM node:20"
            },
            {
                "id": "opt-step-2",
                "title": "Create Optimized Multi-Stage Dockerfile",
                "instruction": "Write a multi-stage Dockerfile using separate `builder` and lightweight `runner` environment stages.",
                "summary": "Create multi-stage Dockerfile.",
                "whyNeeded": "Multi-stage builds allow compiling in a heavy stage, and copying only compiled production build artifacts into a lightweight runtime image (~100 MB).",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "cat <<'EOF' > Dockerfile.optimized\nFROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install express\nCOPY server.js .\n\nFROM node:20-alpine\nWORKDIR /app\nCOPY --from=builder /app/node_modules ./node_modules\nCOPY --from=builder /app/server.js ./server.js\nUSER node\nCMD [\"node\", \"server.js\"]\nEOF",
                        "explanation": "Creates an optimized build setup: 'builder' compiles modules; final stage inherits alpine node and copies only dependencies and app logic, dropping npm tools. It also switches to non-root USER node."
                    }
                ],
                "checkCommand": "grep \"AS builder\" Dockerfile.optimized",
                "expectedOutput": "AS builder"
            },
            {
                "id": "opt-step-3",
                "title": "Build the Optimized Production Image",
                "instruction": "Build the multi-stage optimized Dockerfile to compile and package your application.",
                "summary": "Build the optimized image.",
                "whyNeeded": "Executing the multi-stage build outputs a secure, minimal runtime image containing no package manager or development cache.",
                "pillarConnection": "Performance",
                "commands": [
                    {
                        "text": "docker build -t app-optimized -f Dockerfile.optimized .",
                        "explanation": "Builds the optimized production-ready container image."
                    }
                ],
                "checkCommand": "docker images",
                "expectedOutput": "app-optimized"
            },
            {
                "id": "opt-step-4",
                "title": "Compare Image File Sizes",
                "instruction": "Query local docker images list to inspect the exact sizes of `app-fat` vs `app-optimized`.",
                "summary": "Compare build sizes.",
                "whyNeeded": "Verifying size differences illustrates the significant savings in disk space, download speeds, and storage fees.",
                "pillarConnection": "Cost",
                "commands": [
                    {
                        "text": "docker images --format \"{{.Repository}}: {{.Size}}\" | grep app-",
                        "explanation": "Prints out size details of both compiled container images for visual review."
                    }
                ],
                "checkCommand": "docker images | grep app-optimized",
                "expectedOutput": "app-optimized"
            },
            {
                "id": "opt-step-5",
                "title": "Run and Test Optimized Image",
                "instruction": "Start the optimized container and inspect execution logs to confirm app function.",
                "summary": "Verify optimized container runtime.",
                "whyNeeded": "Testing ensures the minimized environment still contains all necessary libraries to execute JavaScript processes correctly.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker run --rm --name optimized-test app-optimized",
                        "explanation": "Runs the optimized container, showing the stdout output from server.js, then auto-deletes the container on exit."
                    }
                ],
                "checkCommand": "docker run --rm app-optimized",
                "expectedOutput": "App running!"
            }
        ]
    },
    {
        "projectId": "persistent-storage",
        "environment": "docker",
        "description": "Configure persistent docker volumes and bind mounts to ensure database states and application logs survive container reboots and deletions.",
        "objective": "Create a named storage volume, mount it to a database service container, load mock database records, delete the container, and verify data persistence in a replacement container.",
        "missionNumber": 1,
        "totalMissions": 10,
        "xpReward": 200,
        "steps": [
            {
                "id": "storage-step-1",
                "title": "Create Named Docker Volume",
                "instruction": "Provision a named Docker storage volume to handle container log database records.",
                "summary": "Create named volume.",
                "whyNeeded": "Named volumes are managed directly by Docker storage drivers, abstracting host filesystem configurations.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker volume create database-storage",
                        "explanation": "Tells Docker to create a persistent storage volume named database-storage."
                    }
                ],
                "checkCommand": "docker volume ls",
                "expectedOutput": "database-storage"
            },
            {
                "id": "storage-step-2",
                "title": "Mount Volume to Database Container",
                "instruction": "Launch a SQL database container, mapping the newly created named volume to the internal database storage folder path `/data`.",
                "summary": "Mount volume to container.",
                "whyNeeded": "Mounting the volume mapping redirects container disk writes onto the host system, surviving container deletion cycles.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker run -d --name sql-db-server -v database-storage:/data -e DB_INIT=true alpine sleep 3600",
                        "explanation": "Starts a background container named sql-db-server mounting database-storage to its internal /data directory."
                    }
                ],
                "checkCommand": "docker inspect sql-db-server | grep -i volume",
                "expectedOutput": "volume"
            },
            {
                "id": "storage-step-3",
                "title": "Populate Mock Data records",
                "instruction": "Write mock database logs to a file inside the mounted volume directory `/data`.",
                "summary": "Write data records to volume.",
                "whyNeeded": "Writing records allows testing that files written to the volume survive container destruction.",
                "pillarConnection": "Operational Excellence",
                "commands": [
                    {
                        "text": "docker exec -it sql-db-server sh -c \"echo 'DB_STATE=100' > /data/db_records.txt\"",
                        "explanation": "Runs a script inside the container to write mock DB state to the mounted volume."
                    }
                ],
                "checkCommand": "docker exec sql-db-server cat /data/db_records.txt",
                "expectedOutput": "DB_STATE=100"
            },
            {
                "id": "storage-step-4",
                "title": "Destroy the Primary Container",
                "instruction": "Force delete the database container to simulate service failure or host container upgrades.",
                "summary": "Destroy active container.",
                "whyNeeded": "Simulating container destruction proves that application state is decoupled from container lifecycle state.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker rm -f sql-db-server",
                        "explanation": "Forcibly stops and removes the sql-db-server container."
                    }
                ],
                "checkCommand": "docker ps -a",
                "expectedOutput": ""
            },
            {
                "id": "storage-step-5",
                "title": "Verify Storage Persistence",
                "instruction": "Launch a new database container mounting the same volume and verify that the database file records exist intact.",
                "summary": "Verify volume persistence.",
                "whyNeeded": "Confirming data availability validates that the storage layers are successfully persisted outside the destroyed container.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker run -d --name replacement-db-server -v database-storage:/data alpine sleep 3600",
                        "explanation": "Starts a new container mounting the database-storage volume to /data."
                    },
                    {
                        "text": "docker exec -it replacement-db-server cat /data/db_records.txt",
                        "explanation": "Reads the text file in the volume to check if mock logs are recovered."
                    }
                ],
                "checkCommand": "docker exec replacement-db-server cat /data/db_records.txt",
                "expectedOutput": "DB_STATE=100"
            }
        ]
    },
    {
        "projectId": "custom-bridge-networking",
        "environment": "docker",
        "description": "Design custom bridge networks to isolate container communication, secure internal ports, and route external service APIs.",
        "objective": "Create a custom bridge network, launch isolated app service containers, ping containers using built-in DNS names, map host web proxy routing, and verify network rules.",
        "missionNumber": 1,
        "totalMissions": 10,
        "xpReward": 250,
        "steps": [
            {
                "id": "net-step-1",
                "title": "Create custom Bridge Network",
                "instruction": "Create a custom user-defined bridge network named `isolated-app-net`.",
                "summary": "Create bridge network.",
                "whyNeeded": "Default bridge networks lack automatic DNS service resolution. Custom bridge networks provide internal DNS discovery and network boundary security.",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "docker network create --driver bridge isolated-app-net",
                        "explanation": "Creates a bridge network driver instance named isolated-app-net."
                    }
                ],
                "checkCommand": "docker network ls",
                "expectedOutput": "isolated-app-net"
            },
            {
                "id": "net-step-2",
                "title": "Launch Services in the Custom Network",
                "instruction": "Run a database container and an API backend container inside the custom network space.",
                "summary": "Run containers inside custom network.",
                "whyNeeded": "Running containers inside user-defined networks isolates them from unauthorized default subnet routing.",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "docker run -d --name db-service --network isolated-app-net alpine sleep 3600",
                        "explanation": "Launches the backend db-service container attached to isolated-app-net network."
                    },
                    {
                        "text": "docker run -d --name api-service --network isolated-app-net alpine sleep 3600",
                        "explanation": "Launches the api-service container attached to the same network."
                    }
                ],
                "checkCommand": "docker ps --filter network=isolated-app-net",
                "expectedOutput": "api-service"
            },
            {
                "id": "net-step-3",
                "title": "Verify Internal DNS Resolution",
                "instruction": "Ping the `db-service` from the `api-service` container using its container name as host address.",
                "summary": "Test container DNS resolution.",
                "whyNeeded": "Testing DNS name queries confirms that custom bridge networks automatically map container names to virtual IP addresses.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker exec -it api-service ping -c 3 db-service",
                        "explanation": "Runs network ping checks from inside api-service to verify DNS resolution for db-service."
                    }
                ],
                "checkCommand": "docker exec api-service ping -c 1 db-service",
                "expectedOutput": "packets transmitted"
            },
            {
                "id": "net-step-4",
                "title": "Deploy Gateway with Host Port Mapping",
                "instruction": "Launch a gateway NGINX web server proxy inside the network, exposing host port 8080 to route external web traffic to internal API backend.",
                "summary": "Deploy external mapping gateway.",
                "whyNeeded": "Mapping gateway ports provides controlled ingress routing while keeping database instances hidden from public networks.",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "docker run -d --name web-gateway --network isolated-app-net -p 8080:80 nginx:alpine",
                        "explanation": "Starts NGINX proxy container mapped to external port 8080."
                    }
                ],
                "checkCommand": "docker ps",
                "expectedOutput": "web-gateway"
            },
            {
                "id": "net-step-5",
                "title": "Verify Network Ingress Connectivity",
                "instruction": "Query the gateway from the host to verify network routing.",
                "summary": "Verify web routing.",
                "whyNeeded": "Querying the host port validates that host bridge interfaces are forwarding traffic to internal subnet targets successfully.",
                "pillarConnection": "Performance",
                "commands": [
                    {
                        "text": "curl http://localhost:8080",
                        "explanation": "Sends HTTP request to port 8080 to inspect responsive server greeting."
                    }
                ],
                "checkCommand": "curl -I http://localhost:8080",
                "expectedOutput": "HTTP/1.1 200 OK"
            }
        ]
    },
    {
        "projectId": "docker-cicd-pipelines",
        "environment": "docker",
        "description": "Construct declarative pipelines using GitHub Actions workflows to automate container image builds, tagging, caching, and registry updates.",
        "objective": "Write a pipeline workflow file, configure container build cache steps, define multi-tag deployments, and verify build action configurations.",
        "missionNumber": 1,
        "totalMissions": 10,
        "xpReward": 250,
        "steps": [
            {
                "id": "cicd-step-1",
                "title": "Configure Directory Layout",
                "instruction": "Prepare local workflow folder configurations to host declarative GitHub Actions pipeline scripts.",
                "summary": "Create workflows configuration path.",
                "whyNeeded": "GitHub Actions parser requires pipeline descriptors to be located under the `.github/workflows` folder path.",
                "pillarConnection": "Operational Excellence",
                "commands": [
                    {
                        "text": "mkdir -p .github/workflows",
                        "explanation": "Provisions folders on the local system workspace path."
                    }
                ],
                "checkCommand": "ls -d .github/workflows",
                "expectedOutput": ".github/workflows"
            },
            {
                "id": "cicd-step-2",
                "title": "Write Pipeline Workflow Descriptor",
                "instruction": "Write a pipeline workflow YAML declaring build triggers and container build jobs.",
                "summary": "Write actions workflow configuration.",
                "whyNeeded": "Workflow files define build triggers, runtime executors, and job orchestration matrices.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "cat <<'EOF' > .github/workflows/docker-ci.yml\nname: Container CI/CD\non:\n  push:\n    branches: [ main ]\njobs:\n  build-and-push:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Checkout code\n        uses: actions/checkout@v4\nEOF",
                        "explanation": "Creates a workflow file triggered on commits to main branch using Ubuntu virtual builders."
                    }
                ],
                "checkCommand": "grep \"name: Container CI/CD\" .github/workflows/docker-ci.yml",
                "expectedOutput": "name: Container CI/CD"
            },
            {
                "id": "cicd-step-3",
                "title": "Add Registry Login & Build Actions",
                "instruction": "Append official Docker build-push steps and metadata tags configs into your workflow document.",
                "summary": "Append build steps to actions file.",
                "whyNeeded": "Authenticating with target registries ensures secure upload access paths for private container images.",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "cat <<'EOF' >> .github/workflows/docker-ci.yml\n      - name: Log in to Registry\n        uses: docker/login-action@v3\n        with:\n          registry: ghcr.io\n          username: ${{ github.actor }}\n          password: ${{ secrets.GITHUB_TOKEN }}\n      - name: Build and Push Image\n        uses: docker/build-push-action@v5\n        with:\n          push: true\n          tags: ghcr.io/${{ github.repository }}:latest\nEOF",
                        "explanation": "Appends registry authentication parameters and the image build-push action config."
                    }
                ],
                "checkCommand": "grep \"ghcr.io\" .github/workflows/docker-ci.yml",
                "expectedOutput": "ghcr.io"
            },
            {
                "id": "cicd-step-4",
                "title": "Configure Build Layer Cache Settings",
                "instruction": "Update the build-push action configurations to reuse cache layers to speed up execution times.",
                "summary": "Enable build layer caching.",
                "whyNeeded": "Caching layer outputs reduces runner compile times and network costs by only building modified layer segments.",
                "pillarConnection": "Cost",
                "commands": [
                    {
                        "text": "cat <<'EOF' > .github/workflows/docker-ci.yml\nname: Container CI/CD\non:\n  push:\n    branches: [ main ]\njobs:\n  build-and-push:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Checkout code\n        uses: actions/checkout@v4\n      - name: Log in to Registry\n        uses: docker/login-action@v3\n        with:\n          registry: ghcr.io\n          username: ${{ github.actor }}\n          password: ${{ secrets.GITHUB_TOKEN }}\n      - name: Build and Push Image\n        uses: docker/build-push-action@v5\n        with:\n          push: true\n          tags: ghcr.io/${{ github.repository }}:latest\n          cache-from: type=gha\n          cache-to: type=gha,mode=max\nEOF",
                        "explanation": "Rewrites the workflow configuration file to configure GitHub Actions cache drivers (type=gha)."
                    }
                ],
                "checkCommand": "grep \"cache-from: type=gha\" .github/workflows/docker-ci.yml",
                "expectedOutput": "cache-from: type=gha"
            },
            {
                "id": "cicd-step-5",
                "title": "Verify Workflow File Integrity",
                "instruction": "Inspect workflow syntax to verify that structure conforms to GitHub standards.",
                "summary": "Validate actions workflow.",
                "whyNeeded": "Validating workflow documents avoids deployment failures due to YAML formatting issues.",
                "pillarConnection": "Operational Excellence",
                "commands": [
                    {
                        "text": "cat .github/workflows/docker-ci.yml",
                        "explanation": "Outputs the final YAML file layout to local terminal for visual configuration review."
                    }
                ],
                "checkCommand": "cat .github/workflows/docker-ci.yml",
                "expectedOutput": "cache-to: type=gha,mode=max"
            }
        ]
    },
    {
        "projectId": "container-monitoring",
        "environment": "docker",
        "description": "Establish a full-featured container monitoring stack using Prometheus, Grafana, and cAdvisor daemon telemetry collector.",
        "objective": "Write Prometheus scraping rules, spin up Prometheus & Grafana services, deploy a cAdvisor collector to query container stats, and verify metric endpoints.",
        "missionNumber": 1,
        "totalMissions": 10,
        "xpReward": 300,
        "steps": [
            {
                "id": "mon-step-1",
                "title": "Create Prometheus Scraping Rules",
                "instruction": "Create a `prometheus.yml` configuration declaring scraping targets and telemetry intervals.",
                "summary": "Write scraping configuration.",
                "whyNeeded": "Scraping rules define how often Prometheus fetches metrics and what endpoints host metric APIs.",
                "pillarConnection": "Operational Excellence",
                "commands": [
                    {
                        "text": "cat <<'EOF' > prometheus.yml\nglobal:\n  scrape_interval: 5s\nscrape_configs:\n  - job_name: 'cadvisor'\n    static_configs:\n      - targets: ['cadvisor:8080']\nEOF",
                        "explanation": "Configures Prometheus to pull container metrics from cAdvisor target on port 8080 every 5 seconds."
                    }
                ],
                "checkCommand": "grep \"targets: ['cadvisor:8080']\" prometheus.yml",
                "expectedOutput": "targets: ['cadvisor:8080']"
            },
            {
                "id": "mon-step-2",
                "title": "Deploy cAdvisor Telemetry Collector",
                "instruction": "Launch Google cAdvisor container daemon with root filesystem path volume mapping permissions.",
                "summary": "Deploy cAdvisor collector.",
                "whyNeeded": "cAdvisor queries core container process directories directly to collect CPU, memory, and disk usage statistics.",
                "pillarConnection": "Performance",
                "commands": [
                    {
                        "text": "docker run -d --name=cadvisor -p 8081:8080 -v /:/rootfs:ro -v /var/run:/var/run:ro -v /sys:/sys:ro -v /var/lib/docker/:/var/lib/docker:ro gcr.io/cadvisor/cadvisor:v0.47.0",
                        "explanation": "Launches the cAdvisor container mapping system filesystem locations as read-only volumes to enable metrics collection."
                    }
                ],
                "checkCommand": "docker ps",
                "expectedOutput": "cadvisor"
            },
            {
                "id": "mon-step-3",
                "title": "Launch Prometheus Service Daemon",
                "instruction": "Launch Prometheus, mounting your `prometheus.yml` file to guide target scanning.",
                "summary": "Launch Prometheus service.",
                "whyNeeded": "Prometheus functions as the time-series datastore that registers, aggregates, and stores metric telemetry.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker run -d --name=prometheus -p 9090:9090 -v $(pwd)/prometheus.yml:/etc/prometheus/prometheus.yml prom/prometheus:latest",
                        "explanation": "Launches Prometheus bound to host port 9090, passing the local scraping config file as a volume mapping."
                    }
                ],
                "checkCommand": "docker inspect prometheus | grep -i prometheus.yml",
                "expectedOutput": "prometheus.yml"
            },
            {
                "id": "mon-step-4",
                "title": "Launch Grafana Visualisation Server",
                "instruction": "Launch Grafana server instance to enable web dashboard configurations.",
                "summary": "Launch Grafana visualization server.",
                "whyNeeded": "Grafana provides visual dashboards to monitor queries, chart metrics, and setup alert thresholds.",
                "pillarConnection": "Operational Excellence",
                "commands": [
                    {
                        "text": "docker run -d --name=grafana -p 3000:3000 grafana/grafana:latest",
                        "explanation": "Launches Grafana server listening on port 3000."
                    }
                ],
                "checkCommand": "docker ps",
                "expectedOutput": "grafana"
            },
            {
                "id": "mon-step-5",
                "title": "Verify Metric Collection Endpoints",
                "instruction": "Query Prometheus metric targets endpoint to verify cAdvisor metric collection status.",
                "summary": "Verify metric scraping endpoints.",
                "whyNeeded": "Confirming telemetry status validates that Prometheus is successfully compiling real-time container metrics.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "curl http://localhost:9090/api/v1/targets",
                        "explanation": "Sends query to Prometheus API to confirm target list is active and healthy."
                    }
                ],
                "checkCommand": "curl -s http://localhost:9090/api/v1/targets | grep -o 'health\":\"up'",
                "expectedOutput": "health\":\"up"
            }
        ]
    },
    {
        "projectId": "image-security-hardening",
        "environment": "docker",
        "description": "Scan and secure container images to prevent runtime compromise, applying privilege reduction and read-only filesystem policies.",
        "objective": "Run image vulnerability scans, modify image configs to run as non-root users, build hardened images, run containers with restricted write permissions, and verify privileges.",
        "missionNumber": 1,
        "totalMissions": 10,
        "xpReward": 250,
        "steps": [
            {
                "id": "sec-step-1",
                "title": "Audit Image with Vulnerability Scanner",
                "instruction": "Scan a standard target image with Trivy security tool to locate vulnerabilities.",
                "summary": "Run image vulnerability scan.",
                "whyNeeded": "Scanning images before deployment detects system libraries containing vulnerabilities, allowing administrators to patch packages.",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy:latest image nginx:alpine",
                        "explanation": "Executes Trivy scanner mounting docker.sock to read and audit local NGINX image layers."
                    }
                ],
                "checkCommand": "docker run --rm aquasec/trivy:latest --version",
                "expectedOutput": "Version:"
            },
            {
                "id": "sec-step-2",
                "title": "Write Hardened Dockerfile Base",
                "instruction": "Create a Dockerfile applying security best practices: using non-root users, disabling terminal shells, and setting restricted filesystem permissions.",
                "summary": "Write hardened Dockerfile.",
                "whyNeeded": "Running containers as root users is a severe vulnerability. If container breakout occurs, attackers inherit full host root permissions.",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "cat <<'EOF' > Dockerfile.secure\nFROM alpine:latest\nRUN addgroup -S appgroup && adduser -S appuser -G appgroup\nUSER appuser\nCMD [\"sleep\", \"3600\"]\nEOF",
                        "explanation": "Declares basic Alpine runtime, provisions custom system user appuser, and configures the default executor to appuser (USER appuser)."
                    }
                ],
                "checkCommand": "grep \"USER appuser\" Dockerfile.secure",
                "expectedOutput": "USER appuser"
            },
            {
                "id": "sec-step-3",
                "title": "Build and Tag Hardened Image",
                "instruction": "Compile your secure Dockerfile to generate a hardened container base image.",
                "summary": "Build hardened image.",
                "whyNeeded": "Building generates container layers configured natively to reject root privilege elevations.",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "docker build -t custom-app-secure -f Dockerfile.secure .",
                        "explanation": "Instructs Docker engine to compile the security Dockerfile into custom-app-secure image."
                    }
                ],
                "checkCommand": "docker images",
                "expectedOutput": "custom-app-secure"
            },
            {
                "id": "sec-step-4",
                "title": "Enforce Read-Only Filesystem Policies",
                "instruction": "Launch the hardened container with read-only root filesystems and drop all default Linux capabilities.",
                "summary": "Run container with read-only policies.",
                "whyNeeded": "Restricting write access preventing attackers from installing malware payloads or modifying critical filesystems if runtime exploits occur.",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "docker run -d --name secure-container-test --read-only --cap-drop=ALL custom-app-secure",
                        "explanation": "Runs container with read-only root system (--read-only) and strips all default kernel capability flags (--cap-drop=ALL)."
                    }
                ],
                "checkCommand": "docker inspect secure-container-test | grep -i readOnlyRootfs",
                "expectedOutput": "true"
            },
            {
                "id": "sec-step-5",
                "title": "Verify Privilege Enforcement",
                "instruction": "Query container executor logs and test write permissions to confirm policies are working correctly.",
                "summary": "Verify privilege restrictions.",
                "whyNeeded": "Testing confirms the container blocks file writes and runs under the restricted user ID (UID).",
                "pillarConnection": "Security",
                "commands": [
                    {
                        "text": "docker exec -it secure-container-test whoami",
                        "explanation": "Returns active user name, which should be appuser (non-root)."
                    },
                    {
                        "text": "docker exec -it secure-container-test touch /test-file",
                        "explanation": "Attempts to write to root filesystem, which fails with 'Read-only file system' error response."
                    }
                ],
                "checkCommand": "docker exec secure-container-test whoami",
                "expectedOutput": "appuser"
            }
        ]
    },
    {
        "projectId": "dockerizing-legacy-apps",
        "environment": "docker",
        "description": "Containerize legacy applications by encapsulating runtime dependencies, templating dynamic configurations, and forwarding logs to stdout.",
        "objective": "Audit legacy dependencies, write supervisord multi-process config, draft a Dockerfile with stdout forwarding, compile the image, and test legacy port responses.",
        "missionNumber": 1,
        "totalMissions": 10,
        "xpReward": 300,
        "steps": [
            {
                "id": "legacy-step-1",
                "title": "Create Supervisord Process Configuration",
                "instruction": "Create a `supervisord.conf` file to orchestrate legacy services (like HTTP servers and log rotation scripts) in a single container.",
                "summary": "Write supervisord configuration.",
                "whyNeeded": "Supervisord functions as a process manager to run multi-process legacy code securely without spawning multiple container layers.",
                "pillarConnection": "Operational Excellence",
                "commands": [
                    {
                        "text": "cat <<'EOF' > supervisord.conf\n[supervisord]\nnodaemon=true\n\n[program:legacy-web]\ncommand=python3 -m http.server 8080\nautorestart=true\nEOF",
                        "explanation": "Specifies nodaemon mode (runs in foreground) and declares a background legacy HTTP process running on port 8080."
                    }
                ],
                "checkCommand": "grep \"nodaemon=true\" supervisord.conf",
                "expectedOutput": "nodaemon=true"
            },
            {
                "id": "legacy-step-2",
                "title": "Draft Dockerfile with stdout Forwarding",
                "instruction": "Write a Dockerfile that installs system packages, configurations, supervisord, and forwards application logs to stdout.",
                "summary": "Write legacy Dockerfile.",
                "whyNeeded": "Redirecting local file logs to stdout ensures standard cloud metrics collectors can retrieve application logs without modifying legacy code.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "cat <<'EOF' > Dockerfile.legacy\nFROM ubuntu:22.04\nRUN apt-get update && apt-get install -y python3 supervisor\nCOPY supervisord.conf /etc/supervisor/supervisord.conf\nRUN ln -sf /dev/stdout /var/log/legacy-app.log\nEXPOSE 8080\nCMD [\"/usr/bin/supervisord\", \"-c\", \"/etc/supervisor/supervisord.conf\"]\nEOF",
                        "explanation": "Declares base OS, installs runtime, copies supervisors rules, symlinks logs to stdout, and registers supervisord launch command."
                    }
                ],
                "checkCommand": "grep \"/usr/bin/supervisord\" Dockerfile.legacy",
                "expectedOutput": "/usr/bin/supervisord"
            },
            {
                "id": "legacy-step-3",
                "title": "Compile Legacy Container Image",
                "instruction": "Compile the legacy Dockerfile to build your container image.",
                "summary": "Build legacy container image.",
                "whyNeeded": "Compiling packages the old OS libraries, config parameters, and execution drivers into a single container image.",
                "pillarConnection": "Cost",
                "commands": [
                    {
                        "text": "docker build -t legacy-app:1.0 -f Dockerfile.legacy .",
                        "explanation": "Compiles the custom legacy image target."
                    }
                ],
                "checkCommand": "docker images",
                "expectedOutput": "legacy-app"
            },
            {
                "id": "legacy-step-4",
                "title": "Run Legacy Application Container",
                "instruction": "Instantiate the legacy container mapped to port 8080 in background mode.",
                "summary": "Run legacy container.",
                "whyNeeded": "Launching the container runs supervisord, boot-strapping legacy web services within the container wrapper namespaces.",
                "pillarConnection": "Reliability",
                "commands": [
                    {
                        "text": "docker run -d --name legacy-service -p 8082:8080 legacy-app:1.0",
                        "explanation": "Starts the legacy app, exposing the internal web interface on host port 8082."
                    }
                ],
                "checkCommand": "docker ps",
                "expectedOutput": "legacy-service"
            },
            {
                "id": "legacy-step-5",
                "title": "Verify Legacy Service Output",
                "instruction": "Issue web requests to verification port 8082 and check supervisord status reports.",
                "summary": "Verify legay system routing.",
                "whyNeeded": "Verifying responsiveness proves that supervisord is correctly running legacy server services and routing traffic.",
                "pillarConnection": "Performance",
                "commands": [
                    {
                        "text": "curl http://localhost:8082",
                        "explanation": "Sends HTTP request to the legacy web daemon mapped port."
                    },
                    {
                        "text": "docker logs legacy-service",
                        "explanation": "Inspects container logs to see supervisord boot logs and web queries."
                    }
                ],
                "checkCommand": "docker exec legacy-service supervisorctl status",
                "expectedOutput": "RUNNING"
            }
        ]
    }
];

export const dockerLabs: LabContent[] = [];

// Populate dockerLabs with both project and learning path IDs to ensure compatibility in both views
baseDockerLabs.forEach(lab => {
  // Add original
  dockerLabs.push(lab);
  
  // Add mapped aliases
  const aliasIdMap: Record<string, string> = {
    'linux-server-setup': 'docker-linux-server',
    'private-docker-registry': 'docker-private-registry',
    'load-balancing-with-swarm': 'docker-swarm-cluster',
    'multi-stage-build-optimization': 'docker-optimization',
    'persistent-storage': 'docker-volumes-persistent',
    'custom-bridge-networking': 'docker-networking-custom',
    'docker-cicd-pipelines': 'docker-cicd-github',
    'container-monitoring': 'docker-monitoring-prom',
    'image-security-hardening': 'docker-hardening-trivy',
    'dockerizing-legacy-apps': 'dockerizing-legacy-app',
  };

  const alias = aliasIdMap[lab.projectId];
  if (alias) {
    dockerLabs.push({
      ...lab,
      projectId: alias
    });
  }
});
