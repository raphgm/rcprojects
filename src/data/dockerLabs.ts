import { LabContent } from '../types/content';

export const dockerLabs: LabContent[] = [
    {
      projectId: "load-balancing-with-swarm",
      environment: "docker",
      description: "In this lab, you will learn how to set up load balancing with Docker Swarm.",
      objective: "Configure a load balancer with Docker Swarm to distribute traffic across multiple nodes.",
      missionNumber: 1,
      totalMissions: 10,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Docker and Docker Swarm on Three Nodes",
          instruction: "Install Docker and Docker Swarm on three separate nodes. You can use any Linux distribution, but for this lab, we will use Ubuntu.",
          summary: "Install Docker and Docker Swarm on three nodes.",
          whyNeeded: "To create a Swarm cluster, you need at least three nodes.",
          pillarConnection: "Security",
          repository: {
            name: "my-swarm-repo",
            url: "https://github.com/my-swarm-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo apt-get update",
              explanation: "Update the package list to ensure you have the latest packages."
            },
            {
              text: "sudo apt-get install docker.io",
              explanation: "Install Docker on the node."
            },
            {
              text: "sudo systemctl start docker",
              explanation: "Start the Docker service."
            },
            {
              text: "sudo systemctl enable docker",
              explanation: "Enable the Docker service to start automatically on boot."
            }
          ]
        },
        {
          id: "step-2",
          title: "Initialize the Swarm Cluster",
          instruction: "Initialize the Swarm cluster on one of the nodes. You can use the `docker swarm init` command to initialize the Swarm cluster.",
          summary: "Initialize the Swarm cluster.",
          whyNeeded: "To create a Swarm cluster, you need to initialize it on one of the nodes.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-swarm-repo",
            url: "https://github.com/my-swarm-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker swarm init",
              explanation: "Initialize the Swarm cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Add Nodes to the Swarm Cluster",
          instruction: "Add the other two nodes to the Swarm cluster using the `docker swarm join` command.",
          summary: "Add nodes to the Swarm cluster.",
          whyNeeded: "To create a Swarm cluster, you need to add at least two more nodes.",
          pillarConnection: "Cost",
          repository: {
            name: "my-swarm-repo",
            url: "https://github.com/my-swarm-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker swarm join --token <token> <node-ip>:2377",
              explanation: "Add a node to the Swarm cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Load Balancer Service",
          instruction: "Create a load balancer service using the `docker service create` command.",
          summary: "Create a load balancer service.",
          whyNeeded: "To distribute traffic across multiple nodes, you need to create a load balancer service.",
          pillarConnection: "Security",
          repository: {
            name: "my-swarm-repo",
            url: "https://github.com/my-swarm-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker service create --name load-balancer --replicas 3 -p 80:80 --constraint node.role==worker nginx",
              explanation: "Create a load balancer service with three replicas and constrain it to worker nodes."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Load Balancer Service",
          instruction: "Verify the load balancer service using the `docker service ps` command.",
          summary: "Verify the load balancer service.",
          whyNeeded: "To ensure the load balancer service is working correctly, you need to verify it.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-swarm-repo",
            url: "https://github.com/my-swarm-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker service ps load-balancer",
              explanation: "Verify the load balancer service."
            }
          ]
        }
      ]
    },
    {
      projectId: "persistent-storage",
      environment: "docker",
      description: "This lab demonstrates the use of persistent storage with Docker.",
      objective: "Configure persistent storage for a Docker container.",
      missionNumber: 1,
      totalMissions: 10,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Volume",
          instruction: "Create a Docker volume using the `docker volume create` command.",
          summary: "Create a Docker volume to persist data.",
          whyNeeded: "Persistent storage is required to store data even after the container is deleted.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker volume create my-volume",
              explanation: "Create a Docker volume named 'my-volume'."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Docker Container with Persistent Storage",
          instruction: "Create a Docker container using the `docker run` command and mount the persistent volume.",
          summary: "Create a Docker container with persistent storage.",
          whyNeeded: "Persistent storage is required to store data even after the container is deleted.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker run -d --name my-container -v my-volume:/app my-image",
              explanation: "Create a Docker container named 'my-container' and mount the 'my-volume' to the '/app' directory in the container."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Persistent Storage",
          instruction: "Verify that the data is persisted by checking the container logs.",
          summary: "Verify that the data is persisted.",
          whyNeeded: "Verify that the data is persisted to ensure that the persistent storage is working correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker logs my-container",
              explanation: "Check the container logs to verify that the data is persisted."
            }
          ]
        }
      ]
    },
    {
      projectId: "image-security-hardening",
      environment: "docker",
      description: "This lab focuses on image security hardening with Docker, emphasizing best practices for securing Docker images and containers.",
      objective: "By the end of this lab, learners will be able to identify and implement security measures to harden Docker images and containers.",
      missionNumber: 1,
      totalMissions: 10,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Dockerfile with Security Best Practices",
          instruction: "Create a Dockerfile that includes security best practices, such as setting the base image, setting the working directory, and copying files.",
          summary: "Create a Dockerfile with security best practices.",
          whyNeeded: "A Dockerfile with security best practices ensures that the image is secure and follows industry standards.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker run -it --rm -v $(pwd):/app -w /app ubuntu:latest bash",
              explanation: "Create a new Ubuntu container to test the Dockerfile."
            },
            {
              text: "echo 'FROM ubuntu:latest' > Dockerfile",
              explanation: "Create a new Dockerfile with the base image set to Ubuntu."
            },
            {
              text: "echo 'WORKDIR /app' >> Dockerfile",
              explanation: "Set the working directory in the Dockerfile."
            },
            {
              text: "echo 'COPY . /app/' >> Dockerfile",
              explanation: "Copy files from the current directory into the container."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Use Multi-Stage Builds for Image Size Reduction",
          instruction: "Use multi-stage builds to reduce the size of the Docker image.",
          summary: "Use multi-stage builds to reduce image size.",
          whyNeeded: "Multi-stage builds reduce the size of the Docker image, making it more secure and efficient.",
          pillarConnection: "Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'FROM ubuntu:latest AS build' > Dockerfile",
              explanation: "Create a new Dockerfile with a multi-stage build."
            },
            {
              text: "echo 'RUN apt-get update && apt-get install -y gcc' >> Dockerfile",
              explanation: "Install dependencies in the build stage."
            },
            {
              text: "echo 'FROM ubuntu:latest' >> Dockerfile",
              explanation: "Create a new stage for the final image."
            },
            {
              text: "echo 'COPY --from=build /app /app' >> Dockerfile",
              explanation: "Copy files from the build stage into the final image."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Use Docker Content Trust (DCT) for Image Signing",
          instruction: "Use Docker Content Trust (DCT) to sign the Docker image.",
          summary: "Use DCT to sign the Docker image.",
          whyNeeded: "DCT ensures the integrity and authenticity of the Docker image.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker trust sign my-image:latest",
              explanation: "Sign the Docker image using DCT."
            },
            {
              text: "docker trust inspect my-image:latest",
              explanation: "Verify the signature of the Docker image."
            }
          ]
        }
      ]
    }
];
