import { LabContent } from '../types/content';

export const devopsCourseLabs: LabContent[] = [
    {
      projectId: "devops-intro-fallback-1",
      environment: "linux",
      description: "In this lab, you will learn the basics of container orchestration using Kubernetes.",
      objective: "Deploy a simple web application using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image",
          instruction: "Create a Docker image for the web application.",
          summary: "Create a Dockerfile and build the image.",
          whyNeeded: "To deploy the web application in a containerized environment.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker run -it --rm -v $(pwd):/app node:14-alpine sh",
              explanation: "Create a new shell session in a Node.js 14 Alpine image."
            },
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a new Dockerfile to build the image."
            },
            {
              text: "FROM node:14-alpine",
              explanation: "Use the official Node.js 14 Alpine image as the base image."
            },
            {
              text: "WORKDIR /app",
              explanation: "Set the working directory to /app."
            },
            {
              text: "COPY package*.json .",
              explanation: "Copy the package.json file into the container."
            },
            {
              text: "RUN npm install",
              explanation: "Install the dependencies specified in package.json."
            },
            {
              text: "COPY . .",
              explanation: "Copy the application code into the container."
            },
            {
              text: "RUN npm run build",
              explanation: "Build the application using npm run build."
            },
            {
              text: "EXPOSE 80",
              explanation: "Expose port 80 to the host machine."
            },
            {
              text: "CMD [\"node\", \"server.js\"]",
              explanation: "Set the default command to run the server.js file."
            },
            {
              text: "EOF",
              explanation: "End of the Dockerfile."
            },
            {
              text: "docker build -t my-web-app .",
              explanation: "Build the Docker image with the name my-web-app."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment for the web application.",
          summary: "Create a YAML file to define the deployment.",
          whyNeeded: "To manage the deployment and scaling of the web application.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a new YAML file to define the deployment."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the kind of resource to create."
            },
            {
              text: "metadata:",
              explanation: "Define the metadata for the deployment."
            },
            {
              text: "  name: my-web-app",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Define the specification for the deployment."
            },
            {
              text: "  replicas: 3",
              explanation: "Specify the number of replicas to create."
            },
            {
              text: "  selector:",
              explanation: "Define the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels to match."
            },
            {
              text: "      app: my-web-app",
              explanation: "Specify the label to match."
            },
            {
              text: "  template:",
              explanation: "Define the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Define the metadata for the template."
            },
            {
              text: "      labels:",
              explanation: "Specify the labels for the template."
            },
            {
              text: "        app: my-web-app",
              explanation: "Specify the label for the template."
            },
            {
              text: "    spec:",
              explanation: "Define the specification for the template."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the template."
            },
            {
              text: "      - name: my-web-app",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: my-web-app:latest",
              explanation: "Specify the image to use for the container."
            },
            {
              text: "        ports:",
              explanation: "Specify the ports to expose."
            },
            {
              text: "        - containerPort: 80",
              explanation: "Specify the port to expose."
            },
            {
              text: "EOF",
              explanation: "End of the YAML file."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration to the cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Deployment",
          instruction: "Verify the deployment of the web application.",
          summary: "Check the status of the deployment and the pods.",
          whyNeeded: "To ensure the web application is deployed correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the status of the deployment."
            },
            {
              text: "kubectl get pods",
              explanation: "Get the status of the pods."
            },
            {
              text: "kubectl describe deployment my-web-app",
              explanation: "Get the detailed description of the deployment."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-3",
      environment: "linux",
      description: "This lab focuses on configuration management using Ansible and Docker.",
      objective: "Students will learn to use Ansible to manage Docker containers.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Ansible and Docker",
          instruction: "Install Ansible and Docker on your Linux system.",
          summary: "Install required tools for the lab.",
          whyNeeded: "Ansible is used for configuration management and Docker is used for containerization.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt update",
              explanation: "Update the package list to ensure we have the latest versions of Ansible and Docker."
            },
            {
              text: "sudo apt install ansible docker.io",
              explanation: "Install Ansible and Docker using the package manager."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Dockerfile",
          instruction: "Create a Dockerfile to build a simple web server image.",
          summary: "Create a Dockerfile to build a web server image.",
          whyNeeded: "A Dockerfile is required to build a Docker image.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a new file called Dockerfile using the here document syntax."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as a base image."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies specified in requirements.txt."
            },
            {
              text: "EXPOSE 80",
              explanation: "Expose port 80 to allow incoming traffic."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Set the default command to run when the container starts."
            },
            {
              text: "EOF",
              explanation: "End the here document syntax."
            }
          ]
        },
        {
          id: "step-3",
          title: "Use Ansible to manage Docker containers",
          instruction: "Use Ansible to create and manage Docker containers.",
          summary: "Use Ansible to create and manage Docker containers.",
          whyNeeded: "Ansible is used to automate the creation and management of Docker containers.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > playbook.yml",
              explanation: "Create a new file called playbook.yml using the here document syntax."
            },
            {
              text: "---",
              explanation: "Start the Ansible playbook with the YAML header."
            },
            {
              text: "- name: Create a Docker container",
              explanation: "Specify the name of the task."
            },
            {
              text: "  docker_container:",
              explanation: "Use the docker_container module to create a container."
            },
            {
              text: "    image: my-web-server",
              explanation: "Specify the Docker image to use."
            },
            {
              text: "    name: my-web-server",
              explanation: "Specify the name of the container."
            },
            {
              text: "    ports:",
              explanation: "Expose ports from the container."
            },
            {
              text: "    - 80:80",
              explanation: "Expose port 80 from the container."
            },
            {
              text: "EOF",
              explanation: "End the here document syntax."
            },
            {
              text: "ansible-playbook playbook.yml",
              explanation: "Run the Ansible playbook to create the Docker container."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-6",
      environment: "linux",
      description: "In this lab, you will learn the basics of Continuous Deployment using Docker and Kubernetes.",
      objective: "Deploy a simple web application using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image",
          instruction: "Create a Docker image for a simple web application.",
          summary: "Create a Dockerfile and build a Docker image.",
          whyNeeded: "To deploy the web application, we need a Docker image.",
          pillarConnection: "Security",
          commands: [
            {
              text: "echo \"FROM python:3.9-slim\" > Dockerfile",
              explanation: "Create a Dockerfile with the base image as python:3.9-slim."
            },
            {
              text: "cat Dockerfile",
              explanation: "Verify the contents of the Dockerfile."
            },
            {
              text: "docker build -t my-web-app .",
              explanation: "Build a Docker image with the tag my-web-app."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment for the Docker image.",
          summary: "Create a YAML file for the deployment and apply it to the cluster.",
          whyNeeded: "To deploy the web application, we need a Kubernetes deployment.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a YAML file for the deployment."
            },
            {
              text: "echo \"apiVersion: apps/v1\\nkind: Deployment\\nmetadata:\\n  name: my-web-app\\nspec:\\n  replicas: 2\\n  selector:\\n    matchLabels:\\n      app: my-web-app\\n  template:\\n    metadata:\\n      labels:\\n        app: my-web-app\\n    spec:\\n      containers:\\n      - name: my-web-app\\n        image: my-web-app:latest\\n        ports:\\n        - containerPort: 80\" >> deployment.yaml",
              explanation: "Define the deployment YAML file."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Deployment",
          instruction: "Verify that the deployment is successful.",
          summary: "Check the deployment status and logs.",
          whyNeeded: "To ensure that the deployment is successful, we need to verify the deployment status and logs.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Check the deployment status."
            },
            {
              text: "kubectl logs -f deployment/my-web-app",
              explanation: "Check the deployment logs."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-8",
      environment: "linux",
      description: "In this lab, you will learn how to implement service discovery using Docker and Kubernetes.",
      objective: "Implement service discovery using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Compose File",
          instruction: "Create a Docker Compose file that defines a web service and a database service.",
          summary: "Create a Docker Compose file to define services.",
          whyNeeded: "To demonstrate service discovery in a Docker environment.",
          pillarConnection: "Security",
          commands: [
            {
              text: "cat <<EOF > docker-compose.yml",
              explanation: "Create a new file named docker-compose.yml using the cat command."
            },
            {
              text: "version: '3'",
              explanation: "Specify the Docker Compose version."
            },
            {
              text: "services:",
              explanation: "Define the services in the Docker Compose file."
            },
            {
              text: "  web:",
              explanation: "Define the web service."
            },
            {
              text: "    build: ./web",
              explanation: "Build the web service from the ./web directory."
            },
            {
              text: "  db:",
              explanation: "Define the database service."
            },
            {
              text: "    image: postgres",
              explanation: "Use the official PostgreSQL image."
            },
            {
              text: "EOF",
              explanation: "End the Docker Compose file definition."
            }
          ]
        },
        {
          id: "step-2",
          title: "Run Docker Compose",
          instruction: "Run the Docker Compose file to start the web and database services.",
          summary: "Run Docker Compose to start services.",
          whyNeeded: "To demonstrate service discovery in a running Docker environment.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker-compose up -d",
              explanation: "Run the Docker Compose file in detached mode."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Service Discovery",
          instruction: "Verify that the web service can discover the database service.",
          summary: "Verify service discovery.",
          whyNeeded: "To demonstrate the effectiveness of service discovery.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "docker-compose exec web curl http://db:5432",
              explanation: "Use the curl command to verify that the web service can connect to the database service."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-12",
      environment: "linux",
      description: "In this lab, you will learn how to create a database migration pipeline using Docker and Git.",
      objective: "Create a database migration pipeline using Docker and Git.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for the Database Migration Script",
          instruction: "Create a Docker image for the database migration script using the provided Dockerfile.",
          summary: "Create a Docker image for the database migration script.",
          whyNeeded: "To ensure the database migration script is executed consistently across different environments.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker build -t db-migration-image .",
              explanation: "Build a Docker image with the tag 'db-migration-image' using the instructions in the Dockerfile in the current directory."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Docker Compose File for the Database Migration Pipeline",
          instruction: "Create a Docker Compose file to define the services required for the database migration pipeline.",
          summary: "Create a Docker Compose file to define the services required for the database migration pipeline.",
          whyNeeded: "To define the services required for the database migration pipeline and their dependencies.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > docker-compose.yml",
              explanation: "Create a new file named 'docker-compose.yml' and start writing the contents."
            },
            {
              text: "version: '3'",
              explanation: "Specify the Docker Compose version."
            },
            {
              text: "services:",
              explanation: "Define the services required for the database migration pipeline."
            },
            {
              text: "  db-migration:",
              explanation: "Define the 'db-migration' service."
            },
            {
              text: "    build: .",
              explanation: "Specify the Dockerfile location for the 'db-migration' service."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            }
          ]
        },
        {
          id: "step-3",
          title: "Run the Database Migration Pipeline",
          instruction: "Run the database migration pipeline using Docker Compose.",
          summary: "Run the database migration pipeline using Docker Compose.",
          whyNeeded: "To execute the database migration script and apply the changes to the database.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker-compose up -d",
              explanation: "Run the 'db-migration' service in detached mode."
            },
            {
              text: "docker-compose exec db-migration bash -c 'python migrate.py'",
              explanation: "Execute the 'migrate.py' script inside the 'db-migration' container."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-14",
      environment: "linux",
      description: "In this lab, you will learn the fundamentals of Site Reliability Engineering (SRE) by implementing a simple containerized application and monitoring its performance.",
      objective: "Implement a containerized application using Docker and monitor its performance using Prometheus and Grafana.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Dockerfile for the Application",
          instruction: "Create a new file called Dockerfile and add the necessary instructions to build the Docker image.",
          summary: "Create a Dockerfile to build a Docker image for the application.",
          whyNeeded: "To create a Docker image for the application, we need to define the instructions in a Dockerfile.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a new file called Dockerfile and add the necessary instructions to build the Docker image."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image."
            },
            {
              text: "WORKDIR /app",
              explanation: "Set the working directory to /app."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the working directory."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies specified in requirements.txt."
            },
            {
              text: "COPY . .",
              explanation: "Copy the application code into the working directory."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Set the default command to run the application."
            },
            {
              text: "EOF",
              explanation: "End of file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Build the Docker Image",
          instruction: "Build the Docker image using the Dockerfile.",
          summary: "Build the Docker image for the application.",
          whyNeeded: "To create a Docker image for the application, we need to build the image using the Dockerfile.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker build -t my-app .",
              explanation: "Build the Docker image with the tag my-app."
            }
          ]
        },
        {
          id: "step-3",
          title: "Run the Docker Container",
          instruction: "Run the Docker container using the built image.",
          summary: "Run the Docker container for the application.",
          whyNeeded: "To run the application, we need to create a Docker container from the built image.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker run -p 5000:5000 my-app",
              explanation: "Run the Docker container and map port 5000 on the host to port 5000 in the container."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-16",
      environment: "linux",
      description: "In this lab, you will learn how to implement Distributed Tracing using OpenTelemetry and Jaeger.",
      objective: "Implement Distributed Tracing using OpenTelemetry and Jaeger.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install OpenTelemetry and Jaeger",
          instruction: "Install OpenTelemetry and Jaeger on your Linux environment.",
          summary: "Install required tools for Distributed Tracing.",
          whyNeeded: "To enable Distributed Tracing, we need to install OpenTelemetry and Jaeger.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt-get update",
              explanation: "Update the package list to ensure we have the latest packages."
            },
            {
              text: "sudo apt-get install -y opentelemetry-sdk jaeger",
              explanation: "Install OpenTelemetry and Jaeger using apt-get."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Jaeger Configuration File",
          instruction: "Create a Jaeger configuration file to configure the Jaeger agent.",
          summary: "Configure Jaeger to work with OpenTelemetry.",
          whyNeeded: "To enable Jaeger to work with OpenTelemetry, we need to create a Jaeger configuration file.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > /etc/jaeger/config.yaml",
              explanation: "Create a new file /etc/jaeger/config.yaml using cat and heredoc."
            },
            {
              text: "service_name: my-service",
              explanation: "Configure the service name in the Jaeger configuration file."
            },
            {
              text: "reporting:",
              explanation: "Configure reporting in the Jaeger configuration file."
            },
            {
              text: "  http_endpoint: http://localhost:14268/api/traces",
              explanation: "Configure the HTTP endpoint for reporting in the Jaeger configuration file."
            },
            {
              text: "EOF",
              explanation: "End the heredoc."
            },
            {
              text: "chmod 644 /etc/jaeger/config.yaml",
              explanation: "Change the permissions of the Jaeger configuration file to 644."
            }
          ]
        },
        {
          id: "step-3",
          title: "Start the Jaeger Agent and Collector",
          instruction: "Start the Jaeger agent and collector to enable Distributed Tracing.",
          summary: "Start the Jaeger agent and collector to enable Distributed Tracing.",
          whyNeeded: "To enable Distributed Tracing, we need to start the Jaeger agent and collector.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo systemctl start jaeger-agent",
              explanation: "Start the Jaeger agent using systemctl."
            },
            {
              text: "sudo systemctl start jaeger-collector",
              explanation: "Start the Jaeger collector using systemctl."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-19",
      environment: "linux",
      description: "In this lab, you will analyze the functionality of a service mesh using Istio.",
      objective: "Understand the role of a service mesh in microservices architecture and analyze its functionality using Istio.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Istio on a Kubernetes Cluster",
          instruction: "Install Istio on a Kubernetes cluster to enable service mesh functionality.",
          summary: "Install Istio on a Kubernetes cluster.",
          whyNeeded: "To enable service mesh functionality and analyze its features.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/istio/istio/master/install/kubernetes/istio.yaml",
              explanation: "Apply the Istio installation manifest to the Kubernetes cluster."
            },
            {
              text: "kubectl get deployments -n istio-system",
              explanation: "Verify the Istio deployments in the istio-system namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Sample Application",
          instruction: "Create a sample application to demonstrate service mesh functionality.",
          summary: "Create a sample application.",
          whyNeeded: "To demonstrate service mesh functionality and analyze its features.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a deployment manifest for the sample application."
            },
            {
              text: "echo \"apiVersion: apps/v1\\nkind: Deployment\\nmetadata:\\n  name: sample-app\\nspec:\\n  replicas: 2\\n  selector:\\n    matchLabels:\\n      app: sample-app\\n  template:\\n    metadata:\\n      labels:\\n        app: sample-app\\n    spec:\\n      containers:\\n      - name: sample-app\\n        image: nginx:latest\\n        ports:\\n        - containerPort: 80\" >> deployment.yaml",
              explanation: "Define the deployment manifest for the sample application."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment manifest to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Analyze Service Mesh Functionality",
          instruction: "Analyze the service mesh functionality using Istio features.",
          summary: "Analyze service mesh functionality.",
          whyNeeded: "To understand the role of a service mesh in microservices architecture.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get pods -n default",
              explanation: "Verify the pods of the sample application."
            },
            {
              text: "kubectl get svc -n default",
              explanation: "Verify the services of the sample application."
            },
            {
              text: "kubectl get deployments -n default",
              explanation: "Verify the deployments of the sample application."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-21",
      environment: "linux",
      description: "In this lab, you will learn how to implement a Canary Release Strategy using Docker and Kubernetes.",
      objective: "Implement a Canary Release Strategy to minimize risk and ensure a smooth deployment of a new version of an application.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for the New Version of the Application",
          instruction: "Create a Docker image for the new version of the application and push it to a Docker registry.",
          summary: "Create a Docker image for the new version of the application.",
          whyNeeded: "To create a new version of the application and prepare it for deployment.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker build -t myapp:new -f Dockerfile.new .",
              explanation: "Build a Docker image for the new version of the application using the Dockerfile.new."
            },
            {
              text: "docker tag myapp:new:latest myregistry.azurecr.io/myapp/new:latest",
              explanation: "Tag the Docker image with the latest version and push it to the Docker registry."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment for the Canary Release",
          instruction: "Create a Kubernetes deployment for the new version of the application and configure it for a canary release.",
          summary: "Create a Kubernetes deployment for the new version of the application.",
          whyNeeded: "To deploy the new version of the application in a canary release configuration.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a YAML file for the Kubernetes deployment."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the Kubernetes deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the type of Kubernetes resource."
            },
            {
              text: "metadata:",
              explanation: "Specify metadata for the Kubernetes deployment."
            },
            {
              text: "  name: myapp-canary",
              explanation: "Specify the name of the Kubernetes deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for the Kubernetes deployment."
            },
            {
              text: "  replicas: 2",
              explanation: "Specify the number of replicas for the Kubernetes deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the Kubernetes deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels for the Kubernetes deployment."
            },
            {
              text: "      app: myapp",
              explanation: "Specify the label for the Kubernetes deployment."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the Kubernetes deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify metadata for the Kubernetes deployment."
            },
            {
              text: "      labels:",
              explanation: "Specify labels for the Kubernetes deployment."
            },
            {
              text: "        app: myapp",
              explanation: "Specify the label for the Kubernetes deployment."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the Kubernetes deployment."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the Kubernetes deployment."
            },
            {
              text: "      - name: myapp",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: myregistry.azurecr.io/myapp/new:latest",
              explanation: "Specify the image for the container."
            },
            {
              text: "EOF",
              explanation: "End of the YAML file."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the Kubernetes deployment configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Canary Release",
          instruction: "Verify that the canary release is successful and the new version of the application is deployed correctly.",
          summary: "Verify the canary release.",
          whyNeeded: "To ensure that the canary release is successful and the new version of the application is deployed correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the status of the Kubernetes deployment."
            },
            {
              text: "kubectl get pods",
              explanation: "Get the status of the Kubernetes pods."
            },
            {
              text: "kubectl logs <pod-name>",
              explanation: "Get the logs of the Kubernetes pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-27",
      environment: "linux",
      description: "In this lab, you will learn how to use Kubernetes to orchestrate containers. You will create a Kubernetes cluster, deploy a containerized application, and manage the application using Kubernetes tools.",
      objective: "Deploy a containerized application using Kubernetes and manage it using Kubernetes tools.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using Minikube.",
          summary: "Create a local Kubernetes cluster using Minikube.",
          whyNeeded: "To deploy and manage containerized applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "minikube start",
              explanation: "Start the Minikube Kubernetes cluster."
            },
            {
              text: "kubectl get nodes",
              explanation: "Verify that the Minikube cluster is up and running."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy a Containerized Application",
          instruction: "Deploy a containerized application using a Kubernetes Deployment.",
          summary: "Deploy a containerized application using a Kubernetes Deployment.",
          whyNeeded: "To demonstrate how to deploy and manage containerized applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a Kubernetes Deployment YAML file."
            },
            {
              text: "echo \"apiVersion: apps/v1\\nkinds: Deployment\\nmetadata:\\n  name: my-app\\nspec:\\n  replicas: 2\\n  selector:\\n    matchLabels:\\n      app: my-app\\n  template:\\n    metadata:\\n      labels:\\n        app: my-app\\nspec:\\n      containers:\\n      - name: my-app\\n        image: nginx:latest\\n        ports:\\n        - containerPort: 80\"",
              explanation: "Define the Kubernetes Deployment YAML file."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the Kubernetes Deployment YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Application",
          instruction: "Verify that the containerized application is running and accessible.",
          summary: "Verify that the containerized application is running and accessible.",
          whyNeeded: "To demonstrate how to verify the deployment of a containerized application.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Verify that the Kubernetes Deployment is up and running."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify that the containerized application is running."
            },
            {
              text: "kubectl port-forward svc/my-app 8080:80 &",
              explanation: "Forward the containerized application port to the local machine."
            },
            {
              text: "curl http://localhost:8080",
              explanation: "Verify that the containerized application is accessible."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-32",
      environment: "linux",
      description: "In this lab, you will learn how to implement Continuous Deployment (Phase 2) using Docker and Kubernetes.",
      objective: "Implement Continuous Deployment (Phase 2) using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image",
          instruction: "Create a Docker image from a Dockerfile.",
          summary: "Create a Docker image from a Dockerfile.",
          whyNeeded: "To create a Docker image that can be deployed to a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker build -t my-image .",
              explanation: "Build a Docker image from the current directory (.) with the tag 'my-image'."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment YAML file.",
          summary: "Create a Kubernetes deployment YAML file.",
          whyNeeded: "To define a deployment in Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a new file called 'deployment.yaml' and start writing the YAML content."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the kind of Kubernetes resource, which is a deployment."
            },
            {
              text: "metadata:",
              explanation: "Start defining the metadata for the deployment."
            },
            {
              text: "  name: my-deployment",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Start defining the specification for the deployment."
            },
            {
              text: "  replicas: 3",
              explanation: "Specify the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Start defining the match labels for the deployment."
            },
            {
              text: "      app: my-app",
              explanation: "Specify the label for the deployment."
            },
            {
              text: "  template:",
              explanation: "Start defining the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Start defining the metadata for the deployment template."
            },
            {
              text: "      labels:",
              explanation: "Start defining the labels for the deployment template."
            },
            {
              text: "        app: my-app",
              explanation: "Specify the label for the deployment template."
            },
            {
              text: "    spec:",
              explanation: "Start defining the specification for the deployment template."
            },
            {
              text: "      containers:",
              explanation: "Start defining the containers for the deployment template."
            },
            {
              text: "      - name: my-container",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: my-image",
              explanation: "Specify the Docker image for the container."
            },
            {
              text: "EOF",
              explanation: "End of the YAML content."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Deployment",
          instruction: "Verify the deployment using kubectl.",
          summary: "Verify the deployment using kubectl.",
          whyNeeded: "To verify that the deployment was successful.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get a list of all deployments in the Kubernetes cluster."
            },
            {
              text: "kubectl get pods",
              explanation: "Get a list of all pods in the Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-44",
      environment: "linux",
      description: "In this lab, you will learn how to implement secret governance in your containerized applications using Hashicorp's Vault.",
      objective: "Implement secret governance using Hashicorp's Vault.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Hashicorp's Vault",
          instruction: "Install Hashicorp's Vault on your local machine.",
          summary: "Vault is a tool for securely accessing sensitive data.",
          whyNeeded: "Vault is required for secret governance.",
          pillarConnection: "Security",
          commands: [
            {
              text: "curl -fsSL https://apt.releases.hashicorp.com/gpg | sudo apt-key add -",
              explanation: "Add Hashicorp's GPG key to your local machine."
            },
            {
              text: "sudo apt-add-repository \"https://apt.releases.hashicorp.com\"",
              explanation: "Add the Hashicorp's repository to your local machine."
            },
            {
              text: "sudo apt-get update && sudo apt-get install vault",
              explanation: "Install Hashicorp's Vault on your local machine."
            }
          ]
        },
        {
          id: "step-2",
          title: "Initialize Vault",
          instruction: "Initialize Vault on your local machine.",
          summary: "Vault needs to be initialized before it can be used.",
          whyNeeded: "Vault needs to be initialized before it can be used.",
          pillarConnection: "Security",
          commands: [
            {
              text: "vault operator init",
              explanation: "Initialize Vault on your local machine."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Secret",
          instruction: "Create a secret in Vault.",
          summary: "Vault can store sensitive data such as passwords and API keys.",
          whyNeeded: "Secrets need to be stored securely.",
          pillarConnection: "Security",
          commands: [
            {
              text: "vault kv put secret/mysecret value=\"myvalue\"",
              explanation: "Create a secret in Vault."
            }
          ]
        },
        {
          id: "step-4",
          title: "Read a Secret",
          instruction: "Read a secret from Vault.",
          summary: "Vault can securely store and retrieve sensitive data.",
          whyNeeded: "Secrets need to be retrieved securely.",
          pillarConnection: "Security",
          commands: [
            {
              text: "vault kv get secret/mysecret",
              explanation: "Read a secret from Vault."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-48",
      environment: "linux",
      description: "In this lab, you will learn how to use a vulnerability scanner to identify potential security risks in a Docker container.",
      objective: "Identify and fix vulnerabilities in a Docker container using a vulnerability scanner.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Docker and Docker Compose",
          instruction: "Install Docker and Docker Compose on your Linux system.",
          summary: "Install the necessary tools to run the lab.",
          whyNeeded: "To run the Docker container and compose the services.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt-get update",
              explanation: "Update the package list to ensure you have the latest versions of packages."
            },
            {
              text: "sudo apt-get install -y docker.io docker-compose",
              explanation: "Install Docker and Docker Compose using apt-get."
            }
          ]
        },
        {
          id: "step-2",
          title: "Pull a Vulnerable Docker Image",
          instruction: "Pull a Docker image that contains a known vulnerability.",
          summary: "Use Docker to pull a vulnerable image.",
          whyNeeded: "To demonstrate the vulnerability scanning process.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker pull vulnerable-image:latest",
              explanation: "Pull the vulnerable Docker image using Docker."
            }
          ]
        },
        {
          id: "step-3",
          title: "Run a Vulnerability Scan",
          instruction: "Run a vulnerability scan on the Docker container using a tool like Trivy.",
          summary: "Use a vulnerability scanner to identify potential security risks.",
          whyNeeded: "To identify and fix vulnerabilities in the Docker container.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy:latest --ignore-unfixed --output json",
              explanation: "Run a vulnerability scan on the Docker container using Trivy."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-50",
      environment: "linux",
      description: "In this lab, you will learn how to implement network policy isolation in a Kubernetes cluster.",
      objective: "Implement network policy isolation to restrict pod-to-pod communication in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using Minikube.",
          summary: "Create a local Kubernetes cluster for testing network policy isolation.",
          whyNeeded: "To test network policy isolation in a controlled environment.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "minikube start",
              explanation: "Start a local Kubernetes cluster using Minikube."
            },
            {
              text: "kubectl get nodes",
              explanation: "Verify that the Kubernetes cluster is up and running."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Network Policy",
          instruction: "Create a network policy to restrict pod-to-pod communication.",
          summary: "Create a network policy to restrict communication between pods in the cluster.",
          whyNeeded: "To implement network policy isolation and restrict pod-to-pod communication.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > network-policy.yaml",
              explanation: "Create a YAML file to define the network policy."
            },
            {
              text: "apiVersion: networking.k8s.io/v1",
              explanation: "Specify the API version for the network policy."
            },
            {
              text: "kind: NetworkPolicy",
              explanation: "Specify the kind of resource to create."
            },
            {
              text: "metadata:",
              explanation: "Define the metadata for the network policy."
            },
            {
              text: "  name: restrict-pod-communication",
              explanation: "Specify the name of the network policy."
            },
            {
              text: "spec:",
              explanation: "Define the specification for the network policy."
            },
            {
              text: "  podSelector:",
              explanation: "Specify the selector for the pods to apply the policy to."
            },
            {
              text: "    matchLabels:",
              explanation: "Define the labels to match for the pods."
            },
            {
              text: "      app: my-app",
              explanation: "Specify the label to match for the pods."
            },
            {
              text: "  ingress:",
              explanation: "Define the ingress rules for the network policy."
            },
            {
              text: "  - from:",
              explanation: "Specify the source of the ingress traffic."
            },
            {
              text: "      podSelector:",
              explanation: "Specify the selector for the pods to allow ingress traffic from."
            },
            {
              text: "        matchLabels:",
              explanation: "Define the labels to match for the pods."
            },
            {
              text: "          app: my-app",
              explanation: "Specify the label to match for the pods."
            },
            {
              text: "EOF",
              explanation: "End of the YAML file."
            },
            {
              text: "kubectl apply -f network-policy.yaml",
              explanation: "Apply the network policy to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Network Policy Isolation",
          instruction: "Verify that the network policy is isolating pods from each other.",
          summary: "Verify that the network policy is restricting communication between pods in the cluster.",
          whyNeeded: "To ensure that the network policy is working as expected.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Verify that the pods are running in the cluster."
            },
            {
              text: "kubectl exec -it my-pod -- ping my-other-pod",
              explanation: "Verify that the pods are isolated from each other."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-54",
      environment: "linux",
      description: "In this lab, you will learn how to automate a CI/CD pipeline using Jenkins and Docker.",
      objective: "Automate a CI/CD pipeline using Jenkins and Docker.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Jenkinsfile",
          instruction: "Create a Jenkinsfile that triggers a Jenkins build when code is pushed to the repository.",
          summary: "Create a Jenkinsfile that automates the build process.",
          whyNeeded: "To automate the build process and trigger a Jenkins build when code is pushed to the repository.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Jenkinsfile",
              explanation: "Create a new file called Jenkinsfile using the cat command."
            },
            {
              text: "pipeline {",
              explanation: "Start defining the pipeline in the Jenkinsfile."
            },
            {
              text: "agent any",
              explanation: "Specify that the pipeline can run on any agent."
            },
            {
              text: "stages {",
              explanation: "Define a stage in the pipeline."
            },
            {
              text: "stage('Build') {",
              explanation: "Define a stage called 'Build'."
            },
            {
              text: "docker.build('my-image')",
              explanation: "Build a Docker image called 'my-image'."
            },
            {
              text: "}",
              explanation: "Close the 'Build' stage."
            },
            {
              text: "}",
              explanation: "Close the pipeline definition."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Dockerfile",
          instruction: "Create a Dockerfile that builds a Docker image with the required dependencies.",
          summary: "Create a Dockerfile that automates the build process.",
          whyNeeded: "To automate the build process and create a Docker image with the required dependencies.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a new file called Dockerfile using the cat command."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as a base."
            },
            {
              text: "WORKDIR /app",
              explanation: "Set the working directory to /app."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the working directory."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies listed in requirements.txt."
            },
            {
              text: "COPY . .",
              explanation: "Copy the application code into the working directory."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Set the default command to run the application."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            }
          ]
        },
        {
          id: "step-3",
          title: "Push the Docker image to a registry",
          instruction: "Push the Docker image to a registry like Docker Hub.",
          summary: "Push the Docker image to a registry.",
          whyNeeded: "To make the Docker image available for use in the CI/CD pipeline.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker tag my-image:latest my-username/my-image:latest",
              explanation: "Tag the Docker image with the username and repository name."
            },
            {
              text: "docker push my-username/my-image:latest",
              explanation: "Push the Docker image to the registry."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-56",
      environment: "linux",
      description: "In this lab, you will learn how to implement cloud-native observability using Prometheus and Grafana.",
      objective: "Implement cloud-native observability using Prometheus and Grafana.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Prometheus and Grafana",
          instruction: "Install Prometheus and Grafana using Helm.",
          summary: "Install Prometheus and Grafana using Helm.",
          whyNeeded: "To monitor and visualize containerized applications.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "helm repo add prometheus-community https://prometheus-community.github.io/helm-chart",
              explanation: "Add the Prometheus Helm repository."
            },
            {
              text: "helm install prometheus prometheus-community/prometheus",
              explanation: "Install Prometheus using Helm."
            },
            {
              text: "helm repo add grafana https://grafana.github.io/helm-chart",
              explanation: "Add the Grafana Helm repository."
            },
            {
              text: "helm install grafana grafana/grafana",
              explanation: "Install Grafana using Helm."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Prometheus and Grafana",
          instruction: "Configure Prometheus and Grafana to monitor a sample application.",
          summary: "Configure Prometheus and Grafana to monitor a sample application.",
          whyNeeded: "To monitor and visualize the sample application.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > prometheus-config.yaml",
              explanation: "Create a Prometheus configuration file."
            },
            {
              text: "scrape_configs:",
              explanation: "Configure Prometheus to scrape metrics from the sample application."
            },
            {
              text: "  - job_name: sample-app",
              explanation: "Configure Prometheus to scrape metrics from the sample application."
            },
            {
              text: "    static_configs:",
              explanation: "Configure Prometheus to scrape metrics from the sample application."
            },
            {
              text: "      - targets: [localhost:9090]",
              explanation: "Configure Prometheus to scrape metrics from the sample application."
            },
            {
              text: "EOF",
              explanation: "End of the Prometheus configuration file."
            },
            {
              text: "kubectl apply -f prometheus-config.yaml",
              explanation: "Apply the Prometheus configuration."
            },
            {
              text: "cat <<EOF > grafana-config.yaml",
              explanation: "Create a Grafana configuration file."
            },
            {
              text: "apiVersion: v1",
              explanation: "Configure Grafana to monitor the sample application."
            },
            {
              text: "kind: ConfigMap",
              explanation: "Configure Grafana to monitor the sample application."
            },
            {
              text: "metadata:",
              explanation: "Configure Grafana to monitor the sample application."
            },
            {
              text: "  name: grafana-config",
              explanation: "Configure Grafana to monitor the sample application."
            },
            {
              text: "data:",
              explanation: "Configure Grafana to monitor the sample application."
            },
            {
              text: "  prometheus.yaml: |",
              explanation: "Configure Grafana to monitor the sample application."
            },
            {
              text: "    scrape_configs:",
              explanation: "Configure Grafana to monitor the sample application."
            },
            {
              text: "      - job_name: sample-app",
              explanation: "Configure Grafana to monitor the sample application."
            },
            {
              text: "        static_configs:",
              explanation: "Configure Grafana to monitor the sample application."
            },
            {
              text: "          - targets: [localhost:9090]",
              explanation: "Configure Grafana to monitor the sample application."
            },
            {
              text: "EOF",
              explanation: "End of the Grafana configuration file."
            },
            {
              text: "kubectl apply -f grafana-config.yaml",
              explanation: "Apply the Grafana configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Prometheus and Grafana",
          instruction: "Verify that Prometheus and Grafana are working correctly.",
          summary: "Verify that Prometheus and Grafana are working correctly.",
          whyNeeded: "To ensure that Prometheus and Grafana are working correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Verify that the Prometheus and Grafana pods are running."
            },
            {
              text: "kubectl get svc",
              explanation: "Verify that the Prometheus and Grafana services are exposed."
            },
            {
              text: "kubectl port-forward svc/prometheus 9090:9090 &",
              explanation: "Forward the Prometheus service port to localhost."
            },
            {
              text: "kubectl port-forward svc/grafana 3000:3000 &",
              explanation: "Forward the Grafana service port to localhost."
            },
            {
              text: "curl http://localhost:9090",
              explanation: "Verify that Prometheus is working correctly."
            },
            {
              text: "curl http://localhost:3000",
              explanation: "Verify that Grafana is working correctly."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-62",
      environment: "linux",
      description: "In this lab, you will learn how to manage edge computing resources using Docker and Kubernetes.",
      objective: "Deploy a simple edge computing application using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for Edge Computing Application",
          instruction: "Create a Docker image for a simple edge computing application.",
          summary: "Create a Dockerfile and build a Docker image.",
          whyNeeded: "To deploy the application on edge computing resources.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a Dockerfile to define the application's dependencies and build process."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the application's dependencies from the host machine to the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the application's dependencies inside the container."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Define the default command to run when the container starts."
            },
            {
              text: "docker build -t edge-app .",
              explanation: "Build the Docker image with the specified tag."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment for Edge Computing Application",
          instruction: "Create a Kubernetes deployment for the edge computing application.",
          summary: "Create a YAML file to define the deployment and apply it to the cluster.",
          whyNeeded: "To manage the application's rollout and scaling on edge computing resources.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a YAML file to define the deployment."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Define the deployment resource."
            },
            {
              text: "metadata:",
              explanation: "Specify metadata for the deployment."
            },
            {
              text: "  name: edge-app-deployment",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the deployment's specification."
            },
            {
              text: "  replicas: 3",
              explanation: "Specify the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels to match."
            },
            {
              text: "      app: edge-app",
              explanation: "Specify the label to match."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify metadata for the template."
            },
            {
              text: "      labels:",
              explanation: "Specify labels for the template."
            },
            {
              text: "        app: edge-app",
              explanation: "Specify the label for the template."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the template."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the template."
            },
            {
              text: "      - name: edge-app",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: edge-app:latest",
              explanation: "Specify the image for the container."
            },
            {
              text: "        ports:",
              explanation: "Specify the ports for the container."
            },
            {
              text: "        - containerPort: 80",
              explanation: "Specify the port for the container."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Edge Computing Application",
          instruction: "Verify the edge computing application is running correctly.",
          summary: "Check the deployment's status and access the application.",
          whyNeeded: "To ensure the application is deployed and running correctly on edge computing resources.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Check the deployment's status."
            },
            {
              text: "kubectl get pods",
              explanation: "Check the pods' status."
            },
            {
              text: "kubectl port-forward svc/edge-app 8080:80",
              explanation: "Forward the port to access the application."
            },
            {
              text: "curl http://localhost:8080",
              explanation: "Verify the application is running correctly."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-71",
      environment: "linux",
      description: "In this lab, you will analyze a service mesh setup and understand its components, configuration, and benefits.",
      objective: "Analyze a service mesh setup and understand its components, configuration, and benefits.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Service Mesh with Istio",
          instruction: "Create a service mesh with Istio and deploy a sample application.",
          summary: "Create a service mesh with Istio and deploy a sample application.",
          whyNeeded: "To understand the components and configuration of a service mesh.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl create namespace istio-system",
              explanation: "Create a namespace for Istio components."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/istio/istio/master/install/kubernetes/istio.yaml",
              explanation: "Apply the Istio manifest to create the service mesh."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/istio/istio/master/samples/bookinfo/platform/kube/bookinfo.yaml",
              explanation: "Deploy the sample Bookinfo application."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Analyze Service Mesh Configuration",
          instruction: "Analyze the service mesh configuration and understand the components and their roles.",
          summary: "Analyze the service mesh configuration and understand the components and their roles.",
          whyNeeded: "To understand how the service mesh is configured and how it affects the application.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments -n istio-system",
              explanation: "Get the list of deployments in the Istio system namespace."
            },
            {
              text: "kubectl get pods -n istio-system",
              explanation: "Get the list of pods in the Istio system namespace."
            },
            {
              text: "kubectl get svc -n istio-system",
              explanation: "Get the list of services in the Istio system namespace."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Verify Service Mesh Functionality",
          instruction: "Verify the functionality of the service mesh and understand how it affects the application.",
          summary: "Verify the functionality of the service mesh and understand how it affects the application.",
          whyNeeded: "To understand how the service mesh affects the application and its performance.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments -n default",
              explanation: "Get the list of deployments in the default namespace."
            },
            {
              text: "kubectl get pods -n default",
              explanation: "Get the list of pods in the default namespace."
            },
            {
              text: "curl -I http://localhost:8080/productpage",
              explanation: "Verify the functionality of the Bookinfo application."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-73",
      environment: "linux",
      description: "In this lab, you will learn how to implement a Canary Release Strategy using Docker and Kubernetes.",
      objective: "Implement a Canary Release Strategy to deploy a new version of an application with minimal risk.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for the New Version",
          instruction: "Create a Docker image for the new version of the application.",
          summary: "Create a Docker image for the new version of the application.",
          whyNeeded: "To deploy the new version of the application, we need to create a Docker image.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker build -t canary-image .",
              explanation: "Build a Docker image with the tag 'canary-image' from the current directory."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment for the Canary Release",
          instruction: "Create a Kubernetes deployment for the canary release.",
          summary: "Create a Kubernetes deployment for the canary release.",
          whyNeeded: "To deploy the new version of the application, we need to create a Kubernetes deployment.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl create deployment canary-deployment --image=canary-image",
              explanation: "Create a Kubernetes deployment with the name 'canary-deployment' and the image 'canary-image'."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Service for the Canary Release",
          instruction: "Create a Kubernetes service for the canary release.",
          summary: "Create a Kubernetes service for the canary release.",
          whyNeeded: "To expose the canary deployment to the outside world, we need to create a Kubernetes service.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl expose deployment canary-deployment --type=NodePort --port=80",
              explanation: "Expose the canary deployment as a NodePort service on port 80."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Canary Release",
          instruction: "Verify the canary release by checking the logs and the service.",
          summary: "Verify the canary release by checking the logs and the service.",
          whyNeeded: "To ensure the canary release is successful, we need to verify it by checking the logs and the service.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl logs -f canary-deployment",
              explanation: "Check the logs of the canary deployment."
            },
            {
              text: "kubectl get svc canary-deployment",
              explanation: "Check the service of the canary deployment."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-78",
      environment: "linux",
      description: "In this lab, you will learn how to use Terraform to provision infrastructure as code. You will create a simple AWS EC2 instance and configure it using Terraform.",
      objective: "Create an AWS EC2 instance using Terraform and configure it.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Initialize Terraform and Create AWS Provider",
          instruction: "Initialize Terraform and create an AWS provider.",
          summary: "Initialize Terraform and create an AWS provider to provision infrastructure as code.",
          whyNeeded: "Terraform needs to be initialized and an AWS provider needs to be created to provision infrastructure as code.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform to set up the working directory."
            },
            {
              text: "terraform provider detect | grep aws",
              explanation: "Detect the AWS provider to use in Terraform."
            },
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file called main.tf to store the Terraform configuration."
            },
            {
              text: "echo \"provider \"aws {\\n  region = \"us-west-2\"\\n}\" >> main.tf",
              explanation: "Configure the AWS provider in the main.tf file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create an EC2 Instance Using Terraform",
          instruction: "Create an EC2 instance using Terraform.",
          summary: "Create an EC2 instance using Terraform to provision infrastructure as code.",
          whyNeeded: "An EC2 instance needs to be created to test the Terraform configuration.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF >> main.tf",
              explanation: "Append to the main.tf file to add the EC2 instance configuration."
            },
            {
              text: "echo \"resource \"aws_instance\" \"example\" {\\n  ami           = \"ami-0c94855ba95c71c99\"\\n  instance_type = \"t2.micro\"\\n}\" >> main.tf",
              explanation: "Configure the EC2 instance in the main.tf file."
            },
            {
              text: "terraform apply -auto-approve",
              explanation: "Apply the Terraform configuration to create the EC2 instance."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the EC2 Instance",
          instruction: "Verify the EC2 instance using the AWS CLI.",
          summary: "Verify the EC2 instance using the AWS CLI to ensure it was created successfully.",
          whyNeeded: "The EC2 instance needs to be verified to ensure it was created successfully.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "aws ec2 describe-instances --filters \"Name=instance-state-name,Values=running\"",
              explanation: "Verify the EC2 instance using the AWS CLI."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-82",
      environment: "linux",
      description: "In this lab, you will learn how to implement cloud-native observability using Prometheus and Grafana.",
      objective: "Implement cloud-native observability using Prometheus and Grafana.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Prometheus and Grafana",
          instruction: "Install Prometheus and Grafana using Helm.",
          summary: "Install Prometheus and Grafana using Helm.",
          whyNeeded: "To monitor and visualize containerized applications.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "helm repo add prometheus-community https://prometheus-community.github.io/helm-chart",
              explanation: "Add the Prometheus Helm repository."
            },
            {
              text: "helm install prometheus prometheus-community/prometheus",
              explanation: "Install Prometheus using Helm."
            },
            {
              text: "helm repo add grafana https://grafana.github.io/helm-chart",
              explanation: "Add the Grafana Helm repository."
            },
            {
              text: "helm install grafana grafana/grafana",
              explanation: "Install Grafana using Helm."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Prometheus and Grafana",
          instruction: "Configure Prometheus and Grafana to monitor and visualize containerized applications.",
          summary: "Configure Prometheus and Grafana.",
          whyNeeded: "To monitor and visualize containerized applications.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get svc -n default | grep prometheus",
              explanation: "Get the Prometheus service name."
            },
            {
              text: "kubectl get svc -n default | grep grafana",
              explanation: "Get the Grafana service name."
            },
            {
              text: "cat <<EOF > prometheus-config.yaml",
              explanation: "Create a Prometheus configuration file."
            },
            {
              text: "  scrape_configs:",
              explanation: "Configure Prometheus to scrape metrics."
            },
            {
              text: "  - job_name: 'prometheus'",
              explanation: "Configure Prometheus to scrape metrics from itself."
            },
            {
              text: "    static_configs:",
              explanation: "Configure Prometheus to scrape metrics from itself."
            },
            {
              text: "    - targets: ['localhost:9090']",
              explanation: "Configure Prometheus to scrape metrics from itself."
            },
            {
              text: "EOF",
              explanation: "End of the Prometheus configuration file."
            },
            {
              text: "kubectl apply -f prometheus-config.yaml",
              explanation: "Apply the Prometheus configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Prometheus and Grafana",
          instruction: "Verify that Prometheus and Grafana are working correctly.",
          summary: "Verify Prometheus and Grafana.",
          whyNeeded: "To ensure that Prometheus and Grafana are working correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get pods -n default | grep prometheus",
              explanation: "Get the Prometheus pod name."
            },
            {
              text: "kubectl get pods -n default | grep grafana",
              explanation: "Get the Grafana pod name."
            },
            {
              text: "kubectl exec -it prometheus-0 -n default -- curl localhost:9090",
              explanation: "Verify that Prometheus is working correctly."
            },
            {
              text: "kubectl exec -it grafana-0 -n default -- curl localhost:3000",
              explanation: "Verify that Grafana is working correctly."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-88",
      environment: "linux",
      description: "This lab focuses on Edge Computing Management (Phase 4) by deploying a containerized application on a local Kubernetes cluster.",
      objective: "Deploy a containerized application on a local Kubernetes cluster and manage it using kubectl.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Docker and Kubernetes",
          instruction: "Install Docker and Kubernetes on your local machine.",
          summary: "This step installs the necessary tools for the lab.",
          whyNeeded: "To deploy and manage containerized applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt update && sudo apt install docker.io -y",
              explanation: "Update the package list and install Docker."
            },
            {
              text: "sudo systemctl start docker",
              explanation: "Start the Docker service."
            },
            {
              text: "sudo apt update && sudo apt install kubectl -y",
              explanation: "Update the package list and install kubectl."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a local Kubernetes cluster using minikube.",
          summary: "This step sets up a local Kubernetes cluster.",
          whyNeeded: "To deploy and manage containerized applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "minikube start",
              explanation: "Start the minikube Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy a Containerized Application",
          instruction: "Deploy a containerized application using a Dockerfile and a Kubernetes deployment manifest.",
          summary: "This step deploys a containerized application on the Kubernetes cluster.",
          whyNeeded: "To demonstrate Edge Computing Management.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a Kubernetes deployment manifest."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the kind of Kubernetes resource."
            },
            {
              text: "metadata:",
              explanation: "Specify metadata for the deployment."
            },
            {
              text: "  name: edge-compute",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for the deployment."
            },
            {
              text: "  replicas: 1",
              explanation: "Specify the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels for the deployment."
            },
            {
              text: "      app: edge-compute",
              explanation: "Specify the label for the deployment."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify metadata for the deployment."
            },
            {
              text: "      labels:",
              explanation: "Specify labels for the deployment."
            },
            {
              text: "        app: edge-compute",
              explanation: "Specify the label for the deployment."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the deployment."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the deployment."
            },
            {
              text: "      - name: edge-compute",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: nginx:latest",
              explanation: "Specify the image for the container."
            },
            {
              text: "EOF",
              explanation: "End the Kubernetes deployment manifest."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the Kubernetes deployment manifest."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-92",
      environment: "linux",
      description: "In this lab, you will learn the fundamentals of Site Reliability Engineering (SRE) by implementing a simple containerized application and monitoring its performance.",
      objective: "Implement a containerized application using Docker and monitor its performance using Prometheus and Grafana.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for the Application",
          instruction: "Create a Docker image for the application using a Dockerfile.",
          summary: "Create a Docker image for the application.",
          whyNeeded: "To containerize the application and make it portable across environments.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a new file called Dockerfile using the cat command and the here document (EOF) to define the Docker image."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image for the application."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies listed in requirements.txt using pip."
            },
            {
              text: "COPY . .",
              explanation: "Copy the application code into the container."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Set the default command to run the application using Python."
            }
          ]
        },
        {
          id: "step-2",
          title: "Build and Push the Docker Image",
          instruction: "Build and push the Docker image to a container registry.",
          summary: "Build and push the Docker image.",
          whyNeeded: "To make the image available for deployment across environments.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker build -t myapp .",
              explanation: "Build the Docker image using the Dockerfile and tag it with the name myapp."
            },
            {
              text: "docker tag myapp:latest myusername/myapp:latest",
              explanation: "Tag the image with the username and repository name to push it to the container registry."
            },
            {
              text: "docker push myusername/myapp:latest",
              explanation: "Push the image to the container registry."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy the Application using Kubernetes",
          instruction: "Deploy the application using Kubernetes and monitor its performance using Prometheus and Grafana.",
          summary: "Deploy the application using Kubernetes and monitor its performance.",
          whyNeeded: "To demonstrate the deployment of a containerized application using Kubernetes and monitor its performance using Prometheus and Grafana.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the Kubernetes deployment configuration using the kubectl command."
            },
            {
              text: "kubectl expose deployment myapp --type=LoadBalancer --port=80",
              explanation: "Expose the deployment as a load-balanced service using the kubectl command."
            },
            {
              text: "kubectl get svc",
              explanation: "Get the list of services using the kubectl command."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-96",
      environment: "linux",
      description: "In this lab, you will learn how to implement secret governance in your containerized applications using Kubernetes.",
      objective: "Implement secret governance in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Secret",
          instruction: "Create a Kubernetes Secret to store sensitive information.",
          summary: "Create a Secret to store database credentials.",
          whyNeeded: "To securely store sensitive information in the Kubernetes cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create secret generic db-credentials --from-literal=USER=root --from-literal=PASSWORD=password",
              explanation: "Create a Secret named 'db-credentials' with the username and password for the database."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment that uses the Secret",
          instruction: "Create a Deployment that uses the Secret to connect to the database.",
          summary: "Create a Deployment that uses the Secret to connect to the database.",
          whyNeeded: "To demonstrate how to use the Secret in a Deployment.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a file named 'deployment.yaml' to define the Deployment."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the Deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the kind of resource to create."
            },
            {
              text: "metadata:",
              explanation: "Define the metadata for the Deployment."
            },
            {
              text: "  name: db-deployment",
              explanation: "Specify the name of the Deployment."
            },
            {
              text: "spec:",
              explanation: "Define the specification for the Deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the Deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Define the labels for the Deployment."
            },
            {
              text: "      app: db",
              explanation: "Specify the label for the Deployment."
            },
            {
              text: "  template:",
              explanation: "Define the template for the Deployment."
            },
            {
              text: "    metadata:",
              explanation: "Define the metadata for the Deployment."
            },
            {
              text: "      labels:",
              explanation: "Define the labels for the Deployment."
            },
            {
              text: "        app: db",
              explanation: "Specify the label for the Deployment."
            },
            {
              text: "    spec:",
              explanation: "Define the specification for the Deployment."
            },
            {
              text: "      containers:",
              explanation: "Define the containers for the Deployment."
            },
            {
              text: "      - name: db-container",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: mysql:latest",
              explanation: "Specify the image for the container."
            },
            {
              text: "        env:",
              explanation: "Define the environment variables for the container."
            },
            {
              text: "        - name: MYSQL_USER",
              explanation: "Specify the name of the environment variable."
            },
            {
              text: "          valueFrom:",
              explanation: "Specify the value of the environment variable."
            },
            {
              text: "            secretKeyRef:",
              explanation: "Reference the Secret for the environment variable."
            },
            {
              text: "              name: db-credentials",
              explanation: "Specify the name of the Secret."
            },
            {
              text: "              key: USER",
              explanation: "Specify the key for the Secret."
            },
            {
              text: "        - name: MYSQL_PASSWORD",
              explanation: "Specify the name of the environment variable."
            },
            {
              text: "          valueFrom:",
              explanation: "Specify the value of the environment variable."
            },
            {
              text: "            secretKeyRef:",
              explanation: "Reference the Secret for the environment variable."
            },
            {
              text: "              name: db-credentials",
              explanation: "Specify the name of the Secret."
            },
            {
              text: "              key: PASSWORD",
              explanation: "Specify the key for the Secret."
            },
            {
              text: "EOF",
              explanation: "End of the file."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the Deployment configuration to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Deployment",
          instruction: "Verify that the Deployment is running and using the Secret.",
          summary: "Verify that the Deployment is running and using the Secret.",
          whyNeeded: "To ensure that the Deployment is using the Secret correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the status of the Deployment."
            },
            {
              text: "kubectl get pods",
              explanation: "Get the status of the pods."
            },
            {
              text: "kubectl logs db-deployment-<pod-name>",
              explanation: "Get the logs of the pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-99",
      environment: "linux",
      description: "In this lab, you will learn how to implement a Canary Release Strategy using Docker and Kubernetes.",
      objective: "Implement a Canary Release Strategy to deploy a new version of an application with minimal risk.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for the New Version",
          instruction: "Create a Docker image for the new version of the application.",
          summary: "Create a Docker image for the new version of the application.",
          whyNeeded: "To deploy the new version of the application, we need to create a Docker image.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker build -t canary-image .",
              explanation: "Build a Docker image with the tag 'canary-image' from the current directory."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment for the Canary Release",
          instruction: "Create a Kubernetes deployment for the canary release.",
          summary: "Create a Kubernetes deployment for the canary release.",
          whyNeeded: "To deploy the new version of the application, we need to create a Kubernetes deployment.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > canary-deployment.yaml",
              explanation: "Create a YAML file for the canary deployment."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the type of resource as a deployment."
            },
            {
              text: "metadata:",
              explanation: "Specify the metadata for the deployment."
            },
            {
              text: "  name: canary-deployment",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for the deployment."
            },
            {
              text: "  replicas: 1",
              explanation: "Specify the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels for the deployment."
            },
            {
              text: "      app: canary",
              explanation: "Specify the label for the deployment."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify the metadata for the deployment."
            },
            {
              text: "      labels:",
              explanation: "Specify the labels for the deployment."
            },
            {
              text: "        app: canary",
              explanation: "Specify the label for the deployment."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the deployment."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the deployment."
            },
            {
              text: "      - name: canary-container",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: canary-image",
              explanation: "Specify the image for the container."
            },
            {
              text: "EOF",
              explanation: "End of the YAML file."
            },
            {
              text: "kubectl apply -f canary-deployment.yaml",
              explanation: "Apply the canary deployment YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Canary Release",
          instruction: "Verify the canary release.",
          summary: "Verify the canary release.",
          whyNeeded: "To ensure the canary release is successful, we need to verify it.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the list of deployments."
            },
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods."
            },
            {
              text: "kubectl logs canary-pod",
              explanation: "Get the logs of the canary pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-104",
      environment: "linux",
      description: "In this lab, you will learn how to use Terraform to provision infrastructure as code.",
      objective: "Provision infrastructure using Terraform and verify the deployment.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Initialize Terraform",
          instruction: "Initialize Terraform in your working directory.",
          summary: "Initialize Terraform to prepare for infrastructure provisioning.",
          whyNeeded: "Terraform needs to be initialized to manage state and configuration.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform in the current working directory."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create Terraform Configuration",
          instruction: "Create a Terraform configuration file to define infrastructure resources.",
          summary: "Define infrastructure resources using Terraform configuration.",
          whyNeeded: "Terraform needs a configuration file to know what resources to provision.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file named main.tf to store Terraform configuration."
            },
            {
              text: "resource \"aws_instance\" \"example\" {",
              explanation: "Define an AWS instance resource in the Terraform configuration."
            },
            {
              text: "}",
              explanation: "Close the Terraform configuration block."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply Terraform Configuration",
          instruction: "Apply the Terraform configuration to provision infrastructure.",
          summary: "Provision infrastructure using the Terraform configuration.",
          whyNeeded: "Terraform needs to be applied to create the infrastructure resources.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform apply -auto-approve",
              explanation: "Apply the Terraform configuration with auto-approval."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-114",
      environment: "linux",
      description: "In this lab, you will learn how to manage edge computing resources using Docker and Kubernetes.",
      objective: "Deploy a simple edge computing application using Docker and manage it with Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for Edge Computing Application",
          instruction: "Create a Docker image for a simple edge computing application.",
          summary: "Create a Dockerfile and build an image for the edge computing application.",
          whyNeeded: "To deploy the application on edge computing resources.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a Dockerfile to define the application's dependencies and build process."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the application's dependencies from the current directory."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the application's dependencies."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Define the default command to run when the container starts."
            },
            {
              text: "docker build -t edge-app .",
              explanation: "Build the Docker image with the tag 'edge-app'."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment for Edge Computing Application",
          instruction: "Create a Kubernetes deployment for the edge computing application.",
          summary: "Create a YAML file to define the deployment and apply it to the Kubernetes cluster.",
          whyNeeded: "To manage the application's replicas and scaling.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a YAML file to define the deployment."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Define the deployment resource."
            },
            {
              text: "metadata:",
              explanation: "Specify metadata for the deployment."
            },
            {
              text: "  name: edge-app",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the deployment's specification."
            },
            {
              text: "  replicas: 3",
              explanation: "Specify the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels for the deployment."
            },
            {
              text: "      app: edge-app",
              explanation: "Specify the label for the deployment."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify metadata for the template."
            },
            {
              text: "      labels:",
              explanation: "Specify labels for the template."
            },
            {
              text: "        app: edge-app",
              explanation: "Specify the label for the template."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the template."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the template."
            },
            {
              text: "      - name: edge-app",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: edge-app",
              explanation: "Specify the image for the container."
            },
            {
              text: "        ports:",
              explanation: "Specify the ports for the container."
            },
            {
              text: "        - containerPort: 80",
              explanation: "Specify the port for the container."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Edge Computing Application",
          instruction: "Verify that the edge computing application is running correctly.",
          summary: "Verify the application's pods and logs.",
          whyNeeded: "To ensure the application is deployed and running correctly.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods in the Kubernetes cluster."
            },
            {
              text: "kubectl logs edge-app-<pod-name>",
              explanation: "Get the logs for the edge computing application."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-117",
      environment: "linux",
      description: "In this lab, you will learn how to manage API Gateway using AWS CLI and Terraform.",
      objective: "Configure and manage API Gateway using Terraform and AWS CLI.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create an AWS Account and Install AWS CLI",
          instruction: "Create an AWS account and install AWS CLI on your system.",
          summary: "Create an AWS account and install AWS CLI.",
          whyNeeded: "To manage API Gateway, you need to have an AWS account and AWS CLI installed on your system.",
          pillarConnection: "Security",
          commands: [
            {
              text: "curl -s \"https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip\" -o \"awscliv2.zip\"",
              explanation: "Download the AWS CLI installer."
            },
            {
              text: "unzip awscliv2.zip",
              explanation: "Unzip the AWS CLI installer."
            },
            {
              text: "sudo ./aws/install",
              explanation: "Install AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create an API Gateway using Terraform",
          instruction: "Create an API Gateway using Terraform.",
          summary: "Create an API Gateway using Terraform.",
          whyNeeded: "To manage API Gateway, you need to create it first using Terraform.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a Terraform configuration file."
            },
            {
              text: "resource \"aws_api_gateway\" \"example\" {",
              explanation: "Define an API Gateway resource in Terraform."
            },
            {
              text: "terraform init",
              explanation: "Initialize Terraform."
            },
            {
              text: "terraform apply",
              explanation: "Apply the Terraform configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify API Gateway using AWS CLI",
          instruction: "Verify API Gateway using AWS CLI.",
          summary: "Verify API Gateway using AWS CLI.",
          whyNeeded: "To ensure that the API Gateway is created successfully, you need to verify it using AWS CLI.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "aws apigateway get-rest-apis",
              explanation: "Get a list of REST APIs."
            },
            {
              text: "aws apigateway get-api --api-id <API_ID>",
              explanation: "Get the API details."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-120",
      environment: "linux",
      description: "In this lab, you will learn how to implement distributed tracing using OpenTelemetry and Jaeger in a microservices architecture.",
      objective: "Implement distributed tracing in a microservices architecture using OpenTelemetry and Jaeger.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install OpenTelemetry and Jaeger",
          instruction: "Install OpenTelemetry and Jaeger on your system.",
          summary: "Install the necessary tools for distributed tracing.",
          whyNeeded: "To enable distributed tracing in our microservices architecture.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "sudo apt-get update",
              explanation: "Update the package list to ensure we have the latest packages."
            },
            {
              text: "sudo apt-get install -y opentelemetry-sdk jaeger-tracer",
              explanation: "Install OpenTelemetry and Jaeger using apt-get."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Jaeger Configuration File",
          instruction: "Create a Jaeger configuration file to configure the Jaeger agent.",
          summary: "Configure the Jaeger agent to collect tracing data.",
          whyNeeded: "To enable the Jaeger agent to collect tracing data.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > /etc/jaeger/config.yaml",
              explanation: "Create a new file /etc/jaeger/config.yaml using a here document."
            },
            {
              text: "service_name: my-service",
              explanation: "Set the service name in the Jaeger configuration file."
            },
            {
              text: "reporting:",
              explanation: "Configure the reporting settings in the Jaeger configuration file."
            },
            {
              text: "  http_endpoint: http://localhost:14268/api/traces",
              explanation: "Set the HTTP endpoint for reporting in the Jaeger configuration file."
            },
            {
              text: "EOF",
              explanation: "End the here document."
            },
            {
              text: "chmod 644 /etc/jaeger/config.yaml",
              explanation: "Change the permissions of the Jaeger configuration file to allow the Jaeger agent to read it."
            }
          ]
        },
        {
          id: "step-3",
          title: "Start the Jaeger Agent",
          instruction: "Start the Jaeger agent to collect tracing data.",
          summary: "Start the Jaeger agent to enable tracing.",
          whyNeeded: "To enable the Jaeger agent to collect tracing data.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "sudo systemctl start jaeger-agent",
              explanation: "Start the Jaeger agent using the systemctl command."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-124",
      environment: "linux",
      description: "In this lab, you will learn how to aggregate and query logs using a containerized logging solution.",
      objective: "Configure and use a containerized logging solution to aggregate and query logs.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Docker and Docker Compose",
          instruction: "Install Docker and Docker Compose on your Linux system.",
          summary: "Install the necessary tools to run the logging solution.",
          whyNeeded: "To run the containerized logging solution, we need Docker and Docker Compose installed.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "sudo apt-get update",
              explanation: "Update the package index to ensure we have the latest package versions."
            },
            {
              text: "sudo apt-get install -y docker.io docker-compose",
              explanation: "Install Docker and Docker Compose using apt-get."
            },
            {
              text: "sudo systemctl start docker",
              explanation: "Start the Docker service to enable container creation."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Logging Solution Manifest",
          instruction: "Create a Docker Compose manifest to configure the logging solution.",
          summary: "Define the logging solution using a Docker Compose manifest.",
          whyNeeded: "To configure the logging solution, we need to define the services and their dependencies.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > logging-solution.yml",
              explanation: "Create a new file called logging-solution.yml to define the logging solution."
            },
            {
              text: "version: '3'",
              explanation: "Specify the Docker Compose version."
            },
            {
              text: "services:",
              explanation: "Define the services in the logging solution."
            },
            {
              text: "  logging-service:",
              explanation: "Define the logging service."
            },
            {
              text: "    image: loggie/loggie:latest",
              explanation: "Use the Loggie image as the logging service."
            },
            {
              text: "    ports:",
              explanation: "Expose the logging service port."
            },
            {
              text: "      - 10514:10514",
              explanation: "Expose port 10514 on the host machine."
            },
            {
              text: "EOF",
              explanation: "End the Docker Compose manifest definition."
            }
          ]
        },
        {
          id: "step-3",
          title: "Start the Logging Solution",
          instruction: "Start the logging solution using Docker Compose.",
          summary: "Run the logging solution using Docker Compose.",
          whyNeeded: "To start the logging solution, we need to run the Docker Compose command.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker-compose -f logging-solution.yml up -d",
              explanation: "Start the logging solution in detached mode."
            },
            {
              text: "docker-compose -f logging-solution.yml ps",
              explanation: "Verify that the logging solution is running."
            }
          ]
        },
        {
          id: "step-4",
          title: "Query Logs",
          instruction: "Use the Loggie CLI to query logs.",
          summary: "Query logs using the Loggie CLI.",
          whyNeeded: "To query logs, we need to use the Loggie CLI.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker-compose -f logging-solution.yml exec logging-service loggie query --help",
              explanation: "Display the Loggie CLI query options."
            },
            {
              text: "docker-compose -f logging-solution.yml exec logging-service loggie query 'log:level=ERROR'",
              explanation: "Query logs with level ERROR."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-126",
      environment: "linux",
      description: "In this lab, you will learn how to perform vulnerability scanning on a Docker container using Trivy.",
      objective: "Perform vulnerability scanning on a Docker container using Trivy.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Trivy",
          instruction: "Install Trivy on your Linux system.",
          summary: "Trivy is a lightweight, fast, and multi-language vulnerability scanner.",
          whyNeeded: "Trivy is needed to scan for vulnerabilities in the Docker container.",
          pillarConnection: "Security",
          commands: [
            {
              text: "curl -sfL https://raw.githubusercontent.com/aquasecurity/trivy/main/contrib/install.sh | sh -s -- -b /usr/local/bin",
              explanation: "Install Trivy using the provided installation script."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Docker container",
          instruction: "Create a Docker container using a simple Dockerfile.",
          summary: "Create a Docker container with a vulnerable dependency.",
          whyNeeded: "A Docker container is needed to scan for vulnerabilities.",
          pillarConnection: "Security",
          commands: [
            {
              text: "cat <<EOF > Dockerfile\nFROM python:3.9-slim\nRUN pip install vulnerable-package\nEOF",
              explanation: "Create a Dockerfile that installs a vulnerable package."
            },
            {
              text: "docker build -t vulnerable-container .",
              explanation: "Build the Docker container using the Dockerfile."
            }
          ]
        },
        {
          id: "step-3",
          title: "Scan for vulnerabilities",
          instruction: "Scan the Docker container for vulnerabilities using Trivy.",
          summary: "Scan the Docker container for vulnerabilities.",
          whyNeeded: "Trivy is needed to scan for vulnerabilities in the Docker container.",
          pillarConnection: "Security",
          commands: [
            {
              text: "docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasecurity/trivy scan --format json --output trivy-report.json vulnerable-container",
              explanation: "Scan the Docker container for vulnerabilities using Trivy."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-130",
      environment: "linux",
      description: "In this lab, you will learn how to use Terraform to manage infrastructure as code. You will create a simple AWS EC2 instance and configure it using Terraform.",
      objective: "Create an AWS EC2 instance using Terraform and configure it.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Initialize Terraform and Create AWS Provider",
          instruction: "Initialize Terraform and create an AWS provider.",
          summary: "Initialize Terraform and create an AWS provider to manage infrastructure as code.",
          whyNeeded: "Terraform needs to be initialized to manage infrastructure as code.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform to manage infrastructure as code."
            },
            {
              text: "terraform provider detect",
              explanation: "Detect the AWS provider to manage infrastructure as code."
            },
            {
              text: "terraform provider install hashicorp/aws",
              explanation: "Install the AWS provider to manage infrastructure as code."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create Terraform Configuration File",
          instruction: "Create a Terraform configuration file to manage infrastructure as code.",
          summary: "Create a Terraform configuration file to manage infrastructure as code.",
          whyNeeded: "Terraform needs a configuration file to manage infrastructure as code.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a Terraform configuration file to manage infrastructure as code."
            },
            {
              text: "provider \"aws\" {",
              explanation: "Configure the AWS provider in the Terraform configuration file."
            },
            {
              text: "  region = \"us-west-2\"",
              explanation: "Configure the AWS region in the Terraform configuration file."
            },
            {
              text: "}",
              explanation: "End of the AWS provider configuration in the Terraform configuration file."
            },
            {
              text: "resource \"aws_instance\" \"example\" {",
              explanation: "Configure an AWS EC2 instance in the Terraform configuration file."
            },
            {
              text: "  ami           = \"ami-0c94855ba95c71c99\"",
              explanation: "Configure the AWS EC2 instance AMI in the Terraform configuration file."
            },
            {
              text: "  instance_type = \"t2.micro\"",
              explanation: "Configure the AWS EC2 instance type in the Terraform configuration file."
            },
            {
              text: "}",
              explanation: "End of the AWS EC2 instance configuration in the Terraform configuration file."
            },
            {
              text: "EOF",
              explanation: "End of the Terraform configuration file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply Terraform Configuration",
          instruction: "Apply the Terraform configuration to manage infrastructure as code.",
          summary: "Apply the Terraform configuration to manage infrastructure as code.",
          whyNeeded: "Terraform needs to be applied to manage infrastructure as code.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform apply",
              explanation: "Apply the Terraform configuration to manage infrastructure as code."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-137",
      environment: "linux",
      description: "In this lab, you will learn how to perform a cloud infrastructure audit using Terraform and AWS CLI.",
      objective: "Perform a cloud infrastructure audit using Terraform and AWS CLI.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Initialize Terraform and AWS CLI",
          instruction: "Initialize Terraform and AWS CLI to set up the environment for the audit.",
          summary: "Initialize Terraform and AWS CLI to set up the environment.",
          whyNeeded: "To set up the environment for the audit and ensure that Terraform and AWS CLI are properly configured.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform to set up the environment."
            },
            {
              text: "aws configure",
              explanation: "Configure AWS CLI to set up the environment."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Terraform Configuration File",
          instruction: "Create a Terraform configuration file to define the infrastructure to be audited.",
          summary: "Create a Terraform configuration file to define the infrastructure.",
          whyNeeded: "To define the infrastructure to be audited and ensure that Terraform can properly configure it.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file called main.tf to define the Terraform configuration."
            },
            {
              text: "resource \"aws_instance\" \"example\" {",
              explanation: "Define an AWS instance in the Terraform configuration."
            },
            {
              text: "}",
              explanation: "Close the AWS instance definition in the Terraform configuration."
            },
            {
              text: "EOF",
              explanation: "End the Terraform configuration file."
            },
            {
              text: "terraform validate",
              explanation: "Validate the Terraform configuration to ensure it is correct."
            }
          ]
        },
        {
          id: "step-3",
          title: "Perform the Cloud Infrastructure Audit",
          instruction: "Perform the cloud infrastructure audit using Terraform and AWS CLI.",
          summary: "Perform the cloud infrastructure audit.",
          whyNeeded: "To identify any security vulnerabilities or compliance issues in the infrastructure.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform plan",
              explanation: "Generate a plan for the infrastructure to identify any potential issues."
            },
            {
              text: "aws iam list-users",
              explanation: "List all IAM users in the account to identify any potential security vulnerabilities."
            },
            {
              text: "aws ec2 describe-instances",
              explanation: "Describe all EC2 instances in the account to identify any potential security vulnerabilities."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-140",
      environment: "linux",
      description: "In this lab, you will learn how to manage edge computing resources using Docker and Kubernetes.",
      objective: "Manage edge computing resources using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for Edge Computing",
          instruction: "Create a Docker image for edge computing using a Dockerfile.",
          summary: "Create a Docker image for edge computing.",
          whyNeeded: "To deploy edge computing resources, we need a Docker image.",
          pillarConnection: "Security",
          commands: [
            {
              text: "docker build -t edge-computing-image .",
              explanation: "Build a Docker image with the name edge-computing-image from the current directory."
            }
          ]
        },
        {
          id: "step-2",
          title: "Push the Docker Image to Docker Hub",
          instruction: "Push the Docker image to Docker Hub for sharing and reuse.",
          summary: "Push the Docker image to Docker Hub.",
          whyNeeded: "To share and reuse the Docker image, we need to push it to Docker Hub.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker tag edge-computing-image:latest your-docker-hub-username/edge-computing-image:latest",
              explanation: "Tag the Docker image with your Docker Hub username for pushing to Docker Hub."
            },
            {
              text: "docker push your-docker-hub-username/edge-computing-image:latest",
              explanation: "Push the Docker image to Docker Hub."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Kubernetes Deployment for Edge Computing",
          instruction: "Create a Kubernetes deployment for edge computing using a YAML manifest.",
          summary: "Create a Kubernetes deployment for edge computing.",
          whyNeeded: "To manage edge computing resources, we need a Kubernetes deployment.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "cat <<EOF > edge-computing-deployment.yaml",
              explanation: "Create a YAML manifest for the Kubernetes deployment."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the Kubernetes deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the kind of Kubernetes resource (deployment)."
            },
            {
              text: "metadata:",
              explanation: "Specify the metadata for the Kubernetes deployment."
            },
            {
              text: "  name: edge-computing-deployment",
              explanation: "Specify the name of the Kubernetes deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for the Kubernetes deployment."
            },
            {
              text: "  replicas: 1",
              explanation: "Specify the number of replicas for the Kubernetes deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the Kubernetes deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels for the Kubernetes deployment."
            },
            {
              text: "      app: edge-computing",
              explanation: "Specify the label for the Kubernetes deployment."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the Kubernetes deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify the metadata for the Kubernetes deployment."
            },
            {
              text: "      labels:",
              explanation: "Specify the labels for the Kubernetes deployment."
            },
            {
              text: "        app: edge-computing",
              explanation: "Specify the label for the Kubernetes deployment."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the Kubernetes deployment."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the Kubernetes deployment."
            },
            {
              text: "      - name: edge-computing-container",
              explanation: "Specify the name of the container for the Kubernetes deployment."
            },
            {
              text: "        image: your-docker-hub-username/edge-computing-image:latest",
              explanation: "Specify the Docker image for the container."
            },
            {
              text: "EOF",
              explanation: "End the YAML manifest."
            },
            {
              text: "kubectl apply -f edge-computing-deployment.yaml",
              explanation: "Apply the Kubernetes deployment YAML manifest."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-142",
      environment: "linux",
      description: "In this lab, you will learn how to create a database migration pipeline using Docker and Terraform.",
      objective: "Create a database migration pipeline using Docker and Terraform.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for the Database Migration Script",
          instruction: "Create a Docker image for the database migration script using a Dockerfile.",
          summary: "Create a Docker image for the database migration script.",
          whyNeeded: "To containerize the database migration script and make it easily deployable.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a new file called Dockerfile."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image."
            },
            {
              text: "WORKDIR /app",
              explanation: "Set the working directory to /app."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies listed in requirements.txt."
            },
            {
              text: "COPY . .",
              explanation: "Copy the migration script into the container."
            },
            {
              text: "CMD python migrate.py",
              explanation: "Set the default command to run the migration script."
            },
            {
              text: "docker build -t db-migration-image .",
              explanation: "Build the Docker image with the tag db-migration-image."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Terraform Configuration for the Database Migration Pipeline",
          instruction: "Create a Terraform configuration to deploy the database migration pipeline.",
          summary: "Create a Terraform configuration to deploy the database migration pipeline.",
          whyNeeded: "To automate the deployment of the database migration pipeline using Terraform.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file called main.tf."
            },
            {
              text: "provider \"docker\" {}",
              explanation: "Configure the Docker provider for Terraform."
            },
            {
              text: "resource \"docker_image\" \"db_migration_image\" {",
              explanation: "Create a Docker image resource called db_migration_image."
            },
            {
              text: "  name = \"db-migration-image\"",
              explanation: "Specify the name of the Docker image."
            },
            {
              text: "}",
              explanation: "Close the Docker image resource."
            },
            {
              text: "resource \"docker_container\" \"db_migration_container\" {",
              explanation: "Create a Docker container resource called db_migration_container."
            },
            {
              text: "  image = docker_image.db_migration_image.latest",
              explanation: "Specify the Docker image to use for the container."
            },
            {
              text: "}",
              explanation: "Close the Docker container resource."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the Terraform Configuration",
          instruction: "Apply the Terraform configuration to deploy the database migration pipeline.",
          summary: "Apply the Terraform configuration to deploy the database migration pipeline.",
          whyNeeded: "To deploy the database migration pipeline using Terraform.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize the Terraform working directory."
            },
            {
              text: "terraform apply",
              explanation: "Apply the Terraform configuration to deploy the database migration pipeline."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-145",
      environment: "linux",
      description: "In this lab, you will learn how to benchmark the security of a Kubernetes cluster using the CIS Kubernetes Benchmark.",
      objective: "Configure and run the CIS Kubernetes Benchmark to assess the security posture of a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install the CIS Kubernetes Benchmark Tool",
          instruction: "Install the CIS Kubernetes Benchmark tool using Helm.",
          summary: "Install the CIS Kubernetes Benchmark tool to assess the security posture of the cluster.",
          whyNeeded: "The CIS Kubernetes Benchmark tool is required to assess the security posture of the cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "helm repo add cis https://cisecurity.github.io/helm-charts",
              explanation: "Add the CIS Helm repository to install the CIS Kubernetes Benchmark tool."
            },
            {
              text: "helm install cis/cis-benchmark",
              explanation: "Install the CIS Kubernetes Benchmark tool using Helm."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure the CIS Kubernetes Benchmark Tool",
          instruction: "Configure the CIS Kubernetes Benchmark tool to scan the cluster.",
          summary: "Configure the CIS Kubernetes Benchmark tool to scan the cluster and generate a report.",
          whyNeeded: "The CIS Kubernetes Benchmark tool needs to be configured to scan the cluster and generate a report.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get pods -n cis-benchmark",
              explanation: "Verify that the CIS Kubernetes Benchmark tool pods are running."
            },
            {
              text: "kubectl exec -it cis-benchmark-<pod-name> -- /bin/bash",
              explanation: "Access the CIS Kubernetes Benchmark tool pod to configure the tool."
            },
            {
              text: "cat <<EOF > cis-benchmark-config.yaml",
              explanation: "Create a configuration file for the CIS Kubernetes Benchmark tool."
            },
            {
              text: "echo \"scan: true\" >> cis-benchmark-config.yaml",
              explanation: "Configure the CIS Kubernetes Benchmark tool to scan the cluster."
            },
            {
              text: "echo \"report: true\" >> cis-benchmark-config.yaml",
              explanation: "Configure the CIS Kubernetes Benchmark tool to generate a report."
            },
            {
              text: "exit",
              explanation: "Exit the CIS Kubernetes Benchmark tool pod."
            }
          ]
        },
        {
          id: "step-3",
          title: "Run the CIS Kubernetes Benchmark Tool",
          instruction: "Run the CIS Kubernetes Benchmark tool to scan the cluster and generate a report.",
          summary: "Run the CIS Kubernetes Benchmark tool to scan the cluster and generate a report.",
          whyNeeded: "The CIS Kubernetes Benchmark tool needs to be run to scan the cluster and generate a report.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl exec -it cis-benchmark-<pod-name> -- /bin/bash",
              explanation: "Access the CIS Kubernetes Benchmark tool pod to run the tool."
            },
            {
              text: "cis-benchmark --config=cis-benchmark-config.yaml",
              explanation: "Run the CIS Kubernetes Benchmark tool to scan the cluster and generate a report."
            },
            {
              text: "exit",
              explanation: "Exit the CIS Kubernetes Benchmark tool pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-147",
      environment: "linux",
      description: "In this lab, you will learn how to optimize cloud costs by right-sizing AWS EC2 instances using Terraform.",
      objective: "Optimize cloud costs by right-sizing AWS EC2 instances using Terraform.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Terraform Configuration File",
          instruction: "Create a new file called main.tf and add the following configuration to it.",
          summary: "Create a Terraform configuration file to manage AWS EC2 instances.",
          whyNeeded: "Terraform is used to manage infrastructure as code, and we need to configure it to manage our EC2 instances.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file called main.tf and add the following configuration to it."
            },
            {
              text: "provider \"aws\" { region = \"us-west-2\" }",
              explanation: "Configure the AWS provider in Terraform."
            },
            {
              text: "resource \"aws_instance\" \"example\" {",
              explanation: "Create an AWS EC2 instance resource in Terraform."
            },
            {
              text: "  ami           = \"ami-0c94855ba95c71c99\"",
              explanation: "Specify the AMI for the EC2 instance."
            },
            {
              text: "  instance_type = \"t2.micro\"",
              explanation: "Specify the instance type for the EC2 instance."
            },
            {
              text: "}",
              explanation: "Close the AWS EC2 instance resource block."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            }
          ]
        },
        {
          id: "step-2",
          title: "Initialize Terraform",
          instruction: "Initialize Terraform to download the necessary plugins.",
          summary: "Initialize Terraform to manage AWS EC2 instances.",
          whyNeeded: "Terraform needs to be initialized to download the necessary plugins to manage our AWS EC2 instances.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform to download the necessary plugins."
            }
          ]
        },
        {
          id: "step-3",
          title: "Plan Terraform Configuration",
          instruction: "Plan the Terraform configuration to see the changes that will be made.",
          summary: "Plan the Terraform configuration to optimize cloud costs.",
          whyNeeded: "We need to plan the Terraform configuration to see the changes that will be made before applying them.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform plan",
              explanation: "Plan the Terraform configuration to see the changes that will be made."
            }
          ]
        },
        {
          id: "step-4",
          title: "Apply Terraform Configuration",
          instruction: "Apply the Terraform configuration to optimize cloud costs.",
          summary: "Apply the Terraform configuration to right-size AWS EC2 instances.",
          whyNeeded: "We need to apply the Terraform configuration to optimize cloud costs.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform apply",
              explanation: "Apply the Terraform configuration to optimize cloud costs."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-149",
      environment: "linux",
      description: "In this lab, you will analyze a service mesh and understand its components, benefits, and challenges.",
      objective: "Analyze a service mesh and understand its components, benefits, and challenges.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Istio Service Mesh",
          instruction: "Install Istio service mesh on a Kubernetes cluster.",
          summary: "Install Istio service mesh to analyze its components and benefits.",
          whyNeeded: "To understand the components and benefits of a service mesh.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/istio/istio/master/install/kubernetes/istio.yaml",
              explanation: "Apply the Istio installation manifest to the Kubernetes cluster."
            },
            {
              text: "kubectl get pods -n istio-system",
              explanation: "Verify that the Istio pods are running in the istio-system namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Sample Application",
          instruction: "Create a sample application to deploy in the service mesh.",
          summary: "Create a sample application to analyze its behavior in the service mesh.",
          whyNeeded: "To understand how the service mesh affects the application's behavior.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a deployment manifest for the sample application."
            },
            {
              text: "echo \"apiVersion: apps/v1\\nkind: Deployment\\nmetadata:\\n  name: sample-app\\nspec:\\n  replicas: 2\\n  selector:\\n    matchLabels:\\n      app: sample-app\\n  template:\\n    metadata:\\n      labels:\\n        app: sample-app\\n    spec:\\n      containers:\\n      - name: sample-app\\n        image: nginx:latest\\n        ports:\\n        - containerPort: 80\"",
              explanation: "Define the deployment manifest for the sample application."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment manifest to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Analyze Service Mesh Components",
          instruction: "Analyze the service mesh components, such as sidecars, gateways, and pilots.",
          summary: "Analyze the service mesh components to understand their roles and interactions.",
          whyNeeded: "To understand the service mesh architecture and its components.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments -n default",
              explanation: "Verify that the sample application deployment is running in the default namespace."
            },
            {
              text: "kubectl get pods -n default",
              explanation: "Verify that the sample application pods are running in the default namespace."
            },
            {
              text: "kubectl get svc -n istio-system",
              explanation: "Verify that the Istio service mesh components are running in the istio-system namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-152",
      environment: "linux",
      description: "In this lab, you will learn how to perform vulnerability scanning on a Docker container using Trivy.",
      objective: "Perform vulnerability scanning on a Docker container using Trivy.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Trivy",
          instruction: "Install Trivy on your Linux system.",
          summary: "Trivy is a lightweight, fast, and multi-language vulnerability scanner.",
          whyNeeded: "We need Trivy to scan for vulnerabilities in our Docker container.",
          pillarConnection: "Security",
          commands: [
            {
              text: "sudo curl -sfL https://raw.githubusercontent.com/aquasecurity/trivy/main/contrib/install.sh | sh -s -- -b /usr/local/bin",
              explanation: "Install Trivy using the official installation script."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Docker image",
          instruction: "Create a simple Docker image with a vulnerable dependency.",
          summary: "We will create a Docker image with a vulnerable dependency to demonstrate Trivy's scanning capabilities.",
          whyNeeded: "We need a Docker image with a vulnerable dependency to test Trivy's scanning capabilities.",
          pillarConnection: "Security",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a Dockerfile to build a simple image with a vulnerable dependency."
            },
            {
              text: "FROM alpine:latest",
              explanation: "Use the Alpine Linux base image."
            },
            {
              text: "RUN apk add --no-cache curl && curl -sSL https://example.com/vulnerable-package.tar.gz | tar xz",
              explanation: "Install a vulnerable package from a fictional URL."
            },
            {
              text: "EOF",
              explanation: "Close the Dockerfile."
            },
            {
              text: "docker build -t vulnerable-image .",
              explanation: "Build the Docker image with the vulnerable dependency."
            }
          ]
        },
        {
          id: "step-3",
          title: "Scan the Docker image for vulnerabilities",
          instruction: "Use Trivy to scan the Docker image for vulnerabilities.",
          summary: "Trivy will scan the Docker image and report any found vulnerabilities.",
          whyNeeded: "We need to scan the Docker image for vulnerabilities to ensure it is secure.",
          pillarConnection: "Security",
          commands: [
            {
              text: "trivy image --severity HIGH,CRITICAL vulnerable-image",
              explanation: "Scan the Docker image for high and critical severity vulnerabilities."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-155",
      environment: "linux",
      description: "In this lab, you will learn how to analyze infrastructure drift using Terraform and Git.",
      objective: "Analyze infrastructure drift using Terraform and Git.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Initialize Terraform and Git",
          instruction: "Initialize Terraform and Git in your project directory.",
          summary: "Initialize Terraform and Git to track changes in your infrastructure.",
          whyNeeded: "To track changes in your infrastructure and analyze drift.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "git add . && git commit -m 'Initial commit'",
              explanation: "Initialize Git by adding all files and committing the initial changes."
            },
            {
              text: "terraform init",
              explanation: "Initialize Terraform to set up the working directory."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Terraform Configuration File",
          instruction: "Create a Terraform configuration file to define your infrastructure.",
          summary: "Create a Terraform configuration file to define your infrastructure and track changes.",
          whyNeeded: "To define your infrastructure and track changes.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file called main.tf to define your Terraform configuration."
            },
            {
              text: "resource \"null_resource\" \"example\" {",
              explanation: "Define a null resource to track changes in your infrastructure."
            },
            {
              text: "}",
              explanation: "Close the null resource definition."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            },
            {
              text: "terraform validate",
              explanation: "Validate the Terraform configuration file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Analyze Infrastructure Drift",
          instruction: "Analyze infrastructure drift using Terraform and Git.",
          summary: "Analyze infrastructure drift using Terraform and Git to track changes.",
          whyNeeded: "To track changes in your infrastructure and analyze drift.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "git status",
              explanation: "Check the status of your Git repository to see changes."
            },
            {
              text: "terraform plan",
              explanation: "Generate a plan to see changes in your infrastructure."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-159",
      environment: "linux",
      description: "This lab focuses on configuration management using Ansible and Docker. Students will learn to create and manage Docker containers using Ansible playbooks.",
      objective: "Students will be able to create and manage Docker containers using Ansible playbooks.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Ansible and Docker",
          instruction: "Install Ansible and Docker on your Linux system.",
          summary: "Install required tools for the lab.",
          whyNeeded: "Ansible is used for configuration management and Docker is used for containerization.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt update",
              explanation: "Update package index."
            },
            {
              text: "sudo apt install ansible docker.io",
              explanation: "Install Ansible and Docker."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create an Ansible Playbook",
          instruction: "Create an Ansible playbook to manage Docker containers.",
          summary: "Create a playbook to manage Docker containers.",
          whyNeeded: "Ansible playbooks are used to define configuration management tasks.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > playbook.yml",
              explanation: "Create a new file called playbook.yml."
            },
            {
              text: "name: Manage Docker Containers",
              explanation: "Define the playbook name."
            },
            {
              text: "hosts: all",
              explanation: "Specify the hosts to manage."
            },
            {
              text: "tasks:",
              explanation: "Define tasks to perform."
            }
          ]
        },
        {
          id: "step-3",
          title: "Run the Ansible Playbook",
          instruction: "Run the Ansible playbook to manage Docker containers.",
          summary: "Run the playbook to manage Docker containers.",
          whyNeeded: "Ansible playbooks are executed to perform configuration management tasks.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "ansible-playbook playbook.yml",
              explanation: "Run the Ansible playbook."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-163",
      environment: "linux",
      description: "In this lab, you will learn how to perform a cloud infrastructure audit using Terraform and AWS CLI.",
      objective: "Perform a cloud infrastructure audit using Terraform and AWS CLI.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Initialize Terraform and AWS CLI",
          instruction: "Initialize Terraform and AWS CLI to set up the environment for the audit.",
          summary: "Initialize Terraform and AWS CLI.",
          whyNeeded: "This step is necessary to set up the environment for the audit.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform to set up the environment."
            },
            {
              text: "aws configure",
              explanation: "Configure AWS CLI to set up the environment."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Terraform Configuration File",
          instruction: "Create a Terraform configuration file to define the infrastructure to be audited.",
          summary: "Create a Terraform configuration file.",
          whyNeeded: "This step is necessary to define the infrastructure to be audited.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a Terraform configuration file named main.tf."
            },
            {
              text: "echo \"provider \"aws \"{\\n  region = \"us-west-2\"\\n}\"\" >> main.tf",
              explanation: "Define the AWS provider in the Terraform configuration file."
            },
            {
              text: "echo \"resource \"aws_instance\" \"example\" {\\n  ami           = \"ami-abc123\"\\n  instance_type = \"t2.micro\"\\n}\"\" >> main.tf",
              explanation: "Define an AWS instance in the Terraform configuration file."
            },
            {
              text: "EOF",
              explanation: "End of the Terraform configuration file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Run Terraform to Create the Infrastructure",
          instruction: "Run Terraform to create the infrastructure defined in the configuration file.",
          summary: "Run Terraform to create the infrastructure.",
          whyNeeded: "This step is necessary to create the infrastructure defined in the configuration file.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform apply",
              explanation: "Run Terraform to create the infrastructure."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Run AWS CLI to Audit the Infrastructure",
          instruction: "Run AWS CLI to audit the infrastructure created in the previous step.",
          summary: "Run AWS CLI to audit the infrastructure.",
          whyNeeded: "This step is necessary to audit the infrastructure created in the previous step.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "aws iam list-users",
              explanation: "List users in the AWS account."
            },
            {
              text: "aws ec2 describe-instances",
              explanation: "Describe instances in the AWS account."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-165",
      environment: "linux",
      description: "In this lab, you will learn how to configure load balancing using HAProxy.",
      objective: "Configure HAProxy for load balancing in a Docker environment.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Network for HAProxy",
          instruction: "Create a Docker network for HAProxy to use for load balancing.",
          summary: "Create a Docker network for HAProxy.",
          whyNeeded: "HAProxy needs a network to communicate with the backend servers.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker network create haproxy-net",
              explanation: "Create a Docker network named 'haproxy-net'."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a HAProxy Configuration File",
          instruction: "Create a HAProxy configuration file using the 'cat' command.",
          summary: "Create a HAProxy configuration file.",
          whyNeeded: "HAProxy needs a configuration file to know how to route traffic.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > haproxy.cfg",
              explanation: "Start creating a HAProxy configuration file named 'haproxy.cfg'."
            },
            {
              text: "frontend http",
              explanation: "Specify the frontend configuration for HTTP traffic."
            },
            {
              text: "  mode http",
              explanation: "Set the mode to HTTP."
            },
            {
              text: "  bind *:80",
              explanation: "Bind HAProxy to port 80 on all interfaces."
            },
            {
              text: "  default_backend servers",
              explanation: "Specify the default backend server."
            },
            {
              text: "EOF",
              explanation: "End the HAProxy configuration file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Run HAProxy and the Backend Server",
          instruction: "Run HAProxy and the backend server using Docker.",
          summary: "Run HAProxy and the backend server.",
          whyNeeded: "HAProxy needs to be running to route traffic to the backend server.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker run -d --name haproxy -p 80:80 --net haproxy-net haproxy:latest",
              explanation: "Run HAProxy in detached mode and map port 80 on the host to port 80 in the container."
            },
            {
              text: "docker run -d --name server1 --net haproxy-net -p 8080:80 nginx:latest",
              explanation: "Run the backend server in detached mode and map port 8080 on the host to port 80 in the container."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-170",
      environment: "linux",
      description: "In this lab, you will learn the fundamentals of Site Reliability Engineering (SRE) by implementing a simple deployment pipeline using Docker and Kubernetes.",
      objective: "Implement a deployment pipeline using Docker and Kubernetes to understand the principles of Site Reliability Engineering.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image",
          instruction: "Create a Docker image for a simple web server.",
          summary: "Create a Dockerfile and build a Docker image.",
          whyNeeded: "To understand how Docker images are created and used in a deployment pipeline.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a Dockerfile to define the base image and instructions for building the image."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies listed in requirements.txt."
            },
            {
              text: "EXPOSE 80",
              explanation: "Expose port 80 to allow the container to receive incoming requests."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Set the default command to run when the container starts."
            },
            {
              text: "docker build -t my-web-server .",
              explanation: "Build the Docker image with the tag my-web-server."
            }
          ]
        },
        {
          id: "step-2",
          title: "Push the Docker Image to a Registry",
          instruction: "Push the Docker image to a registry.",
          summary: "Use Docker Hub to push the image.",
          whyNeeded: "To understand how Docker images are stored and shared in a deployment pipeline.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker tag my-web-server:latest <your-docker-hub-username>/my-web-server:latest",
              explanation: "Tag the image with your Docker Hub username."
            },
            {
              text: "docker login",
              explanation: "Log in to your Docker Hub account."
            },
            {
              text: "docker push <your-docker-hub-username>/my-web-server:latest",
              explanation: "Push the image to Docker Hub."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy the Application to Kubernetes",
          instruction: "Deploy the application to a Kubernetes cluster.",
          summary: "Use kubectl to deploy the application.",
          whyNeeded: "To understand how Kubernetes is used to deploy and manage applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl create deployment my-web-server --image=<your-docker-hub-username>/my-web-server:latest",
              explanation: "Create a deployment with the image from Docker Hub."
            },
            {
              text: "kubectl expose deployment my-web-server --type=LoadBalancer --port=80",
              explanation: "Expose the deployment as a LoadBalancer service."
            },
            {
              text: "kubectl get deployments,svc",
              explanation: "Verify the deployment and service."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-173",
      environment: "linux",
      description: "Lab description related to Cloud Cost Optimization (Phase 7). This lab focuses on optimizing cloud costs by right-sizing AWS EC2 instances.",
      objective: "Optimize cloud costs by right-sizing AWS EC2 instances using Terraform.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Terraform Configuration File",
          instruction: "Create a new file named main.tf and add the following code to it.",
          summary: "Create a Terraform configuration file to manage AWS EC2 instances.",
          whyNeeded: "Terraform is used to manage infrastructure as code, and we need to create a configuration file to define our infrastructure.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file named main.tf and add the following code to it."
            },
            {
              text: "provider \"aws\" { region = \"us-west-2\" }",
              explanation: "Specify the AWS provider and region."
            },
            {
              text: "resource \"aws_instance\" \"example\" {",
              explanation: "Define an AWS EC2 instance resource."
            },
            {
              text: "  ami           = \"ami-0c94855ba95c71c99\"",
              explanation: "Specify the AMI ID for the instance."
            },
            {
              text: "  instance_type = \"t2.micro\"",
              explanation: "Specify the instance type for the instance."
            },
            {
              text: "}",
              explanation: "Close the resource block."
            },
            {
              text: "EOF",
              explanation: "Close the cat command."
            }
          ]
        },
        {
          id: "step-2",
          title: "Initialize Terraform",
          instruction: "Initialize Terraform to download the necessary plugins.",
          summary: "Initialize Terraform to manage the infrastructure as code.",
          whyNeeded: "Terraform needs to be initialized to download the necessary plugins to manage the infrastructure.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform to download the necessary plugins."
            }
          ]
        },
        {
          id: "step-3",
          title: "Plan the Infrastructure",
          instruction: "Plan the infrastructure to see the changes that will be made.",
          summary: "Plan the infrastructure to see the changes that will be made.",
          whyNeeded: "Plan the infrastructure to see the changes that will be made before applying them.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform plan",
              explanation: "Plan the infrastructure to see the changes that will be made."
            }
          ]
        },
        {
          id: "step-4",
          title: "Apply the Configuration",
          instruction: "Apply the configuration to create the infrastructure.",
          summary: "Apply the configuration to create the infrastructure.",
          whyNeeded: "Apply the configuration to create the infrastructure.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform apply",
              explanation: "Apply the configuration to create the infrastructure."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-176",
      environment: "linux",
      description: "In this lab, you will learn how to aggregate and query logs using a containerized logging solution.",
      objective: "Configure a containerized logging solution and query logs using a command-line interface.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Docker and Docker Compose",
          instruction: "Install Docker and Docker Compose on your Linux system.",
          summary: "Install the necessary tools to run the containerized logging solution.",
          whyNeeded: "Docker and Docker Compose are required to run the containerized logging solution.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt update && sudo apt install docker.io docker-compose -y",
              explanation: "Update the package list and install Docker and Docker Compose."
            }
          ]
        },
        {
          id: "step-2",
          title: "Pull the Log Aggregation Image",
          instruction: "Pull the containerized logging solution image from Docker Hub.",
          summary: "Pull the image required to run the logging solution.",
          whyNeeded: "The image contains the necessary tools to aggregate and query logs.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker pull logaggregation:latest",
              explanation: "Pull the latest image of the containerized logging solution."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Docker Compose File",
          instruction: "Create a Docker Compose file to configure the logging solution.",
          summary: "Create a file to configure the logging solution.",
          whyNeeded: "The Docker Compose file is required to run the logging solution.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > docker-compose.yml",
              explanation: "Create a new file called docker-compose.yml."
            },
            {
              text: "version: '3'",
              explanation: "Specify the Docker Compose version."
            },
            {
              text: "services:",
              explanation: "Define the services in the logging solution."
            },
            {
              text: "  logaggregator:",
              explanation: "Define the log aggregator service."
            },
            {
              text: "    image: logaggregation:latest",
              explanation: "Specify the image to use for the log aggregator service."
            },
            {
              text: "    ports:",
              explanation: "Expose the port required for the log aggregator service."
            },
            {
              text: "      - 80:80",
              explanation: "Expose port 80 from the container to the host."
            },
            {
              text: "EOF",
              explanation: "End of file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Start the Logging Solution",
          instruction: "Start the logging solution using Docker Compose.",
          summary: "Start the logging solution.",
          whyNeeded: "The logging solution needs to be started to aggregate and query logs.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker-compose up -d",
              explanation: "Start the logging solution in detached mode."
            }
          ]
        },
        {
          id: "step-5",
          title: "Query Logs",
          instruction: "Query logs using the log aggregator service.",
          summary: "Query logs using the log aggregator service.",
          whyNeeded: "Querying logs is required to verify the logging solution.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker-compose exec logaggregator curl http://localhost:80/logs",
              explanation: "Query logs using the log aggregator service."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-186",
      environment: "linux",
      description: "In this lab, you will learn how to implement cloud-native observability using Prometheus and Grafana.",
      objective: "Configure Prometheus and Grafana to monitor a sample application.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Prometheus Configuration File",
          instruction: "Create a Prometheus configuration file to scrape metrics from the sample application.",
          summary: "Create a Prometheus configuration file to scrape metrics.",
          whyNeeded: "Prometheus needs a configuration file to know which targets to scrape for metrics.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > prometheus.yml",
              explanation: "Create a new file called prometheus.yml using a here document."
            },
            {
              text: "global:\n  scrape_interval: 10s\n\n scrape_configs:\n  - job_name: 'sample-app'\n    static_configs:\n      - targets: ['localhost:9090']",
              explanation: "Write the Prometheus configuration to the file."
            },
            {
              text: "EOF",
              explanation: "End the here document."
            }
          ]
        },
        {
          id: "step-2",
          title: "Start the Prometheus Server",
          instruction: "Start the Prometheus server to begin scraping metrics.",
          summary: "Start the Prometheus server.",
          whyNeeded: "Prometheus needs to be running to scrape metrics from the sample application.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker run -d --name prometheus -p 9090:9090 -v $(pwd)/prometheus.yml:/etc/prometheus/prometheus.yml prometheus/prometheus",
              explanation: "Start the Prometheus server in a Docker container and map port 9090."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Grafana Dashboard",
          instruction: "Create a Grafana dashboard to visualize the metrics scraped by Prometheus.",
          summary: "Create a Grafana dashboard.",
          whyNeeded: "Grafana needs a dashboard to visualize the metrics scraped by Prometheus.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker run -d --name grafana -p 3000:3000 grafana/grafana",
              explanation: "Start the Grafana server in a Docker container and map port 3000."
            },
            {
              text: "docker exec -it grafana grafana-cli dashboards import --file /dev/stdin <<EOF",
              explanation: "Import a sample dashboard into Grafana using a here document."
            },
            {
              text: "json\n{\n  \dashboard\: {\n    \id\: 1,\n    \title\: \"Sample Dashboard\",\n    \rows\: [\n      {\n        \title\: \"Metrics\",\n        \panels\: [\n          {\n            \title\: \"CPU Usage\",\n            \targets\: [\n              {\n                \expr\: \"avg(node_cpu{job=\"sample-app\"}[1m])\",\n                \legendFormat\: \"{{title}}\",\n                \refId\: \"A\"\n              }\n            ]\n          }\n        ]\n      }\n    ]\n  }\n}",
              explanation: "Import a sample dashboard into Grafana."
            },
            {
              text: "EOF",
              explanation: "End the here document."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-198",
      environment: "linux",
      description: "In this lab, you will learn how to implement distributed tracing using OpenTelemetry and Jaeger.",
      objective: "Implement distributed tracing using OpenTelemetry and Jaeger.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install OpenTelemetry and Jaeger",
          instruction: "Install OpenTelemetry and Jaeger on your Linux environment.",
          summary: "Install the required tools for distributed tracing.",
          whyNeeded: "To enable distributed tracing, we need to install OpenTelemetry and Jaeger.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt-get update",
              explanation: "Update the package list to ensure we have the latest packages."
            },
            {
              text: "sudo apt-get install -y opentelemetry-sdk jaeger-agent",
              explanation: "Install OpenTelemetry and Jaeger using apt-get."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Jaeger Configuration File",
          instruction: "Create a Jaeger configuration file to configure the agent.",
          summary: "Create a configuration file for Jaeger.",
          whyNeeded: "To configure the Jaeger agent, we need to create a configuration file.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > /etc/jaeger/config.yaml",
              explanation: "Create a new file for the Jaeger configuration."
            },
            {
              text: "service_name: my-service",
              explanation: "Set the service name in the configuration file."
            },
            {
              text: "reporting:",
              explanation: "Configure the reporting settings in the configuration file."
            },
            {
              text: "  http_endpoint: http://localhost:14268/api/traces",
              explanation: "Set the HTTP endpoint for reporting in the configuration file."
            },
            {
              text: "EOF",
              explanation: "End the here document to create the file."
            },
            {
              text: "chmod 644 /etc/jaeger/config.yaml",
              explanation: "Change the permissions of the configuration file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Start the Jaeger Agent",
          instruction: "Start the Jaeger agent to enable distributed tracing.",
          summary: "Start the Jaeger agent.",
          whyNeeded: "To enable distributed tracing, we need to start the Jaeger agent.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo systemctl start jaeger-agent",
              explanation: "Start the Jaeger agent using systemd."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-203",
      environment: "linux",
      description: "In this lab, you will learn how to implement a canary release strategy using Docker and Kubernetes.",
      objective: "Implement a canary release strategy to roll out new features or updates to a production environment.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for the Canary Release",
          instruction: "Create a Docker image for the canary release by building a Dockerfile.",
          summary: "Create a Docker image for the canary release.",
          whyNeeded: "To create a Docker image for the canary release, we need to build a Dockerfile.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile\nFROM python:3.9-slim\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .\nCMD [\"python\", \"app.py\"]\nEOF",
              explanation: "Create a Dockerfile to build the Docker image."
            },
            {
              text: "docker build -t canary-release .",
              explanation: "Build the Docker image using the Dockerfile."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment for the Canary Release",
          instruction: "Create a Kubernetes deployment for the canary release by creating a YAML manifest.",
          summary: "Create a Kubernetes deployment for the canary release.",
          whyNeeded: "To create a Kubernetes deployment for the canary release, we need to create a YAML manifest.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: canary-release\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: canary-release\n  template:\n    metadata:\n      labels:\n        app: canary-release\n    spec:\n      containers:\n      - name: canary-release\n        image: canary-release:latest\n        ports:\n        - containerPort: 80\nEOF",
              explanation: "Create a YAML manifest for the Kubernetes deployment."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the YAML manifest to create the Kubernetes deployment."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Canary Release",
          instruction: "Verify the canary release by checking the deployment status and pod logs.",
          summary: "Verify the canary release.",
          whyNeeded: "To verify the canary release, we need to check the deployment status and pod logs.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Check the deployment status."
            },
            {
              text: "kubectl logs -f canary-release-<pod-name>",
              explanation: "Check the pod logs for the canary release."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-205",
      environment: "linux",
      description: "In this lab, you will learn how to enforce policies using Open Policy Agent (OPA) in a containerized environment.",
      objective: "Configure OPA to enforce policies in a containerized environment.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Open Policy Agent (OPA)",
          instruction: "Install OPA on your system.",
          summary: "Install OPA to enforce policies.",
          whyNeeded: "OPA is required to enforce policies in the containerized environment.",
          pillarConnection: "Security",
          commands: [
            {
              text: "curl -sSL https://get.openpolicyagent.org | sh",
              explanation: "Download and install OPA using the provided script."
            },
            {
              text: "opa init",
              explanation: "Initialize the OPA configuration."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Policy",
          instruction: "Create a policy to enforce access control.",
          summary: "Create a policy to restrict access to certain resources.",
          whyNeeded: "A policy is required to enforce access control in the containerized environment.",
          pillarConnection: "Security",
          commands: [
            {
              text: "cat <<EOF > policyrego.hcl",
              explanation: "Create a new file to store the policy."
            },
            {
              text: "packagerego\n\nrule allow_access {\n  input.rego\n  allow = true\n}\nEOF",
              explanation: "Write the policy to restrict access to certain resources."
            },
            {
              text: "opa compile policyrego.hcl",
              explanation: "Compile the policy into a format that can be used by OPA."
            }
          ]
        },
        {
          id: "step-3",
          title: "Test the Policy",
          instruction: "Test the policy to ensure it is working correctly.",
          summary: "Test the policy to ensure it is restricting access as expected.",
          whyNeeded: "Testing the policy is required to ensure it is working correctly.",
          pillarConnection: "Security",
          commands: [
            {
              text: "opa eval -f policyregorego.hcl allow_access",
              explanation: "Evaluate the policy to determine if access is allowed."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-211",
      environment: "linux",
      description: "This lab focuses on Configuration Management using Docker and Docker Compose.",
      objective: "Students will learn how to manage configurations using Docker and Docker Compose.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Compose File",
          instruction: "Create a Docker Compose file to manage configurations for a simple web application.",
          summary: "Create a Docker Compose file to manage configurations for a simple web application.",
          whyNeeded: "Docker Compose is used to manage configurations for multi-container Docker applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > docker-compose.yml",
              explanation: "Create a new file named docker-compose.yml using the cat command."
            },
            {
              text: "version: '3'",
              explanation: "Specify the Docker Compose version."
            },
            {
              text: "services:",
              explanation: "Define the services in the application."
            },
            {
              text: "  web:",
              explanation: "Define the web service."
            },
            {
              text: "    build: .",
              explanation: "Build the web service from the current directory."
            },
            {
              text: "    ports:",
              explanation: "Expose the port for the web service."
            },
            {
              text: "      - 8080:8080",
              explanation: "Expose port 8080 on the host machine."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            }
          ]
        },
        {
          id: "step-2",
          title: "Build and Run the Docker Compose Application",
          instruction: "Build and run the Docker Compose application using the docker-compose up command.",
          summary: "Build and run the Docker Compose application.",
          whyNeeded: "Docker Compose is used to manage configurations for multi-container Docker applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker-compose up -d",
              explanation: "Build and run the Docker Compose application in detached mode."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Docker Compose Application",
          instruction: "Verify that the Docker Compose application is running by checking the container logs.",
          summary: "Verify the Docker Compose application.",
          whyNeeded: "Verify that the Docker Compose application is running correctly.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker-compose logs",
              explanation: "Check the container logs for any errors."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-213",
      environment: "linux",
      description: "In this lab, you will learn how to implement GitOps Continuous Delivery using a CI/CD pipeline.",
      objective: "Implement a CI/CD pipeline using GitOps to automate the delivery of a containerized application.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image",
          instruction: "Create a Docker image for the application.",
          summary: "Create a Dockerfile and build the image.",
          whyNeeded: "To create a containerized application that can be deployed using GitOps.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "echo 'FROM python:3.9' > Dockerfile",
              explanation: "Create a Dockerfile with the base image as Python 3.9."
            },
            {
              text: "cat Dockerfile",
              explanation: "Verify the contents of the Dockerfile."
            },
            {
              text: "docker build -t myapp .",
              explanation: "Build the Docker image with the tag 'myapp'."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment YAML file.",
          summary: "Create a deployment YAML file and apply it to the cluster.",
          whyNeeded: "To define the deployment configuration for the application.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a new file called 'deployment.yaml' and start writing the YAML contents."
            },
            {
              text: "echo 'apiVersion: apps/v1' >> deployment.yaml",
              explanation: "Add the API version for the deployment."
            },
            {
              text: "echo 'kind: Deployment' >> deployment.yaml",
              explanation: "Specify the kind of resource as a deployment."
            },
            {
              text: "echo 'metadata:' >> deployment.yaml",
              explanation: "Start defining the metadata for the deployment."
            },
            {
              text: "echo '  name: myapp' >> deployment.yaml",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "echo 'spec:' >> deployment.yaml",
              explanation: "Start defining the specification for the deployment."
            },
            {
              text: "echo '  replicas: 2' >> deployment.yaml",
              explanation: "Specify the number of replicas for the deployment."
            },
            {
              text: "echo '  selector:' >> deployment.yaml",
              explanation: "Start defining the selector for the deployment."
            },
            {
              text: "echo '    matchLabels:' >> deployment.yaml",
              explanation: "Specify the labels to match for the deployment."
            },
            {
              text: "echo '      app: myapp' >> deployment.yaml",
              explanation: "Specify the label for the application."
            },
            {
              text: "echo '  template:' >> deployment.yaml",
              explanation: "Start defining the template for the deployment."
            },
            {
              text: "echo '    metadata:' >> deployment.yaml",
              explanation: "Start defining the metadata for the template."
            },
            {
              text: "echo '      labels:' >> deployment.yaml",
              explanation: "Specify the labels for the template."
            },
            {
              text: "echo '        app: myapp' >> deployment.yaml",
              explanation: "Specify the label for the application."
            },
            {
              text: "echo '    spec:' >> deployment.yaml",
              explanation: "Start defining the specification for the template."
            },
            {
              text: "echo '      containers:' >> deployment.yaml",
              explanation: "Specify the containers for the template."
            },
            {
              text: "echo '      - name: myapp' >> deployment.yaml",
              explanation: "Specify the name of the container."
            },
            {
              text: "echo '        image: myapp' >> deployment.yaml",
              explanation: "Specify the image for the container."
            },
            {
              text: "echo 'EOF' >> deployment.yaml",
              explanation: "End the YAML contents."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Deployment",
          instruction: "Verify the deployment status.",
          summary: "Verify the deployment status using kubectl.",
          whyNeeded: "To ensure the deployment was successful.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the list of deployments in the cluster."
            },
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods in the cluster."
            },
            {
              text: "kubectl describe deployment myapp",
              explanation: "Get the detailed description of the deployment."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-218",
      environment: "linux",
      description: "In this lab, you will learn how to manage edge computing environments using Docker and Kubernetes.",
      objective: "Deploy a simple edge computing application using Docker and manage it with Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for Edge Computing Application",
          instruction: "Create a Docker image for a simple edge computing application.",
          summary: "Create a Dockerfile and build a Docker image.",
          whyNeeded: "To deploy the application on edge devices.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a Dockerfile to define the application's dependencies and build process."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies specified in requirements.txt."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Set the default command to run the application."
            },
            {
              text: "docker build -t edge-app .",
              explanation: "Build the Docker image with the tag edge-app."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment for Edge Computing Application",
          instruction: "Create a Kubernetes deployment for the edge computing application.",
          summary: "Create a YAML file for the deployment and apply it to the cluster.",
          whyNeeded: "To manage the application's lifecycle and scaling.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a YAML file to define the deployment."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Define the deployment resource."
            },
            {
              text: "metadata:",
              explanation: "Specify metadata for the deployment."
            },
            {
              text: "  name: edge-app",
              explanation: "Set the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the deployment's specification."
            },
            {
              text: "  replicas: 3",
              explanation: "Set the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Define the labels for the deployment."
            },
            {
              text: "      app: edge-app",
              explanation: "Set the label for the deployment."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify metadata for the deployment."
            },
            {
              text: "      labels:",
              explanation: "Define the labels for the deployment."
            },
            {
              text: "        app: edge-app",
              explanation: "Set the label for the deployment."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the deployment."
            },
            {
              text: "      containers:",
              explanation: "Define the containers for the deployment."
            },
            {
              text: "      - name: edge-app",
              explanation: "Set the name of the container."
            },
            {
              text: "        image: edge-app:latest",
              explanation: "Set the image for the container."
            },
            {
              text: "        ports:",
              explanation: "Define the ports for the container."
            },
            {
              text: "        - containerPort: 80",
              explanation: "Set the port for the container."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Deployment",
          instruction: "Verify the deployment of the edge computing application.",
          summary: "Check the deployment's status and logs.",
          whyNeeded: "To ensure the application is running correctly.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the status of the deployment."
            },
            {
              text: "kubectl get pods",
              explanation: "Get the status of the pods."
            },
            {
              text: "kubectl logs edge-app-<pod-name>",
              explanation: "Get the logs of the pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-223",
      environment: "linux",
      description: "In this lab, you will learn how to benchmark the security of a Kubernetes cluster using the CIS Kubernetes Benchmark.",
      objective: "To configure and run the CIS Kubernetes Benchmark on a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install the CIS Kubernetes Benchmark Tool",
          instruction: "Install the CIS Kubernetes Benchmark tool using Helm.",
          summary: "Install the CIS Kubernetes Benchmark tool.",
          whyNeeded: "The CIS Kubernetes Benchmark tool is required to benchmark the security of the Kubernetes cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "helm repo add cis https://cis-group.github.io/helm-charts",
              explanation: "Add the CIS Helm repository."
            },
            {
              text: "helm install cis/cis-kubernetes-benchmark",
              explanation: "Install the CIS Kubernetes Benchmark tool using Helm."
            }
          ]
        },
        {
          id: "step-2",
          title: "Run the CIS Kubernetes Benchmark",
          instruction: "Run the CIS Kubernetes Benchmark to scan the cluster for security vulnerabilities.",
          summary: "Run the CIS Kubernetes Benchmark.",
          whyNeeded: "The CIS Kubernetes Benchmark is required to identify security vulnerabilities in the cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get pods -n cis-kubernetes-benchmark",
              explanation: "Verify that the CIS Kubernetes Benchmark pod is running."
            },
            {
              text: "kubectl logs -f cis-kubernetes-benchmark -n cis-kubernetes-benchmark",
              explanation: "View the CIS Kubernetes Benchmark logs to monitor the scan progress."
            }
          ]
        },
        {
          id: "step-3",
          title: "View the CIS Kubernetes Benchmark Report",
          instruction: "View the CIS Kubernetes Benchmark report to identify security vulnerabilities in the cluster.",
          summary: "View the CIS Kubernetes Benchmark report.",
          whyNeeded: "The CIS Kubernetes Benchmark report is required to identify security vulnerabilities in the cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get report -n cis-kubernetes-benchmark",
              explanation: "View the CIS Kubernetes Benchmark report."
            },
            {
              text: "kubectl logs -f cis-kubernetes-benchmark -n cis-kubernetes-benchmark",
              explanation: "View the CIS Kubernetes Benchmark logs to monitor the report generation."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-225",
      environment: "linux",
      description: "In this lab, you will learn how to optimize cloud costs by right-sizing AWS EC2 instances using Terraform.",
      objective: "Optimize cloud costs by right-sizing AWS EC2 instances using Terraform.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Terraform Configuration File",
          instruction: "Create a new file named main.tf and add the following code to it.",
          summary: "Create a Terraform configuration file to manage AWS EC2 instances.",
          whyNeeded: "Terraform is used to manage infrastructure as code, and we need to define the EC2 instance configuration.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file named main.tf and add the following code to it."
            },
            {
              text: "provider \"aws\" { region = \"us-west-2\" }",
              explanation: "Specify the AWS provider and region."
            },
            {
              text: "resource \"aws_instance\" \"example\" {",
              explanation: "Define an AWS EC2 instance resource."
            },
            {
              text: "  ami           = \"ami-0c94855ba95c71c99\"",
              explanation: "Specify the AMI ID for the EC2 instance."
            },
            {
              text: "  instance_type = \"t2.micro\"",
              explanation: "Specify the instance type for the EC2 instance."
            },
            {
              text: "}",
              explanation: "Close the AWS EC2 instance resource definition."
            },
            {
              text: "EOF",
              explanation: "End of file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Initialize Terraform",
          instruction: "Initialize Terraform to download the necessary plugins.",
          summary: "Initialize Terraform to manage the AWS EC2 instance.",
          whyNeeded: "Terraform needs to be initialized to download the necessary plugins.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform to download the necessary plugins."
            }
          ]
        },
        {
          id: "step-3",
          title: "Plan the Terraform Configuration",
          instruction: "Plan the Terraform configuration to see the changes that will be made.",
          summary: "Plan the Terraform configuration to see the changes that will be made.",
          whyNeeded: "Plan the Terraform configuration to see the changes that will be made.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform plan",
              explanation: "Plan the Terraform configuration to see the changes that will be made."
            }
          ]
        },
        {
          id: "step-4",
          title: "Apply the Terraform Configuration",
          instruction: "Apply the Terraform configuration to create the AWS EC2 instance.",
          summary: "Apply the Terraform configuration to create the AWS EC2 instance.",
          whyNeeded: "Apply the Terraform configuration to create the AWS EC2 instance.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform apply",
              explanation: "Apply the Terraform configuration to create the AWS EC2 instance."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-227",
      environment: "linux",
      description: "In this lab, you will analyze the functionality of a service mesh in a microservices architecture.",
      objective: "Understand the role of a service mesh in a microservices environment and analyze its configuration.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Istio Service Mesh",
          instruction: "Install Istio on your Kubernetes cluster.",
          summary: "Install Istio to enable service mesh functionality.",
          whyNeeded: "A service mesh is necessary for traffic management, security, and observability in a microservices environment.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/istio/istio/master/install/kubernetes/istio.yaml",
              explanation: "Apply the Istio installation manifest to your Kubernetes cluster."
            },
            {
              text: "kubectl get pods -n istio-system",
              explanation: "Verify that the Istio pods are running in the istio-system namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Sample Application",
          instruction: "Create a sample application with multiple services.",
          summary: "Create a sample application to demonstrate service mesh functionality.",
          whyNeeded: "A sample application is necessary to test and analyze the service mesh configuration.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a deployment YAML file for the sample application."
            },
            {
              text: "echo \"apiVersion: apps/v1\\nkinds: Deployment\\nmetadata:\\n  name: sample-app\\nspec:\\n  replicas: 2\\n  selector:\\n    matchLabels:\\n      app: sample-app\\n  template:\\n    metadata:\\n      labels:\\n        app: sample-app\\n    spec:\\n      containers:\\n      - name: sample-app\\n        image: nginx:latest\\n        ports:\\n        - containerPort: 80\" >> deployment.yaml",
              explanation: "Define the sample application deployment in the YAML file."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Analyze Service Mesh Configuration",
          instruction: "Analyze the service mesh configuration for the sample application.",
          summary: "Analyze the service mesh configuration to understand how it affects the sample application.",
          whyNeeded: "Analyzing the service mesh configuration is necessary to understand its impact on the sample application.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments -o yaml",
              explanation: "Get the deployment configuration for the sample application."
            },
            {
              text: "kubectl get pods -o yaml",
              explanation: "Get the pod configuration for the sample application."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-232",
      environment: "linux",
      description: "In this lab, you will learn how to implement network policy isolation in a Kubernetes cluster.",
      objective: "Implement network policy isolation to restrict traffic between pods in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster with Network Policy",
          instruction: "Create a Kubernetes cluster with network policy enabled.",
          summary: "Create a Kubernetes cluster with network policy enabled.",
          whyNeeded: "Network policy isolation is required to restrict traffic between pods in a Kubernetes cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/cluster-apiserver/master/docs/deploy/cluster-apiserver.yaml",
              explanation: "Apply the cluster-apiserver configuration to create a Kubernetes cluster."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/network-policy/master/deploy/network-policy.yaml",
              explanation: "Apply the network policy configuration to enable network policy isolation in the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Pod with Network Policy",
          instruction: "Create a pod with network policy enabled.",
          summary: "Create a pod with network policy enabled.",
          whyNeeded: "Network policy isolation is required to restrict traffic between pods in a Kubernetes cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "cat <<EOF > pod.yaml",
              explanation: "Create a pod YAML file."
            },
            {
              text: "apiVersion: v1",
              explanation: "Specify the API version."
            },
            {
              text: "kind: Pod",
              explanation: "Specify the kind of resource."
            },
            {
              text: "metadata:",
              explanation: "Specify the metadata for the pod."
            },
            {
              text: "  name: pod-with-network-policy",
              explanation: "Specify the name of the pod."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for the pod."
            },
            {
              text: "  containers:",
              explanation: "Specify the containers for the pod."
            },
            {
              text: "  - name: nginx",
              explanation: "Specify the name of the container."
            },
            {
              text: "    image: nginx",
              explanation: "Specify the image for the container."
            },
            {
              text: "    securityContext:",
              explanation: "Specify the security context for the container."
            },
            {
              text: "      fsGroup: 2000",
              explanation: "Specify the file system group for the container."
            },
            {
              text: "  networkPolicy:",
              explanation: "Specify the network policy for the pod."
            },
            {
              text: "    name: pod-network-policy",
              explanation: "Specify the name of the network policy."
            },
            {
              text: "EOF",
              explanation: "End of the YAML file."
            },
            {
              text: "kubectl apply -f pod.yaml",
              explanation: "Apply the pod configuration to create a pod with network policy enabled."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Network Policy Isolation",
          instruction: "Verify that network policy isolation is working correctly.",
          summary: "Verify that network policy isolation is working correctly.",
          whyNeeded: "Network policy isolation is required to restrict traffic between pods in a Kubernetes cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods in the Kubernetes cluster."
            },
            {
              text: "kubectl get networkpolicies",
              explanation: "Get the list of network policies in the Kubernetes cluster."
            },
            {
              text: "kubectl exec -it pod-with-network-policy -- curl http://localhost:80",
              explanation: "Verify that the pod can access the local host."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-234",
      environment: "linux",
      description: "In this lab, you will learn how to use Terraform to provision infrastructure as code. You will create a simple AWS EC2 instance and configure it to run a Docker container.",
      objective: "Create a Terraform configuration to provision an AWS EC2 instance and a Docker container.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Terraform and AWS CLI",
          instruction: "Install Terraform and AWS CLI on your Linux system.",
          summary: "Install required tools for Terraform and AWS CLI.",
          whyNeeded: "Terraform requires AWS CLI to interact with AWS services.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt update && sudo apt install terraform awscli -y",
              explanation: "Update package list and install Terraform and AWS CLI."
            },
            {
              text: "terraform --version && aws --version",
              explanation: "Verify Terraform and AWS CLI versions."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Terraform Configuration",
          instruction: "Create a Terraform configuration file to provision an AWS EC2 instance.",
          summary: "Create a Terraform configuration file.",
          whyNeeded: "Terraform configuration file defines the infrastructure to be provisioned.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file named main.tf."
            },
            {
              text: "provider \"aws\" {\n  region = \"us-west-2\"\n}\n\nresource \"aws_instance\" \"example\" {\n  ami           = \"ami-0c94855ba95c71c99\"\n  instance_type = \"t2.micro\"\n}\nEOF",
              explanation: "Define the Terraform configuration to provision an AWS EC2 instance."
            },
            {
              text: "terraform init",
              explanation: "Initialize the Terraform working directory."
            }
          ]
        },
        {
          id: "step-3",
          title: "Provision the EC2 Instance",
          instruction: "Provision the EC2 instance using Terraform.",
          summary: "Provision the EC2 instance.",
          whyNeeded: "Terraform provisions the EC2 instance based on the configuration file.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform apply -auto-approve",
              explanation: "Provision the EC2 instance."
            },
            {
              text: "aws ec2 describe-instances --filters \"Name=instance-state-name,Values=running\"",
              explanation: "Verify the EC2 instance is running."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Docker Container",
          instruction: "Create a Docker container to run on the EC2 instance.",
          summary: "Create a Docker container.",
          whyNeeded: "Docker container runs the application on the EC2 instance.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker run -d -p 8080:8080 nginx:latest",
              explanation: "Create a new Docker container running the Nginx web server."
            },
            {
              text: "docker ps -a",
              explanation: "Verify the Docker container is running."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-240",
      environment: "linux",
      description: "In this lab, you will learn how to implement Continuous Deployment using Docker and Kubernetes.",
      objective: "Implement Continuous Deployment using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image",
          instruction: "Create a Docker image with the application code.",
          summary: "Create a Docker image with the application code.",
          whyNeeded: "To create a Docker image, we need to create a Dockerfile that defines the base image, sets the working directory, copies the application code, and exposes the port.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a Dockerfile with the application code."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image."
            },
            {
              text: "WORKDIR /app",
              explanation: "Set the working directory to /app."
            },
            {
              text: "COPY . /app",
              explanation: "Copy the application code into the container."
            },
            {
              text: "EXPOSE 5000",
              explanation: "Expose port 5000 to the host machine."
            },
            {
              text: "EOF",
              explanation: "End of Dockerfile creation."
            },
            {
              text: "docker build -t my-app .",
              explanation: "Build the Docker image with the tag my-app."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment with the Docker image.",
          summary: "Create a Kubernetes deployment with the Docker image.",
          whyNeeded: "To create a Kubernetes deployment, we need to create a YAML file that defines the deployment configuration.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a YAML file with the deployment configuration."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the kind of resource to create."
            },
            {
              text: "metadata:",
              explanation: "Specify the metadata for the deployment."
            },
            {
              text: "  name: my-deployment",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for the deployment."
            },
            {
              text: "  replicas: 2",
              explanation: "Specify the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels to match."
            },
            {
              text: "      app: my-app",
              explanation: "Specify the label to match."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify the metadata for the template."
            },
            {
              text: "      labels:",
              explanation: "Specify the labels for the template."
            },
            {
              text: "        app: my-app",
              explanation: "Specify the label for the template."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the template."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the template."
            },
            {
              text: "      - name: my-container",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: my-app:latest",
              explanation: "Specify the image for the container."
            },
            {
              text: "EOF",
              explanation: "End of YAML file creation."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Deployment",
          instruction: "Verify the deployment with the Kubernetes CLI.",
          summary: "Verify the deployment with the Kubernetes CLI.",
          whyNeeded: "To verify the deployment, we need to check the status of the deployment and the pods.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the status of the deployment."
            },
            {
              text: "kubectl get pods",
              explanation: "Get the status of the pods."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-242",
      environment: "linux",
      description: "In this lab, you will learn how to implement service discovery using Docker and Kubernetes.",
      objective: "Implement service discovery using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Compose File",
          instruction: "Create a Docker Compose file that defines two services: web and db.",
          summary: "Create a Docker Compose file to define two services.",
          whyNeeded: "To demonstrate service discovery using Docker Compose.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > docker-compose.yml",
              explanation: "Create a new file called docker-compose.yml and start writing the Docker Compose configuration."
            },
            {
              text: "version: '3'",
              explanation: "Specify the Docker Compose version."
            },
            {
              text: "services:",
              explanation: "Define the services in the Docker Compose configuration."
            },
            {
              text: "  web:",
              explanation: "Define the web service."
            },
            {
              text: "    build: ./web",
              explanation: "Specify the build context for the web service."
            },
            {
              text: "    ports:",
              explanation: "Expose the web service port."
            },
            {
              text: "      - 80:80",
              explanation: "Expose port 80 from the container to the host."
            },
            {
              text: "  db:",
              explanation: "Define the db service."
            },
            {
              text: "    image: postgres",
              explanation: "Use the official PostgreSQL image."
            },
            {
              text: "EOF",
              explanation: "End the Docker Compose configuration."
            }
          ]
        },
        {
          id: "step-2",
          title: "Run Docker Compose",
          instruction: "Run Docker Compose to start the web and db services.",
          summary: "Run Docker Compose to start the services.",
          whyNeeded: "To demonstrate service discovery using Docker Compose.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker-compose up -d",
              explanation: "Run Docker Compose in detached mode to start the services."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Service Discovery",
          instruction: "Verify that the web service can discover the db service.",
          summary: "Verify service discovery.",
          whyNeeded: "To demonstrate service discovery using Docker Compose.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker-compose exec web bash",
              explanation: "Execute a command in the web container."
            },
            {
              text: "psql -h db -U postgres",
              explanation: "Connect to the PostgreSQL database using the db service."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-244",
      environment: "linux",
      description: "In this lab, you will learn how to manage edge computing resources using Docker and Kubernetes.",
      objective: "Deploy a simple edge computing application using Docker and manage it with Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for Edge Computing Application",
          instruction: "Create a Docker image for a simple edge computing application.",
          summary: "Create a Dockerfile and build a Docker image for the edge computing application.",
          whyNeeded: "To deploy the edge computing application on a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a Dockerfile to define the application and its dependencies."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies specified in requirements.txt."
            },
            {
              text: "COPY . .",
              explanation: "Copy the application code into the container."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Set the default command to run the application."
            },
            {
              text: "docker build -t edge-compute-app .",
              explanation: "Build the Docker image with the tag edge-compute-app."
            }
          ]
        },
        {
          id: "step-2",
          title: "Push the Docker Image to a Registry",
          instruction: "Push the Docker image to a registry for later use.",
          summary: "Use Docker Hub or a private registry to store the Docker image.",
          whyNeeded: "To deploy the edge computing application on a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker tag edge-compute-app:latest <your-docker-hub-username>/edge-compute-app:latest",
              explanation: "Tag the Docker image with your Docker Hub username."
            },
            {
              text: "docker push <your-docker-hub-username>/edge-compute-app:latest",
              explanation: "Push the Docker image to Docker Hub."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy the Edge Computing Application on Kubernetes",
          instruction: "Deploy the edge computing application on a Kubernetes cluster.",
          summary: "Create a Kubernetes deployment and service for the edge computing application.",
          whyNeeded: "To manage the edge computing application on a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a YAML file to define the Kubernetes deployment."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Define the deployment type."
            },
            {
              text: "metadata:",
              explanation: "Specify metadata for the deployment."
            },
            {
              text: "  name: edge-compute-app",
              explanation: "Set the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the deployment specification."
            },
            {
              text: "  replicas: 1",
              explanation: "Set the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Define the labels for the deployment."
            },
            {
              text: "      app: edge-compute-app",
              explanation: "Set the label for the deployment."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify metadata for the template."
            },
            {
              text: "      labels:",
              explanation: "Define the labels for the template."
            },
            {
              text: "        app: edge-compute-app",
              explanation: "Set the label for the template."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the template."
            },
            {
              text: "      containers:",
              explanation: "Define the containers for the template."
            },
            {
              text: "      - name: edge-compute-app",
              explanation: "Set the name of the container."
            },
            {
              text: "        image: <your-docker-hub-username>/edge-compute-app:latest",
              explanation: "Specify the Docker image for the container."
            },
            {
              text: "        ports:",
              explanation: "Define the ports for the container."
            },
            {
              text: "        - containerPort: 80",
              explanation: "Set the container port."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-246",
      environment: "linux",
      description: "In this lab, you will learn how to create a database migration pipeline using Docker and Terraform.",
      objective: "Create a database migration pipeline using Docker and Terraform.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for the Database Migration Script",
          instruction: "Create a Docker image for the database migration script using Dockerfile.",
          summary: "Create a Docker image for the database migration script.",
          whyNeeded: "To create a containerized environment for the database migration script.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a new file called Dockerfile."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image."
            },
            {
              text: "WORKDIR /app",
              explanation: "Set the working directory to /app."
            },
            {
              text: "COPY migration.py .",
              explanation: "Copy the migration script into the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies required by the migration script."
            },
            {
              text: "CMD python migration.py",
              explanation: "Set the default command to run the migration script."
            },
            {
              text: "docker build -t db-migration .",
              explanation: "Build the Docker image with the tag db-migration."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Terraform Configuration for the Database Migration Pipeline",
          instruction: "Create a Terraform configuration to deploy the database migration pipeline.",
          summary: "Create a Terraform configuration to deploy the database migration pipeline.",
          whyNeeded: "To automate the deployment of the database migration pipeline.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file called main.tf."
            },
            {
              text: "provider \"docker\" {}",
              explanation: "Configure the Docker provider for Terraform."
            },
            {
              text: "resource \"docker_container\" \"db_migration\" {",
              explanation: "Create a Docker container resource called db_migration."
            },
            {
              text: "  name = \"db-migration\"",
              explanation: "Set the name of the container to db-migration."
            },
            {
              text: "  image = \"db-migration\"",
              explanation: "Set the image of the container to db-migration."
            },
            {
              text: "}",
              explanation: "Close the Docker container resource block."
            },
            {
              text: "terraform init",
              explanation: "Initialize the Terraform working directory."
            },
            {
              text: "terraform apply",
              explanation: "Apply the Terraform configuration to deploy the database migration pipeline."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Database Migration Pipeline",
          instruction: "Verify that the database migration pipeline has been successfully deployed.",
          summary: "Verify the database migration pipeline.",
          whyNeeded: "To ensure that the database migration pipeline has been successfully deployed.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker ps",
              explanation: "List the running Docker containers."
            },
            {
              text: "docker logs db-migration",
              explanation: "View the logs of the db-migration container."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-248",
      environment: "linux",
      description: "In this lab, you will learn the fundamentals of Site Reliability Engineering (SRE) by implementing a simple deployment pipeline using Docker and Kubernetes.",
      objective: "Implement a simple deployment pipeline using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image",
          instruction: "Create a Docker image for a simple web server.",
          summary: "Create a Dockerfile and build a Docker image.",
          whyNeeded: "To demonstrate the use of Docker in a deployment pipeline.",
          pillarConnection: "Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a Dockerfile to specify the base image and instructions for building the image."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Specify the base image as Python 3.9 slim."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies specified in requirements.txt."
            },
            {
              text: "COPY . .",
              explanation: "Copy the application code into the container."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Specify the command to run when the container starts."
            },
            {
              text: "docker build -t my-web-server .",
              explanation: "Build the Docker image with the tag my-web-server."
            }
          ]
        },
        {
          id: "step-2",
          title: "Push the Docker Image to a Registry",
          instruction: "Push the Docker image to a registry.",
          summary: "Push the Docker image to a registry for use in a Kubernetes cluster.",
          whyNeeded: "To demonstrate the use of a registry in a deployment pipeline.",
          pillarConnection: "Reliability/Cost",
          commands: [
            {
              text: "docker tag my-web-server:latest <your-registry-url>/my-web-server:latest",
              explanation: "Tag the Docker image with the registry URL."
            },
            {
              text: "docker push <your-registry-url>/my-web-server:latest",
              explanation: "Push the Docker image to the registry."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment for the web server.",
          summary: "Create a Kubernetes deployment to run the web server.",
          whyNeeded: "To demonstrate the use of Kubernetes in a deployment pipeline.",
          pillarConnection: "Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a YAML file to specify the deployment configuration."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the kind of resource as a deployment."
            },
            {
              text: "metadata:",
              explanation: "Specify the metadata for the deployment."
            },
            {
              text: "  name: my-web-server",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for the deployment."
            },
            {
              text: "  replicas: 1",
              explanation: "Specify the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels to match for the deployment."
            },
            {
              text: "      app: my-web-server",
              explanation: "Specify the label to match for the deployment."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify the metadata for the template."
            },
            {
              text: "      labels:",
              explanation: "Specify the labels for the template."
            },
            {
              text: "        app: my-web-server",
              explanation: "Specify the label for the template."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the template."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the template."
            },
            {
              text: "      - name: my-web-server",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: <your-registry-url>/my-web-server:latest",
              explanation: "Specify the image for the container."
            },
            {
              text: "        ports:",
              explanation: "Specify the ports for the container."
            },
            {
              text: "        - containerPort: 80",
              explanation: "Specify the port for the container."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration to the Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-250",
      environment: "linux",
      description: "In this lab, you will learn how to implement Distributed Tracing using OpenTelemetry and Jaeger in a microservices architecture.",
      objective: "Configure and deploy a microservices application with Distributed Tracing using OpenTelemetry and Jaeger.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install OpenTelemetry and Jaeger",
          instruction: "Install OpenTelemetry and Jaeger on your local machine.",
          summary: "Install the required tools for Distributed Tracing.",
          whyNeeded: "To enable Distributed Tracing in your microservices application.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker run -d --name jaeger -p 16686:16686 -p 6831:6831/0 -p 6832:6832/0 jaegertracing/all-in-one:1.25",
              explanation: "Run the Jaeger all-in-one container to enable Distributed Tracing."
            },
            {
              text: "docker run -it --rm --name otel-collector -p 55678:55678 opentelemetry/opentelemetry-collector:0.15.0",
              explanation: "Run the OpenTelemetry Collector container to collect and forward tracing data to Jaeger."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Jaeger Configuration File",
          instruction: "Create a Jaeger configuration file to configure the Jaeger service.",
          summary: "Configure the Jaeger service to collect and store tracing data.",
          whyNeeded: "To enable the Jaeger service to collect and store tracing data.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > /tmp/jaeger.yaml\n",
              explanation: "Create a new file to store the Jaeger configuration."
            },
            {
              text: "apiVersion: jaegertracing.io/v1\n",
              explanation: "Specify the Jaeger API version."
            },
            {
              text: "kind: Jaeger\n",
              explanation: "Specify the Jaeger kind."
            },
            {
              text: "metadata:\n",
              explanation: "Specify the Jaeger metadata."
            },
            {
              text: "  name: jaeger\n",
              explanation: "Specify the Jaeger name."
            },
            {
              text: "spec:\n",
              explanation: "Specify the Jaeger spec."
            },
            {
              text: "  sampler:\n",
              explanation: "Specify the Jaeger sampler."
            },
            {
              text: "    type: const\n",
              explanation: "Specify the Jaeger sampler type."
            },
            {
              text: "    param: 1\n",
              explanation: "Specify the Jaeger sampler parameter."
            },
            {
              text: "EOF\n",
              explanation: "End of file marker."
            },
            {
              text: "kubectl apply -f /tmp/jaeger.yaml",
              explanation: "Apply the Jaeger configuration file to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Distributed Tracing",
          instruction: "Verify that Distributed Tracing is working correctly.",
          summary: "Verify the Distributed Tracing configuration.",
          whyNeeded: "To ensure that Distributed Tracing is working correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get deployments -n tracing",
              explanation: "Get the list of deployments in the tracing namespace."
            },
            {
              text: "kubectl get pods -n tracing",
              explanation: "Get the list of pods in the tracing namespace."
            },
            {
              text: "curl http://localhost:16686/search",
              explanation: "Verify that the Jaeger UI is accessible and working correctly."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-257",
      environment: "linux",
      description: "In this lab, you will learn how to enforce policies using Open Policy Agent (OPA).",
      objective: "Configure Open Policy Agent (OPA) to enforce policies in your Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Open Policy Agent (OPA)",
          instruction: "Install OPA in your Kubernetes cluster.",
          summary: "Install OPA to enforce policies in your Kubernetes cluster.",
          whyNeeded: "OPA is a critical component for policy enforcement in Kubernetes.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/open-policy-agent/opa/master/deploy/kube/opa.yaml",
              explanation: "Apply the OPA deployment YAML to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Policy",
          instruction: "Create a policy to enforce access control in your Kubernetes cluster.",
          summary: "Create a policy to restrict access to your Kubernetes cluster.",
          whyNeeded: "Policies are used to enforce access control and ensure security in your Kubernetes cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "cat <<EOF > policyrego.hcl",
              explanation: "Create a new file called policyrego.hcl to store your policy."
            },
            {
              text: "packagerego\n\nrule allow_access {\n  input.rego == true\n}\nEOF",
              explanation: "Write a simple policy to allow access to all resources."
            },
            {
              text: "opa init --config policyrego.hcl",
              explanation: "Initialize OPA with your policy."
            }
          ]
        },
        {
          id: "step-3",
          title: "Test the Policy",
          instruction: "Test your policy to ensure it is working correctly.",
          summary: "Test your policy to restrict access to your Kubernetes cluster.",
          whyNeeded: "Testing your policy ensures that it is working correctly and enforcing access control.",
          pillarConnection: "Security",
          commands: [
            {
              text: "opa eval -i 'data.rego.input' --format json",
              explanation: "Evaluate your policy with a sample input."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-259",
      environment: "linux",
      description: "In this lab, you will learn how to analyze infrastructure drift using Terraform and Terragrunt.",
      objective: "Analyze infrastructure drift using Terraform and Terragrunt.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Initialize Terraform and Terragrunt",
          instruction: "Initialize Terraform and Terragrunt in your working directory.",
          summary: "Initialize Terraform and Terragrunt to set up the environment for infrastructure drift analysis.",
          whyNeeded: "Terraform and Terragrunt are required to analyze infrastructure drift.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "git clone https://github.com/your-username/infrastructure-drift-analysis.git",
              explanation: "Clone the repository containing the Terraform and Terragrunt configuration files."
            },
            {
              text: "cd infrastructure-drift-analysis",
              explanation: "Navigate to the cloned repository."
            },
            {
              text: "terraform init",
              explanation: "Initialize Terraform in the working directory."
            },
            {
              text: "terragrunt init",
              explanation: "Initialize Terragrunt in the working directory."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Terraform Configuration File",
          instruction: "Create a Terraform configuration file to analyze infrastructure drift.",
          summary: "Create a Terraform configuration file to define the infrastructure resources to be analyzed.",
          whyNeeded: "A Terraform configuration file is required to define the infrastructure resources to be analyzed.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file called main.tf to store the Terraform configuration."
            },
            {
              text: "resource \"null_resource\" \"example\" {",
              explanation: "Define a null resource in the Terraform configuration file."
            },
            {
              text: "  triggers = {",
              explanation: "Specify the triggers for the null resource."
            },
            {
              text: "    always_run = true",
              explanation: "Set the always_run attribute to true to ensure the null resource is always executed."
            },
            {
              text: "  }",
              explanation: "Close the triggers block."
            },
            {
              text: "}",
              explanation: "Close the null resource block."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            },
            {
              text: "terraform validate",
              explanation: "Validate the Terraform configuration file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Analyze Infrastructure Drift",
          instruction: "Analyze infrastructure drift using Terragrunt.",
          summary: "Analyze infrastructure drift by running Terragrunt and Terraform.",
          whyNeeded: "Terragrunt and Terraform are required to analyze infrastructure drift.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terragrunt run-all",
              explanation: "Run Terragrunt to analyze infrastructure drift."
            },
            {
              text: "terraform plan",
              explanation: "Run Terraform to generate a plan for the infrastructure drift analysis."
            },
            {
              text: "terraform apply -auto-approve",
              explanation: "Apply the Terraform plan to analyze infrastructure drift."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-261",
      environment: "linux",
      description: "In this lab, you will learn how to use Kubernetes to orchestrate containers. You will create a Kubernetes cluster, deploy a containerized application, and manage the application's lifecycle.",
      objective: "Create a Kubernetes cluster, deploy a containerized application, and manage the application's lifecycle using Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using Minikube.",
          summary: "Create a local Kubernetes cluster for development and testing.",
          whyNeeded: "To deploy and manage containerized applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "minikube start",
              explanation: "Start a local Kubernetes cluster using Minikube."
            },
            {
              text: "kubectl get nodes",
              explanation: "Verify that the Kubernetes cluster is up and running."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy a Containerized Application",
          instruction: "Deploy a containerized application to the Kubernetes cluster.",
          summary: "Deploy a simple web application to the Kubernetes cluster.",
          whyNeeded: "To demonstrate container orchestration.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl create deployment myapp --image=nginx:latest",
              explanation: "Create a deployment for the containerized application."
            },
            {
              text: "kubectl expose deployment myapp --type=NodePort --port=80",
              explanation: "Expose the deployment as a NodePort service."
            }
          ]
        },
        {
          id: "step-3",
          title: "Manage the Application's Lifecycle",
          instruction: "Manage the application's lifecycle using Kubernetes.",
          summary: "Scale the application, roll back to a previous version, and delete the application.",
          whyNeeded: "To demonstrate Kubernetes' ability to manage the application's lifecycle.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl scale deployment myapp --replicas=3",
              explanation: "Scale the application to 3 replicas."
            },
            {
              text: "kubectl rollout history deployment myapp",
              explanation: "View the rollout history of the application."
            },
            {
              text: "kubectl delete deployment myapp",
              explanation: "Delete the application."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-264",
      environment: "linux",
      description: "In this lab, you will learn how to implement cloud-native observability using Prometheus and Grafana.",
      objective: "Configure Prometheus and Grafana to monitor a sample application.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Prometheus Configuration File",
          instruction: "Create a Prometheus configuration file to scrape metrics from the sample application.",
          summary: "Create a Prometheus configuration file to scrape metrics from the sample application.",
          whyNeeded: "Prometheus needs a configuration file to know which targets to scrape for metrics.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > prometheus.yml",
              explanation: "Create a new file named prometheus.yml using a here document."
            },
            {
              text: "global:\n  scrape_interval: 10s\n\nscrape_configs:\n  - job_name: 'sample-app'\n    static_configs:\n      - targets: ['localhost:9090']",
              explanation: "Write the Prometheus configuration file content."
            },
            {
              text: "EOF",
              explanation: "End the here document."
            },
            {
              text: "cat prometheus.yml",
              explanation: "Verify the contents of the prometheus.yml file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Start Prometheus and Grafana",
          instruction: "Start Prometheus and Grafana containers to begin monitoring the sample application.",
          summary: "Start Prometheus and Grafana containers to begin monitoring the sample application.",
          whyNeeded: "Prometheus and Grafana need to be running to collect and display metrics.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker-compose up -d",
              explanation: "Start Prometheus and Grafana containers in detached mode."
            },
            {
              text: "docker ps",
              explanation: "Verify that the containers are running."
            }
          ]
        },
        {
          id: "step-3",
          title: "Access Grafana",
          instruction: "Access Grafana to view the metrics collected by Prometheus.",
          summary: "Access Grafana to view the metrics collected by Prometheus.",
          whyNeeded: "Grafana provides a user-friendly interface to visualize metrics collected by Prometheus.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker-compose exec grafana /bin/bash",
              explanation: "Access the Grafana container shell."
            },
            {
              text: "sudo su - grafana",
              explanation: "Switch to the grafana user."
            },
            {
              text: "grafana-cli -url http://localhost:3000 -username admin -password admin",
              explanation: "Access Grafana using the CLI."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-266",
      environment: "linux",
      description: "Lab description related to Continuous Deployment (Phase 11). In this lab, you will learn how to automate the deployment of a containerized application using Jenkins and Docker.",
      objective: "Automate the deployment of a containerized application using Jenkins and Docker.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Jenkinsfile for Continuous Deployment",
          instruction: "Create a Jenkinsfile that automates the deployment of the containerized application.",
          summary: "Create a Jenkinsfile to automate the deployment process.",
          whyNeeded: "To automate the deployment process and reduce manual intervention.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Jenkinsfile",
              explanation: "Create a new file called Jenkinsfile using the cat command."
            },
            {
              text: "pipeline {",
              explanation: "Start defining the pipeline in the Jenkinsfile."
            },
            {
              text: "agent any",
              explanation: "Specify the agent that will run the pipeline."
            },
            {
              text: "stages {",
              explanation: "Define the stages of the pipeline."
            },
            {
              text: "stage('Build') {",
              explanation: "Define the build stage."
            },
            {
              text: "docker.build('my-image')",
              explanation: "Build the Docker image."
            },
            {
              text: "}",
              explanation: "End the build stage."
            },
            {
              text: "stage('Deploy') {",
              explanation: "Define the deploy stage."
            },
            {
              text: "docker.push('my-image')",
              explanation: "Push the Docker image to a registry."
            },
            {
              text: "}",
              explanation: "End the deploy stage."
            },
            {
              text: "}",
              explanation: "End the pipeline definition."
            },
            {
              text: "EOF",
              explanation: "End the Jenkinsfile definition."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Dockerfile for the Application",
          instruction: "Create a Dockerfile that defines the application's dependencies and build process.",
          summary: "Create a Dockerfile to define the application's dependencies and build process.",
          whyNeeded: "To ensure the application is built consistently across environments.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a new file called Dockerfile using the cat command."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as a base."
            },
            {
              text: "WORKDIR /app",
              explanation: "Set the working directory to /app."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies listed in requirements.txt."
            },
            {
              text: "COPY . .",
              explanation: "Copy the application code into the container."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Set the default command to run the application."
            },
            {
              text: "EOF",
              explanation: "End the Dockerfile definition."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure Jenkins to Run the Pipeline",
          instruction: "Configure Jenkins to run the pipeline using the Jenkinsfile.",
          summary: "Configure Jenkins to run the pipeline using the Jenkinsfile.",
          whyNeeded: "To automate the deployment process and reduce manual intervention.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker build -t my-image .",
              explanation: "Build the Docker image using the Dockerfile."
            },
            {
              text: "docker push my-image",
              explanation: "Push the Docker image to a registry."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration to the Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-270",
      environment: "linux",
      description: "In this lab, you will learn the basics of Edge Computing Management by deploying a simple edge computing application using Docker and Kubernetes.",
      objective: "Deploy a simple edge computing application using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for the Edge Computing Application",
          instruction: "Create a Docker image for the edge computing application.",
          summary: "Create a Dockerfile and build a Docker image.",
          whyNeeded: "To deploy the edge computing application, we need to create a Docker image.",
          pillarConnection: "Security",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a Dockerfile to define the application's dependencies and build process."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as the base image."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the container."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies specified in the requirements.txt file."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Set the default command to run the application."
            },
            {
              text: "docker build -t edge-computing-app .",
              explanation: "Build the Docker image with the tag edge-computing-app."
            }
          ]
        },
        {
          id: "step-2",
          title: "Push the Docker Image to a Container Registry",
          instruction: "Push the Docker image to a container registry.",
          summary: "Push the Docker image to a container registry like Docker Hub.",
          whyNeeded: "To deploy the edge computing application, we need to push the Docker image to a container registry.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker tag edge-computing-app:latest <your-docker-hub-username>/edge-computing-app:latest",
              explanation: "Tag the Docker image with your Docker Hub username."
            },
            {
              text: "docker push <your-docker-hub-username>/edge-computing-app:latest",
              explanation: "Push the Docker image to Docker Hub."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Kubernetes Deployment for the Edge Computing Application",
          instruction: "Create a Kubernetes deployment for the edge computing application.",
          summary: "Create a Kubernetes deployment YAML file and apply it to the cluster.",
          whyNeeded: "To deploy the edge computing application, we need to create a Kubernetes deployment.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a Kubernetes deployment YAML file."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the kind of resource to create."
            },
            {
              text: "metadata:",
              explanation: "Specify the metadata for the deployment."
            },
            {
              text: "  name: edge-computing-app",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for the deployment."
            },
            {
              text: "  replicas: 1",
              explanation: "Specify the number of replicas to create."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels to match."
            },
            {
              text: "      app: edge-computing-app",
              explanation: "Specify the label to match."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify the metadata for the template."
            },
            {
              text: "      labels:",
              explanation: "Specify the labels for the template."
            },
            {
              text: "        app: edge-computing-app",
              explanation: "Specify the label for the template."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the template."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the template."
            },
            {
              text: "      - name: edge-computing-app",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: <your-docker-hub-username>/edge-computing-app:latest",
              explanation: "Specify the image for the container."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-273",
      environment: "linux",
      description: "In this lab, you will learn how to manage API Gateway using AWS CLI and Terraform.",
      objective: "Configure and manage API Gateway using Terraform and AWS CLI.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create an AWS Account and Install AWS CLI",
          instruction: "Create an AWS account and install AWS CLI on your Linux system.",
          summary: "Create an AWS account and install AWS CLI.",
          whyNeeded: "To manage API Gateway, we need to have AWS CLI installed and configured.",
          pillarConnection: "Security",
          commands: [
            {
              text: "sudo yum install aws-cli -y",
              explanation: "Install AWS CLI using yum package manager."
            },
            {
              text: "aws configure",
              explanation: "Configure AWS CLI with your AWS account credentials."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create an API Gateway using Terraform",
          instruction: "Create an API Gateway using Terraform.",
          summary: "Create an API Gateway using Terraform.",
          whyNeeded: "To manage API Gateway, we need to create it first using Terraform.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a Terraform configuration file."
            },
            {
              text: "resource \"aws_api_gateway\" \"example\" {",
              explanation: "Define an API Gateway resource in Terraform configuration file."
            },
            {
              text: "terraform init",
              explanation: "Initialize Terraform working directory."
            },
            {
              text: "terraform apply",
              explanation: "Apply the Terraform configuration to create the API Gateway."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify API Gateway using AWS CLI",
          instruction: "Verify API Gateway using AWS CLI.",
          summary: "Verify API Gateway using AWS CLI.",
          whyNeeded: "To ensure API Gateway is created successfully, we need to verify it using AWS CLI.",
          pillarConnection: "Security",
          commands: [
            {
              text: "aws apigateway get-rest-apis",
              explanation: "Get a list of REST APIs in your AWS account."
            },
            {
              text: "aws apigateway get-api --api-id <API_ID>",
              explanation: "Get the API Gateway details using its ID."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-276",
      environment: "linux",
      description: "In this lab, you will learn how to implement Distributed Tracing using OpenTelemetry and Jaeger.",
      objective: "Implement Distributed Tracing using OpenTelemetry and Jaeger.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install OpenTelemetry and Jaeger",
          instruction: "Install OpenTelemetry and Jaeger on your local machine.",
          summary: "Install the required tools for Distributed Tracing.",
          whyNeeded: "To enable Distributed Tracing, we need to install OpenTelemetry and Jaeger.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "git clone https://github.com/open-telemetry/opentelemetry-python.git",
              explanation: "Clone the OpenTelemetry Python repository to get the required tools."
            },
            {
              text: "pip install opentelemetry-api opentelemetry-sdk opentelemetry-exporter-jaeger",
              explanation: "Install the required OpenTelemetry and Jaeger packages using pip."
            },
            {
              text: "docker run -d --name jaeger -p 16686:16686 -p 16687:16687 jaegertracing/all-in-one:1.17",
              explanation: "Run the Jaeger container to enable Distributed Tracing."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Jaeger Configuration File",
          instruction: "Create a Jaeger configuration file to enable Distributed Tracing.",
          summary: "Create a configuration file for Jaeger.",
          whyNeeded: "To configure Jaeger, we need to create a configuration file.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > jaeger.yaml\n",
              explanation: "Create a new file called jaeger.yaml to store the Jaeger configuration."
            },
            {
              text: "service_name: my-service\n",
              explanation: "Specify the service name in the Jaeger configuration file."
            },
            {
              text: "host: 0.0.0.0\n",
              explanation: "Specify the host IP address in the Jaeger configuration file."
            },
            {
              text: "port: 16686\n",
              explanation: "Specify the port number in the Jaeger configuration file."
            },
            {
              text: "EOF\n",
              explanation: "End the Jaeger configuration file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Run a Sample Application with Distributed Tracing",
          instruction: "Run a sample application with Distributed Tracing enabled.",
          summary: "Run a sample application with Distributed Tracing.",
          whyNeeded: "To demonstrate Distributed Tracing, we need to run a sample application.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "python -m opentelemetry.example.app",
              explanation: "Run the sample application with Distributed Tracing enabled."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-287",
      environment: "linux",
      description: "In this lab, you will learn the basics of container orchestration using Kubernetes.",
      objective: "Create a Kubernetes cluster and deploy a containerized application.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Docker and Kubernetes",
          instruction: "Install Docker and Kubernetes on your Linux system.",
          summary: "Install the required tools for container orchestration.",
          whyNeeded: "To create and manage containers and Kubernetes clusters.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt update",
              explanation: "Update the package index to ensure you have the latest packages."
            },
            {
              text: "sudo apt install docker.io kubeadm kubectl -y",
              explanation: "Install Docker, kubeadm, and kubectl using apt."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm.",
          summary: "Create a Kubernetes cluster with a single node.",
          whyNeeded: "To deploy and manage containers.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster with a pod network CIDR of 10.244.0.0/16."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy a Containerized Application",
          instruction: "Deploy a containerized application to the Kubernetes cluster.",
          summary: "Deploy a simple web server to the cluster.",
          whyNeeded: "To demonstrate container orchestration.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a deployment YAML file for the web server."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the kind of resource to create."
            },
            {
              text: "metadata:",
              explanation: "Specify metadata for the deployment."
            },
            {
              text: "  name: web-server",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for the deployment."
            },
            {
              text: "  replicas: 1",
              explanation: "Specify the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the match labels for the deployment."
            },
            {
              text: "      app: web-server",
              explanation: "Specify the app label for the deployment."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify metadata for the template."
            },
            {
              text: "      labels:",
              explanation: "Specify labels for the template."
            },
            {
              text: "        app: web-server",
              explanation: "Specify the app label for the template."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the template."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the template."
            },
            {
              text: "      - name: web-server",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: nginx:latest",
              explanation: "Specify the image for the container."
            },
            {
              text: "EOF",
              explanation: "End of the deployment YAML file."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-291",
      environment: "linux",
      description: "In this lab, you will learn how to implement GitOps Continuous Delivery using a simple example.",
      objective: "Implement GitOps Continuous Delivery using a simple example.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a New Git Repository",
          instruction: "Create a new Git repository to store your application's configuration and code.",
          summary: "Create a new Git repository to store your application's configuration and code.",
          whyNeeded: "GitOps relies on Git to manage the configuration and code of your application.",
          pillarConnection: "Security",
          commands: [
            {
              text: "git add . && git commit -m 'Initial commit' && git branch -M main && git remote add origin https://github.com/your-username/your-repo-name.git && git push -u origin main",
              explanation: "Create a new Git repository, add all files, commit the initial changes, create a new branch, and push the changes to the remote repository."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment to deploy your application.",
          summary: "Create a Kubernetes deployment to deploy your application.",
          whyNeeded: "Kubernetes provides a way to manage the deployment and scaling of your application.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: my-deployment\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: my-app\n  template:\n    metadata:\n      labels:\n        app: my-app\n    spec:\n      containers:\n      - name: my-container\n        image: your-image-name:latest\nEOF",
              explanation: "Create a Kubernetes deployment YAML file to deploy your application."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the Kubernetes deployment YAML file to create the deployment."
            }
          ]
        },
        {
          id: "step-3",
          title: "Implement GitOps Continuous Delivery",
          instruction: "Implement GitOps Continuous Delivery by creating a GitOps pipeline.",
          summary: "Implement GitOps Continuous Delivery by creating a GitOps pipeline.",
          whyNeeded: "GitOps Continuous Delivery provides a way to automate the deployment of your application.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "cat <<EOF > pipeline.yaml\napiVersion: tekton.dev/v1beta1\nkind: Pipeline\nmetadata:\n  name: my-pipeline\nspec:\n  tasks:\n  - name: build\n    taskRef:\n      name: build-task\n  - name: deploy\n    taskRef:\n      name: deploy-task\nEOF",
              explanation: "Create a GitOps pipeline YAML file to automate the deployment of your application."
            },
            {
              text: "kubectl apply -f pipeline.yaml",
              explanation: "Apply the GitOps pipeline YAML file to create the pipeline."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-293",
      environment: "linux",
      description: "In this lab, you will learn how to perform a cloud infrastructure audit using Terraform and AWS CLI.",
      objective: "Perform a cloud infrastructure audit to identify potential security vulnerabilities and compliance issues.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Terraform and AWS CLI",
          instruction: "Install Terraform and AWS CLI on your Linux system.",
          summary: "Install required tools for the lab.",
          whyNeeded: "Terraform and AWS CLI are required to perform the cloud infrastructure audit.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo apt update && sudo apt install terraform awscli -y",
              explanation: "Update the package list and install Terraform and AWS CLI using apt."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Terraform Configuration File",
          instruction: "Create a Terraform configuration file to define the cloud infrastructure.",
          summary: "Define the cloud infrastructure using Terraform.",
          whyNeeded: "Terraform configuration file is required to define the cloud infrastructure.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file named main.tf using the cat command."
            },
            {
              text: "provider \"aws\" { region = \"us-west-2\" }",
              explanation: "Define the AWS provider in the Terraform configuration file."
            },
            {
              text: "resource \"aws_instance\" \"example\" { ami = \"ami-abc123\" instance_type = \"t2.micro\" }",
              explanation: "Define an AWS instance in the Terraform configuration file."
            },
            {
              text: "EOF",
              explanation: "End of file marker for the cat command."
            }
          ]
        },
        {
          id: "step-3",
          title: "Initialize Terraform and Perform the Audit",
          instruction: "Initialize Terraform and perform the cloud infrastructure audit.",
          summary: "Initialize Terraform and perform the audit.",
          whyNeeded: "Terraform initialization is required to perform the audit.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform."
            },
            {
              text: "terraform plan -out=plan.out",
              explanation: "Generate a plan for the cloud infrastructure."
            },
            {
              text: "terraform show -json plan.out | jq '.resource_changes[] | select(.change.actions[0] == \"create\") | .address'",
              explanation: "Extract the resource addresses that will be created."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-295",
      environment: "linux",
      description: "In this lab, you will learn how to configure load balancing using HAProxy.",
      objective: "Configure HAProxy for load balancing in a Docker environment.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Network for HAProxy",
          instruction: "Create a Docker network for HAProxy to communicate with the backend servers.",
          summary: "Create a Docker network for HAProxy.",
          whyNeeded: "HAProxy needs a network to communicate with the backend servers.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker network create haproxy-net",
              explanation: "Create a Docker network named 'haproxy-net'."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a HAProxy Configuration File",
          instruction: "Create a HAProxy configuration file using a here document.",
          summary: "Create a HAProxy configuration file.",
          whyNeeded: "HAProxy needs a configuration file to know how to route traffic.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > haproxy.cfg",
              explanation: "Create a new file named 'haproxy.cfg' using a here document."
            },
            {
              text: "frontend http",
              explanation: "Start the HAProxy configuration with a 'frontend' section."
            },
            {
              text: "  default_backend servers",
              explanation: "Specify the default backend servers for HAProxy."
            },
            {
              text: "backend servers",
              explanation: "Start the backend servers section."
            },
            {
              text: "  server server1 172.18.0.2:80 check",
              explanation: "Add a server to the backend pool."
            },
            {
              text: "EOF",
              explanation: "End the here document."
            }
          ]
        },
        {
          id: "step-3",
          title: "Run HAProxy in Docker",
          instruction: "Run HAProxy in Docker using the created configuration file.",
          summary: "Run HAProxy in Docker.",
          whyNeeded: "HAProxy needs to be running to route traffic.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker run -d --name haproxy -p 80:80 -v $(pwd)/haproxy.cfg:/etc/haproxy/haproxy.cfg:ro -v $(pwd)/haproxy-net:/etc/haproxy/haproxy-net haproxy:latest",
              explanation: "Run HAProxy in Docker, mapping port 80 and using the created configuration file."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-297",
      environment: "linux",
      description: "In this lab, you will learn how to perform a Chaos Engineering test to simulate a network partition on a containerized application.",
      objective: "Design and execute a Chaos Engineering test to simulate a network partition on a containerized application.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Compose File",
          instruction: "Create a Docker Compose file to define the application and its dependencies.",
          summary: "Create a Docker Compose file to define the application and its dependencies.",
          whyNeeded: "To define the application and its dependencies for the Chaos Engineering test.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > docker-compose.yml",
              explanation: "Create a new file called docker-compose.yml using the cat command and the here document syntax."
            },
            {
              text: "version: '3'",
              explanation: "Specify the Docker Compose version."
            },
            {
              text: "services:",
              explanation: "Define the services in the application."
            },
            {
              text: "  web:",
              explanation: "Define the web service."
            },
            {
              text: "    build: .",
              explanation: "Build the web service from the current directory."
            },
            {
              text: "    ports:",
              explanation: "Expose the web service port."
            },
            {
              text: "      - 8080:8080",
              explanation: "Expose port 8080 on the host machine."
            },
            {
              text: "EOF",
              explanation: "End the here document syntax."
            }
          ]
        },
        {
          id: "step-2",
          title: "Build and Run the Application",
          instruction: "Build and run the application using Docker Compose.",
          summary: "Build and run the application using Docker Compose.",
          whyNeeded: "To build and run the application for the Chaos Engineering test.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker-compose up -d",
              explanation: "Build and run the application in detached mode."
            }
          ]
        },
        {
          id: "step-3",
          title: "Simulate a Network Partition",
          instruction: "Simulate a network partition using the Chaos Toolkit.",
          summary: "Simulate a network partition using the Chaos Toolkit.",
          whyNeeded: "To simulate a network partition for the Chaos Engineering test.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "chaos run -e network-partition.yml",
              explanation: "Run the Chaos Engineering test using the network-partition.yml file."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-303",
      environment: "linux",
      description: "In this lab, you will learn how to optimize cloud costs by right-sizing AWS EC2 instances using Terraform.",
      objective: "Optimize cloud costs by right-sizing AWS EC2 instances using Terraform.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Terraform Configuration File",
          instruction: "Create a new file named 'main.tf' to store your Terraform configuration.",
          summary: "Create a Terraform configuration file to manage AWS EC2 instances.",
          whyNeeded: "Terraform requires a configuration file to manage infrastructure resources.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file named 'main.tf' to store your Terraform configuration."
            },
            {
              text: "provider \"aws\" { region = \"us-west-2\" }",
              explanation: "Configure the AWS provider in Terraform."
            },
            {
              text: "resource \"aws_instance\" \"example\" { ami = \"ami-0c94855ba95c71c99\" instance_type = \"t2.micro\" }",
              explanation: "Create an AWS EC2 instance using Terraform."
            },
            {
              text: "EOF",
              explanation: "End of the here document."
            }
          ]
        },
        {
          id: "step-2",
          title: "Initialize Terraform",
          instruction: "Initialize Terraform to download the necessary plugins.",
          summary: "Initialize Terraform to manage infrastructure resources.",
          whyNeeded: "Terraform requires initialization to download plugins.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform to download plugins."
            }
          ]
        },
        {
          id: "step-3",
          title: "Plan Terraform Configuration",
          instruction: "Plan the Terraform configuration to see the changes.",
          summary: "Plan the Terraform configuration to see the changes.",
          whyNeeded: "Terraform requires planning to see the changes.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform plan",
              explanation: "Plan the Terraform configuration to see the changes."
            }
          ]
        },
        {
          id: "step-4",
          title: "Apply Terraform Configuration",
          instruction: "Apply the Terraform configuration to create the resources.",
          summary: "Apply the Terraform configuration to create the resources.",
          whyNeeded: "Terraform requires applying to create resources.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "terraform apply",
              explanation: "Apply the Terraform configuration to create resources."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-307",
      environment: "linux",
      description: "In this lab, you will learn how to implement a canary release strategy using Docker and Kubernetes.",
      objective: "Implement a canary release strategy to deploy a new version of an application with minimal risk.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image for the New Version",
          instruction: "Create a new Docker image for the updated application version.",
          summary: "Create a Docker image for the new version of the application.",
          whyNeeded: "To deploy the new version of the application, we need to create a Docker image.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker build -t myapp:v2 .",
              explanation: "Build a Docker image with the tag myapp:v2 from the current directory."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment for the Canary Release",
          instruction: "Create a Kubernetes deployment for the canary release.",
          summary: "Create a Kubernetes deployment for the canary release.",
          whyNeeded: "To deploy the new version of the application, we need to create a Kubernetes deployment.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl create deployment myapp-canary --image=myapp:v2",
              explanation: "Create a Kubernetes deployment named myapp-canary with the image myapp:v2."
            },
            {
              text: "kubectl expose deployment myapp-canary --type=NodePort --port=80",
              explanation: "Expose the myapp-canary deployment as a NodePort service on port 80."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Canary Release",
          instruction: "Verify that the canary release is working as expected.",
          summary: "Verify the canary release.",
          whyNeeded: "To ensure that the canary release is working as expected, we need to verify it.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the list of deployments in the cluster."
            },
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods in the cluster."
            },
            {
              text: "kubectl get svc",
              explanation: "Get the list of services in the cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-309",
      environment: "linux",
      description: "In this lab, you will learn how to enforce policies using Open Policy Agent (OPA).",
      objective: "Configure Open Policy Agent (OPA) to enforce policies in your Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Open Policy Agent (OPA)",
          instruction: "Install OPA on your Kubernetes cluster.",
          summary: "Install OPA to enable policy enforcement.",
          whyNeeded: "OPA is required to enforce policies in the cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/open-policy-agent/opa/master/deploy/kube/manifest.yaml",
              explanation: "Apply the OPA manifest to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Policy",
          instruction: "Create a policy to enforce access control.",
          summary: "Create a policy to restrict access to certain resources.",
          whyNeeded: "Policies are required to define access control rules.",
          pillarConnection: "Security",
          commands: [
            {
              text: "cat <<EOF > policyrego.rego",
              explanation: "Create a new file named policy.rego to store the policy."
            },
            {
              text: "allow input.request.kind = \"Pod\"",
              explanation: "Define a policy to allow Pod creation."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            },
            {
              text: "opa init",
              explanation: "Initialize OPA with the policy."
            }
          ]
        },
        {
          id: "step-3",
          title: "Test the Policy",
          instruction: "Test the policy to ensure it is working correctly.",
          summary: "Verify that the policy is enforcing access control.",
          whyNeeded: "Testing is required to ensure the policy is working as expected.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/master/pod/pod.yaml",
              explanation: "Apply a Pod manifest to test the policy."
            },
            {
              text: "opa eval -f policy.rego input:={request: {kind: \"Pod\"}}",
              explanation: "Evaluate the policy to determine if the Pod creation is allowed."
            }
          ]
        }
      ]
    },
    {
      projectId: "devops-intro-fallback-311",
      environment: "linux",
      description: "In this lab, you will learn how to analyze infrastructure drift using Terraform and Git.",
      objective: "Analyze infrastructure drift using Terraform and Git.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Initialize Terraform and Git",
          instruction: "Initialize Terraform and Git in your project directory.",
          summary: "Initialize Terraform and Git to track changes in your infrastructure.",
          whyNeeded: "To track changes in your infrastructure and analyze drift.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "git add . && git commit -m 'Initial commit'",
              explanation: "Initialize Git by adding all files and committing with a meaningful message."
            },
            {
              text: "terraform init",
              explanation: "Initialize Terraform by creating a .terraform directory and downloading plugins."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Terraform Configuration File",
          instruction: "Create a Terraform configuration file to define your infrastructure.",
          summary: "Create a Terraform configuration file to define your infrastructure and track changes.",
          whyNeeded: "To define your infrastructure and track changes using Terraform.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new file called main.tf using a here document."
            },
            {
              text: "resource \"null_resource\" \"example\" {",
              explanation: "Define a null resource in Terraform to track changes."
            },
            {
              text: "EOF",
              explanation: "End the here document."
            },
            {
              text: "terraform validate",
              explanation: "Validate the Terraform configuration file to ensure it's correct."
            }
          ]
        },
        {
          id: "step-3",
          title: "Analyze Infrastructure Drift",
          instruction: "Analyze infrastructure drift using Terraform and Git.",
          summary: "Analyze infrastructure drift by comparing the current state with the desired state.",
          whyNeeded: "To identify changes in your infrastructure and analyze drift.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "terraform plan -out=plan.out",
              explanation: "Generate a plan to identify changes in your infrastructure."
            },
            {
              text: "git diff HEAD~1",
              explanation: "Compare the current state with the previous state using Git."
            }
          ]
        }
      ]
    },
    {
      projectId: "gitops-argo-flux-fallback-0",
      environment: "linux",
      description: "In this lab, you will learn about declarative state in GitOps using Argo CD and Flux.",
      objective: "Understand how to manage declarative state in a GitOps workflow using Argo CD and Flux.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Install Argo CD and Flux",
          instruction: "Install Argo CD and Flux on your local machine.",
          summary: "Install the required tools for the lab.",
          whyNeeded: "To manage declarative state in a GitOps workflow.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "curl -s https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml | kubectl apply -f -",
              explanation: "This command installs Argo CD on your local Kubernetes cluster. You can use AKS, EKS, or kubeadm to connect to your cluster. If you want to perform the task locally on your computer, you can use minikube or kind to create a local Kubernetes cluster."
            },
            {
              text: "curl -s https://raw.githubusercontent.com/fluxcd/flux2/main/installation/flux2-all-in-one.yaml | kubectl apply -f -",
              explanation: "This command installs Flux on your local Kubernetes cluster. You can use AKS, EKS, or kubeadm to connect to your cluster. If you want to perform the task locally on your computer, you can use minikube or kind to create a local Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Git Repository",
          instruction: "Create a new Git repository to store your configuration files.",
          summary: "Create a new Git repository to store your configuration files.",
          whyNeeded: "To store your configuration files in a version-controlled repository.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "git add . && git commit -m 'Initial commit' && git remote add origin https://github.com/your-username/your-repo-name.git && git push -u origin master",
              explanation: "This command creates a new Git repository, adds all files, commits the changes, and pushes the repository to GitHub. Make sure to replace 'your-username' and 'your-repo-name' with your actual GitHub username and repository name."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Configuration File",
          instruction: "Create a configuration file to manage your declarative state.",
          summary: "Create a configuration file to manage your declarative state.",
          whyNeeded: "To manage your declarative state in a GitOps workflow.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > config.yaml\napiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: my-config\ndata:\n  key: value\nEOF",
              explanation: "This command creates a new configuration file named 'config.yaml' with a basic ConfigMap definition. You can modify the file to suit your needs."
            }
          ]
        }
      ]
    },
    {
      projectId: "gitops-argo-flux-fallback-1",
      environment: "linux",
      description: "In this lab, you will learn how to synchronize applications using GitOps with Argo CD and Flux.",
      objective: "Configure Argo CD and Flux to synchronize applications in a GitOps workflow.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Sample Application",
          instruction: "Create a simple web application using Docker and deploy it to a Kubernetes cluster.",
          summary: "Create a Docker image and deploy it to a Kubernetes cluster.",
          whyNeeded: "To demonstrate the application synchronization process using GitOps.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "docker build -t my-web-app .",
              explanation: "Build a Docker image for the web application. You can use a local Dockerfile or a remote one from a Docker Hub repository."
            },
            {
              text: "docker run -p 8080:80 my-web-app",
              explanation: "Run the Docker container and map port 8080 on the host machine to port 80 in the container. You can use this command to test the application locally."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment YAML file and apply it to the cluster.",
          summary: "Create a Kubernetes deployment YAML file and apply it to the cluster.",
          whyNeeded: "To demonstrate the application deployment process using Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a Kubernetes deployment YAML file using the cat command. You can customize the file to suit your needs."
            },
            {
              text: "deployment.yaml",
              explanation: "Paste the following YAML content into the deployment.yaml file:"
            },
            {
              text: "apiVersion: apps/v1",
              explanation: ""
            },
            {
              text: "kind: Deployment",
              explanation: ""
            },
            {
              text: "metadata:",
              explanation: ""
            },
            {
              text: "  name: my-web-app",
              explanation: ""
            },
            {
              text: "spec:",
              explanation: ""
            },
            {
              text: "  replicas: 1",
              explanation: ""
            },
            {
              text: "  selector:",
              explanation: ""
            },
            {
              text: "    matchLabels:",
              explanation: ""
            },
            {
              text: "      app: my-web-app",
              explanation: ""
            },
            {
              text: "  template:",
              explanation: ""
            },
            {
              text: "    metadata:",
              explanation: ""
            },
            {
              text: "      labels:",
              explanation: ""
            },
            {
              text: "        app: my-web-app",
              explanation: ""
            },
            {
              text: "    spec:",
              explanation: ""
            },
            {
              text: "      containers:",
              explanation: ""
            },
            {
              text: "      - name: my-web-app",
              explanation: ""
            },
            {
              text: "        image: my-web-app:latest",
              explanation: ""
            },
            {
              text: "        ports:",
              explanation: ""
            },
            {
              text: "        - containerPort: 80",
              explanation: ""
            },
            {
              text: "EOF",
              explanation: ""
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the Kubernetes cluster. You can use this command to deploy the application to the cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure Argo CD and Flux",
          instruction: "Configure Argo CD and Flux to synchronize the application with the Git repository.",
          summary: "Configure Argo CD and Flux to synchronize the application with the Git repository.",
          whyNeeded: "To demonstrate the application synchronization process using GitOps.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > argo-cd-config.yaml",
              explanation: "Create an Argo CD configuration YAML file using the cat command. You can customize the file to suit your needs."
            },
            {
              text: "argo-cd-config.yaml",
              explanation: "Paste the following YAML content into the argo-cd-config.yaml file:"
            },
            {
              text: "apiVersion: argoproj.io/v1alpha1",
              explanation: ""
            },
            {
              text: "kind: Application",
              explanation: ""
            },
            {
              text: "metadata:",
              explanation: ""
            },
            {
              text: "  name: my-web-app",
              explanation: ""
            },
            {
              text: "spec:",
              explanation: ""
            },
            {
              text: "  source:",
              explanation: ""
            },
            {
              text: "    repoURL: https://github.com/your-username/your-repo.git",
              explanation: "Replace the repoURL with the URL of your Git repository."
            },
            {
              text: "    targetRevision: main",
              explanation: "Replace the targetRevision with the branch or tag you want to use."
            },
            {
              text: "  destination:",
              explanation: ""
            },
            {
              text: "    server: https://your-kubernetes-cluster.com",
              explanation: "Replace the server with the URL of your Kubernetes cluster."
            },
            {
              text: "    namespace: default",
              explanation: "Replace the namespace with the namespace you want to use."
            },
            {
              text: "EOF",
              explanation: ""
            },
            {
              text: "kubectl apply -f argo-cd-config.yaml",
              explanation: "Apply the Argo CD configuration YAML file to the Kubernetes cluster. You can use this command to configure Argo CD and Flux to synchronize the application with the Git repository."
            }
          ]
        }
      ]
    },
    {
      projectId: "gitops-argo-flux-fallback-8",
      environment: "linux",
      description: "In this lab, you will learn how to automate image builds using Docker and Jenkins.",
      objective: "Automate image builds using Docker and Jenkins.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Dockerfile",
          instruction: "Create a new file called Dockerfile and add the following content.",
          summary: "Create a Dockerfile to automate image builds.",
          whyNeeded: "A Dockerfile is required to automate image builds.",
          pillarConnection: "Security/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a new file called Dockerfile and add the following content. You can use any text editor to create the file, but for this example, we will use the cat command."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Use the official Python 3.9 image as a base image."
            },
            {
              text: "WORKDIR /app",
              explanation: "Set the working directory to /app."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the working directory."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies listed in requirements.txt."
            },
            {
              text: "COPY . .",
              explanation: "Copy the application code into the working directory."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Set the default command to run the application."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Jenkinsfile",
          instruction: "Create a new file called Jenkinsfile and add the following content.",
          summary: "Create a Jenkinsfile to automate image builds.",
          whyNeeded: "A Jenkinsfile is required to automate image builds.",
          pillarConnection: "Security/Cost",
          commands: [
            {
              text: "cat <<EOF > Jenkinsfile",
              explanation: "Create a new file called Jenkinsfile and add the following content. You can use any text editor to create the file, but for this example, we will use the cat command."
            },
            {
              text: "pipeline {",
              explanation: "Start of pipeline definition."
            },
            {
              text: "    agent any",
              explanation: "Use any available agent to run the pipeline."
            },
            {
              text: "    stages {",
              explanation: "Start of stages definition."
            },
            {
              text: "        stage('Build') {",
              explanation: "Start of build stage definition."
            },
            {
              text: "            sh 'docker build -t my-image .'",
              explanation: "Build the Docker image using the Dockerfile."
            },
            {
              text: "        }",
              explanation: "End of build stage definition."
            },
            {
              text: "        stage('Push') {",
              explanation: "Start of push stage definition."
            },
            {
              text: "            sh 'docker push my-image'",
              explanation: "Push the Docker image to a registry."
            },
            {
              text: "        }",
              explanation: "End of push stage definition."
            },
            {
              text: "    }",
              explanation: "End of stages definition."
            },
            {
              text: "}",
              explanation: "End of pipeline definition."
            },
            {
              text: "EOF",
              explanation: "End of file marker."
            }
          ]
        },
        {
          id: "step-3",
          title: "Run the Pipeline",
          instruction: "Run the pipeline using Jenkins.",
          summary: "Run the pipeline to automate image builds.",
          whyNeeded: "The pipeline is required to automate image builds.",
          pillarConnection: "Security/Cost",
          commands: [
            {
              text: "docker run -p 8080:8080 jenkins/jenkins:latest",
              explanation: "Run the Jenkins container and expose port 8080."
            },
            {
              text: "docker exec -it jenkins /bin/bash",
              explanation: "Connect to the Jenkins container and run a bash shell."
            },
            {
              text: "java -jar /var/jenkins_home/jenkins.war",
              explanation: "Run the Jenkins web server."
            },
            {
              text: "http://localhost:8080",
              explanation: "Access the Jenkins web interface."
            },
            {
              text: "git add .",
              explanation: "Stage all changes in the current directory."
            },
            {
              text: "git commit -m 'Automated image build'",
              explanation: "Commit the changes with a meaningful message."
            },
            {
              text: "git push origin main",
              explanation: "Push the changes to the main branch on the remote repository."
            }
          ]
        }
      ]
    },
    {
      projectId: "gitops-argo-flux-fallback-13",
      environment: "linux",
      description: "In this lab, you will learn how to automate image builds and deployments using Argo CD and Flux.",
      objective: "Automate image builds and deployments using Argo CD and Flux.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a Dockerfile for the Application",
          instruction: "Create a Dockerfile that builds a Docker image with the required dependencies and configuration.",
          summary: "Create a Dockerfile for the application.",
          whyNeeded: "To automate the build process of the Docker image.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > Dockerfile",
              explanation: "Create a Dockerfile using the cat command. This will create a new file named Dockerfile in the current directory."
            },
            {
              text: "FROM python:3.9-slim",
              explanation: "Specify the base image for the Docker image. In this case, we are using the official Python 3.9 image."
            },
            {
              text: "WORKDIR /app",
              explanation: "Set the working directory in the Docker image to /app."
            },
            {
              text: "COPY requirements.txt .",
              explanation: "Copy the requirements.txt file into the Docker image."
            },
            {
              text: "RUN pip install -r requirements.txt",
              explanation: "Install the dependencies specified in the requirements.txt file."
            },
            {
              text: "COPY . .",
              explanation: "Copy the application code into the Docker image."
            },
            {
              text: "CMD [\"python\", \"app.py\"]",
              explanation: "Specify the command to run when the Docker container is started."
            },
            {
              text: "EOF",
              explanation: "End the Dockerfile creation using the EOF marker."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment YAML File",
          instruction: "Create a Kubernetes deployment YAML file that references the Docker image.",
          summary: "Create a Kubernetes deployment YAML file.",
          whyNeeded: "To deploy the Docker image to a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a Kubernetes deployment YAML file using the cat command."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Specify the API version for the Kubernetes deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Specify the kind of Kubernetes resource, in this case, a deployment."
            },
            {
              text: "metadata:",
              explanation: "Specify the metadata for the deployment."
            },
            {
              text: "  name: my-deployment",
              explanation: "Specify the name of the deployment."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for the deployment."
            },
            {
              text: "  replicas: 1",
              explanation: "Specify the number of replicas for the deployment."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector for the deployment."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the labels that match the deployment."
            },
            {
              text: "      app: my-app",
              explanation: "Specify the label that matches the deployment."
            },
            {
              text: "  template:",
              explanation: "Specify the template for the deployment."
            },
            {
              text: "    metadata:",
              explanation: "Specify the metadata for the template."
            },
            {
              text: "      labels:",
              explanation: "Specify the labels for the template."
            },
            {
              text: "        app: my-app",
              explanation: "Specify the label for the template."
            },
            {
              text: "    spec:",
              explanation: "Specify the specification for the template."
            },
            {
              text: "      containers:",
              explanation: "Specify the containers for the template."
            },
            {
              text: "      - name: my-container",
              explanation: "Specify the name of the container."
            },
            {
              text: "        image: <your-docker-image-name>",
              explanation: "Specify the Docker image name for the container."
            },
            {
              text: "EOF",
              explanation: "End the Kubernetes deployment YAML file creation using the EOF marker."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the Kubernetes Deployment YAML File",
          instruction: "Apply the Kubernetes deployment YAML file to a Kubernetes cluster.",
          summary: "Apply the Kubernetes deployment YAML file.",
          whyNeeded: "To deploy the Docker image to a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the Kubernetes deployment YAML file to a Kubernetes cluster using the kubectl command."
            }
          ]
        }
      ]
    },
    {
      projectId: "gitops-argo-flux-fallback-14",
      environment: "linux",
      description: "In this lab, you will learn how to manage multiple clusters using Argo CD and Flux. You will configure a fallback strategy to ensure high availability of your applications.",
      objective: "Configure a fallback strategy for Argo CD and Flux to manage multiple clusters.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a YAML file for the fallback strategy",
          instruction: "Create a YAML file that defines the fallback strategy for Argo CD and Flux.",
          summary: "Create a YAML file that defines the fallback strategy.",
          whyNeeded: "The fallback strategy is needed to ensure high availability of your applications in case of cluster failures.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > fallback-strategy.yaml",
              explanation: "Create a new file named fallback-strategy.yaml using the cat command. This file will contain the YAML configuration for the fallback strategy."
            },
            {
              text: "apiVersion: argoproj.io/v1alpha1",
              explanation: "Specify the API version for the Argo CD resource."
            },
            {
              text: "kind: Application",
              explanation: "Specify the kind of resource, which is an Application in this case."
            },
            {
              text: "metadata:",
              explanation: "Start the metadata section of the YAML file."
            },
            {
              text: "  name: fallback-strategy",
              explanation: "Specify the name of the application."
            },
            {
              text: "spec:",
              explanation: "Start the spec section of the YAML file."
            },
            {
              text: "  source:",
              explanation: "Start the source section of the YAML file."
            },
            {
              text: "    repoURL: https://github.com/your-username/your-repo",
              explanation: "Specify the URL of the Git repository that contains the application code."
            },
            {
              text: "    path: .",
              explanation: "Specify the path to the application code in the Git repository."
            },
            {
              text: "  destination:",
              explanation: "Start the destination section of the YAML file."
            },
            {
              text: "    server: https://kubernetes.default.svc",
              explanation: "Specify the URL of the Kubernetes cluster where the application will be deployed."
            },
            {
              text: "    namespace: default",
              explanation: "Specify the namespace where the application will be deployed."
            },
            {
              text: "  sync:",
              explanation: "Start the sync section of the YAML file."
            },
            {
              text: "    automated:",
              explanation: "Specify that the sync should be automated."
            },
            {
              text: "      prune: true",
              explanation: "Specify that the application should be pruned if it is not found in the Git repository."
            },
            {
              text: "EOF",
              explanation: "End the YAML file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Apply the fallback strategy to Argo CD",
          instruction: "Apply the fallback strategy to Argo CD using the YAML file created in the previous step.",
          summary: "Apply the fallback strategy to Argo CD.",
          whyNeeded: "The fallback strategy is needed to ensure high availability of your applications in case of cluster failures.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f fallback-strategy.yaml",
              explanation: "Apply the YAML file to Argo CD using the kubectl command. This will create the fallback strategy in Argo CD."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the fallback strategy",
          instruction: "Verify that the fallback strategy is working correctly by checking the status of the application in Argo CD.",
          summary: "Verify the fallback strategy.",
          whyNeeded: "The fallback strategy should be verified to ensure that it is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get applications -o yaml",
              explanation: "Get the status of the application in Argo CD using the kubectl command. This will display the status of the application, including the fallback strategy."
            }
          ]
        }
      ]
    },
    {
      projectId: "gitops-argo-flux-fallback-19",
      environment: "linux",
      description: "In this lab, you will learn how to manage multiple clusters using Argo CD and Flux. You will configure a fallback strategy to ensure high availability of your applications.",
      objective: "Configure a fallback strategy for Argo CD and Flux to manage multiple clusters.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a YAML file for the fallback strategy",
          instruction: "Create a YAML file that defines the fallback strategy for Argo CD and Flux.",
          summary: "Create a YAML file to define the fallback strategy.",
          whyNeeded: "A fallback strategy is needed to ensure high availability of applications in case of cluster failures.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > fallback-strategy.yaml",
              explanation: "Create a new file called fallback-strategy.yaml using the cat command. This file will contain the YAML configuration for the fallback strategy."
            },
            {
              text: "apiVersion: argoproj.io/v1alpha1",
              explanation: "Specify the API version for the Argo CD resource."
            },
            {
              text: "kind: Application",
              explanation: "Specify the kind of resource, which is an Application in this case."
            },
            {
              text: "metadata:",
              explanation: "Start the metadata section of the YAML file."
            },
            {
              text: "  name: fallback-strategy",
              explanation: "Specify the name of the application."
            },
            {
              text: "spec:",
              explanation: "Start the spec section of the YAML file."
            },
            {
              text: "  source:",
              explanation: "Specify the source of the application."
            },
            {
              text: "    repoURL: https://github.com/username/repo.git",
              explanation: "Specify the URL of the Git repository that contains the application code."
            },
            {
              text: "  destination:",
              explanation: "Specify the destination of the application."
            },
            {
              text: "    server: https://kubernetes.default.svc",
              explanation: "Specify the URL of the Kubernetes server."
            },
            {
              text: "EOF",
              explanation: "End the cat command and create the file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Apply the YAML file to the cluster",
          instruction: "Apply the YAML file to the cluster using kubectl.",
          summary: "Apply the YAML file to the cluster.",
          whyNeeded: "The YAML file needs to be applied to the cluster to configure the fallback strategy.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f fallback-strategy.yaml",
              explanation: "Apply the YAML file to the cluster using kubectl. This will create the application and configure the fallback strategy."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the fallback strategy",
          instruction: "Verify that the fallback strategy is working correctly.",
          summary: "Verify the fallback strategy.",
          whyNeeded: "The fallback strategy needs to be verified to ensure it is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get applications",
              explanation: "Get a list of all applications in the cluster. This will show the application that was created with the fallback strategy."
            },
            {
              text: "kubectl describe application fallback-strategy",
              explanation: "Get a detailed description of the application that was created with the fallback strategy. This will show the status of the application and the fallback strategy."
            }
          ]
        },
        {
          id: "step-4",
          title: "Push the changes to GitHub",
          instruction: "Push the changes to GitHub using git.",
          summary: "Push the changes to GitHub.",
          whyNeeded: "The changes need to be pushed to GitHub to update the Git repository.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "git add .",
              explanation: "Add all changes to the Git repository."
            },
            {
              text: "git commit -m \"Updated fallback strategy\"",
              explanation: "Commit the changes with a meaningful commit message."
            },
            {
              text: "git push origin main",
              explanation: "Push the changes to the GitHub repository."
            }
          ]
        }
      ]
    },
    {
      projectId: "pulumi-automation-fallback-1",
      environment: "linux",
      description: "In this lab, you will learn common patterns for automating infrastructure with Pulumi.",
      objective: "Understand how to use Pulumi to automate infrastructure deployment and management.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a New Pulumi Project",
          instruction: "Create a new directory for your Pulumi project and navigate into it.",
          summary: "Create a new Pulumi project and set up the necessary configuration files.",
          whyNeeded: "To start automating infrastructure with Pulumi, you need to create a new project and set up the necessary configuration files.",
          pillarConnection: "Security",
          commands: [
            {
              text: "mkdir pulumi-project && cd pulumi-project",
              explanation: "Create a new directory for your Pulumi project and navigate into it."
            },
            {
              text: "pulumi new python",
              explanation: "Create a new Pulumi project using the Python SDK. You can also use other languages like TypeScript or Go."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Pulumi to Use AWS",
          instruction: "Configure Pulumi to use AWS as your cloud provider.",
          summary: "Configure Pulumi to use AWS as your cloud provider and set up the necessary credentials.",
          whyNeeded: "To deploy infrastructure to AWS, you need to configure Pulumi to use AWS as your cloud provider.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > pulumi.yaml",
              explanation: "Create a new Pulumi configuration file and set up the necessary configuration for AWS."
            },
            {
              text: "name: pulumi-project",
              explanation: "Set the name of your Pulumi project."
            },
            {
              text: "runtime: python",
              explanation: "Set the runtime for your Pulumi project to Python."
            },
            {
              text: "description: My Pulumi project",
              explanation: "Set a description for your Pulumi project."
            },
            {
              text: "EOF",
              explanation: "Close the Pulumi configuration file."
            },
            {
              text: "pulumi config set aws:accessKey YOUR_ACCESS_KEY",
              explanation: "Set your AWS access key in Pulumi. Replace YOUR_ACCESS_KEY with your actual access key."
            },
            {
              text: "pulumi config set aws:secretKey YOUR_SECRET_KEY",
              explanation: "Set your AWS secret key in Pulumi. Replace YOUR_SECRET_KEY with your actual secret key."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy Infrastructure to AWS",
          instruction: "Deploy your infrastructure to AWS using Pulumi.",
          summary: "Deploy your infrastructure to AWS using Pulumi and verify that it was deployed successfully.",
          whyNeeded: "To automate infrastructure deployment and management, you need to deploy your infrastructure to a cloud provider like AWS.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "pulumi up",
              explanation: "Deploy your infrastructure to AWS using Pulumi. You can also use `pulumi up --parallel` to deploy in parallel."
            },
            {
              text: "pulumi stack output",
              explanation: "Verify that your infrastructure was deployed successfully by checking the output of your Pulumi stack."
            }
          ]
        }
      ]
    },
    {
      projectId: "pulumi-automation-fallback-3",
      environment: "linux",
      description: "This lab focuses on troubleshooting basics for DevOps and Container professionals.",
      objective: "Troubleshoot common issues in a containerized environment using Docker and Kubernetes.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Inspect Docker Container Logs",
          instruction: "Inspect Docker container logs to identify potential issues.",
          summary: "Inspecting container logs helps identify issues and troubleshoot problems.",
          whyNeeded: "Understanding container logs is crucial for troubleshooting and debugging containerized applications.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker logs -f <container_id>",
              explanation: "Run this command to view the logs of a running container. Replace <container_id> with the actual ID of the container. You can also use the -t flag to view the logs in a more readable format."
            },
            {
              text: "docker logs -f <container_id> | grep error",
              explanation: "Run this command to view only the error logs of a running container. Replace <container_id> with the actual ID of the container. This can help you quickly identify issues."
            }
          ]
        },
        {
          id: "step-2",
          title: "Verify Kubernetes Pod Status",
          instruction: "Verify the status of a Kubernetes pod to identify potential issues.",
          summary: "Verifying pod status helps identify issues and troubleshoot problems in a Kubernetes cluster.",
          whyNeeded: "Understanding pod status is crucial for troubleshooting and debugging containerized applications in a Kubernetes environment.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Run this command to view the status of all pods in the current Kubernetes cluster. You can also use the -o wide flag to view additional information about each pod."
            },
            {
              text: "kubectl describe pod <pod_name>",
              explanation: "Run this command to view detailed information about a specific pod. Replace <pod_name> with the actual name of the pod. This can help you identify issues with the pod."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a YAML Manifest for a Kubernetes Deployment",
          instruction: "Create a YAML manifest for a Kubernetes deployment to automate the deployment process.",
          summary: "Creating a YAML manifest helps automate the deployment process and ensures consistency in the deployment configuration.",
          whyNeeded: "Automating the deployment process using a YAML manifest is crucial for ensuring consistency and efficiency in a Kubernetes environment.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Run this command to create a new YAML file for the deployment manifest. This will prompt you to enter the YAML configuration."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Enter this line in the YAML file to specify the API version for the deployment."
            },
            {
              text: "kind: Deployment",
              explanation: "Enter this line in the YAML file to specify the type of Kubernetes resource (deployment)."
            },
            {
              text: "name: my-deployment",
              explanation: "Enter this line in the YAML file to specify the name of the deployment."
            },
            {
              text: "EOF",
              explanation: "Enter this line to end the YAML file."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Run this command to apply the YAML manifest to the Kubernetes cluster. This will create the deployment."
            }
          ]
        },
        {
          id: "step-4",
          title: "Push Changes to GitHub",
          instruction: "Push changes to GitHub to track changes and collaborate with team members.",
          summary: "Pushing changes to GitHub helps track changes and collaborate with team members.",
          whyNeeded: "Tracking changes and collaborating with team members is crucial for ensuring consistency and efficiency in a DevOps environment.",
          pillarConnection: "Security",
          commands: [
            {
              text: "git add .",
              explanation: "Run this command to stage all changes in the current directory."
            },
            {
              text: "git commit -m 'Added deployment YAML manifest'",
              explanation: "Run this command to commit the changes with a meaningful commit message."
            },
            {
              text: "git push origin main",
              explanation: "Run this command to push the changes to the main branch on GitHub."
            }
          ]
        }
      ]
    },
    {
      projectId: "pulumi-automation-fallback-7",
      environment: "linux",
      description: "In this lab, you will learn the basics of troubleshooting in a DevOps/Container environment. You will practice identifying and resolving common issues related to container orchestration and automation.",
      objective: "Troubleshoot common issues in a DevOps/Container environment using Docker, Kubernetes, and Terraform.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Verify Docker Container Status",
          instruction: "Verify the status of a Docker container to identify any issues.",
          summary: "Check the status of a Docker container to ensure it is running as expected.",
          whyNeeded: "To identify any issues with the container and take corrective action.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "docker ps -a",
              explanation: "List all Docker containers, including those that are not running. This will help you identify any issues with the container."
            },
            {
              text: "docker logs <container_id>",
              explanation: "View the logs of a specific container to identify any errors or issues. Replace <container_id> with the actual ID of the container."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment YAML File",
          instruction: "Create a YAML file for a Kubernetes deployment to automate the deployment process.",
          summary: "Create a YAML file that defines a Kubernetes deployment to automate the deployment process.",
          whyNeeded: "To automate the deployment process and ensure consistency across environments.",
          pillarConnection: "Automation",
          commands: [
            {
              text: "cat <<EOF > deployment.yaml",
              explanation: "Create a new file called deployment.yaml using the cat command. This will allow you to define a Kubernetes deployment in YAML format."
            },
            {
              text: "apiVersion: apps/v1",
              explanation: "Define the API version for the Kubernetes deployment. This should be set to apps/v1 for most modern Kubernetes clusters."
            },
            {
              text: "kind: Deployment",
              explanation: "Define the type of Kubernetes resource, which in this case is a Deployment."
            },
            {
              text: "metadata:",
              explanation: "Define the metadata for the deployment, including the name and namespace."
            },
            {
              text: "spec:",
              explanation: "Define the specification for the deployment, including the replicas and template."
            },
            {
              text: "EOF",
              explanation: "End the cat command and save the YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the Kubernetes Deployment YAML File",
          instruction: "Apply the Kubernetes deployment YAML file to create a deployment in the cluster.",
          summary: "Apply the YAML file to create a Kubernetes deployment in the cluster.",
          whyNeeded: "To create a deployment in the cluster and automate the deployment process.",
          pillarConnection: "Automation",
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the YAML file to create a Kubernetes deployment in the cluster. This will create a deployment with the specified replicas and template."
            }
          ]
        }
      ]
    },
    {
      projectId: "pulumi-automation-fallback-8",
      environment: "linux",
      description: "In this lab, you will learn the core concepts of Pulumi automation by creating a simple infrastructure as code (IaC) project using Pulumi and Terraform.",
      objective: "Create a Pulumi project and deploy it to a cloud provider using Terraform.",
      missionNumber: 1,
      totalMissions: 1,
      xpReward: 100,
      steps: [
        {
          id: "step-1",
          title: "Create a New Pulumi Project",
          instruction: "Create a new directory for your project and initialize it with Pulumi.",
          summary: "Create a new Pulumi project and initialize it with the required configuration.",
          whyNeeded: "This step is necessary to create a new Pulumi project and set up the required configuration.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "mkdir pulumi-project && cd pulumi-project",
              explanation: "Create a new directory for your project and navigate into it."
            },
            {
              text: "pulumi new terraform",
              explanation: "Initialize a new Pulumi project using Terraform as the infrastructure as code (IaC) provider."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Terraform Configuration File",
          instruction: "Create a new Terraform configuration file and add the required resources.",
          summary: "Create a new Terraform configuration file and add the required resources to deploy to your cloud provider.",
          whyNeeded: "This step is necessary to create a Terraform configuration file and add the required resources.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat <<EOF > main.tf",
              explanation: "Create a new Terraform configuration file named main.tf and add the following code:"
            },
            {
              text: "provider \"aws\" {\n  region = \"us-west-2\"\n}\n\nresource \"aws_instance\" \"example\" {\n  ami           = \"ami-abc123\"\n  instance_type = \"t2.micro\"\n}\nEOF",
              explanation: "Add the required AWS provider and instance resource to the Terraform configuration file."
            },
            {
              text: "terraform init",
              explanation: "Initialize the Terraform working directory and download the required plugins."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy the Infrastructure",
          instruction: "Deploy the infrastructure using Pulumi and Terraform.",
          summary: "Deploy the infrastructure using Pulumi and Terraform to your cloud provider.",
          whyNeeded: "This step is necessary to deploy the infrastructure using Pulumi and Terraform.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "pulumi up",
              explanation: "Deploy the infrastructure using Pulumi and Terraform to your cloud provider."
            },
            {
              text: "pulumi stack output -s aws_instance_example",
              explanation: "Get the public IP address of the deployed instance."
            }
          ]
        },
        {
          id: "step-4",
          title: "Commit and Push Changes",
          instruction: "Commit and push the changes to your GitHub repository.",
          summary: "Commit and push the changes to your GitHub repository.",
          whyNeeded: "This step is necessary to commit and push the changes to your GitHub repository.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "git add . && git commit -m \"Deployed infrastructure using Pulumi and Terraform\"",
              explanation: "Commit the changes to your local repository."
            },
            {
              text: "git push origin main",
              explanation: "Push the changes to your GitHub repository."
            }
          ]
        }
      ]
    }
];
