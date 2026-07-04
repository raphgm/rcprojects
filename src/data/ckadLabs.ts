import { LabContent } from '../types/content';

export const ckadLabs: LabContent[] = [
    {
      projectId: "ckad-1-01",
      environment: "kubernetes",
      description: "In this lab, you will learn how to build a container image using a multi-stage Dockerfile.",
      objective: "Create a multi-stage Dockerfile and build a container image.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Directory for Your Project",
          instruction: "Create a new directory for your project and navigate into it.",
          summary: "Create a new directory for your project.",
          whyNeeded: "To keep your project organized and separate from other projects.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "mkdir my-project && cd my-project",
              explanation: "Create a new directory and navigate into it."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Multi-stage Dockerfile",
          instruction: "Create a new file called Dockerfile and add the following code to it.",
          summary: "Create a new file called Dockerfile.",
          whyNeeded: "To build a container image using a multi-stage Dockerfile.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "touch Dockerfile",
              explanation: "Create a new file called Dockerfile."
            },
            {
              text: "echo \"FROM python:3.9-slim AS build\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .\nFROM python:3.9-slim\nWORKDIR /app\nCOPY --from=build /app .\" > Dockerfile",
              explanation: "Add the multi-stage Dockerfile code to the Dockerfile file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Build the Container Image",
          instruction: "Build the container image using the Dockerfile.",
          summary: "Build the container image.",
          whyNeeded: "To create a container image that can be deployed to a Kubernetes cluster.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker build -t my-image .",
              explanation: "Build the container image using the Dockerfile."
            }
          ]
        },
        {
          id: "step-4",
          title: "Push the Container Image to a Registry",
          instruction: "Push the container image to a registry such as Docker Hub or Google Container Registry.",
          summary: "Push the container image to a registry.",
          whyNeeded: "To deploy the container image to a Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker tag my-image:latest <username>/my-image:latest",
              explanation: "Tag the container image with your username."
            },
            {
              text: "docker push <username>/my-image:latest",
              explanation: "Push the container image to a registry."
            }
          ]
        },
        {
          id: "step-5",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment YAML file and add the following code to it.",
          summary: "Create a Kubernetes deployment YAML file.",
          whyNeeded: "To deploy the container image to a Kubernetes cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "touch deployment.yaml",
              explanation: "Create a new file called deployment.yaml."
            },
            {
              text: "echo \"apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: my-deployment\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: my-app\n  template:\n    metadata:\n      labels:\n        app: my-app\n    spec:\n      containers:\n      - name: my-container\n        image: <username>/my-image:latest\" > deployment.yaml",
              explanation: "Add the Kubernetes deployment code to the deployment.yaml file."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-02",
      environment: "kubernetes",
      description: "This lab demonstrates how to reduce image size using a distroless base image.",
      objective: "Reduce image size by utilizing a distroless base image.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Kubernetes Cluster",
          instruction: "Choose your preferred method to create a new Kubernetes cluster: kubeadm (default), AKS, or EKS.",
          summary: "Create a new Kubernetes cluster.",
          whyNeeded: "To deploy and test the distroless base image.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a new Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create a new AKS cluster using Azure CLI.",
              options: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1 --generate-ssh-keys"
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKScluster",
              explanation: "Create a new EKS cluster using AWS CLI.",
              options: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKScluster --resources-vpc-config subnetIds=subnet-12345678,securityGroupIds=sg-12345678"
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Dockerfile for the Distroless Base Image",
          instruction: "Create a new Dockerfile that uses the distroless base image.",
          summary: "Create a Dockerfile for the distroless base image.",
          whyNeeded: "To build a Docker image with the distroless base image.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'FROM gcr.io/distroless/static:nonroot' > Dockerfile",
              explanation: "Create a new Dockerfile with the distroless base image."
            }
          ]
        },
        {
          id: "step-3",
          title: "Build and Push the Docker Image",
          instruction: "Build and push the Docker image to a container registry.",
          summary: "Build and push the Docker image.",
          whyNeeded: "To deploy the Docker image to a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker build -t my-image .",
              explanation: "Build the Docker image."
            },
            {
              text: "docker push my-image:latest",
              explanation: "Push the Docker image to a container registry."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Kubernetes Deployment Manifest",
          instruction: "Create a new Kubernetes deployment manifest that uses the distroless base image.",
          summary: "Create a Kubernetes deployment manifest.",
          whyNeeded: "To deploy the Docker image to a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=my-image:latest",
              explanation: "Create a new Kubernetes deployment."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Image Size Reduction",
          instruction: "Verify that the image size has been reduced using the distroless base image.",
          summary: "Verify the image size reduction.",
          whyNeeded: "To confirm the effectiveness of the distroless base image.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker images",
              explanation: "List the Docker images and verify the size reduction."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-03",
      environment: "kubernetes",
      description: "Run a Container Locally with Docker and Inspect Layers",
      objective: "Understand how to run a container locally with Docker and inspect its layers.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Pull the Docker Image",
          instruction: "Pull the official Ubuntu image from Docker Hub using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Pull the official Ubuntu image from Docker Hub.",
          whyNeeded: "To run the container, we need the Docker image.",
          pillarConnection: "Security",
          repository: {
            name: "ubuntu",
            url: "https://hub.docker.com/_/ubuntu",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker pull ubuntu",
              explanation: "Pull the official Ubuntu image from Docker Hub."
            }
          ]
        },
        {
          id: "step-2",
          title: "Run the Docker Container",
          instruction: "Run the Docker container using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Run the Docker container.",
          whyNeeded: "To execute the container, we need to run it.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker run -it ubuntu",
              explanation: "Run the Docker container in interactive mode."
            }
          ]
        },
        {
          id: "step-3",
          title: "Inspect the Docker Layers",
          instruction: "Inspect the Docker layers using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Inspect the Docker layers.",
          whyNeeded: "To understand the container's build process, we need to inspect its layers.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker history ubuntu",
              explanation: "Inspect the Docker layers of the Ubuntu image."
            }
          ]
        },
        {
          id: "step-4",
          title: "Push the Docker Image to Docker Hub",
          instruction: "Push the Docker image to Docker Hub using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Push the Docker image to Docker Hub.",
          whyNeeded: "To share the container with others, we need to push it to Docker Hub.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker tag ubuntu:latest myusername/ubuntu:latest",
              explanation: "Tag the Docker image with your username."
            },
            {
              text: "docker push myusername/ubuntu:latest",
              explanation: "Push the Docker image to Docker Hub."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-04",
      environment: "kubernetes",
      description: "Push an Image to a Container Registry Lab",
      objective: "Create a Docker image and push it to a container registry.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Docker Image",
          instruction: "Create a Dockerfile and build a Docker image using the Docker CLI.",
          summary: "Create a Docker image from a Dockerfile.",
          whyNeeded: "To create a Docker image that can be pushed to a container registry.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker build -t my-image .",
              explanation: "Build a Docker image from the current directory using the Docker CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Tag the Docker Image",
          instruction: "Tag the Docker image with the desired registry and repository name.",
          summary: "Tag the Docker image for pushing to a container registry.",
          whyNeeded: "To specify the registry and repository name for the Docker image.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker tag my-image <registry-name>/<repository-name>:<tag>",
              explanation: "Tag the Docker image with the desired registry and repository name."
            }
          ]
        },
        {
          id: "step-3",
          title: "Push the Docker Image to a Container Registry",
          instruction: "Push the tagged Docker image to a container registry using the Docker CLI.",
          summary: "Push the Docker image to a container registry.",
          whyNeeded: "To store the Docker image in a container registry for future use.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker push <registry-name>/<repository-name>:<tag>",
              explanation: "Push the tagged Docker image to a container registry."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-05",
      environment: "kubernetes",
      description: "Create a Pod from a Custom Image",
      objective: "Create a Pod from a custom Docker image in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Custom Docker Image",
          instruction: "Create a custom Docker image using the Dockerfile.",
          summary: "Create a custom Docker image for your application.",
          whyNeeded: "To create a custom image for your application.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker build -t my-image .",
              explanation: "Build a Docker image from the current directory."
            },
            {
              text: "docker images",
              explanation: "List all Docker images on your system."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Push the Custom Image to a Container Registry",
          instruction: "Push the custom Docker image to a container registry like Docker Hub or Azure Container Registry.",
          summary: "Push the custom image to a container registry.",
          whyNeeded: "To store the custom image in a container registry.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker tag my-image:latest <username>/my-image:latest",
              explanation: "Tag the custom image with your Docker Hub username."
            },
            {
              text: "docker push <username>/my-image:latest",
              explanation: "Push the custom image to Docker Hub."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a Kubernetes Deployment YAML File",
          instruction: "Create a Kubernetes Deployment YAML file to deploy the custom image.",
          summary: "Create a Deployment YAML file.",
          whyNeeded: "To deploy the custom image in a Kubernetes cluster.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=<username>/my-image:latest",
              explanation: "Create a Deployment using the custom image."
            },
            {
              text: "kubectl get deployments",
              explanation: "List all Deployments in the cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Create a Kubernetes Pod YAML File",
          instruction: "Create a Kubernetes Pod YAML file to create a Pod from the custom image.",
          summary: "Create a Pod YAML file.",
          whyNeeded: "To create a Pod from the custom image.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create pod my-pod --image=<username>/my-image:latest",
              explanation: "Create a Pod using the custom image."
            },
            {
              text: "kubectl get pods",
              explanation: "List all Pods in the cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify the Pod is Running",
          instruction: "Verify that the Pod is running and the application is accessible.",
          summary: "Verify the Pod is running.",
          whyNeeded: "To ensure the Pod is running correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "List all Pods in the cluster."
            },
            {
              text: "kubectl describe pod my-pod",
              explanation: "Get detailed information about the Pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-06",
      environment: "kubernetes",
      description: "Run a Multi-container Pod with a Sidecar Logger Lab",
      objective: "Create a multi-container pod with a sidecar logger using Kubernetes",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster",
          whyNeeded: "To deploy and manage pods, services, and other Kubernetes resources.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKScluster",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Deployment YAML File",
          instruction: "Create a deployment YAML file to define the multi-container pod.",
          summary: "Create a deployment YAML file",
          whyNeeded: "To define the pod's configuration and deployment strategy.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "nano deployment.yaml",
              explanation: "Create a new file called deployment.yaml using nano editor."
            },
            {
              text: "cat deployment.yaml",
              explanation: "View the contents of the deployment.yaml file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Define the Pod Configuration",
          instruction: "Define the pod configuration in the deployment YAML file.",
          summary: "Define the pod configuration",
          whyNeeded: "To specify the container images, ports, and volumes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: apps/v1\\nkinds: Deployment\\nmetadata:\\n  name: my-deployment\\nspec:\\n  replicas: 1\\n  selector:\\n    matchLabels:\\n      app: my-app\\n  template:\\n    metadata:\\n      labels:\\n        app: my-app\\n    spec:\\n      containers:\\n      - name: my-container\\n        image: my-image:latest\\n        ports:\\n        - containerPort: 80\" >> deployment.yaml",
              explanation: "Add the pod configuration to the deployment YAML file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Apply the Deployment YAML File",
          instruction: "Apply the deployment YAML file to create the multi-container pod.",
          summary: "Apply the deployment YAML file",
          whyNeeded: "To create the pod and start the containers.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to create the pod."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify the Pod Status",
          instruction: "Verify the pod status to ensure it is running and healthy.",
          summary: "Verify the pod status",
          whyNeeded: "To ensure the pod is created and running as expected.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "View the list of running pods."
            },
            {
              text: "kubectl describe pod my-pod",
              explanation: "View detailed information about the pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-07",
      environment: "kubernetes",
      description: "Run a Multi-container Pod with an Ambassador Proxy",
      objective: "Create a multi-container pod with an Ambassador proxy using Kubernetes",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster for the lab.",
          whyNeeded: "To deploy and manage the Ambassador proxy and the multi-container pod.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a YAML Manifest for the Ambassador Proxy",
          instruction: "Create a YAML manifest for the Ambassador proxy.",
          summary: "Create a YAML manifest for the Ambassador proxy.",
          whyNeeded: "To deploy the Ambassador proxy to the Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment ambassador --image ambassador --replicas 1",
              explanation: "Create a deployment for the Ambassador proxy."
            },
            {
              text: "kubectl expose deployment ambassador --type=LoadBalancer --port 80",
              explanation: "Expose the Ambassador proxy as a LoadBalancer service."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a YAML Manifest for the Multi-container Pod",
          instruction: "Create a YAML manifest for the multi-container pod.",
          summary: "Create a YAML manifest for the multi-container pod.",
          whyNeeded: "To deploy the multi-container pod to the Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment multi-container-pod --image=nginx:latest --replicas 1",
              explanation: "Create a deployment for the multi-container pod."
            },
            {
              text: "kubectl expose deployment multi-container-pod --type=LoadBalancer --port 80",
              explanation: "Expose the multi-container pod as a LoadBalancer service."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Apply the YAML Manifests",
          instruction: "Apply the YAML manifests for the Ambassador proxy and the multi-container pod.",
          summary: "Apply the YAML manifests for the Ambassador proxy and the multi-container pod.",
          whyNeeded: "To deploy the Ambassador proxy and the multi-container pod to the Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f ambassador.yaml",
              explanation: "Apply the YAML manifest for the Ambassador proxy."
            },
            {
              text: "kubectl apply -f multi-container-pod.yaml",
              explanation: "Apply the YAML manifest for the multi-container pod."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify the Deployment",
          instruction: "Verify the deployment of the Ambassador proxy and the multi-container pod.",
          summary: "Verify the deployment of the Ambassador proxy and the multi-container pod.",
          whyNeeded: "To ensure that the Ambassador proxy and the multi-container pod are deployed correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the list of deployments in the Kubernetes cluster."
            },
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods in the Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-08",
      environment: "kubernetes",
      description: "Run a Multi-container Pod with an Adapter Pattern",
      objective: "Design and deploy a multi-container pod using an adapter pattern in Kubernetes.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster for the lab.",
          whyNeeded: "To deploy and run the multi-container pod.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Deployment YAML File",
          instruction: "Create a deployment YAML file for the multi-container pod.",
          summary: "Create a deployment YAML file for the lab.",
          whyNeeded: "To define the deployment configuration.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "nano deployment.yaml",
              explanation: "Create a new file for the deployment YAML."
            },
            {
              text: "cat deployment.yaml",
              explanation: "View the contents of the deployment YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Define the Adapter Pattern in the Deployment YAML File",
          instruction: "Define the adapter pattern in the deployment YAML file.",
          summary: "Define the adapter pattern in the deployment YAML file.",
          whyNeeded: "To implement the adapter pattern in the deployment.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: apps/v1\\nkinds: Deployment\\nmetadata:\\n  name: adapter-pattern\\nspec:\\n  replicas: 1\\n  selector:\\n    matchLabels:\\n      app: adapter-pattern\\n  template:\\n    metadata:\\n      labels:\\n        app: adapter-pattern\\n    spec:\\n      containers:\\n      - name: adapter\\n        image: my-adapter-image\\n      - name: target\\n        image: my-target-image\" > adapter-pattern.yaml",
              explanation: "Define the adapter pattern in the deployment YAML file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Apply the Deployment YAML File",
          instruction: "Apply the deployment YAML file to the Kubernetes cluster.",
          summary: "Apply the deployment YAML file to the Kubernetes cluster.",
          whyNeeded: "To deploy the multi-container pod to the cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify the Deployment",
          instruction: "Verify the deployment of the multi-container pod.",
          summary: "Verify the deployment of the multi-container pod.",
          whyNeeded: "To ensure the deployment was successful.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "View the list of running pods in the cluster."
            },
            {
              text: "kubectl logs <pod-name>",
              explanation: "View the logs of a specific pod in the cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-09",
      environment: "kubernetes",
      description: "In this lab, you will learn how to use an init container to pre-populate a volume in a Kubernetes deployment.",
      objective: "Use an init container to pre-populate a volume in a Kubernetes deployment.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          whyNeeded: "To create a Kubernetes cluster to deploy the application.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment with an Init Container",
          instruction: "Create a deployment with an init container that pre-populates a volume.",
          summary: "Create a deployment with an init container that pre-populates a volume.",
          whyNeeded: "To demonstrate the use of an init container to pre-populate a volume.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment myapp --image=nginx:latest",
              explanation: "Create a deployment using the nginx image."
            },
            {
              text: "kubectl create configmap myconfig --from-literal=key=value",
              explanation: "Create a configmap to store key-value pairs."
            },
            {
              text: "kubectl apply -f init-container.yaml",
              explanation: "Apply the init container configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Init Container",
          instruction: "Verify that the init container has pre-populated the volume.",
          summary: "Verify that the init container has pre-populated the volume.",
          whyNeeded: "To ensure that the init container has successfully pre-populated the volume.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Get the list of running pods."
            },
            {
              text: "kubectl exec -it myapp-<pod-name> -- ls /mnt/data",
              explanation: "Execute a command inside the pod to verify the volume contents."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-11",
      environment: "kubernetes",
      description: "Create a Job that Completes Successfully in Kubernetes",
      objective: "Create a Job that runs to completion in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster for the Job to run on.",
          whyNeeded: "To deploy the Job to a Kubernetes environment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Job YAML Manifest",
          instruction: "Create a Job YAML manifest that runs a container.",
          summary: "Create a Job YAML manifest to deploy a container.",
          whyNeeded: "To define the Job's configuration.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "nano job.yaml",
              explanation: "Create a new file called job.yaml using nano."
            },
            {
              text: "cat job.yaml",
              explanation: "View the contents of the job.yaml file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Define the Job YAML Manifest",
          instruction: "Define the Job YAML manifest to run a container.",
          summary: "Define the Job's configuration in the YAML manifest.",
          whyNeeded: "To specify the Job's behavior.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "apiVersion: batch/v1\nkind: Job\nmetadata:\n  name: my-job\nspec:\n  template:\n    spec:\n      containers:\n      - name: my-container\n        image: my-image",
              explanation: "Define the Job YAML manifest to run a container."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Apply the Job YAML Manifest",
          instruction: "Apply the Job YAML manifest to the Kubernetes cluster.",
          summary: "Deploy the Job to the Kubernetes cluster.",
          whyNeeded: "To create the Job in the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f job.yaml",
              explanation: "Apply the Job YAML manifest to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify the Job Completes Successfully",
          instruction: "Verify that the Job completes successfully.",
          summary: "Check the Job's status to ensure it completes successfully.",
          whyNeeded: "To confirm the Job's success.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get jobs",
              explanation: "View the status of the Job."
            },
            {
              text: "kubectl logs job/my-job",
              explanation: "View the logs of the Job."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-12",
      environment: "kubernetes",
      description: "Create a Job with Retry on Failure (backoffLimit) in Kubernetes",
      objective: "Design and implement a Job in Kubernetes that retries on failure with a specified backoff limit.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your preferred Kubernetes cluster setup: kubeadm (default), AKS, or EKS.",
          summary: "Set up a Kubernetes cluster for the lab.",
          whyNeeded: "To deploy and test the Job with retry functionality.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a kubeadm cluster with the specified pod network CIDR."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster with one node in the specified resource group."
            },
            {
              text: "aws eks create-cluster --name myEKSCluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster with the specified role ARN."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Job YAML Manifest",
          instruction: "Design a Job YAML manifest that includes a retry policy with a specified backoff limit.",
          summary: "Create a Job YAML manifest for the lab.",
          whyNeeded: "To define the Job's retry behavior.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "nano job.yaml",
              explanation: "Open the Job YAML manifest in the nano editor."
            },
            {
              text: "apiVersion: batch/v1\nkind: Job\nmetadata:\n  name: my-job\nspec:\n  template:\n    spec:\n      containers:\n      - name: my-container\n        image: my-image\n        command: [\"/bin/sh\", \"-c\"]\n        args: [\"sleep 10\"]\n      backoffLimit: 5\n",
              explanation: "Define the Job YAML manifest with a retry policy and backoff limit."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the Job YAML Manifest",
          instruction: "Apply the Job YAML manifest to the Kubernetes cluster.",
          summary: "Deploy the Job to the cluster.",
          whyNeeded: "To create the Job with retry functionality.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f job.yaml",
              explanation: "Apply the Job YAML manifest to the cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Job's Retry Behavior",
          instruction: "Observe the Job's retry behavior and verify that it retries the specified number of times.",
          summary: "Test the Job's retry functionality.",
          whyNeeded: "To ensure the Job retries as expected.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get jobs -o wide",
              explanation: "List the Jobs in the cluster and verify the retry behavior."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-13",
      environment: "kubernetes",
      description: "Create a Parallel Job with completions and parallelism in Kubernetes.",
      objective: "Design and implement a parallel job with completions and parallelism in Kubernetes.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a YAML file for the parallel job",
          instruction: "Create a YAML file named `parallel-job.yaml` with the following content. You can use your preferred text editor or IDE to create the file.",
          summary: "Create a YAML file for the parallel job.",
          whyNeeded: "This YAML file defines the parallel job with completions and parallelism.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: batch/v1\nkind: Job\nmetadata:\n  name: parallel-job\nspec:\n  completions: 5\n  parallelism: 3\n  template:\n    spec:\n      containers:\n      - name: worker\n        image: busybox:latest\n        command: [\"sleep\", \"60\"]\n  backoffLimit: 4\" > parallel-job.yaml",
              explanation: "Create the YAML file with the parallel job definition."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Apply the YAML file to create the parallel job",
          instruction: "Apply the YAML file to create the parallel job using the following command. You can use AKS (Azure Kubernetes Service), EKS (Elastic Kubernetes Service), or standard kubeadm.",
          summary: "Apply the YAML file to create the parallel job.",
          whyNeeded: "This command creates the parallel job with the specified completions and parallelism.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl apply -f parallel-job.yaml",
              explanation: "Apply the YAML file to create the parallel job."
            },
            {
              text: "az aks use-default --output none && kubectl apply -f parallel-job.yaml",
              explanation: "Apply the YAML file to create the parallel job using AKS."
            },
            {
              text: "aws eks --region <region> update-kubeconfig --name <cluster-name> && kubectl apply -f parallel-job.yaml",
              explanation: "Apply the YAML file to create the parallel job using EKS."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Verify the parallel job",
          instruction: "Verify the parallel job using the following command.",
          summary: "Verify the parallel job.",
          whyNeeded: "This command verifies the parallel job with the specified completions and parallelism.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl get jobs",
              explanation: "Verify the parallel job."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-14",
      environment: "kubernetes",
      description: "Create a CronJob that runs every 5 minutes in a Kubernetes cluster.",
      objective: "Design and implement a CronJob that executes a task every 5 minutes.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Choose Your Kubernetes Platform",
          instruction: "Select your preferred Kubernetes platform: kubeadm (default), AKS (Azure Kubernetes Service), or EKS (Elastic Kubernetes Service).",
          summary: "Choose your Kubernetes platform.",
          whyNeeded: "To deploy the CronJob, you need a Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a kubeadm cluster with a pod network CIDR of 10.244.0.0/16."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster with 1 node in the specified resource group."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster with the specified role ARN."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a CronJob YAML Manifest",
          instruction: "Create a YAML file named `cronjob.yaml` with the following content:",
          summary: "Create a CronJob YAML manifest.",
          whyNeeded: "To define the CronJob schedule and task.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "cat > cronjob.yaml <<EOF",
              explanation: "Create a new file named `cronjob.yaml` and start writing to it."
            },
            {
              text: "apiVersion: batch/v1",
              explanation: "Specify the API version for the CronJob."
            },
            {
              text: "kind: CronJob",
              explanation: "Specify the kind of resource as a CronJob."
            },
            {
              text: "metadata:",
              explanation: "Start defining the metadata for the CronJob."
            },
            {
              text: "  name: my-cronjob",
              explanation: "Specify the name of the CronJob."
            },
            {
              text: "spec:",
              explanation: "Start defining the specification for the CronJob."
            },
            {
              text: "  schedule:",
              explanation: "Specify the schedule for the CronJob."
            },
            {
              text: "    - cron: 0 * * * *",
              explanation: "Schedule the CronJob to run every 5 minutes."
            },
            {
              text: "  jobTemplate:",
              explanation: "Specify the job template for the CronJob."
            },
            {
              text: "    spec:",
              explanation: "Start defining the specification for the job."
            },
            {
              text: "      template:",
              explanation: "Start defining the template for the job."
            },
            {
              text: "        spec:",
              explanation: "Start defining the specification for the job template."
            },
            {
              text: "          containers:",
              explanation: "Start defining the containers for the job."
            },
            {
              text: "          - name: my-container",
              explanation: "Specify the name of the container."
            },
            {
              text: "            image: my-image",
              explanation: "Specify the image for the container."
            },
            {
              text: "EOF",
              explanation: "End writing to the file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Apply the CronJob YAML Manifest",
          instruction: "Apply the `cronjob.yaml` manifest to your Kubernetes cluster.",
          summary: "Apply the CronJob YAML manifest.",
          whyNeeded: "To create the CronJob resource in the cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f cronjob.yaml",
              explanation: "Apply the `cronjob.yaml` manifest to the cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-15",
      environment: "kubernetes",
      description: "In this lab, you will learn how to suspend and resume a CronJob in a Kubernetes cluster.",
      objective: "Suspend and resume a CronJob in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a CronJob",
          instruction: "Create a CronJob using the `kubectl create job` command. You can use the following YAML manifest to create a CronJob. Alternatively, you can use the `kubectl run` command with the `--schedule` flag to create a CronJob.",
          summary: "Create a CronJob to run a scheduled task.",
          whyNeeded: "To demonstrate how to suspend and resume a CronJob.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create job my-cronjob --image=ubuntu:latest -- /bin/bash -c 'echo Hello World! > /var/log/cronjob.log'",
              explanation: "Create a CronJob using the `kubectl create job` command."
            },
            {
              text: "kubectl run my-cronjob --image=ubuntu:latest --schedule='*/5 * * * *' -- /bin/bash -c 'echo Hello World! > /var/log/cronjob.log'",
              explanation: "Create a CronJob using the `kubectl run` command with the `--schedule` flag."
            }
          ]
        },
        {
          id: "step-2",
          title: "Suspend the CronJob",
          instruction: "Suspend the CronJob using the `kubectl patch` command. You can also use the `kubectl edit` command to edit the CronJob and set the `suspend` field to `true`.",
          summary: "Suspend the CronJob to prevent it from running.",
          whyNeeded: "To demonstrate how to suspend a CronJob.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl patch job my-cronjob -p '{\spec\:{\suspend\:true}}'",
              explanation: "Suspend the CronJob using the `kubectl patch` command."
            },
            {
              text: "kubectl edit job my-cronjob",
              explanation: "Edit the CronJob and set the `suspend` field to `true`."
            }
          ]
        },
        {
          id: "step-3",
          title: "Resume the CronJob",
          instruction: "Resume the CronJob using the `kubectl patch` command. You can also use the `kubectl edit` command to edit the CronJob and set the `suspend` field to `false`.",
          summary: "Resume the CronJob to allow it to run again.",
          whyNeeded: "To demonstrate how to resume a CronJob.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl patch job my-cronjob -p '{\spec\:{\suspend\:false}}'",
              explanation: "Resume the CronJob using the `kubectl patch` command."
            },
            {
              text: "kubectl edit job my-cronjob",
              explanation: "Edit the CronJob and set the `suspend` field to `false`."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-16",
      environment: "kubernetes",
      description: "Limit CronJob History in Kubernetes",
      objective: "Configure a CronJob to limit its history in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a CronJob",
          instruction: "Create a CronJob that runs every minute using kubeadm, AKS, or EKS.",
          summary: "Create a CronJob to test the successfulJobsHistoryLimit.",
          whyNeeded: "To demonstrate the successfulJobsHistoryLimit configuration.",
          pillarConnection: "Reliability",
          repository: {
            name: "ckad-1-16-cronjob",
            url: "https://github.com/your-username/ckad-1-16-cronjob",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create job --image=busybox:latest -- schedule='*/1 * * * *' test-cronjob",
              explanation: "Create a CronJob that runs every minute."
            }
          ]
        },
        {
          id: "step-2",
          title: "Apply successfulJobsHistoryLimit",
          instruction: "Apply the successfulJobsHistoryLimit configuration to the CronJob.",
          summary: "Configure the successfulJobsHistoryLimit for the CronJob.",
          whyNeeded: "To limit the history of successful jobs.",
          pillarConnection: "Reliability",
          repository: {
            name: "ckad-1-16-cronjob",
            url: "https://github.com/your-username/ckad-1-16-cronjob",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl patch cronjob test-cronjob -p '{\spec\:{\successfulJobsHistoryLimit\: 5}}'",
              explanation: "Apply the successfulJobsHistoryLimit configuration to the CronJob."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify successfulJobsHistoryLimit",
          instruction: "Verify that the successfulJobsHistoryLimit is applied correctly.",
          summary: "Check the successfulJobsHistoryLimit configuration.",
          whyNeeded: "To ensure the successfulJobsHistoryLimit is applied correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "ckad-1-16-cronjob",
            url: "https://github.com/your-username/ckad-1-16-cronjob",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get cronjob test-cronjob -o yaml",
              explanation: "Verify the successfulJobsHistoryLimit configuration."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-18",
      environment: "kubernetes",
      description: "In this lab, you will learn how to share data between containers using the emptyDir volume in Kubernetes.",
      objective: "Understand how to use the emptyDir volume to share data between containers in a Kubernetes pod.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster Using kubeadm",
          instruction: "Choose your preferred method to create a Kubernetes cluster: kubeadm (default), AKS, or EKS.",
          summary: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          whyNeeded: "To have a Kubernetes cluster to deploy our application.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Pod with an emptyDir Volume",
          instruction: "Create a pod with an emptyDir volume to share data between containers.",
          summary: "Create a pod with an emptyDir volume.",
          whyNeeded: "To demonstrate data sharing between containers in a pod.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment emptydir-demo --image=nginx:latest",
              explanation: "Create a deployment for the emptyDir demo."
            },
            {
              text: "kubectl expose deployment emptydir-demo --type=NodePort --port=80",
              explanation: "Expose the deployment as a NodePort service."
            },
            {
              text: "kubectl get deployments,svc,pods -o wide",
              explanation: "Verify the deployment, service, and pod."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Data Sharing Between Containers",
          instruction: "Verify that data is being shared between containers in the pod.",
          summary: "Verify data sharing between containers.",
          whyNeeded: "To ensure that the emptyDir volume is working correctly.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it emptydir-demo-<pod-name> -- ls /mnt",
              explanation: "List the contents of the emptyDir volume."
            },
            {
              text: "kubectl exec -it emptydir-demo-<pod-name> -- echo 'Hello from container 1!' > /mnt/message.txt",
              explanation: "Write a message to the emptyDir volume from container 1."
            },
            {
              text: "kubectl exec -it emptydir-demo-<pod-name> -- cat /mnt/message.txt",
              explanation: "Verify that the message is being shared between containers."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-19",
      environment: "kubernetes",
      description: "Build a Distroless Go App Image from Scratch",
      objective: "Create a Distroless Go App Image using Docker and Kubernetes",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Go Project",
          instruction: "Create a new Go project using the go mod init command. You can use the following command for AKS, EKS, or standard kubeadm setup.",
          summary: "Create a new Go project",
          whyNeeded: "To create a new Go project that we can use to build our Distroless Go App Image.",
          pillarConnection: "Security",
          repository: {
            name: "my-go-project",
            url: "https://github.com/my-go-project",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "go mod init my-go-project",
              explanation: "Initialize a new Go module for our project."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Distroless Go App Image",
          instruction: "Create a new Dockerfile that uses the distroless/static:nonroot image. You can use the following command for AKS, EKS, or standard kubeadm setup.",
          summary: "Create a new Dockerfile",
          whyNeeded: "To create a new Dockerfile that uses the distroless/static:nonroot image.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-dockerfile",
            url: "https://github.com/my-dockerfile",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'FROM distroless/static:nonroot' > Dockerfile",
              explanation: "Create a new Dockerfile that uses the distroless/static:nonroot image."
            },
            {
              text: "echo 'COPY . /app' >> Dockerfile",
              explanation: "Copy the current directory into the Docker image."
            },
            {
              text: "echo 'CMD [\"go\", \"run\", \"main.go\"]' >> Dockerfile",
              explanation: "Set the default command to run the Go program."
            }
          ]
        },
        {
          id: "step-3",
          title: "Build the Docker Image",
          instruction: "Build the Docker image using the Docker build command. You can use the following command for AKS, EKS, or standard kubeadm setup.",
          summary: "Build the Docker image",
          whyNeeded: "To build the Docker image that we can use to create a Kubernetes deployment.",
          pillarConnection: "Cost",
          repository: {
            name: "my-docker-image",
            url: "https://github.com/my-docker-image",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker build -t my-go-app .",
              explanation: "Build the Docker image with the tag my-go-app."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a new Kubernetes deployment using the kubectl create command. You can use the following command for AKS, EKS, or standard kubeadm setup.",
          summary: "Create a new Kubernetes deployment",
          whyNeeded: "To create a new Kubernetes deployment that we can use to run our Go app.",
          pillarConnection: "Security",
          repository: {
            name: "my-kubernetes-deployment",
            url: "https://github.com/my-kubernetes-deployment",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-go-app --image=my-go-app",
              explanation: "Create a new Kubernetes deployment with the image my-go-app."
            }
          ]
        },
        {
          id: "step-5",
          title: "Expose the Deployment as a Service",
          instruction: "Expose the deployment as a service using the kubectl expose command. You can use the following command for AKS, EKS, or standard kubeadm setup.",
          summary: "Expose the deployment as a service",
          whyNeeded: "To expose the deployment as a service that we can access from outside the cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-kubernetes-service",
            url: "https://github.com/my-kubernetes-service",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment my-go-app --type=LoadBalancer --port=80",
              explanation: "Expose the deployment as a service with a load balancer and port 80."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-20",
      environment: "kubernetes",
      description: "Build and Tag Multiple Image Versions (semver) in Kubernetes",
      objective: "Create a Docker image with multiple versions and tag them using semantic versioning",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Dockerfile with multiple versions",
          instruction: "Create a Dockerfile with multiple versions using the `ARG` directive and the `FROM` instruction",
          summary: "Create a Dockerfile with multiple versions",
          whyNeeded: "To create multiple versions of the same image",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work"
          },
          commands: [
            {
              text: "echo 'FROM python:3.9' > Dockerfile",
              explanation: "Create a new file called Dockerfile with the FROM instruction"
            },
            {
              text: "echo 'ARG VERSION' >> Dockerfile",
              explanation: "Add the ARG directive to the Dockerfile"
            },
            {
              text: "echo 'FROM python:3.9' >> Dockerfile",
              explanation: "Add another FROM instruction to the Dockerfile"
            }
          ]
        },
        {
          id: "step-2",
          title: "Build the Docker image with multiple versions",
          instruction: "Build the Docker image with multiple versions using the `docker build` command",
          summary: "Build the Docker image with multiple versions",
          whyNeeded: "To create multiple versions of the same image",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work"
          },
          commands: [
            {
              text: "docker build -t my-image:latest -t my-image:1.0.0 -t my-image:1.0.1 .",
              explanation: "Build the Docker image with multiple versions"
            }
          ]
        },
        {
          id: "step-3",
          title: "Tag the Docker image with semantic versioning",
          instruction: "Tag the Docker image with semantic versioning using the `docker tag` command",
          summary: "Tag the Docker image with semantic versioning",
          whyNeeded: "To use semantic versioning for the Docker image",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work"
          },
          commands: [
            {
              text: "docker tag my-image:latest my-image:1.0.0",
              explanation: "Tag the Docker image with semantic versioning"
            },
            {
              text: "docker tag my-image:latest my-image:1.0.1",
              explanation: "Tag the Docker image with semantic versioning"
            }
          ]
        },
        {
          id: "step-4",
          title: "Push the Docker image to a registry",
          instruction: "Push the Docker image to a registry using the `docker push` command",
          summary: "Push the Docker image to a registry",
          whyNeeded: "To store the Docker image in a registry",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work"
          },
          commands: [
            {
              text: "docker tag my-image:latest my-registry-url/my-image:latest",
              explanation: "Tag the Docker image with the registry URL"
            },
            {
              text: "docker push my-registry-url/my-image:latest",
              explanation: "Push the Docker image to the registry"
            }
          ]
        },
        {
          id: "step-5",
          title: "Create a Kubernetes deployment with multiple versions",
          instruction: "Create a Kubernetes deployment with multiple versions using the `kubectl apply` command",
          summary: "Create a Kubernetes deployment with multiple versions",
          whyNeeded: "To create multiple versions of the same deployment",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work"
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration"
            }
          ]
        },
        {
          id: "step-6",
          title: "Verify the deployment with multiple versions",
          instruction: "Verify the deployment with multiple versions using the `kubectl get` command",
          summary: "Verify the deployment with multiple versions",
          whyNeeded: "To verify the deployment with multiple versions",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work"
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the list of deployments"
            },
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods"
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-21",
      environment: "kubernetes",
      description: "Configure a Pod with hostPath Volume (read-only) in Kubernetes.",
      objective: "Create a Pod with a hostPath volume mounted in read-only mode.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Pod with hostPath Volume (read-only)",
          instruction: "Create a Pod with a hostPath volume mounted in read-only mode using kubeadm, AKS, or EKS.",
          summary: "Create a Pod with a hostPath volume.",
          whyNeeded: "To demonstrate the use of hostPath volumes in Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-1-21",
            url: "https://github.com/your-username/ckad-1-21",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment hostpath-pod --image=nginx:latest",
              explanation: "Create a deployment named hostpath-pod using the nginx:latest image."
            },
            {
              text: "kubectl expose deployment hostpath-pod --type=NodePort --port=80",
              explanation: "Expose the deployment as a NodePort service on port 80."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a hostPath Volume",
          instruction: "Create a hostPath volume using kubeadm, AKS, or EKS.",
          summary: "Create a hostPath volume.",
          whyNeeded: "To demonstrate the use of hostPath volumes in Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-1-21",
            url: "https://github.com/your-username/ckad-1-21",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create persistentvolume hostpath-volume --capacity=1Gi --access-modes=ReadWriteOnce --local-path=/mnt/data",
              explanation: "Create a persistent volume named hostpath-volume with a capacity of 1Gi and a local path of /mnt/data."
            },
            {
              text: "kubectl patch deployment hostpath-pod -p '{\spec\:{\template\:{\spec\:{\volumes\:[{\name\:\"hostpath-volume\",\hostPath\:{\path\:\"/mnt/data\"}}]}}}}'",
              explanation: "Patch the deployment to include the hostPath volume."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the hostPath Volume",
          instruction: "Verify that the hostPath volume is mounted in read-only mode.",
          summary: "Verify the hostPath volume.",
          whyNeeded: "To ensure that the hostPath volume is mounted correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-1-21",
            url: "https://github.com/your-username/ckad-1-21",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it hostpath-pod -- ls /mnt/data",
              explanation: "Execute a command inside the Pod to verify that the hostPath volume is mounted."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-22",
      environment: "kubernetes",
      description: "Implement a Sidecar That Rotates Logs to stdout",
      objective: "Configure a Kubernetes Deployment with a sidecar that rotates logs to stdout.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform: kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster using your preferred method.",
          whyNeeded: "To deploy the sidecar application.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init",
              explanation: "Initialize a kubeadm cluster."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment YAML",
          instruction: "Create a Deployment YAML file with a sidecar that rotates logs to stdout.",
          summary: "Configure the sidecar to rotate logs to stdout.",
          whyNeeded: "To implement the sidecar functionality.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a Deployment with the nginx image."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the Deployment was created."
            }
          ]
        },
        {
          id: "step-3",
          title: "Add a Sidecar to the Deployment",
          instruction: "Add a sidecar to the Deployment YAML to rotate logs to stdout.",
          summary: "Configure the sidecar to rotate logs to stdout.",
          whyNeeded: "To implement the sidecar functionality.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit deployment my-deployment",
              explanation: "Edit the Deployment YAML."
            },
            {
              text: "echo \"> kind: Pod \\n metadata: \\n   name: my-pod \\n spec: \\n   containers: \\n   - name: my-container \\n     image: nginx:latest \\n     volumeMounts: \\n     - name: logs \\n       mountPath: /logs \\n   volumes: \\n   - name: logs \\n     emptyDir: {} \\n\" | kubectl apply -f -",
              explanation: "Apply the sidecar configuration."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Sidecar Functionality",
          instruction: "Verify the sidecar is rotating logs to stdout.",
          summary: "Verify the sidecar functionality.",
          whyNeeded: "To ensure the sidecar is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl logs my-pod",
              explanation: "Verify the logs are being rotated."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-23",
      environment: "kubernetes",
      description: "This lab demonstrates how to use projected volume to combine SA token and ConfigMap in a Kubernetes cluster.",
      objective: "Create a Kubernetes cluster and use projected volume to combine SA token and ConfigMap.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          whyNeeded: "To create a Kubernetes cluster for testing.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKS_cluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKS_cluster",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Service Account",
          instruction: "Create a Service Account in your Kubernetes cluster.",
          summary: "Create a Service Account in your Kubernetes cluster.",
          whyNeeded: "To create a Service Account for projected volume.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create sa my-sa",
              explanation: "Create a Service Account using kubectl."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a ConfigMap",
          instruction: "Create a ConfigMap in your Kubernetes cluster.",
          summary: "Create a ConfigMap in your Kubernetes cluster.",
          whyNeeded: "To create a ConfigMap for projected volume.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create configmap my-configmap --from-literal=key=value",
              explanation: "Create a ConfigMap using kubectl."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Projected Volume",
          instruction: "Create a projected volume in your Kubernetes cluster.",
          summary: "Create a projected volume in your Kubernetes cluster.",
          whyNeeded: "To create a projected volume for combining SA token and ConfigMap.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create persistentvolumeclaim my-pvc --claim-size 1Gi",
              explanation: "Create a Persistent Volume Claim using kubectl."
            },
            {
              text: "kubectl create projectedvolume my-pv --source sa=my-sa,configmap=my-configmap",
              explanation: "Create a projected volume using kubectl."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Projected Volume",
          instruction: "Verify the projected volume in your Kubernetes cluster.",
          summary: "Verify the projected volume in your Kubernetes cluster.",
          whyNeeded: "To verify the projected volume for combining SA token and ConfigMap.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get projectedvolume my-pv",
              explanation: "Get the projected volume using kubectl."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-24",
      environment: "kubernetes",
      description: "This lab focuses on setting ENTRYPOINT and CMD override in a pod spec.",
      objective: "Understand how to configure ENTRYPOINT and CMD in a pod spec.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Pod Spec with ENTRYPOINT and CMD",
          instruction: "Create a pod spec with ENTRYPOINT and CMD override using kubeadm, AKS, or EKS.",
          summary: "Configure ENTRYPOINT and CMD in a pod spec.",
          whyNeeded: "ENTRYPOINT and CMD are used to specify the default command and arguments for a container.",
          pillarConnection: "Security",
          repository: {
            name: "ckad-1-24",
            url: "https://github.com/your-username/ckad-1-24",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment with the nginx image."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment was created successfully."
            },
            {
              text: "kubectl edit deployment my-deployment",
              explanation: "Edit the deployment to add ENTRYPOINT and CMD."
            },
            {
              text: "spec:\n  containers:\n  - name: my-container\n    image: nginx:latest\n    command: [\"/bin/sh\"]\n    args: [\"-c\", \"echo Hello World!\"]",
              explanation: "Add ENTRYPOINT and CMD to the deployment spec."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the updated deployment spec."
            }
          ]
        },
        {
          id: "step-2",
          title: "Verify ENTRYPOINT and CMD",
          instruction: "Verify that ENTRYPOINT and CMD are working as expected.",
          summary: "Verify the output of the container.",
          whyNeeded: "Verify that the ENTRYPOINT and CMD are working as expected.",
          pillarConnection: "Reliability",
          repository: {
            name: "ckad-1-24",
            url: "https://github.com/your-username/ckad-1-24",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods."
            },
            {
              text: "kubectl logs my-deployment-<pod-name>",
              explanation: "Get the logs of the container."
            },
            {
              text: "echo Hello World!",
              explanation: "Verify the output of the container."
            }
          ]
        },
        {
          id: "step-3",
          title: "Override ENTRYPOINT and CMD",
          instruction: "Override ENTRYPOINT and CMD using kubeadm, AKS, or EKS.",
          summary: "Override ENTRYPOINT and CMD in a pod spec.",
          whyNeeded: "Override ENTRYPOINT and CMD to change the default command and arguments.",
          pillarConnection: "Security",
          repository: {
            name: "ckad-1-24",
            url: "https://github.com/your-username/ckad-1-24",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit deployment my-deployment",
              explanation: "Edit the deployment to override ENTRYPOINT and CMD."
            },
            {
              text: "spec:\n  containers:\n  - name: my-container\n    image: nginx:latest\n    command: [\"/bin/sh\"]\n    args: [\"-c\", \"echo Hello World!\"]\n    lifecycle:\n      postStart:\n        exec:\n          command: [\"/bin/sh\", \"-c\", \"echo PostStart Hook!\"]",
              explanation: "Override ENTRYPOINT and CMD in the deployment spec."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the updated deployment spec."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-25",
      environment: "kubernetes",
      description: "In this lab, you will learn how to debug a failing Docker build due to a bad layer cache.",
      objective: "Identify and resolve issues with Docker layer caching to ensure successful builds.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Inspect Docker Build Logs",
          instruction: "Use the `docker build` command with the `-t` flag to specify a tag for the image and the `-f` flag to specify the Dockerfile.",
          summary: "Inspect Docker build logs to identify issues with layer caching.",
          whyNeeded: "To understand why the Docker build is failing.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker build -t my-image -f Dockerfile .",
              explanation: "Build the Docker image with the specified tag and Dockerfile."
            },
            {
              text: "docker build -t my-image -f Dockerfile . --no-cache",
              explanation: "Build the Docker image with the specified tag, Dockerfile, and disable layer caching."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Check Docker Layer Cache",
          instruction: "Use the `docker system df` command to check the size of the Docker layer cache.",
          summary: "Check the size of the Docker layer cache to identify potential issues.",
          whyNeeded: "To understand the size of the Docker layer cache.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker system df",
              explanation: "Check the size of the Docker layer cache."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Clear Docker Layer Cache",
          instruction: "Use the `docker system prune` command to clear the Docker layer cache.",
          summary: "Clear the Docker layer cache to resolve issues with layer caching.",
          whyNeeded: "To resolve issues with layer caching.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker system prune -af",
              explanation: "Clear the Docker layer cache and all unused resources."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Rebuild Docker Image",
          instruction: "Use the `docker build` command with the `-t` flag to specify a tag for the image and the `-f` flag to specify the Dockerfile.",
          summary: "Rebuild the Docker image to ensure successful builds.",
          whyNeeded: "To ensure successful builds.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker build -t my-image -f Dockerfile .",
              explanation: "Build the Docker image with the specified tag and Dockerfile."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify Docker Image (AKS/EKS/kubeadm)",
          instruction: "Use the `docker images` command to verify the Docker image.",
          summary: "Verify the Docker image to ensure successful builds.",
          whyNeeded: "To verify the Docker image.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker images",
              explanation: "Verify the Docker image."
            },
            {
              text: "az aks show --resource-group my-resource-group --name my-aks-cluster --query nodeCount",
              explanation: "Verify the AKS cluster node count."
            },
            {
              text: "aws eks describe-cluster --name my-eks-cluster --query cluster.status",
              explanation: "Verify the EKS cluster status."
            },
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize the kubeadm cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-26",
      environment: "kubernetes",
      description: "Configure a Pod to Use a Private Registry Secret",
      objective: "Create a Pod that uses a private Docker registry secret for image pull.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Secret for Private Registry Credentials",
          instruction: "Create a secret for your private registry credentials using the `kubectl create secret` command. You can use the following command for kubeadm, AKS, or EKS.",
          summary: "Create a secret for private registry credentials.",
          whyNeeded: "To authenticate with the private registry and pull images.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create secret docker-registry my-private-registry-secret --docker-server=<registry-url> --docker-username=<username> --docker-password=<password> --docker-email=<email>",
              explanation: "Replace <registry-url>, <username>, <password>, and <email> with your private registry credentials."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment Manifest",
          instruction: "Create a deployment manifest that uses the private registry secret for image pull. You can use the following command for kubeadm, AKS, or EKS.",
          summary: "Create a deployment manifest.",
          whyNeeded: "To define the deployment configuration.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=<image-name> --secret=my-private-registry-secret",
              explanation: "Replace <image-name> with the name of the image you want to deploy."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the Deployment Manifest",
          instruction: "Apply the deployment manifest to create the deployment. You can use the following command for kubeadm, AKS, or EKS.",
          summary: "Apply the deployment manifest.",
          whyNeeded: "To create the deployment.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Replace deployment.yaml with the name of your deployment manifest file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Deployment",
          instruction: "Verify that the deployment is successful by checking the deployment status. You can use the following command for kubeadm, AKS, or EKS.",
          summary: "Verify the deployment.",
          whyNeeded: "To ensure the deployment is successful.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Check the deployment status."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-27",
      environment: "kubernetes",
      description: "In this lab, you will learn how to use ephemeral containers for live debugging in a Kubernetes environment.",
      objective: "Configure a Kubernetes cluster to use ephemeral containers for live debugging.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster with kubeadm",
          instruction: "Create a Kubernetes cluster using kubeadm on your preferred platform (kubeadm, AKS, or EKS).",
          summary: "Create a Kubernetes cluster with kubeadm.",
          whyNeeded: "To have a Kubernetes cluster set up for the lab.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm with a pod network CIDR of 10.244.0.0/16."
            },
            {
              text: "kubectl get nodes",
              explanation: "Verify the nodes in the cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy a Pod with an Ephemeral Container",
          instruction: "Deploy a pod with an ephemeral container using the following YAML manifest.",
          summary: "Deploy a pod with an ephemeral container.",
          whyNeeded: "To demonstrate the use of ephemeral containers for live debugging.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/kubernetes/master/examples/ephemeral-container/ephemeral-container.yaml",
              explanation: "Apply the YAML manifest to deploy a pod with an ephemeral container."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the pod with the ephemeral container."
            }
          ]
        },
        {
          id: "step-3",
          title: "Debug the Ephemeral Container",
          instruction: "Debug the ephemeral container using the Kubernetes debug tool.",
          summary: "Debug the ephemeral container.",
          whyNeeded: "To demonstrate the use of ephemeral containers for live debugging.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl debug -it <pod-name> --image=ubuntu:latest",
              explanation: "Debug the ephemeral container using the Kubernetes debug tool."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the pod with the ephemeral container."
            }
          ]
        },
        {
          id: "step-4",
          title: "Clean Up the Cluster",
          instruction: "Clean up the Kubernetes cluster by deleting the pod and the ephemeral container.",
          summary: "Clean up the cluster.",
          whyNeeded: "To prevent unnecessary resource usage.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl delete pod <pod-name>",
              explanation: "Delete the pod with the ephemeral container."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the deletion of the pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-29",
      environment: "kubernetes",
      description: "Create a CronJob with a startingDeadlineSeconds Guard in Kubernetes.",
      objective: "Configure a CronJob with a startingDeadlineSeconds guard to ensure timely execution.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Namespace for the CronJob",
          instruction: "Create a new namespace for the CronJob using the following command. You can also use AKS or EKS if you prefer.",
          summary: "Create a new namespace for the CronJob.",
          whyNeeded: "To isolate the CronJob from other resources in the cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace my-namespace",
              explanation: "Create a new namespace called my-namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a CronJob YAML Manifest",
          instruction: "Create a CronJob YAML manifest using the following command. You can also use AKS or EKS if you prefer.",
          summary: "Create a CronJob YAML manifest.",
          whyNeeded: "To define the CronJob configuration.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-cronjob --image=busybox --dry-run=client -o yaml > my-cronjob.yaml",
              explanation: "Create a new deployment called my-cronjob using the busybox image and save it to a file called my-cronjob.yaml."
            }
          ]
        },
        {
          id: "step-3",
          title: "Add a Starting Deadline to the CronJob",
          instruction: "Add a starting deadline to the CronJob using the following command. You can also use AKS or EKS if you prefer.",
          summary: "Add a starting deadline to the CronJob.",
          whyNeeded: "To ensure the CronJob starts within a specified time frame.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'apiVersion: batch/v1\\nkind: CronJob\\nmetadata:\\n  name: my-cronjob\\nspec:\\n  schedule: 0 0 * * *\\n  startingDeadlineSeconds: 300\\n  jobTemplate:\\n    spec:\\n      template:\\n        spec:\\n          containers:\\n          - name: my-cronjob\\n            image: busybox\\n            command: [\"/bin/sh\", \"-c\", \"echo Hello World!\"]\\n' > my-cronjob.yaml",
              explanation: "Add a starting deadline of 300 seconds to the CronJob and save it to a file called my-cronjob.yaml."
            }
          ]
        },
        {
          id: "step-4",
          title: "Apply the CronJob YAML Manifest",
          instruction: "Apply the CronJob YAML manifest using the following command. You can also use AKS or EKS if you prefer.",
          summary: "Apply the CronJob YAML manifest.",
          whyNeeded: "To create the CronJob resource.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f my-cronjob.yaml",
              explanation: "Apply the CronJob YAML manifest to create the CronJob resource."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the CronJob",
          instruction: "Verify the CronJob using the following command. You can also use AKS or EKS if you prefer.",
          summary: "Verify the CronJob.",
          whyNeeded: "To ensure the CronJob is created correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get cronjobs",
              explanation: "Verify the CronJob resource is created correctly."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-30",
      environment: "kubernetes",
      description: "Build a Helm-packaged Application Image Pipeline",
      objective: "Create a Helm chart and deploy it to a Kubernetes cluster using a CI/CD pipeline.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Helm and Create a New Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform (kubeadm, AKS, or EKS) and follow the instructions.",
          summary: "Install Helm and create a new Kubernetes cluster.",
          whyNeeded: "To deploy a Helm chart to a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "curl https://raw.githubusercontent.com/helm/helm/master/scripts/get-helm-3 | bash",
              explanation: "Install Helm using the official script."
            },
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a new Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create a new AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCLuster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKSCLuster-ServiceRole",
              explanation: "Create a new EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Helm Chart",
          instruction: "Create a new directory for your Helm chart and initialize it with the helm create command.",
          summary: "Create a new Helm chart.",
          whyNeeded: "To package your application as a Helm chart.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm create my-chart",
              explanation: "Initialize a new Helm chart using the helm create command."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a CI/CD Pipeline",
          instruction: "Choose your CI/CD tool (Jenkins, GitLab CI/CD, or CircleCI) and follow the instructions.",
          summary: "Create a CI/CD pipeline.",
          whyNeeded: "To automate the build, test, and deployment of your Helm chart.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "git add . && git commit -m 'Initial commit'",
              explanation: "Stage and commit your changes to the Git repository."
            },
            {
              text: "git push origin main",
              explanation: "Push your changes to the remote Git repository."
            }
          ]
        },
        {
          id: "step-4",
          title: "Deploy the Helm Chart",
          instruction: "Use the helm install command to deploy your Helm chart to the Kubernetes cluster.",
          summary: "Deploy the Helm chart.",
          whyNeeded: "To deploy your application to the Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install my-chart",
              explanation: "Deploy the Helm chart to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Deployment",
          instruction: "Use the kubectl get command to verify that the deployment was successful.",
          summary: "Verify the deployment.",
          whyNeeded: "To ensure that the deployment was successful.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Verify that the deployment was successful."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-31",
      environment: "kubernetes",
      description: "Use kubectl debug to Attach an Ephemeral Debug Container",
      objective: "Attach an ephemeral debug container to a running pod using kubectl debug",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Pod with a Problem",
          instruction: "Create a pod with a problem that you want to debug. For this example, we will create a pod that crashes after 10 seconds.",
          summary: "Create a pod that crashes after 10 seconds.",
          whyNeeded: "To demonstrate the need for debugging.",
          pillarConnection: "Reliability",
          repository: {
            name: "ckad-1-31-repo",
            url: "https://github.com/your-username/ckad-1-31-repo",
            explanation: "Clone this repository to run the lab locally or push your work to GitHub."
          },
          commands: [
            {
              text: "kubectl run --image=busybox --restart=Never debug-pod -- /bin/sh -c \"sleep 10; echo 'Crash!'\"",
              explanation: "Create a pod named debug-pod with the busybox image that crashes after 10 seconds."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Attach an Ephemeral Debug Container",
          instruction: "Use kubectl debug to attach an ephemeral debug container to the debug-pod.",
          summary: "Attach an ephemeral debug container to the debug-pod.",
          whyNeeded: "To debug the pod without affecting its original behavior.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl debug -it debug-pod --image=ubuntu:latest",
              explanation: "Attach an ephemeral debug container to the debug-pod using the ubuntu:latest image."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Inspect the Pod and Debug Container",
          instruction: "Inspect the pod and debug container to understand the problem and debug it.",
          summary: "Inspect the pod and debug container.",
          whyNeeded: "To understand the problem and debug it.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl exec -it debug-pod -- /bin/bash",
              explanation: "Get a shell into the debug-pod to inspect its contents."
            },
            {
              text: "kubectl exec -it debug-pod -c debug -- /bin/bash",
              explanation: "Get a shell into the debug container to inspect its contents."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Verify the Debug Container",
          instruction: "Verify that the debug container is attached to the pod and is not affecting its original behavior.",
          summary: "Verify the debug container.",
          whyNeeded: "To ensure that the debug container is not affecting the original behavior of the pod.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get pods -o wide",
              explanation: "Get a list of all pods, including the debug-pod and its debug container."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-32",
      environment: "kubernetes",
      description: "Implement Pod Lifecycle Hooks (postStart / preStop) in Kubernetes",
      objective: "Understand and implement Pod Lifecycle Hooks (postStart / preStop) in a Kubernetes cluster",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster with Pod Lifecycle Hooks",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS, and configure it to support Pod Lifecycle Hooks.",
          summary: "Create a Kubernetes cluster with Pod Lifecycle Hooks",
          whyNeeded: "Pod Lifecycle Hooks allow you to execute custom code during specific events in a pod's lifecycle, such as when a pod starts or stops.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm and configure the pod network CIDR."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster with one node."
            },
            {
              text: "aws eks create-cluster --name myEKS Cluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster with the specified role ARN."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment with a PostStart Hook",
          instruction: "Create a deployment with a postStart hook that executes a custom command when the pod starts.",
          summary: "Create a deployment with a postStart hook",
          whyNeeded: "PostStart hooks allow you to execute custom code when a pod starts, which can be useful for tasks such as setting up network connections or configuring the pod's environment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment with the nginx:latest image."
            },
            {
              text: "kubectl patch deployment my-deployment --type='json' -p '[{\op\:\"add\",\path\:\"/spec/template/spec/initContainers/0/command\",\value\:[\"/bin/sh\",\"-c\",\"echo Hello World!\"]}]'",
              explanation: "Add a postStart hook to the deployment that executes the command /bin/sh -c echo Hello World!."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Deployment with a PreStop Hook",
          instruction: "Create a deployment with a preStop hook that executes a custom command when the pod is stopped.",
          summary: "Create a deployment with a preStop hook",
          whyNeeded: "PreStop hooks allow you to execute custom code when a pod is stopped, which can be useful for tasks such as cleaning up resources or shutting down services.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment with the nginx:latest image."
            },
            {
              text: "kubectl patch deployment my-deployment --type='json' -p '[{\op\:\"add\",\path\:\"/spec/template/spec/containers/0/lifecycle\",\value\:[{\name\:\"preStop\",\exec\:{\command\:[\"/bin/sh\",\"-c\",\"echo Goodbye World!\"]}}]}]'",
              explanation: "Add a preStop hook to the deployment that executes the command /bin/sh -c echo Goodbye World!."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-33",
      environment: "kubernetes",
      description: "Run a Task with a Completion Indexed Job in Kubernetes",
      objective: "Create a job with a completion indexed task in Kubernetes and verify its execution.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Job with a Completion Indexed Task",
          instruction: "Create a job with a completion indexed task using kubeadm, AKS, or EKS.",
          summary: "Create a job with a completion indexed task.",
          whyNeeded: "To understand how completion indexed jobs work in Kubernetes.",
          pillarConnection: "Security",
          repository: {
            name: "completion-indexed-job",
            url: "https://github.com/kubernetes/job-examples",
            explanation: "Clone this repository to run the example job."
          },
          commands: [
            {
              text: "kubectl create job completion-indexed-job --image=nginx:latest -- --rm --image=nginx:latest",
              explanation: "Create a job with a completion indexed task using the nginx image."
            },
            {
              text: "kubectl get jobs -o wide",
              explanation: "Verify the job has been created."
            }
          ]
        },
        {
          id: "step-2",
          title: "Verify Job Execution",
          instruction: "Verify the job execution using kubeadm, AKS, or EKS.",
          summary: "Verify job execution.",
          whyNeeded: "To understand how completion indexed jobs work in Kubernetes.",
          pillarConnection: "Reliability",
          repository: {
            name: "completion-indexed-job",
            url: "https://github.com/kubernetes/job-examples",
            explanation: "Clone this repository to run the example job."
          },
          commands: [
            {
              text: "kubectl get pods -o wide",
              explanation: "Verify the pods created by the job."
            },
            {
              text: "kubectl logs completion-indexed-job-<pod-name>",
              explanation: "Verify the logs of the job."
            }
          ]
        },
        {
          id: "step-3",
          title: "Delete Job",
          instruction: "Delete the job using kubeadm, AKS, or EKS.",
          summary: "Delete the job.",
          whyNeeded: "To clean up resources.",
          pillarConnection: "Cost",
          repository: {
            name: "completion-indexed-job",
            url: "https://github.com/kubernetes/job-examples",
            explanation: "Clone this repository to run the example job."
          },
          commands: [
            {
              text: "kubectl delete job completion-indexed-job",
              explanation: "Delete the job."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-34",
      environment: "kubernetes",
      description: "This lab will guide you through scanning a container image with Trivy.",
      objective: "Scan a container image with Trivy to identify vulnerabilities.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Trivy",
          instruction: "Choose your Kubernetes platform and install Trivy accordingly.",
          summary: "Install Trivy on your Kubernetes platform.",
          whyNeeded: "Trivy is a lightweight, fast, and precise vulnerability scanner for containers.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo curl -sfL https://raw.githubusercontent.com/aquasecurity/trivy/main/contrib/install.sh | sh -s -- -b /usr/local/bin --version 0.27.0",
              explanation: "Install Trivy on Linux using the official installation script."
            },
            {
              text: "brew install trivy",
              explanation: "Install Trivy on macOS using Homebrew."
            },
            {
              text: "choco install trivy",
              explanation: "Install Trivy on Windows using Chocolatey."
            }
          ]
        },
        {
          id: "step-2",
          title: "Pull the Container Image",
          instruction: "Pull the container image you want to scan.",
          summary: "Pull the container image.",
          whyNeeded: "Trivy requires a container image to scan.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker pull <image-name>",
              explanation: "Pull the container image using Docker."
            }
          ]
        },
        {
          id: "step-3",
          title: "Scan the Container Image",
          instruction: "Scan the container image using Trivy.",
          summary: "Scan the container image.",
          whyNeeded: "Trivy will identify vulnerabilities in the container image.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "trivy image --severity HIGH,CRITICAL <image-name>",
              explanation: "Scan the container image and display only high and critical vulnerabilities."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-35",
      environment: "kubernetes",
      description: "Optimize a Node.js App Dockerfile with .dockerignore",
      objective: "Optimize a Node.js App Dockerfile with .dockerignore to improve build speed and reduce image size.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a New Node.js Project",
          instruction: "Create a new Node.js project using the express-generator package.",
          summary: "Create a new Node.js project using the express-generator package.",
          whyNeeded: "To create a new Node.js project with a basic directory structure.",
          pillarConnection: "Security",
          repository: {
            name: "nodejs-app",
            url: "https://github.com/my-lab-repo/nodejs-app",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "npm init express",
              explanation: "Create a new Node.js project using the express-generator package."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Dockerfile",
          instruction: "Create a Dockerfile to build a Node.js image.",
          summary: "Create a Dockerfile to build a Node.js image.",
          whyNeeded: "To create a Docker image for the Node.js application.",
          pillarConnection: "Reliability",
          repository: {
            name: "nodejs-app",
            url: "https://github.com/my-lab-repo/nodejs-app",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "touch Dockerfile",
              explanation: "Create a new Dockerfile."
            },
            {
              text: "echo \"FROM node:14-alpine\nCOPY package*.json ./\nRUN npm install\nCOPY . ./\nRUN npm run build\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]\" >> Dockerfile",
              explanation: "Add the Dockerfile content to build a Node.js image."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a .dockerignore File",
          instruction: "Create a .dockerignore file to exclude unnecessary files from the Docker build context.",
          summary: "Create a .dockerignore file to exclude unnecessary files from the Docker build context.",
          whyNeeded: "To exclude unnecessary files from the Docker build context and improve build speed.",
          pillarConnection: "Cost",
          repository: {
            name: "nodejs-app",
            url: "https://github.com/my-lab-repo/nodejs-app",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "touch .dockerignore",
              explanation: "Create a new .dockerignore file."
            },
            {
              text: "echo \"node_modules/\npackage-lock.json\" >> .dockerignore",
              explanation: "Add the .dockerignore content to exclude unnecessary files."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Build and Push the Docker Image",
          instruction: "Build and push the Docker image to a container registry.",
          summary: "Build and push the Docker image to a container registry.",
          whyNeeded: "To build and push the Docker image to a container registry.",
          pillarConnection: "Security",
          repository: {
            name: "nodejs-app",
            url: "https://github.com/my-lab-repo/nodejs-app",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "docker build -t my-nodejs-app .",
              explanation: "Build the Docker image."
            },
            {
              text: "docker tag my-nodejs-app:latest <your-docker-username>/my-nodejs-app:latest",
              explanation: "Tag the Docker image with your Docker username."
            },
            {
              text: "docker push <your-docker-username>/my-nodejs-app:latest",
              explanation: "Push the Docker image to a container registry."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Deploy to Kubernetes (Optional)",
          instruction: "Deploy the Docker image to a Kubernetes cluster using kubectl.",
          summary: "Deploy the Docker image to a Kubernetes cluster using kubectl.",
          whyNeeded: "To deploy the Docker image to a Kubernetes cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "nodejs-app",
            url: "https://github.com/my-lab-repo/nodejs-app",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-nodejs-app --image=<your-docker-username>/my-nodejs-app:latest",
              explanation: "Create a new Kubernetes deployment."
            },
            {
              text: "kubectl expose deployment my-nodejs-app --type=NodePort --port=3000",
              explanation: "Expose the Kubernetes deployment as a NodePort service."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-36",
      environment: "kubernetes",
      description: "In this lab, you will learn how to mount a secret as a file vs environment variable in a Kubernetes deployment.",
      objective: "Understand the difference between mounting a secret as a file and as an environment variable in a Kubernetes deployment.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Secret",
          instruction: "Create a secret using the kubeadm command. Alternatively, you can use AKS or EKS to create the secret.",
          summary: "Create a secret to store sensitive information.",
          whyNeeded: "To store sensitive information such as database credentials or API keys.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --apiserver-advertise-address=<your-ip>",
              explanation: "Initialize the Kubernetes cluster."
            },
            {
              text: "kubectl create secret generic my-secret --from-literal=key1=value1 --from-literal=key2=value2",
              explanation: "Create a secret named my-secret with key-value pairs."
            }
          ]
        },
        {
          id: "step-2",
          title: "Mount the Secret as a File",
          instruction: "Mount the secret as a file using the kubeadm command. Alternatively, you can use AKS or EKS to mount the secret.",
          summary: "Mount the secret as a file to make it accessible to the application.",
          whyNeeded: "To make the secret accessible to the application without exposing it as an environment variable.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-app --image=<your-image> --dry-run=client",
              explanation: "Create a deployment for the application."
            },
            {
              text: "kubectl patch deployment my-app -p '{\spec\:{\template\:{\spec\:{\volumes\:[{\name\:\"my-secret\",\secret\:{\secretName\:\"my-secret\"}}]}}}}'",
              explanation: "Mount the secret as a file in the deployment."
            }
          ]
        },
        {
          id: "step-3",
          title: "Mount the Secret as an Environment Variable",
          instruction: "Mount the secret as an environment variable using the kubeadm command. Alternatively, you can use AKS or EKS to mount the secret.",
          summary: "Mount the secret as an environment variable to make it accessible to the application.",
          whyNeeded: "To make the secret accessible to the application without exposing it as a file.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-app --image=<your-image> --dry-run=client",
              explanation: "Create a deployment for the application."
            },
            {
              text: "kubectl patch deployment my-app -p '{\spec\:{\template\:{\spec\:{\containers\:[{\name\:\"my-app\",\env\:[{\name\:\"KEY1\",\value\:\"$(secret my-secret key1)\"},{\name\:\"KEY2\",\value\:\"$(secret my-secret key2)\"}]}}]}}'",
              explanation: "Mount the secret as an environment variable in the deployment."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Secret",
          instruction: "Verify that the secret is accessible to the application.",
          summary: "Verify that the secret is accessible to the application.",
          whyNeeded: "To ensure that the secret is correctly mounted and accessible to the application.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it <pod-name> -- cat /etc/secrets/my-secret",
              explanation: "Verify that the secret is accessible to the application."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-38",
      environment: "kubernetes",
      description: "Automate Image Build with a GitHub Actions Pipeline",
      objective: "Configure a GitHub Actions pipeline to automate image build and deployment to a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Kubernetes Cluster",
          instruction: "Choose your preferred Kubernetes platform: kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster using your preferred platform.",
          whyNeeded: "To deploy the image to a Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a kubeadm cluster with a pod network CIDR of 10.244.0.0/16."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster with 1 node in the specified resource group."
            },
            {
              text: "aws eks create-cluster --name myEKS Cluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKS-NodeGroup-ServiceRole-12345678",
              explanation: "Create an EKS cluster with the specified role ARN."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Docker Image",
          instruction: "Create a Dockerfile and build the image using your preferred platform.",
          summary: "Create a Docker image using the Dockerfile.",
          whyNeeded: "To deploy the image to a Kubernetes cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "docker build -t my-image .",
              explanation: "Build a Docker image with the tag my-image."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a GitHub Actions Workflow",
          instruction: "Create a GitHub Actions workflow to automate image build and deployment.",
          summary: "Create a GitHub Actions workflow to automate image build and deployment.",
          whyNeeded: "To automate image build and deployment to a Kubernetes cluster.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'name: Build and Deploy' >> .github/workflows/main.yml",
              explanation: "Create a GitHub Actions workflow with the name Build and Deploy."
            },
            {
              text: "echo 'on: push' >> .github/workflows/main.yml",
              explanation: "Trigger the workflow on push events."
            },
            {
              text: "echo 'jobs: build-and-deploy' >> .github/workflows/main.yml",
              explanation: "Create a job named build-and-deploy."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Configure Image Deployment",
          instruction: "Configure image deployment to a Kubernetes cluster.",
          summary: "Configure image deployment to a Kubernetes cluster.",
          whyNeeded: "To deploy the image to a Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Test Image Deployment",
          instruction: "Test image deployment to a Kubernetes cluster.",
          summary: "Test image deployment to a Kubernetes cluster.",
          whyNeeded: "To verify image deployment to a Kubernetes cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Get the status of pods in the Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-39",
      environment: "kubernetes",
      description: "Build an OCI Image with Buildah (Rootless) Lab",
      objective: "Build an OCI image using Buildah in a rootless environment.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Buildah and Required Packages",
          instruction: "Install Buildah and the required packages on your system.",
          summary: "Install Buildah and its dependencies.",
          whyNeeded: "To build an OCI image using Buildah.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo dnf install -y buildah",
              explanation: "Install Buildah on your system."
            },
            {
              text: "sudo dnf install -y skopeo",
              explanation: "Install Skopeo, a tool for working with container images."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a New Buildah Image",
          instruction: "Create a new Buildah image using the provided Dockerfile.",
          summary: "Create a new Buildah image.",
          whyNeeded: "To demonstrate the usage of Buildah.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "buildah bud -t my-image .",
              explanation: "Build a new image using the provided Dockerfile."
            }
          ]
        },
        {
          id: "step-3",
          title: "Push the Image to a Registry",
          instruction: "Push the newly created image to a registry.",
          summary: "Push the image to a registry.",
          whyNeeded: "To demonstrate the usage of Buildah with registries.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "buildah push my-image docker://my-registry.com/my-image",
              explanation: "Push the image to a registry."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-40",
      environment: "kubernetes",
      description: "Design a 3-tier App Using Separate Pod Templates",
      objective: "Design a 3-tier application using separate pod templates in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform (kubeadm, AKS, or EKS) and create a cluster.",
          summary: "Create a Kubernetes cluster for the 3-tier application.",
          whyNeeded: "To deploy the 3-tier application, we need a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 3",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKS Cluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment for the Web Server",
          instruction: "Create a deployment for the web server using a YAML manifest.",
          summary: "Create a deployment for the web server.",
          whyNeeded: "To deploy the web server, we need a deployment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment web-server --image=nginx:latest",
              explanation: "Create a deployment for the web server using kubectl."
            },
            {
              text: "kubectl apply -f web-server-deployment.yaml",
              explanation: "Apply the web server deployment YAML manifest."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Service for the Web Server",
          instruction: "Create a service for the web server using a YAML manifest.",
          summary: "Create a service for the web server.",
          whyNeeded: "To expose the web server, we need a service.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment web-server --type=NodePort --port=80",
              explanation: "Expose the web server deployment as a NodePort service."
            },
            {
              text: "kubectl apply -f web-server-service.yaml",
              explanation: "Apply the web server service YAML manifest."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Deployment for the Application Server",
          instruction: "Create a deployment for the application server using a YAML manifest.",
          summary: "Create a deployment for the application server.",
          whyNeeded: "To deploy the application server, we need a deployment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment app-server --image=busybox:latest",
              explanation: "Create a deployment for the application server using kubectl."
            },
            {
              text: "kubectl apply -f app-server-deployment.yaml",
              explanation: "Apply the application server deployment YAML manifest."
            }
          ]
        },
        {
          id: "step-5",
          title: "Create a Service for the Application Server",
          instruction: "Create a service for the application server using a YAML manifest.",
          summary: "Create a service for the application server.",
          whyNeeded: "To expose the application server, we need a service.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment app-server --type=ClusterIP --port=8080",
              explanation: "Expose the application server deployment as a ClusterIP service."
            },
            {
              text: "kubectl apply -f app-server-service.yaml",
              explanation: "Apply the application server service YAML manifest."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-01",
      environment: "kubernetes",
      description: "Create and Scale a Deployment Imperatively",
      objective: "Create a deployment imperatively and scale it using kubectl",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Deployment",
          instruction: "Create a deployment using the following command. You can use AKS, EKS, or kubeadm.",
          summary: "Create a deployment using a YAML manifest.",
          whyNeeded: "To demonstrate how to create a deployment imperatively.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment named 'my-deployment' using the 'nginx:latest' image."
            },
            {
              text: "az aks create -g myResourceGroup -n myAKSCluster --node-count 3",
              explanation: "Create an AKS cluster with 3 nodes.",
              options: "Use this command for AKS."
            },
            {
              text: "eksctl create cluster --name myEKScluster --node-type t3.medium --nodes 3",
              explanation: "Create an EKS cluster with 3 nodes.",
              options: "Use this command for EKS."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Expose the Deployment",
          instruction: "Expose the deployment using a service.",
          summary: "Expose the deployment using a service.",
          whyNeeded: "To make the deployment accessible from outside the cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment my-deployment --type=LoadBalancer --port=80",
              explanation: "Expose the deployment using a LoadBalancer service."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Scale the Deployment",
          instruction: "Scale the deployment using kubectl.",
          summary: "Scale the deployment to 5 replicas.",
          whyNeeded: "To demonstrate how to scale a deployment.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl scale deployment my-deployment --replicas=5",
              explanation: "Scale the deployment to 5 replicas."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-02",
      environment: "kubernetes",
      description: "Update a Deployment Image with kubectl set image",
      objective: "Update a Deployment Image with kubectl set image",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Get the Deployment Name",
          instruction: "Get the name of the Deployment you want to update. You can use the following command to list all Deployments in your cluster.",
          summary: "Get the name of the Deployment to update.",
          whyNeeded: "To update the correct Deployment image.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "List all Deployments in your cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Update the Deployment Image",
          instruction: "Update the Deployment image using the following command. Replace <deployment-name> with the name of your Deployment and <image-name> with the new image name.",
          summary: "Update the Deployment image.",
          whyNeeded: "To update the Deployment with the new image.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl set image deployment/<deployment-name> <container-name>=<image-name>",
              explanation: "Update the Deployment image."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Verify the Deployment Update",
          instruction: "Verify that the Deployment has been updated with the new image. You can use the following command to check the Deployment status.",
          summary: "Verify the Deployment update.",
          whyNeeded: "To ensure the Deployment has been updated correctly.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Check the Deployment status."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-03",
      environment: "kubernetes",
      description: "In this lab, you will learn how to roll back a deployment to the previous revision.",
      objective: "Roll back a deployment to the previous revision using kubectl.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment",
          instruction: "Create a deployment using the following command. You can use kubeadm, AKS, or EKS. For AKS, use the Azure CLI to create a cluster first. For EKS, use the AWS CLI to create a cluster first.",
          summary: "Create a deployment to test rolling back.",
          whyNeeded: "To test rolling back a deployment, we need to create a deployment first.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration from the deployment.yaml file."
            },
            {
              text: "kubectl apply -f deployment.yaml --namespace=your-namespace",
              explanation: "Apply the deployment configuration from the deployment.yaml file in a specific namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a ReplicaSet",
          instruction: "Create a ReplicaSet to manage the pods of the deployment. You can use kubeadm, AKS, or EKS.",
          summary: "Create a ReplicaSet to manage the pods of the deployment.",
          whyNeeded: "To roll back a deployment, we need to create a ReplicaSet to manage the pods.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f replicaset.yaml",
              explanation: "Apply the ReplicaSet configuration from the replicaset.yaml file."
            },
            {
              text: "kubectl apply -f replicaset.yaml --namespace=your-namespace",
              explanation: "Apply the ReplicaSet configuration from the replicaset.yaml file in a specific namespace."
            }
          ]
        },
        {
          id: "step-3",
          title: "Update the Deployment",
          instruction: "Update the deployment to a new revision. You can use kubeadm, AKS, or EKS.",
          summary: "Update the deployment to a new revision.",
          whyNeeded: "To roll back a deployment, we need to update the deployment to a new revision.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl set image deployment/your-deployment your-container-image:latest",
              explanation: "Update the image of the deployment to the latest version."
            },
            {
              text: "kubectl set image deployment/your-deployment your-container-image:latest --namespace=your-namespace",
              explanation: "Update the image of the deployment to the latest version in a specific namespace."
            }
          ]
        },
        {
          id: "step-4",
          title: "Roll Back the Deployment",
          instruction: "Roll back the deployment to the previous revision. You can use kubeadm, AKS, or EKS.",
          summary: "Roll back the deployment to the previous revision.",
          whyNeeded: "To roll back a deployment, we need to roll back to the previous revision.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl rollout undo deployment/your-deployment",
              explanation: "Roll back the deployment to the previous revision."
            },
            {
              text: "kubectl rollout undo deployment/your-deployment --namespace=your-namespace",
              explanation: "Roll back the deployment to the previous revision in a specific namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-04",
      environment: "kubernetes",
      description: "In this lab, you will learn how to roll back to a specific revision number in a Kubernetes cluster.",
      objective: "Roll back to a specific revision number in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster.",
          whyNeeded: "To have a Kubernetes cluster to roll back to a specific revision number.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKScluster",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment",
          instruction: "Create a deployment using a YAML manifest.",
          summary: "Create a deployment.",
          whyNeeded: "To have a deployment to roll back to a specific revision number.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment using kubectl."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply a YAML manifest to create a deployment."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a ReplicaSet",
          instruction: "Create a ReplicaSet using a YAML manifest.",
          summary: "Create a ReplicaSet.",
          whyNeeded: "To have a ReplicaSet to roll back to a specific revision number.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create replicaset my-replicaset --image=nginx:latest",
              explanation: "Create a ReplicaSet using kubectl."
            },
            {
              text: "kubectl apply -f replicaset.yaml",
              explanation: "Apply a YAML manifest to create a ReplicaSet."
            }
          ]
        },
        {
          id: "step-4",
          title: "Roll Back to a Specific Revision Number",
          instruction: "Roll back to a specific revision number using kubectl.",
          summary: "Roll back to a specific revision number.",
          whyNeeded: "To demonstrate how to roll back to a specific revision number in a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl rollout undo deployment/my-deployment --to-revision=1",
              explanation: "Roll back to a specific revision number using kubectl."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-05",
      environment: "kubernetes",
      description: "Configure a RollingUpdate strategy with maxSurge and maxUnavailable in a Kubernetes deployment.",
      objective: "Understand how to configure a RollingUpdate strategy with maxSurge and maxUnavailable in a Kubernetes deployment.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment with RollingUpdate Strategy",
          instruction: "Create a deployment with a RollingUpdate strategy using the kubeadm, AKS, or EKS platform.",
          summary: "Create a deployment with a RollingUpdate strategy.",
          whyNeeded: "To understand how to configure a RollingUpdate strategy with maxSurge and maxUnavailable.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/master/deployment/rollingupdate-deployment.yaml",
              explanation: "Apply the RollingUpdate deployment YAML file."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment is created."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure maxSurge and maxUnavailable",
          instruction: "Configure maxSurge and maxUnavailable in the deployment YAML file using the kubeadm, AKS, or EKS platform.",
          summary: "Configure maxSurge and maxUnavailable.",
          whyNeeded: "To understand how to configure maxSurge and maxUnavailable.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit deployment rollingupdate-deployment",
              explanation: "Edit the deployment YAML file."
            },
            {
              text: "spec:\n  strategy:\n    type: RollingUpdate\n    rollingUpdate:\n      maxSurge: 1\n      maxUnavailable: 0",
              explanation: "Configure maxSurge and maxUnavailable in the deployment YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the RollingUpdate Strategy",
          instruction: "Verify the RollingUpdate strategy is working correctly using the kubeadm, AKS, or EKS platform.",
          summary: "Verify the RollingUpdate strategy.",
          whyNeeded: "To understand how to verify the RollingUpdate strategy.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment is updated."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the pods are updated."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-06",
      environment: "kubernetes",
      description: "Configure a Recreate Deployment Strategy in Kubernetes.",
      objective: "Understand how to configure a Recreate deployment strategy in Kubernetes.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Kubernetes Cluster",
          instruction: "Create a new Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a new Kubernetes cluster.",
          whyNeeded: "To deploy and test the Recreate deployment strategy.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a new Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create a new AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create a new EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment YAML Manifest",
          instruction: "Create a deployment YAML manifest for the Recreate deployment strategy.",
          summary: "Create a deployment YAML manifest.",
          whyNeeded: "To define the deployment configuration.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a new deployment using kubectl."
            },
            {
              text: "az aks get-credentials --resource-group myResourceGroup --name myAKSCluster",
              explanation: "Get the credentials for the AKS cluster using Azure CLI."
            },
            {
              text: "aws eks get-token --cluster-name myEKScluster",
              explanation: "Get the token for the EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure the Recreate Deployment Strategy",
          instruction: "Configure the Recreate deployment strategy in the deployment YAML manifest.",
          summary: "Configure the Recreate deployment strategy.",
          whyNeeded: "To enable the Recreate deployment strategy.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit deployment my-deployment",
              explanation: "Edit the deployment YAML manifest using kubectl."
            },
            {
              text: "az aks get-credentials --resource-group myResourceGroup --name myAKSCluster",
              explanation: "Get the credentials for the AKS cluster using Azure CLI."
            },
            {
              text: "aws eks get-token --cluster-name myEKScluster",
              explanation: "Get the token for the EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-4",
          title: "Apply the Deployment YAML Manifest",
          instruction: "Apply the deployment YAML manifest to the Kubernetes cluster.",
          summary: "Apply the deployment YAML manifest.",
          whyNeeded: "To deploy the application.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML manifest using kubectl."
            },
            {
              text: "az aks get-credentials --resource-group myResourceGroup --name myAKSCluster",
              explanation: "Get the credentials for the AKS cluster using Azure CLI."
            },
            {
              text: "aws eks get-token --cluster-name myEKScluster",
              explanation: "Get the token for the EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Deployment",
          instruction: "Verify the deployment of the application.",
          summary: "Verify the deployment.",
          whyNeeded: "To ensure the application is deployed correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the list of deployments using kubectl."
            },
            {
              text: "az aks get-credentials --resource-group myResourceGroup --name myAKSCluster",
              explanation: "Get the credentials for the AKS cluster using Azure CLI."
            },
            {
              text: "aws eks get-token --cluster-name myEKScluster",
              explanation: "Get the token for the EKS cluster using AWS CLI."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-07",
      environment: "kubernetes",
      description: "In this lab, you will learn how to pause and resume a rolling deployment in Kubernetes.",
      objective: "By the end of this lab, you will be able to pause and resume a rolling deployment in Kubernetes.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment",
          instruction: "Create a deployment using the kubectl apply command. You can use the following YAML file as a reference.",
          summary: "Create a deployment using a YAML file.",
          whyNeeded: "To demonstrate the rolling deployment feature in Kubernetes.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to create the deployment."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify that the deployment has been created successfully."
            }
          ]
        },
        {
          id: "step-2",
          title: "Pause the Deployment",
          instruction: "Pause the deployment using the kubectl rollout pause command. You can use the following command on AKS or EKS as well.",
          summary: "Pause the deployment to prevent further updates.",
          whyNeeded: "To demonstrate the pause feature in Kubernetes.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl rollout pause deployment <deployment-name>",
              explanation: "Pause the deployment to prevent further updates."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify that the deployment has been paused successfully."
            }
          ]
        },
        {
          id: "step-3",
          title: "Resume the Deployment",
          instruction: "Resume the deployment using the kubectl rollout resume command. You can use the following command on AKS or EKS as well.",
          summary: "Resume the deployment to allow further updates.",
          whyNeeded: "To demonstrate the resume feature in Kubernetes.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl rollout resume deployment <deployment-name>",
              explanation: "Resume the deployment to allow further updates."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify that the deployment has been resumed successfully."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Deployment",
          instruction: "Verify the deployment using the kubectl get command. You can use the following command on AKS or EKS as well.",
          summary: "Verify the deployment to ensure it has been updated successfully.",
          whyNeeded: "To demonstrate the verification feature in Kubernetes.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment to ensure it has been updated successfully."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the pods to ensure they have been updated successfully."
            }
          ]
        },
        {
          id: "step-5",
          title: "Clean Up",
          instruction: "Clean up the resources created in this lab using the kubectl delete command. You can use the following command on AKS or EKS as well.",
          summary: "Clean up the resources created in this lab.",
          whyNeeded: "To prevent unnecessary resource usage.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl delete deployment <deployment-name>",
              explanation: "Delete the deployment to clean up resources."
            },
            {
              text: "kubectl delete pods --all",
              explanation: "Delete all pods to clean up resources."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-08",
      environment: "kubernetes",
      description: "Implement a Blue-Green Deployment Using Labels",
      objective: "Deploy a sample application using a blue-green deployment strategy and labels.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Sample Application",
          instruction: "Create a sample application using the provided Docker image or create your own.",
          summary: "Create a sample application to deploy.",
          whyNeeded: "To demonstrate the blue-green deployment strategy.",
          pillarConnection: "Security",
          repository: {
            name: "sample-app",
            url: "https://github.com/your-username/sample-app",
            explanation: "Clone this repository to run the sample application locally or push your work to GitHub."
          },
          commands: [
            {
              text: "git clone https://github.com/your-username/sample-app.git",
              explanation: "Clone the sample application repository."
            },
            {
              text: "cd sample-app && docker build -t sample-app .",
              explanation: "Build the Docker image for the sample application."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster to deploy the application.",
          whyNeeded: "To deploy the application using a blue-green deployment strategy.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKS Cluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKS-ServiceRole-1A2B3C4D5E",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Deployment and Service",
          instruction: "Create a deployment and service for the sample application.",
          summary: "Create a deployment and service to expose the application.",
          whyNeeded: "To expose the application to the outside world.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl create deployment sample-app --image=sample-app:latest",
              explanation: "Create a deployment for the sample application."
            },
            {
              text: "kubectl expose deployment sample-app --type=NodePort --port=80",
              explanation: "Expose the deployment as a service."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Label and Selector",
          instruction: "Create a label and selector for the blue and green environments.",
          summary: "Create a label and selector to identify the blue and green environments.",
          whyNeeded: "To implement the blue-green deployment strategy.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl label deployment sample-app environment=blue",
              explanation: "Label the deployment as blue."
            },
            {
              text: "kubectl label deployment sample-app environment=green --overwrite",
              explanation: "Label the deployment as green and overwrite the existing label."
            }
          ]
        },
        {
          id: "step-5",
          title: "Implement Blue-Green Deployment",
          instruction: "Implement the blue-green deployment strategy using the label and selector.",
          summary: "Implement the blue-green deployment strategy to deploy the application.",
          whyNeeded: "To deploy the application using a blue-green deployment strategy.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl rollout pause deployment sample-app",
              explanation: "Pause the rollout of the deployment."
            },
            {
              text: "kubectl set image deployment sample-app sample-app=sample-app:latest",
              explanation: "Update the image of the deployment."
            },
            {
              text: "kubectl rollout resume deployment sample-app",
              explanation: "Resume the rollout of the deployment."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-09",
      environment: "kubernetes",
      description: "Implement a Canary Deployment by Splitting Traffic",
      objective: "Configure a canary deployment to split traffic between two versions of an application.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Namespace for Canary Deployment",
          instruction: "Create a namespace for the canary deployment using kubeadm, AKS, or EKS.",
          summary: "Create a namespace for the canary deployment.",
          whyNeeded: "To isolate the canary deployment from other applications.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace canary-deployment",
              explanation: "Create a namespace for the canary deployment."
            },
            {
              text: "az aks create-namespace --resource-group myResourceGroup --cluster-name myAKSCluster --namespace canary-deployment",
              explanation: "Create a namespace for the canary deployment using AKS.",
              variant: "AKS"
            },
            {
              text: "aws eks create-namespaces --cluster-name myEKScluster --namespace canary-deployment",
              explanation: "Create a namespace for the canary deployment using EKS.",
              variant: "EKS"
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment for the Canary Release",
          instruction: "Create a deployment for the canary release using kubeadm, AKS, or EKS.",
          summary: "Create a deployment for the canary release.",
          whyNeeded: "To deploy the canary release to the cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment canary-release --image=my-image:latest --namespace=canary-deployment",
              explanation: "Create a deployment for the canary release."
            },
            {
              text: "az aks create-deployment --resource-group myResourceGroup --cluster-name myAKSCluster --namespace canary-deployment --name canary-release --image my-image:latest",
              explanation: "Create a deployment for the canary release using AKS.",
              variant: "AKS"
            },
            {
              text: "aws eks create-deployment --cluster-name myEKScluster --namespace canary-deployment --name canary-release --image my-image:latest",
              explanation: "Create a deployment for the canary release using EKS.",
              variant: "EKS"
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Service for the Canary Release",
          instruction: "Create a service for the canary release using kubeadm, AKS, or EKS.",
          summary: "Create a service for the canary release.",
          whyNeeded: "To expose the canary release to the cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment canary-release --type=NodePort --port=80 --namespace=canary-deployment",
              explanation: "Create a service for the canary release."
            },
            {
              text: "az aks expose-deployment --resource-group myResourceGroup --cluster-name myAKSCluster --namespace canary-deployment --name canary-release --type NodePort --port 80",
              explanation: "Create a service for the canary release using AKS.",
              variant: "AKS"
            },
            {
              text: "aws eks expose-deployment --cluster-name myEKScluster --namespace canary-deployment --name canary-release --type NodePort --port 80",
              explanation: "Create a service for the canary release using EKS.",
              variant: "EKS"
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Horizontal Pod Autoscaler for the Canary Release",
          instruction: "Create a horizontal pod autoscaler for the canary release using kubeadm, AKS, or EKS.",
          summary: "Create a horizontal pod autoscaler for the canary release.",
          whyNeeded: "To scale the canary release based on CPU utilization.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl autoscale deployment canary-release --cpu-percent=50 --min=1 --max=10 --namespace=canary-deployment",
              explanation: "Create a horizontal pod autoscaler for the canary release."
            },
            {
              text: "az aks autoscale-deployment --resource-group myResourceGroup --cluster-name myAKSCluster --namespace canary-deployment --name canary-release --cpu-percent 50 --min 1 --max 10",
              explanation: "Create a horizontal pod autoscaler for the canary release using AKS.",
              variant: "AKS"
            },
            {
              text: "aws eks autoscale-deployment --cluster-name myEKScluster --namespace canary-deployment --name canary-release --cpu-percent 50 --min 1 --max 10",
              explanation: "Create a horizontal pod autoscaler for the canary release using EKS.",
              variant: "EKS"
            }
          ]
        },
        {
          id: "step-5",
          title: "Create a Canary Deployment",
          instruction: "Create a canary deployment using kubeadm, AKS, or EKS.",
          summary: "Create a canary deployment.",
          whyNeeded: "To deploy the canary release to the cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create canary-deployment canary-release --image=my-image:latest --namespace=canary-deployment",
              explanation: "Create a canary deployment."
            },
            {
              text: "az aks create-canary-deployment --resource-group myResourceGroup --cluster-name myAKSCluster --namespace canary-deployment --name canary-release --image my-image:latest",
              explanation: "Create a canary deployment using AKS.",
              variant: "AKS"
            },
            {
              text: "aws eks create-canary-deployment --cluster-name myEKScluster --namespace canary-deployment --name canary-release --image my-image:latest",
              explanation: "Create a canary deployment using EKS.",
              variant: "EKS"
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-10",
      environment: "kubernetes",
      description: "Deploy an Application with Helm",
      objective: "Deploy a Helm chart to a Kubernetes cluster",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your Kubernetes cluster creation method: kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          whyNeeded: "To deploy a Helm chart, you need a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCLuster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKSCLuster",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Add the Helm Repository",
          instruction: "Add the Helm repository for your chart.",
          summary: "Add the Helm repository for your chart.",
          whyNeeded: "To install a Helm chart, you need to add the repository.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm repo add my-repo https://example.com/my-repo",
              explanation: "Add the Helm repository for your chart."
            }
          ]
        },
        {
          id: "step-3",
          title: "Install the Helm Chart",
          instruction: "Choose your Helm chart installation method: install, upgrade, or rollback.",
          summary: "Install a Helm chart to your Kubernetes cluster.",
          whyNeeded: "To deploy an application, you need to install the Helm chart.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install my-release my-repo/my-chart",
              explanation: "Install a Helm chart to your Kubernetes cluster."
            },
            {
              text: "helm upgrade my-release my-repo/my-chart",
              explanation: "Upgrade a Helm chart to your Kubernetes cluster."
            },
            {
              text: "helm rollback my-release 1",
              explanation: "Rollback a Helm chart to a previous version."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Deployment",
          instruction: "Verify the deployment of your application.",
          summary: "Verify the deployment of your application.",
          whyNeeded: "To ensure the application is deployed correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment of your application."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the pods of your application."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-11",
      environment: "kubernetes",
      description: "In this lab, you will learn how to upgrade a Helm release to a new chart version.",
      objective: "Upgrade a Helm release to a new chart version.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: List Available Helm Releases",
          instruction: "List available Helm releases using the `helm list` command.",
          summary: "List available Helm releases.",
          whyNeeded: "To identify the release to be upgraded.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm list",
              explanation: "List available Helm releases."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Upgrade Helm Release to New Chart Version",
          instruction: "Upgrade the Helm release to the new chart version using the `helm upgrade` command.",
          summary: "Upgrade Helm release to new chart version.",
          whyNeeded: "To apply the changes from the new chart version.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm upgrade my-release my-chart --set image.tag=1.2.3",
              explanation: "Upgrade the Helm release to the new chart version with the specified image tag."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Verify Helm Release Upgrade",
          instruction: "Verify the Helm release upgrade using the `helm status` command.",
          summary: "Verify Helm release upgrade.",
          whyNeeded: "To confirm the upgrade was successful.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm status my-release",
              explanation: "Verify the Helm release upgrade."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Clean Up (Optional)",
          instruction: "Clean up the Helm release using the `helm delete` command.",
          summary: "Clean up Helm release.",
          whyNeeded: "To remove the Helm release and its associated resources.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm delete my-release",
              explanation: "Clean up the Helm release."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: AKS/EKS Specific - Upgrade Helm Release to New Chart Version",
          instruction: "Upgrade the Helm release to the new chart version on AKS/EKS using the `helm upgrade` command.",
          summary: "Upgrade Helm release to new chart version on AKS/EKS.",
          whyNeeded: "To apply the changes from the new chart version on AKS/EKS.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm upgrade my-release my-chart --set image.tag=1.2.3 --kube-context=aks-ctx",
              explanation: "Upgrade the Helm release to the new chart version with the specified image tag on AKS."
            },
            {
              text: "helm upgrade my-release my-chart --set image.tag=1.2.3 --kube-context=eks-ctx",
              explanation: "Upgrade the Helm release to the new chart version with the specified image tag on EKS."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-12",
      environment: "kubernetes",
      description: "In this lab, you will learn how to roll back a Helm release in a Kubernetes cluster.",
      objective: "Roll back a Helm release to a previous version.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Install Helm",
          instruction: "Install Helm on your Kubernetes cluster using the following methods: kubeadm, AKS, or EKS.",
          summary: "Install Helm on your Kubernetes cluster.",
          whyNeeded: "Helm is a package manager for Kubernetes that allows you to manage and roll back releases.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl kustomize https://raw.githubusercontent.com/helm/helm/master/docs/install/helm_install.yaml | kubectl apply -f -",
              explanation: "Install Helm using kustomize and apply the configuration to your Kubernetes cluster."
            },
            {
              text: "helm init --upgrade",
              explanation: "Upgrade Helm to the latest version."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Helm Chart",
          instruction: "Create a Helm chart using the following methods: kubeadm, AKS, or EKS.",
          summary: "Create a Helm chart.",
          whyNeeded: "A Helm chart is a package of Kubernetes resources that can be easily installed and managed.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm create my-chart",
              explanation: "Create a new Helm chart called my-chart."
            },
            {
              text: "helm package my-chart",
              explanation: "Package the Helm chart into a tarball."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Install a Helm Release",
          instruction: "Install a Helm release using the following methods: kubeadm, AKS, or EKS.",
          summary: "Install a Helm release.",
          whyNeeded: "A Helm release is an instance of a Helm chart that has been installed in a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install my-release my-chart",
              explanation: "Install a new Helm release called my-release from the my-chart chart."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Roll Back a Helm Release",
          instruction: "Roll back a Helm release to a previous version using the following methods: kubeadm, AKS, or EKS.",
          summary: "Roll back a Helm release.",
          whyNeeded: "Rolling back a Helm release allows you to revert to a previous version of the release.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm history my-release",
              explanation: "Get the history of the my-release release."
            },
            {
              text: "helm rollback my-release <revision>",
              explanation: "Roll back the my-release release to the specified revision."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-13",
      environment: "kubernetes",
      description: "Customise a Helm Chart with values.yaml",
      objective: "Customise a Helm Chart with values.yaml to deploy a Kubernetes application.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Clone the Helm Chart Repository",
          instruction: "Clone the Helm Chart repository to your local machine.",
          summary: "Clone the Helm Chart repository to your local machine.",
          whyNeeded: "To access the Helm Chart files and modify them as needed.",
          pillarConnection: "Security",
          repository: {
            name: "my-helm-chart-repo",
            url: "https://github.com/my-helm-chart-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "git clone https://github.com/my-helm-chart-repo.git",
              explanation: "Clone the Helm Chart repository to your local machine."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Navigate to the Helm Chart Directory",
          instruction: "Navigate to the directory where you cloned the Helm Chart repository.",
          summary: "Navigate to the directory where you cloned the Helm Chart repository.",
          whyNeeded: "To access the Helm Chart files and modify them as needed.",
          pillarConnection: "Security",
          repository: {
            name: "my-helm-chart-repo",
            url: "https://github.com/my-helm-chart-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "cd my-helm-chart-repo",
              explanation: "Navigate to the directory where you cloned the Helm Chart repository."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a values.yaml File",
          instruction: "Create a values.yaml file to customise the Helm Chart.",
          summary: "Create a values.yaml file to customise the Helm Chart.",
          whyNeeded: "To override the default values in the Helm Chart.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-helm-chart-repo",
            url: "https://github.com/my-helm-chart-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "touch values.yaml",
              explanation: "Create a new file called values.yaml."
            },
            {
              text: "nano values.yaml",
              explanation: "Open the values.yaml file in the nano editor."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Configure the values.yaml File",
          instruction: "Configure the values.yaml file to override the default values in the Helm Chart.",
          summary: "Configure the values.yaml file to override the default values in the Helm Chart.",
          whyNeeded: "To customise the Helm Chart to your specific needs.",
          pillarConnection: "Cost",
          repository: {
            name: "my-helm-chart-repo",
            url: "https://github.com/my-helm-chart-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install my-release ./ --set image.repository=my-registry",
              explanation: "Install the Helm Chart with the customised values.yaml file."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify the Helm Chart Installation",
          instruction: "Verify the Helm Chart installation to ensure it is running correctly.",
          summary: "Verify the Helm Chart installation to ensure it is running correctly.",
          whyNeeded: "To ensure the Helm Chart is installed and running correctly.",
          pillarConnection: "Security",
          repository: {
            name: "my-helm-chart-repo",
            url: "https://github.com/my-helm-chart-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm status my-release",
              explanation: "Verify the Helm Chart installation status."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-14",
      environment: "kubernetes",
      description: "This lab demonstrates how to use kustomize to patch a base deployment.",
      objective: "Patch a base deployment using kustomize.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Initialize a kustomize project",
          instruction: "Initialize a new kustomize project using the following command. You can also use AKS or EKS by specifying the respective provider in the command.",
          summary: "Initialize a kustomize project.",
          whyNeeded: "To create a new kustomize project.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kustomize init",
              explanation: "Initialize a new kustomize project."
            },
            {
              text: "kustomize init --kustomize-version v4.5.7",
              explanation: "Initialize a new kustomize project with a specific version."
            },
            {
              text: "kustomize init --kustomize-version v4.5.7 --provider azure",
              explanation: "Initialize a new kustomize project with a specific version and AKS provider."
            },
            {
              text: "kustomize init --kustomize-version v4.5.7 --provider aws",
              explanation: "Initialize a new kustomize project with a specific version and EKS provider."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a base deployment",
          instruction: "Create a base deployment using the following command. You can also use AKS or EKS by specifying the respective provider in the command.",
          summary: "Create a base deployment.",
          whyNeeded: "To create a base deployment.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a base deployment using the nginx image."
            },
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest --provider azure",
              explanation: "Create a base deployment using the nginx image and AKS provider."
            },
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest --provider aws",
              explanation: "Create a base deployment using the nginx image and EKS provider."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Patch the base deployment",
          instruction: "Patch the base deployment using the following command. You can also use AKS or EKS by specifying the respective provider in the command.",
          summary: "Patch the base deployment.",
          whyNeeded: "To patch the base deployment.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kustomize edit add patch my-deployment",
              explanation: "Patch the base deployment."
            },
            {
              text: "kustomize edit add patch my-deployment --provider azure",
              explanation: "Patch the base deployment using AKS provider."
            },
            {
              text: "kustomize edit add patch my-deployment --provider aws",
              explanation: "Patch the base deployment using EKS provider."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Apply the patches",
          instruction: "Apply the patches using the following command.",
          summary: "Apply the patches.",
          whyNeeded: "To apply the patches.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kustomize build . | kubectl apply -f -",
              explanation: "Apply the patches."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-15",
      environment: "kubernetes",
      description: "In this lab, you will learn how to use kustomize overlays for dev, staging, and prod environments.",
      objective: "Use kustomize overlays to manage different environments in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install kustomize",
          instruction: "Install kustomize on your local machine using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Install kustomize to manage Kubernetes resources.",
          whyNeeded: "kustomize is required to manage Kubernetes resources in different environments.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "curl -s https://raw.githubusercontent.com/kubernetes-sigs/kustomize/master/hack/install_kustomize.sh | bash",
              explanation: "This command installs kustomize on your local machine."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a base directory for your kustomize configuration",
          instruction: "Create a base directory for your kustomize configuration using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Create a base directory for your kustomize configuration.",
          whyNeeded: "A base directory is required to store your kustomize configuration.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "mkdir kustomize-base",
              explanation: "This command creates a base directory for your kustomize configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a kustomization.yaml file",
          instruction: "Create a kustomization.yaml file in your base directory using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Create a kustomization.yaml file in your base directory.",
          whyNeeded: "A kustomization.yaml file is required to configure kustomize.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "cd kustomize-base && touch kustomization.yaml",
              explanation: "This command creates a kustomization.yaml file in your base directory."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create overlays for dev, staging, and prod environments",
          instruction: "Create overlays for dev, staging, and prod environments using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Create overlays for dev, staging, and prod environments.",
          whyNeeded: "Overlays are required to manage different environments in a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "mkdir dev && mkdir staging && mkdir prod",
              explanation: "This command creates overlays for dev, staging, and prod environments."
            }
          ]
        },
        {
          id: "step-5",
          title: "Configure kustomize to use the overlays",
          instruction: "Configure kustomize to use the overlays using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Configure kustomize to use the overlays.",
          whyNeeded: "Kustomize needs to be configured to use the overlays.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "cd kustomize-base && kustomize build overlays/dev",
              explanation: "This command configures kustomize to use the dev overlay."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-16",
      environment: "kubernetes",
      description: "Annotate a Deployment with change-cause for Audit Trail",
      objective: "Understand how to annotate a Kubernetes Deployment with change-cause for audit trail purposes.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment with change-cause annotation",
          instruction: "Create a Deployment with a change-cause annotation using kubeadm, AKS, or EKS.",
          summary: "Create a Deployment with a change-cause annotation.",
          whyNeeded: "Annotate Deployments with change-cause to track changes and maintain an audit trail.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/kubernetes/master/examples/deployment/change-cause.yaml",
              explanation: "Apply the Deployment configuration with change-cause annotation."
            }
          ]
        },
        {
          id: "step-2",
          title: "Verify the change-cause annotation",
          instruction: "Verify the change-cause annotation on the Deployment using kubeadm, AKS, or EKS.",
          summary: "Verify the change-cause annotation.",
          whyNeeded: "Verify the change-cause annotation to ensure it is correctly applied.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments -o yaml",
              explanation: "Get the Deployment configuration with annotations."
            },
            {
              text: "kubectl get deployments -o jsonpath='{.items[0].metadata.annotations}'",
              explanation: "Get the annotations of the Deployment."
            }
          ]
        },
        {
          id: "step-3",
          title: "Update the Deployment with a new change-cause annotation",
          instruction: "Update the Deployment with a new change-cause annotation using kubeadm, AKS, or EKS.",
          summary: "Update the Deployment with a new change-cause annotation.",
          whyNeeded: "Update the Deployment with a new change-cause annotation to track changes.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl annotate deployment my-deployment change-cause='new-change'",
              explanation: "Update the change-cause annotation of the Deployment."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the updated change-cause annotation",
          instruction: "Verify the updated change-cause annotation on the Deployment using kubeadm, AKS, or EKS.",
          summary: "Verify the updated change-cause annotation.",
          whyNeeded: "Verify the updated change-cause annotation to ensure it is correctly applied.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments -o yaml",
              explanation: "Get the Deployment configuration with annotations."
            },
            {
              text: "kubectl get deployments -o jsonpath='{.items[0].metadata.annotations}'",
              explanation: "Get the annotations of the Deployment."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-17",
      environment: "kubernetes",
      description: "Inspect Deployment Rollout History Lab",
      objective: "Understand how to inspect the rollout history of a deployment in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment",
          instruction: "Create a deployment with the name 'my-deployment' using the following command. You can use kubeadm, AKS, or EKS as your Kubernetes platform.",
          summary: "Create a deployment to test rollout history.",
          whyNeeded: "To understand how to inspect the rollout history of a deployment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment with the name 'my-deployment' using the nginx:latest image."
            }
          ]
        },
        {
          id: "step-2",
          title: "Inspect Rollout History",
          instruction: "Inspect the rollout history of the deployment using the following command. You can use kubeadm, AKS, or EKS as your Kubernetes platform.",
          summary: "Inspect the rollout history of the deployment.",
          whyNeeded: "To understand how to inspect the rollout history of a deployment.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl rollout history deployment my-deployment",
              explanation: "Inspect the rollout history of the deployment 'my-deployment'."
            }
          ]
        },
        {
          id: "step-3",
          title: "Rollback to a Previous Version",
          instruction: "Rollback to a previous version of the deployment using the following command. You can use kubeadm, AKS, or EKS as your Kubernetes platform.",
          summary: "Rollback to a previous version of the deployment.",
          whyNeeded: "To understand how to rollback to a previous version of a deployment.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl rollout undo deployment my-deployment --to-revision=1",
              explanation: "Rollback to the first revision of the deployment 'my-deployment'."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Rollback",
          instruction: "Verify that the rollback was successful by checking the deployment's status using the following command. You can use kubeadm, AKS, or EKS as your Kubernetes platform.",
          summary: "Verify that the rollback was successful.",
          whyNeeded: "To understand how to verify that a rollback was successful.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployment my-deployment",
              explanation: "Check the status of the deployment 'my-deployment'."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-18",
      environment: "kubernetes",
      description: "This lab will guide you through setting the deployment revision history limit in a Kubernetes cluster.",
      objective: "Set the deployment revision history limit to prevent the cluster from storing an excessive number of revisions.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Configure the Deployment Revision History Limit",
          instruction: "You can use the following methods to set the deployment revision history limit: kubeadm (default), AKS, or EKS.",
          summary: "Configure the deployment revision history limit to prevent excessive revisions.",
          whyNeeded: "Preventing excessive revisions helps maintain cluster performance and reduces storage usage.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments -n <namespace>",
              explanation: "Get the current deployments in the specified namespace to identify the deployment you want to modify."
            },
            {
              text: "kubectl edit deployment <deployment-name> -n <namespace>",
              explanation: "Edit the deployment configuration to set the revision history limit."
            }
          ]
        },
        {
          id: "step-2",
          title: "Set the Revision History Limit Using kubeadm",
          instruction: "Use the following command to set the revision history limit using kubeadm.",
          summary: "Configure the deployment revision history limit using kubeadm.",
          whyNeeded: "kubeadm provides a simple way to set the revision history limit.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16 --apiserver-advertise-address <node-ip> --service-cidr 10.96.0.0/12 --cluster-name <cluster-name> --control-plane-endpoint <control-plane-endpoint> --revision-history-limit <limit>",
              explanation: "Initialize the cluster with the specified revision history limit."
            }
          ]
        },
        {
          id: "step-3",
          title: "Set the Revision History Limit Using AKS",
          instruction: "Use the following command to set the revision history limit using AKS.",
          summary: "Configure the deployment revision history limit using AKS.",
          whyNeeded: "AKS provides a managed Kubernetes service that simplifies cluster management.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "az aks update -g <resource-group> -n <cluster-name> --enable-cluster-autoscaler --min-count <min-count> --max-count <max-count> --revision-history-limit <limit>",
              explanation: "Update the AKS cluster with the specified revision history limit."
            }
          ]
        },
        {
          id: "step-4",
          title: "Set the Revision History Limit Using EKS",
          instruction: "Use the following command to set the revision history limit using EKS.",
          summary: "Configure the deployment revision history limit using EKS.",
          whyNeeded: "EKS provides a managed Kubernetes service that simplifies cluster management.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "aws eks update-cluster-config --name <cluster-name> --resources-vpc-config <vpc-config> --revision-history-limit <limit>",
              explanation: "Update the EKS cluster with the specified revision history limit."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Revision History Limit",
          instruction: "Verify that the revision history limit has been set correctly.",
          summary: "Verify the deployment revision history limit.",
          whyNeeded: "Verify that the revision history limit has been set correctly to ensure cluster performance and storage usage.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments -n <namespace> -o jsonpath='{.items[0].spec.revisionHistoryLimit}'",
              explanation: "Get the current revision history limit for the specified deployment."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-19",
      environment: "kubernetes",
      description: "Scale a Deployment to Zero and Restore It",
      objective: "In this lab, you will learn how to scale a deployment to zero and then restore it.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Scale the Deployment to Zero",
          instruction: "Use the `kubectl scale` command to scale the deployment to zero replicas.",
          summary: "Scale the deployment to zero replicas.",
          whyNeeded: "Scaling the deployment to zero allows you to temporarily stop the deployment without deleting it.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the current deployment configuration."
            },
            {
              text: "kubectl scale deployment <deployment-name> --replicas=0",
              explanation: "Scale the deployment to zero replicas."
            }
          ]
        },
        {
          id: "step-2",
          title: "Verify the Deployment is Scaled to Zero",
          instruction: "Verify that the deployment is scaled to zero replicas using the `kubectl get` command.",
          summary: "Verify the deployment is scaled to zero replicas.",
          whyNeeded: "Verifying the deployment is scaled to zero ensures that the previous step was successful.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the current deployment configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Restore the Deployment",
          instruction: "Use the `kubectl scale` command to restore the deployment to its original number of replicas.",
          summary: "Restore the deployment to its original number of replicas.",
          whyNeeded: "Restoring the deployment ensures that it is running with the correct number of replicas.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the current deployment configuration."
            },
            {
              text: "kubectl scale deployment <deployment-name> --replicas=<original-number-of-replicas>",
              explanation: "Restore the deployment to its original number of replicas."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Deployment is Restored",
          instruction: "Verify that the deployment is restored to its original number of replicas using the `kubectl get` command.",
          summary: "Verify the deployment is restored to its original number of replicas.",
          whyNeeded: "Verifying the deployment is restored ensures that the previous step was successful.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the current deployment configuration."
            }
          ]
        },
        {
          id: "step-5",
          title: "Optional: Use AKS or EKS",
          instruction: "If you are using AKS or EKS, use the following commands to scale the deployment to zero and restore it.",
          summary: "Optional: Use AKS or EKS to scale the deployment to zero and restore it.",
          whyNeeded: "Using AKS or EKS allows you to use their respective scaling commands.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "az aks scale --name <cluster-name> --resource-group <resource-group> --node-count 0",
              explanation: "Scale the AKS cluster to zero nodes."
            },
            {
              text: "eksctl scale nodegroup --cluster <cluster-name> --name <nodegroup-name> --nodes 0",
              explanation: "Scale the EKS nodegroup to zero nodes."
            },
            {
              text: "az aks scale --name <cluster-name> --resource-group <resource-group> --node-count <original-number-of-nodes>",
              explanation: "Restore the AKS cluster to its original number of nodes."
            },
            {
              text: "eksctl scale nodegroup --cluster <cluster-name> --name <nodegroup-name> --nodes <original-number-of-nodes>",
              explanation: "Restore the EKS nodegroup to its original number of nodes."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-20",
      environment: "kubernetes",
      description: "Trigger a restart of a deployment without downtime by using a rolling update strategy.",
      objective: "Update a deployment with a new image while minimizing downtime.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment with a Rolling Update Strategy",
          instruction: "Create a deployment with a rolling update strategy using kubeadm, AKS, or EKS.",
          summary: "Create a deployment with a rolling update strategy.",
          whyNeeded: "To minimize downtime during the deployment update.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration from the deployment.yaml file."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment has been created successfully."
            }
          ]
        },
        {
          id: "step-2",
          title: "Update the Deployment with a New Image",
          instruction: "Update the deployment with a new image using kubeadm, AKS, or EKS.",
          summary: "Update the deployment with a new image.",
          whyNeeded: "To apply the new image to the deployment.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl set image deployment/my-deployment my-container=nginx:latest",
              explanation: "Update the deployment with the new image."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment has been updated successfully."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Deployment Update",
          instruction: "Verify the deployment update using kubeadm, AKS, or EKS.",
          summary: "Verify the deployment update.",
          whyNeeded: "To ensure the deployment update was successful.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Verify the pods have been updated successfully."
            },
            {
              text: "kubectl describe pod <pod-name>",
              explanation: "Verify the pod description shows the new image."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-21",
      environment: "kubernetes",
      description: "Configure minReadySeconds to slow a rolling update in a Kubernetes cluster.",
      objective: "Understand how to configure minReadySeconds to slow a rolling update in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment with minReadySeconds",
          instruction: "Create a Deployment with minReadySeconds set to 30 seconds using kubeadm, AKS, or EKS.",
          summary: "Create a Deployment with minReadySeconds.",
          whyNeeded: "To understand how minReadySeconds affects a rolling update.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/v1.24/deployment/min-ready-seconds/deployment.yaml",
              explanation: "Apply the Deployment YAML file to create the Deployment."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the Deployment has been created."
            }
          ]
        },
        {
          id: "step-2",
          title: "Update the Deployment with a new Image",
          instruction: "Update the Deployment with a new Image using kubeadm, AKS, or EKS.",
          summary: "Update the Deployment with a new Image.",
          whyNeeded: "To understand how minReadySeconds affects a rolling update.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl set image deployment/my-deployment my-container=nginx:latest",
              explanation: "Update the Deployment with the new Image."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the Deployment has been updated."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Rolling Update",
          instruction: "Verify the rolling update process using kubeadm, AKS, or EKS.",
          summary: "Verify the rolling update process.",
          whyNeeded: "To understand how minReadySeconds affects a rolling update.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Verify the pods are being updated."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the Deployment has been updated."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-22",
      environment: "kubernetes",
      description: "This lab demonstrates how to use progressDeadlineSeconds to detect stuck rollouts in a Kubernetes cluster.",
      objective: "Understand the concept of progressDeadlineSeconds and its role in detecting stuck rollouts.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your preferred method to create a Kubernetes cluster: kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster using your preferred method.",
          whyNeeded: "To have a Kubernetes cluster to work with.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCLuster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy a Sample Application",
          instruction: "Deploy a sample application to your Kubernetes cluster.",
          summary: "Deploy a sample application to your cluster.",
          whyNeeded: "To have an application to roll out and detect stuck rollouts.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/master/guestbook/all-in-one/guestbook-all-in-one.yaml",
              explanation: "Deploy the Guestbook application to your cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Rollout with progressDeadlineSeconds",
          instruction: "Create a rollout with progressDeadlineSeconds set to a value that will cause the rollout to fail.",
          summary: "Create a rollout with progressDeadlineSeconds.",
          whyNeeded: "To demonstrate how progressDeadlineSeconds can detect stuck rollouts.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl rollout create deployment my-deployment --image=nginx --replicas=10 --progressDeadlineSeconds=30",
              explanation: "Create a deployment with progressDeadlineSeconds set to 30 seconds."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Rollout Status",
          instruction: "Verify the status of the rollout using kubectl.",
          summary: "Verify the rollout status.",
          whyNeeded: "To check if the rollout has failed due to progressDeadlineSeconds.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl rollout status deployment/my-deployment",
              explanation: "Verify the status of the deployment."
            }
          ]
        },
        {
          id: "step-5",
          title: "Clean Up",
          instruction: "Clean up the resources created in this lab.",
          summary: "Clean up resources.",
          whyNeeded: "To avoid unnecessary resource usage.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl delete deployment my-deployment",
              explanation: "Delete the deployment."
            },
            {
              text: "kubeadm reset",
              explanation: "Reset the Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-23",
      environment: "kubernetes",
      description: "Deploy a StatefulSet and Verify Ordered Pod Creation",
      objective: "In this lab, you will learn how to deploy a StatefulSet and verify ordered pod creation in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster to deploy the StatefulSet.",
          whyNeeded: "To deploy the StatefulSet, you need a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKScluster",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a StatefulSet YAML Manifest",
          instruction: "Create a StatefulSet YAML manifest using your preferred text editor.",
          summary: "Create a StatefulSet YAML manifest to deploy the StatefulSet.",
          whyNeeded: "To deploy the StatefulSet, you need a YAML manifest.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "nano statefulset.yaml",
              explanation: "Open a text editor to create the StatefulSet YAML manifest."
            },
            {
              text: "cat statefulset.yaml",
              explanation: "View the StatefulSet YAML manifest."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the StatefulSet YAML Manifest",
          instruction: "Apply the StatefulSet YAML manifest to the Kubernetes cluster.",
          summary: "Apply the StatefulSet YAML manifest to the Kubernetes cluster.",
          whyNeeded: "To deploy the StatefulSet, you need to apply the YAML manifest.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f statefulset.yaml",
              explanation: "Apply the StatefulSet YAML manifest to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Ordered Pod Creation",
          instruction: "Verify that the pods are created in the correct order.",
          summary: "Verify that the pods are created in the correct order.",
          whyNeeded: "To ensure that the StatefulSet is deployed correctly, you need to verify that the pods are created in the correct order.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "View the pods in the Kubernetes cluster."
            },
            {
              text: "kubectl describe pod <pod-name>",
              explanation: "View the details of a specific pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-24",
      environment: "kubernetes",
      description: "Update a StatefulSet with RollingUpdate and Partition in Kubernetes.",
      objective: "Update a StatefulSet with RollingUpdate and Partition to ensure high availability and minimize downtime.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a StatefulSet with RollingUpdate and Partition",
          instruction: "Create a StatefulSet with RollingUpdate and Partition using kubeadm, AKS, or EKS.",
          summary: "Create a StatefulSet with RollingUpdate and Partition.",
          whyNeeded: "To ensure high availability and minimize downtime when updating a StatefulSet.",
          pillarConnection: "Reliability",
          repository: {
            name: "statefulset-lab",
            url: "https://github.com/statefulset-lab",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f statefulset.yaml",
              explanation: "Apply the StatefulSet configuration from the statefulset.yaml file."
            },
            {
              text: "kubectl get statefulsets",
              explanation: "Verify the StatefulSet has been created successfully."
            }
          ]
        },
        {
          id: "step-2",
          title: "Update the StatefulSet with RollingUpdate and Partition",
          instruction: "Update the StatefulSet with RollingUpdate and Partition using kubeadm, AKS, or EKS.",
          summary: "Update the StatefulSet with RollingUpdate and Partition.",
          whyNeeded: "To ensure high availability and minimize downtime when updating a StatefulSet.",
          pillarConnection: "Reliability",
          repository: {
            name: "statefulset-lab",
            url: "https://github.com/statefulset-lab",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl patch statefulsets my-statefulset -p '{\"spec\":{\"updateStrategy\":{\"type\":\"RollingUpdate\"}}}'",
              explanation: "Update the StatefulSet with RollingUpdate strategy."
            },
            {
              text: "kubectl patch statefulsets my-statefulset -p '{\"spec\":{\"updateStrategy\":{\"rollingUpdate\":{\"partition\":1}}}}'",
              explanation: "Update the StatefulSet with Partition."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the StatefulSet with RollingUpdate and Partition",
          instruction: "Verify the StatefulSet with RollingUpdate and Partition using kubeadm, AKS, or EKS.",
          summary: "Verify the StatefulSet with RollingUpdate and Partition.",
          whyNeeded: "To ensure the StatefulSet has been updated successfully.",
          pillarConnection: "Reliability",
          repository: {
            name: "statefulset-lab",
            url: "https://github.com/statefulset-lab",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get statefulsets",
              explanation: "Verify the StatefulSet has been updated successfully."
            },
            {
              text: "kubectl describe statefulsets my-statefulset",
              explanation: "Verify the StatefulSet with RollingUpdate and Partition."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-25",
      environment: "kubernetes",
      description: "Deploy a DaemonSet and Verify One Pod per Node",
      objective: "Create a DaemonSet that runs a single pod on each node in the cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster for the lab.",
          whyNeeded: "To deploy the DaemonSet, we need a running Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKSCluster",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a DaemonSet YAML Manifest",
          instruction: "Create a YAML manifest for the DaemonSet.",
          summary: "Create a YAML manifest for the DaemonSet.",
          whyNeeded: "To deploy the DaemonSet, we need a YAML manifest.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "cat > daemonset.yaml << EOF",
              explanation: "Create a new file called daemonset.yaml."
            },
            {
              text: "apiVersion: apps/v1\nkind: DaemonSet\nmetadata:\n  name: my-daemonset\nspec:\n  selector:\n    matchLabels:\n      name: my-daemonset\n  template:\n    metadata:\n      labels:\n        name: my-daemonset\n    spec:\n      containers:\n      - name: my-container\n        image: my-image",
              explanation: "Create the YAML manifest for the DaemonSet."
            },
            {
              text: "EOF",
              explanation: "End the YAML manifest."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the DaemonSet YAML Manifest",
          instruction: "Apply the YAML manifest to the Kubernetes cluster.",
          summary: "Apply the YAML manifest to the Kubernetes cluster.",
          whyNeeded: "To deploy the DaemonSet, we need to apply the YAML manifest.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f daemonset.yaml",
              explanation: "Apply the YAML manifest to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the DaemonSet",
          instruction: "Verify that the DaemonSet is running and has one pod per node.",
          summary: "Verify that the DaemonSet is running and has one pod per node.",
          whyNeeded: "To ensure that the DaemonSet is deployed correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get daemonsets",
              explanation: "Get the list of DaemonSets."
            },
            {
              text: "kubectl get pods -o wide",
              explanation: "Get the list of pods with node information."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-26",
      environment: "kubernetes",
      description: "Update a DaemonSet and Observe Node-by-node Rollout",
      objective: "Update a DaemonSet and observe the node-by-node rollout process in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 200,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a DaemonSet YAML Manifest",
          instruction: "Create a YAML file named `daemonset.yaml` with the following content for a DaemonSet that runs a simple web server.",
          summary: "Create a YAML file for a DaemonSet.",
          whyNeeded: "To define the DaemonSet configuration.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'apiVersion: apps/v1\\nkind: DaemonSet\\nmetadata:\\n  name: web-server\\nspec:\\n  selector:\\n    matchLabels:\\n      app: web-server\\n  template:\\n    metadata:\\n      labels:\\n        app: web-server\\n    spec:\\n      containers:\\n      - name: web-server\\n        image: nginx:latest\\n        ports:\\n        - containerPort: 80' > daemonset.yaml",
              explanation: "Create the DaemonSet YAML file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Apply the DaemonSet YAML Manifest",
          instruction: "Apply the DaemonSet YAML manifest to the Kubernetes cluster using the following command. This will create the DaemonSet and start rolling out the web server pods to the nodes.",
          summary: "Apply the DaemonSet YAML manifest.",
          whyNeeded: "To create the DaemonSet and start the rollout process.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f daemonset.yaml",
              explanation: "Apply the DaemonSet YAML manifest."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the DaemonSet Rollout",
          instruction: "Verify the DaemonSet rollout by checking the status of the rollout using the following command. This will show the current rollout status and the number of nodes that have been updated.",
          summary: "Verify the DaemonSet rollout.",
          whyNeeded: "To check the progress of the rollout.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl rollout status daemonset/web-server",
              explanation: "Verify the DaemonSet rollout status."
            }
          ]
        },
        {
          id: "step-4",
          title: "Observe the Node-by-node Rollout",
          instruction: "Observe the node-by-node rollout by checking the pods on each node using the following command. This will show the pods running on each node and the status of the rollout.",
          summary: "Observe the node-by-node rollout.",
          whyNeeded: "To observe the rollout process on each node.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get pods -o wide",
              explanation: "Observe the node-by-node rollout."
            }
          ]
        },
        {
          id: "step-5",
          title: "Update the DaemonSet Image",
          instruction: "Update the DaemonSet image by editing the DaemonSet YAML manifest and changing the image to a new version. Then, apply the updated YAML manifest to the Kubernetes cluster.",
          summary: "Update the DaemonSet image.",
          whyNeeded: "To update the DaemonSet image and trigger a new rollout.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl edit daemonset/web-server",
              explanation: "Update the DaemonSet image."
            },
            {
              text: "kubectl apply -f daemonset.yaml",
              explanation: "Apply the updated DaemonSet YAML manifest."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-10",
      environment: "kubernetes",
      description: "This lab demonstrates how to use an init container to wait for a dependency in a Kubernetes pod.",
      objective: "Design and deploy a Kubernetes pod that uses an init container to wait for a dependency.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster to deploy the pod.",
          whyNeeded: "To deploy the pod and test the init container.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKS Cluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment YAML File",
          instruction: "Create a deployment YAML file that defines the pod with an init container.",
          summary: "Create a deployment YAML file to define the pod.",
          whyNeeded: "To define the pod and its init container.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "nano deployment.yaml",
              explanation: "Create a new file called deployment.yaml."
            },
            {
              text: "cat deployment.yaml",
              explanation: "View the contents of the deployment.yaml file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Define the Init Container in the Deployment YAML File",
          instruction: "Define the init container in the deployment YAML file.",
          summary: "Define the init container in the deployment YAML file.",
          whyNeeded: "To define the init container and its dependencies.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: apps/v1\\nkind: Deployment\\nmetadata:\\n  name: my-deployment\\nspec:\\n  replicas: 1\\n  selector:\\n    matchLabels:\\n      app: my-app\\n  template:\\n    metadata:\\n      labels:\\n        app: my-app\\n    spec:\\n      containers:\\n      - name: my-container\\n        image: my-image\\n        initContainers:\\n        - name: init-container\\n          image: init-image\\n          command: [\"sleep\", \"30\"]\" > deployment.yaml",
              explanation: "Define the init container in the deployment YAML file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Apply the Deployment YAML File",
          instruction: "Apply the deployment YAML file to the Kubernetes cluster.",
          summary: "Apply the deployment YAML file to the Kubernetes cluster.",
          whyNeeded: "To deploy the pod and its init container.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Init Container",
          instruction: "Verify that the init container has completed successfully.",
          summary: "Verify that the init container has completed successfully.",
          whyNeeded: "To ensure that the init container has completed successfully.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "View the status of the pods in the Kubernetes cluster."
            },
            {
              text: "kubectl logs init-container",
              explanation: "View the logs of the init container."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-17",
      environment: "kubernetes",
      description: "This lab demonstrates the use of a Persistent Volume in a Pod.",
      objective: "Create a Pod that uses a Persistent Volume to store data.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Persistent Volume (PV)",
          instruction: "Create a Persistent Volume (PV) using the following YAML manifest. You can also use the AKS or EKS CLI to create a PV.",
          summary: "Create a Persistent Volume (PV) for the Pod.",
          whyNeeded: "To provide a persistent storage for the Pod.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f pv.yaml",
              explanation: "Apply the PV YAML manifest to create the Persistent Volume."
            },
            {
              text: "az aks create-pv -g <resource_group> -n <cluster_name> --pv-name <pv_name>",
              explanation: "Create a PV using the AKS CLI (Azure Kubernetes Service).",
              options: "Replace <resource_group>, <cluster_name>, and <pv_name> with your actual values."
            },
            {
              text: "eksctl create pv --cluster <cluster_name> --pv-name <pv_name>",
              explanation: "Create a PV using the EKS CLI (Elastic Kubernetes Service).",
              options: "Replace <cluster_name> and <pv_name> with your actual values."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Persistent Volume Claim (PVC)",
          instruction: "Create a Persistent Volume Claim (PVC) using the following YAML manifest. You can also use the AKS or EKS CLI to create a PVC.",
          summary: "Create a Persistent Volume Claim (PVC) for the Pod.",
          whyNeeded: "To request a Persistent Volume from the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f pvc.yaml",
              explanation: "Apply the PVC YAML manifest to create the Persistent Volume Claim."
            },
            {
              text: "az aks create-pvc -g <resource_group> -n <cluster_name> --pvc-name <pvc_name>",
              explanation: "Create a PVC using the AKS CLI (Azure Kubernetes Service).",
              options: "Replace <resource_group>, <cluster_name>, and <pvc_name> with your actual values."
            },
            {
              text: "eksctl create pvc --cluster <cluster_name> --pvc-name <pvc_name>",
              explanation: "Create a PVC using the EKS CLI (Elastic Kubernetes Service).",
              options: "Replace <cluster_name> and <pvc_name> with your actual values."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Pod that uses the PVC",
          instruction: "Create a Pod that uses the PVC by referencing the PVC name in the Pod YAML manifest. You can also use the AKS or EKS CLI to create a Pod.",
          summary: "Create a Pod that uses the PVC.",
          whyNeeded: "To use the Persistent Volume Claim (PVC) in the Pod.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f pod.yaml",
              explanation: "Apply the Pod YAML manifest to create the Pod."
            },
            {
              text: "az aks create-pod -g <resource_group> -n <cluster_name> --pod-name <pod_name>",
              explanation: "Create a Pod using the AKS CLI (Azure Kubernetes Service).",
              options: "Replace <resource_group>, <cluster_name>, and <pod_name> with your actual values."
            },
            {
              text: "eksctl create pod --cluster <cluster_name> --pod-name <pod_name>",
              explanation: "Create a Pod using the EKS CLI (Elastic Kubernetes Service).",
              options: "Replace <cluster_name> and <pod_name> with your actual values."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-28",
      environment: "kubernetes",
      description: "Implement Canary Image Version in a Deployment",
      objective: "Implement a canary deployment strategy by rolling out a new image version to a subset of replicas",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Deployment with a Canary Strategy",
          instruction: "Create a new deployment with a canary strategy using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Create a new deployment with a canary strategy",
          whyNeeded: "To implement a canary deployment strategy and roll out a new image version to a subset of replicas",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-1-28",
            url: "https://github.com/your-username/ckad-1-28",
            explanation: "Clone this repository to run locally or push your work to GitHub"
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/kubernetes/master/examples/deployment/canary.yaml",
              explanation: "Apply the canary deployment YAML file to create a new deployment"
            }
          ]
        },
        {
          id: "step-2",
          title: "Update the Deployment with a New Image Version",
          instruction: "Update the deployment with a new image version using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Update the deployment with a new image version",
          whyNeeded: "To roll out a new image version to a subset of replicas",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-1-28",
            url: "https://github.com/your-username/ckad-1-28",
            explanation: "Clone this repository to run locally or push your work to GitHub"
          },
          commands: [
            {
              text: "kubectl set image deployment/my-deployment my-container=my-image:latest",
              explanation: "Update the deployment with a new image version"
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Canary Deployment",
          instruction: "Verify the canary deployment by checking the rollout status and logs using the following commands. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Verify the canary deployment",
          whyNeeded: "To ensure the canary deployment is successful and the new image version is rolled out correctly",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-1-28",
            url: "https://github.com/your-username/ckad-1-28",
            explanation: "Clone this repository to run locally or push your work to GitHub"
          },
          commands: [
            {
              text: "kubectl rollout status deployment/my-deployment",
              explanation: "Check the rollout status of the deployment"
            },
            {
              text: "kubectl logs deployment/my-deployment -c my-container",
              explanation: "Check the logs of the deployment"
            }
          ]
        },
        {
          id: "step-4",
          title: "Clean Up Resources",
          instruction: "Clean up resources by deleting the deployment and its associated resources using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Clean up resources",
          whyNeeded: "To remove unnecessary resources and avoid costs",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-1-28",
            url: "https://github.com/your-username/ckad-1-28",
            explanation: "Clone this repository to run locally or push your work to GitHub"
          },
          commands: [
            {
              text: "kubectl delete deployment my-deployment",
              explanation: "Delete the deployment and its associated resources"
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-1-37",
      environment: "kubernetes",
      description: "Configure imagePullPolicy: Always vs IfNotPresent lab.",
      objective: "Understand the difference between imagePullPolicy: Always and IfNotPresent in Kubernetes.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster for testing.",
          whyNeeded: "To test the imagePullPolicy configurations.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKScluster",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy a Pod with imagePullPolicy: Always",
          instruction: "Deploy a pod with imagePullPolicy set to Always.",
          summary: "Deploy a pod with Always imagePullPolicy.",
          whyNeeded: "To test the Always imagePullPolicy.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/kubernetes/master/examples/pod/pod.yaml",
              explanation: "Apply the pod.yaml manifest to deploy a pod."
            },
            {
              text: "kubectl get pod -o yaml",
              explanation: "Get the pod details in YAML format."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy a Pod with imagePullPolicy: IfNotPresent",
          instruction: "Deploy a pod with imagePullPolicy set to IfNotPresent.",
          summary: "Deploy a pod with IfNotPresent imagePullPolicy.",
          whyNeeded: "To test the IfNotPresent imagePullPolicy.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/kubernetes/master/examples/pod/pod-if-not-present.yaml",
              explanation: "Apply the pod-if-not-present.yaml manifest to deploy a pod."
            },
            {
              text: "kubectl get pod -o yaml",
              explanation: "Get the pod details in YAML format."
            }
          ]
        },
        {
          id: "step-4",
          title: "Compare the Results",
          instruction: "Compare the results of the Always and IfNotPresent imagePullPolicies.",
          summary: "Compare the results of the Always and IfNotPresent imagePullPolicies.",
          whyNeeded: "To understand the difference between the two imagePullPolicies.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl describe pod <pod-name>",
              explanation: "Get the pod details in a human-readable format."
            },
            {
              text: "kubectl logs <pod-name>",
              explanation: "Get the pod logs."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-27",
      environment: "kubernetes",
      description: "Practice using kubectl diff to review changes before applying them to a Kubernetes cluster.",
      objective: "Understand the importance of reviewing changes before applying them to a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS. For this example, we will use kubeadm.",
          summary: "Create a Kubernetes cluster for testing.",
          whyNeeded: "To have a cluster to apply changes to.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "kubectl get nodes",
              explanation: "Verify the cluster nodes are available."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment YAML File",
          instruction: "Create a deployment YAML file to apply to the cluster. You can use the following example or create your own.",
          summary: "Create a deployment YAML file.",
          whyNeeded: "To have a file to apply to the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "nano deployment.yaml",
              explanation: "Create a new file called deployment.yaml."
            },
            {
              text: "cat deployment.yaml",
              explanation: "View the contents of the deployment.yaml file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the Deployment YAML File",
          instruction: "Apply the deployment YAML file to the cluster using kubectl apply.",
          summary: "Apply the deployment YAML file.",
          whyNeeded: "To apply the changes to the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Use kubectl diff to Review Changes",
          instruction: "Use kubectl diff to review the changes that will be applied to the cluster.",
          summary: "Review the changes using kubectl diff.",
          whyNeeded: "To review the changes before applying them to the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl diff -f deployment.yaml",
              explanation: "Review the changes that will be applied to the cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Apply the Changes with kubectl apply",
          instruction: "Apply the changes to the cluster using kubectl apply.",
          summary: "Apply the changes to the cluster.",
          whyNeeded: "To apply the changes to the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the changes to the cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-28",
      environment: "kubernetes",
      description: "Dry-run an Apply and Inspect the Planned Change lab.",
      objective: "Understand how to perform a dry-run of an apply operation and inspect the planned change in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster.",
          whyNeeded: "To have a Kubernetes cluster to perform the dry-run apply operation.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Apply the Configuration",
          instruction: "Apply the configuration to the Kubernetes cluster using kubectl apply.",
          summary: "Apply the configuration to the Kubernetes cluster.",
          whyNeeded: "To apply the configuration to the Kubernetes cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the configuration to the Kubernetes cluster using kubectl apply."
            }
          ]
        },
        {
          id: "step-3",
          title: "Dry-run the Apply Operation",
          instruction: "Perform a dry-run of the apply operation using kubectl apply --dry-run.",
          summary: "Perform a dry-run of the apply operation.",
          whyNeeded: "To see the planned change without actually applying it.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply --dry-run -f deployment.yaml",
              explanation: "Perform a dry-run of the apply operation using kubectl apply --dry-run."
            }
          ]
        },
        {
          id: "step-4",
          title: "Inspect the Planned Change",
          instruction: "Inspect the planned change using kubectl diff.",
          summary: "Inspect the planned change.",
          whyNeeded: "To see the changes that will be made to the Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl diff -f deployment.yaml",
              explanation: "Inspect the planned change using kubectl diff."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-29",
      environment: "kubernetes",
      description: "In this lab, you will learn how to deploy an application with server-side apply in a Kubernetes cluster.",
      objective: "Deploy an application with server-side apply in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster.",
          whyNeeded: "To deploy an application with server-side apply, you need a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKS_cluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKS_cluster",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment YAML File",
          instruction: "Create a deployment YAML file that uses server-side apply.",
          summary: "Create a deployment YAML file.",
          whyNeeded: "To deploy an application with server-side apply, you need a deployment YAML file.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment myapp --image=nginx:latest",
              explanation: "Create a deployment using kubectl."
            },
            {
              text: "kubectl get deployments",
              explanation: "Get the list of deployments."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file using kubectl."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the Deployment YAML File",
          instruction: "Apply the deployment YAML file to the Kubernetes cluster.",
          summary: "Apply the deployment YAML file.",
          whyNeeded: "To deploy an application with server-side apply, you need to apply the deployment YAML file.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file using kubectl."
            },
            {
              text: "kubectl get deployments",
              explanation: "Get the list of deployments."
            },
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-30",
      environment: "kubernetes",
      description: "Implement GitOps Deploy Loop with ArgoCD App of Apps",
      objective: "Design and implement a GitOps deploy loop using ArgoCD App of Apps",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Set up ArgoCD",
          instruction: "Choose your Kubernetes cluster setup: kubeadm, AKS, or EKS",
          summary: "Set up ArgoCD on your Kubernetes cluster",
          whyNeeded: "ArgoCD is a declarative, GitOps-based continuous delivery tool for Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace argocd",
              explanation: "Create the ArgoCD namespace"
            },
            {
              text: "kubectl create secret generic argocd-registry --from-literal=username=<username> --from-literal=password=<password>",
              explanation: "Create a secret for the ArgoCD registry"
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Install ArgoCD",
          instruction: "Choose your Kubernetes cluster setup: kubeadm, AKS, or EKS",
          summary: "Install ArgoCD on your Kubernetes cluster",
          whyNeeded: "ArgoCD is a declarative, GitOps-based continuous delivery tool for Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace argocd",
              explanation: "Create the ArgoCD namespace"
            },
            {
              text: "kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml",
              explanation: "Apply the ArgoCD installation manifest"
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create an App of Apps",
          instruction: "Choose your Kubernetes cluster setup: kubeadm, AKS, or EKS",
          summary: "Create an App of Apps in ArgoCD",
          whyNeeded: "App of Apps is a feature in ArgoCD that allows you to manage multiple applications as a single unit.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "argocd app create my-app-of-apps --repo https://github.com/my-lab-repo --path apps/my-app",
              explanation: "Create an App of Apps in ArgoCD"
            },
            {
              text: "argocd app sync my-app-of-apps",
              explanation: "Sync the App of Apps"
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Configure the Deploy Loop",
          instruction: "Choose your Kubernetes cluster setup: kubeadm, AKS, or EKS",
          summary: "Configure the deploy loop in ArgoCD",
          whyNeeded: "The deploy loop is a critical component of GitOps, ensuring that your applications are always up-to-date.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "argocd app set my-app-of-apps --set deploymentStrategy=bluegreen",
              explanation: "Configure the deploy loop to use a blue-green deployment strategy"
            },
            {
              text: "argocd app set my-app-of-apps --set canaryAnalysis=true",
              explanation: "Configure the deploy loop to perform canary analysis"
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Test the Deploy Loop",
          instruction: "Choose your Kubernetes cluster setup: kubeadm, AKS, or EKS",
          summary: "Test the deploy loop in ArgoCD",
          whyNeeded: "Testing the deploy loop ensures that it is working correctly and that your applications are being updated successfully.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "argocd app sync my-app-of-apps",
              explanation: "Sync the App of Apps to test the deploy loop"
            },
            {
              text: "kubectl get deployments -n my-namespace",
              explanation: "Verify that the deployments are being updated correctly"
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-31",
      environment: "kubernetes",
      description: "Write a Helm Chart for a Simple Web App from Scratch",
      objective: "Create a Helm Chart for a simple web app and deploy it to a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Set up a Kubernetes Cluster",
          instruction: "Choose your Kubernetes cluster setup: kubeadm (default), AKS, or EKS.",
          summary: "Set up a Kubernetes cluster for deployment.",
          whyNeeded: "To deploy the Helm Chart, a Kubernetes cluster is required.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCLuster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Helm Chart",
          instruction: "Create a new Helm Chart using the 'helm create' command.",
          summary: "Create a new Helm Chart for the simple web app.",
          whyNeeded: "To package and deploy the web app, a Helm Chart is required.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm create my-web-app",
              explanation: "Create a new Helm Chart using the 'helm create' command."
            }
          ]
        },
        {
          id: "step-3",
          title: "Define the Web App Deployment",
          instruction: "Update the Helm Chart to include a deployment for the web app.",
          summary: "Define the deployment for the simple web app.",
          whyNeeded: "To deploy the web app, a deployment must be defined in the Helm Chart.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: apps/v1\\nkinds: Deployment\\nmetadata:\\n  name: my-web-app\\nspec:\\n  replicas: 1\\n  selector:\\n    matchLabels:\\n      app: my-web-app\\n  template:\\n    metadata:\\n      labels:\\n        app: my-web-app\\n    spec:\\n      containers:\\n      - name: my-web-app\\n        image: nginx:latest\\n        ports:\\n        - containerPort: 80\" > values.yaml",
              explanation: "Update the Helm Chart to include a deployment for the web app."
            }
          ]
        },
        {
          id: "step-4",
          title: "Define the Web App Service",
          instruction: "Update the Helm Chart to include a service for the web app.",
          summary: "Define the service for the simple web app.",
          whyNeeded: "To expose the web app to the outside world, a service must be defined in the Helm Chart.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: v1\\nkinds: Service\\nmetadata:\\n  name: my-web-app\\nspec:\\n  selector:\\n    app: my-web-app\\n  ports:\\n  - name: http\\n    port: 80\\n    targetPort: 80\\n  type: LoadBalancer\" > values.yaml",
              explanation: "Update the Helm Chart to include a service for the web app."
            }
          ]
        },
        {
          id: "step-5",
          title: "Install the Helm Chart",
          instruction: "Install the Helm Chart using the 'helm install' command.",
          summary: "Install the Helm Chart for the simple web app.",
          whyNeeded: "To deploy the web app, the Helm Chart must be installed.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install my-web-app",
              explanation: "Install the Helm Chart using the 'helm install' command."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-35",
      environment: "kubernetes",
      description: "In this lab, you will learn how to pin a deployment to a specific node with nodeSelector in Kubernetes.",
      objective: "Pin a deployment to a specific node with nodeSelector.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster.",
          whyNeeded: "To deploy and manage applications in a containerized environment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment YAML File",
          instruction: "Create a deployment YAML file with a nodeSelector.",
          summary: "Create a deployment YAML file.",
          whyNeeded: "To specify the node where the deployment should run.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "cat > deployment.yaml <<EOF",
              explanation: "Create a new file called deployment.yaml."
            },
            {
              text: "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: my-deployment\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: my-app\n  template:\n    metadata:\n      labels:\n        app: my-app\n    spec:\n      containers:\n      - name: my-container\n        image: nginx:latest\n        nodeSelector:\n          kubernetes.io/hostname: my-node\nEOF",
              explanation: "Write the deployment YAML file."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Deployment",
          instruction: "Verify that the deployment is running on the specified node.",
          summary: "Verify the deployment.",
          whyNeeded: "To ensure that the deployment is running correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the list of deployments."
            },
            {
              text: "kubectl get pods -o wide",
              explanation: "Get the list of pods with node information."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-37",
      environment: "kubernetes",
      description: "Verify Deployment Readiness with rollout status in Kubernetes.",
      objective: "In this lab, you will learn how to verify deployment readiness with rollout status in Kubernetes.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Verify Deployment Readiness with rollout status",
          instruction: "Verify deployment readiness with rollout status using kubeadm, AKS, or EKS.",
          summary: "Verify deployment readiness with rollout status.",
          whyNeeded: "To ensure that the deployment is ready and stable before exposing it to users.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl rollout status deployment <deployment-name>",
              explanation: "Verify deployment readiness with rollout status."
            },
            {
              text: "kubectl describe deployment <deployment-name>",
              explanation: "Get detailed information about the deployment."
            }
          ]
        },
        {
          id: "step-2",
          title: "Verify Deployment Readiness with rollout status using AKS",
          instruction: "Verify deployment readiness with rollout status using AKS.",
          summary: "Verify deployment readiness with rollout status using AKS.",
          whyNeeded: "To ensure that the deployment is ready and stable before exposing it to users.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "az aks get-credentials --resource-group <resource-group-name> --name <aks-cluster-name>",
              explanation: "Get AKS cluster credentials."
            },
            {
              text: "kubectl rollout status deployment <deployment-name>",
              explanation: "Verify deployment readiness with rollout status."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Deployment Readiness with rollout status using EKS",
          instruction: "Verify deployment readiness with rollout status using EKS.",
          summary: "Verify deployment readiness with rollout status using EKS.",
          whyNeeded: "To ensure that the deployment is ready and stable before exposing it to users.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "aws eks --region <region> update-kubeconfig --name <eks-cluster-name>",
              explanation: "Get EKS cluster credentials."
            },
            {
              text: "kubectl rollout status deployment <deployment-name>",
              explanation: "Verify deployment readiness with rollout status."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Deployment Readiness with rollout status using kubeadm",
          instruction: "Verify deployment readiness with rollout status using kubeadm.",
          summary: "Verify deployment readiness with rollout status using kubeadm.",
          whyNeeded: "To ensure that the deployment is ready and stable before exposing it to users.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr <pod-network-cidr>",
              explanation: "Initialize kubeadm with a pod network CIDR."
            },
            {
              text: "kubectl rollout status deployment <deployment-name>",
              explanation: "Verify deployment readiness with rollout status."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-2-39",
      environment: "kubernetes",
      description: "Implement a Zero-downtime Deploy with PreStop Hook",
      objective: "Configure a Kubernetes deployment with a PreStop hook to enable zero-downtime deployments.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Deployment with a PreStop Hook",
          instruction: "Create a Kubernetes deployment with a PreStop hook using the following command. You can use kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes deployment with a PreStop hook.",
          whyNeeded: "A PreStop hook allows you to perform cleanup tasks before a pod is terminated, enabling zero-downtime deployments.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration from the deployment.yaml file."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify that the deployment has been created successfully."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a PreStop Hook",
          instruction: "Create a PreStop hook using a container that runs a script to perform cleanup tasks before a pod is terminated.",
          summary: "Create a PreStop hook.",
          whyNeeded: "A PreStop hook allows you to perform cleanup tasks before a pod is terminated, enabling zero-downtime deployments.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx --dry-run=client -o yaml > deployment.yaml",
              explanation: "Create a deployment configuration with a PreStop hook."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration from the deployment.yaml file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the PreStop Hook",
          instruction: "Verify that the PreStop hook is working correctly by scaling the deployment and checking the logs.",
          summary: "Verify the PreStop hook.",
          whyNeeded: "Verify that the PreStop hook is working correctly to ensure zero-downtime deployments.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl scale deployment my-deployment --replicas=0",
              explanation: "Scale the deployment to zero replicas."
            },
            {
              text: "kubectl logs -f my-deployment",
              explanation: "Check the logs of the deployment to verify that the PreStop hook is working correctly."
            }
          ]
        },
        {
          id: "step-4",
          title: "Implement Zero-Downtime Deployment",
          instruction: "Implement zero-downtime deployment by using a rolling update strategy.",
          summary: "Implement zero-downtime deployment.",
          whyNeeded: "Implement zero-downtime deployment to ensure that the application is always available.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl rollout status deployment my-deployment",
              explanation: "Verify that the deployment has been rolled out successfully."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify that the deployment has been rolled out successfully."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-3-01",
      environment: "kubernetes",
      description: "Configure a Liveness Probe (HTTP GET) to ensure the health of a containerized application.",
      objective: "Design and implement a Liveness Probe using an HTTP GET request to monitor the health of a containerized application.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Deployment with a Liveness Probe",
          instruction: "Create a Kubernetes Deployment with a Liveness Probe using the kubeadm, AKS, or EKS platform.",
          summary: "Create a Deployment with a Liveness Probe to monitor the health of a containerized application.",
          whyNeeded: "A Liveness Probe is necessary to ensure the health of a containerized application and restart it if it becomes unresponsive.",
          pillarConnection: "Reliability",
          repository: {
            name: "ckad-3-01-liveness-probe",
            url: "https://github.com/your-username/ckad-3-01-liveness-probe",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment liveness-probe --image=nginx:latest",
              explanation: "Create a Deployment named liveness-probe using the nginx:latest image."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the Deployment was created successfully."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure a Liveness Probe using an HTTP GET Request",
          instruction: "Configure a Liveness Probe using an HTTP GET request to monitor the health of a containerized application.",
          summary: "Configure a Liveness Probe to send an HTTP GET request to the application and restart it if it becomes unresponsive.",
          whyNeeded: "A Liveness Probe is necessary to ensure the health of a containerized application and restart it if it becomes unresponsive.",
          pillarConnection: "Reliability",
          repository: {
            name: "ckad-3-01-liveness-probe",
            url: "https://github.com/your-username/ckad-3-01-liveness-probe",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl set probe deployment liveness-probe --readiness --http-get --path=/ --timeout=10s",
              explanation: "Configure a Liveness Probe to send an HTTP GET request to the application and restart it if it becomes unresponsive."
            },
            {
              text: "kubectl get deployment liveness-probe -o yaml",
              explanation: "Verify the Liveness Probe was configured successfully."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Liveness Probe",
          instruction: "Verify the Liveness Probe is working correctly by simulating a failure and checking the application's status.",
          summary: "Verify the Liveness Probe is working correctly by simulating a failure and checking the application's status.",
          whyNeeded: "Verify the Liveness Probe is working correctly to ensure the health of a containerized application.",
          pillarConnection: "Reliability",
          repository: {
            name: "ckad-3-01-liveness-probe",
            url: "https://github.com/your-username/ckad-3-01-liveness-probe",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it liveness-probe-<pod-name> -- /bin/sh -c 'while true; do echo \"Hello World\"; sleep 1; done'",
              explanation: "Simulate a failure by running a script that will cause the application to become unresponsive."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the application was restarted successfully."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-3-03",
      environment: "kubernetes",
      description: "Configure a Liveness Probe (Exec Command) to ensure a container is running and responding to requests.",
      objective: "Configure a Liveness Probe using the Exec Command to monitor the health of a container.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment with a Liveness Probe using the Exec Command",
          instruction: "Create a deployment with a liveness probe using the Exec Command on your preferred Kubernetes platform (kubeadm, AKS, or EKS).",
          summary: "Create a deployment with a liveness probe.",
          whyNeeded: "A liveness probe ensures a container is running and responding to requests.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-liveness-probe-repo",
            url: "https://github.com/my-liveness-probe-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/kubernetes/master/examples/pod-network/pod-network.yaml",
              explanation: "Apply the pod network example deployment."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment is created."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure the Liveness Probe using the Exec Command",
          instruction: "Configure the liveness probe using the Exec Command on your preferred Kubernetes platform (kubeadm, AKS, or EKS).",
          summary: "Configure the liveness probe.",
          whyNeeded: "A liveness probe ensures a container is running and responding to requests.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-liveness-probe-repo",
            url: "https://github.com/my-liveness-probe-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit deployment my-deployment",
              explanation: "Edit the deployment to add a liveness probe."
            },
            {
              text: "livenessProbe:\n  exec:\n    command: [\"/bin/echo\", \"Hello from the liveness probe\"]",
              explanation: "Configure the liveness probe using the Exec Command."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Liveness Probe",
          instruction: "Verify the liveness probe is working correctly on your preferred Kubernetes platform (kubeadm, AKS, or EKS).",
          summary: "Verify the liveness probe.",
          whyNeeded: "Verify the liveness probe is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-liveness-probe-repo",
            url: "https://github.com/my-liveness-probe-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment is running."
            },
            {
              text: "kubectl logs -f my-deployment",
              explanation: "Verify the liveness probe is working correctly."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-3-05",
      environment: "kubernetes",
      description: "Configure a Startup Probe for Slow-starting Apps",
      objective: "Configure a startup probe to detect slow-starting applications in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment with a Startup Probe",
          instruction: "Create a deployment with a startup probe using kubeadm, AKS, or EKS.",
          summary: "Create a deployment with a startup probe.",
          whyNeeded: "Startup probes are used to detect slow-starting applications and restart them.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment myapp --image=nginx:latest",
              explanation: "Create a deployment named myapp using the nginx:latest image."
            },
            {
              text: "kubectl expose deployment myapp --type=NodePort --port=80",
              explanation: "Expose the deployment as a NodePort service."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure a Startup Probe",
          instruction: "Configure a startup probe to detect slow-starting applications using kubeadm, AKS, or EKS.",
          summary: "Configure a startup probe.",
          whyNeeded: "Startup probes are used to detect slow-starting applications and restart them.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl set probe deployment myapp --readiness --initial-delay-seconds=10 --period-seconds=5",
              explanation: "Configure a readiness probe with an initial delay of 10 seconds and a period of 5 seconds."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Startup Probe",
          instruction: "Verify the startup probe is working correctly using kubeadm, AKS, or EKS.",
          summary: "Verify the startup probe.",
          whyNeeded: "Verify the startup probe is working correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments myapp",
              explanation: "Get the status of the deployment."
            },
            {
              text: "kubectl get pods myapp",
              explanation: "Get the status of the pods."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-3-08",
      environment: "kubernetes",
      description: "Stream Live Logs from a Running Container",
      objective: "Stream live logs from a running container using Kubernetes",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster for the lab.",
          whyNeeded: "To deploy and manage containers.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Deploy a Container",
          instruction: "Deploy a container using a YAML manifest.",
          summary: "Deploy a container for the lab.",
          whyNeeded: "To demonstrate container deployment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/v1.24/stress/stress.yaml",
              explanation: "Deploy a stress container using a YAML manifest."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/v1.24/nginx/nginx.yaml",
              explanation: "Deploy an NGINX container using a YAML manifest."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Stream Live Logs",
          instruction: "Stream live logs from the container using kubectl.",
          summary: "Stream live logs from the container.",
          whyNeeded: "To monitor container activity.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl logs -f <container-name>",
              explanation: "Stream live logs from the container using kubectl."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Optional: Push to GitHub",
          instruction: "Optional: Push your work to a GitHub repository.",
          summary: "Push your work to a GitHub repository.",
          whyNeeded: "To track changes and collaborate.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "git add . && git commit -m 'Lab commit' && git push origin main",
              explanation: "Push your work to a GitHub repository."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-3-10",
      environment: "kubernetes",
      description: "In this lab, you will learn how to read logs from a specific container in a multi-container pod.",
      objective: "Read logs from a specific container in a multi-container pod.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Multi-Container Pod",
          instruction: "Create a pod with multiple containers using the following YAML manifest. You can use kubeadm, AKS, or EKS. For this example, we will use kubeadm.",
          summary: "Create a pod with multiple containers.",
          whyNeeded: "To demonstrate reading logs from a specific container in a multi-container pod.",
          pillarConnection: "Security",
          repository: {
            name: "ckad-3-10-pod",
            url: "https://github.com/your-username/ckad-3-10-pod",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f pod.yaml",
              explanation: "Apply the YAML manifest to create the pod."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Get the Pod Name and Container Names",
          instruction: "Get the pod name and container names using the following command. You can use kubeadm, AKS, or EKS.",
          summary: "Get the pod name and container names.",
          whyNeeded: "To identify the pod and container to read logs from.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Get a list of running pods."
            },
            {
              text: "kubectl get pod <pod-name> -o yaml",
              explanation: "Get the pod details in YAML format."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Read Logs from a Specific Container",
          instruction: "Read logs from a specific container using the following command. You can use kubeadm, AKS, or EKS.",
          summary: "Read logs from a specific container.",
          whyNeeded: "To demonstrate reading logs from a specific container in a multi-container pod.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl logs <pod-name> -c <container-name>",
              explanation: "Read logs from a specific container in the pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-3-12",
      environment: "kubernetes",
      description: "Use kubectl get events to trace scheduling failure in a Kubernetes cluster.",
      objective: "Identify and troubleshoot scheduling failures in a Kubernetes cluster using kubectl get events.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform: kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster using your preferred platform.",
          whyNeeded: "To have a cluster to apply the kubectl get events command.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy a Pod",
          instruction: "Deploy a pod to your cluster using a YAML manifest.",
          summary: "Create a pod to test scheduling failure.",
          whyNeeded: "To have a pod to apply the kubectl get events command.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f pod.yaml",
              explanation: "Apply the pod YAML manifest to the cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Trigger a Scheduling Failure",
          instruction: "Trigger a scheduling failure by deleting a node.",
          summary: "Delete a node to trigger a scheduling failure.",
          whyNeeded: "To simulate a scheduling failure.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl delete node <node-name>",
              explanation: "Delete a node to trigger a scheduling failure."
            }
          ]
        },
        {
          id: "step-4",
          title: "Get Events",
          instruction: "Use kubectl get events to view the events related to the scheduling failure.",
          summary: "View the events related to the scheduling failure.",
          whyNeeded: "To identify the cause of the scheduling failure.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get events",
              explanation: "View the events related to the scheduling failure."
            }
          ]
        },
        {
          id: "step-5",
          title: "Troubleshoot the Scheduling Failure",
          instruction: "Use the events to troubleshoot the scheduling failure.",
          summary: "Identify the cause of the scheduling failure.",
          whyNeeded: "To resolve the scheduling failure.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl describe pod <pod-name>",
              explanation: "View the pod's description to identify the cause of the scheduling failure."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-3-15",
      environment: "kubernetes",
      description: "Expose custom metrics via the /metrics endpoint in a Kubernetes cluster.",
      objective: "Create a Kubernetes deployment that exposes custom metrics via the /metrics endpoint.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your preferred method to create a Kubernetes cluster: kubeadm (default), AKS, or EKS.",
          summary: "Create a Kubernetes cluster using your preferred method.",
          whyNeeded: "To deploy and test the custom metrics endpoint.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKScluster",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment for the Custom Metrics Endpoint",
          instruction: "Create a deployment YAML file to expose the custom metrics endpoint.",
          summary: "Create a deployment YAML file to expose the custom metrics endpoint.",
          whyNeeded: "To deploy the custom metrics endpoint in the Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment custom-metrics --image=nginx:latest",
              explanation: "Create a deployment for the custom metrics endpoint."
            },
            {
              text: "kubectl expose deployment custom-metrics --type=LoadBalancer --port=80",
              explanation: "Expose the deployment as a LoadBalancer service."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Service for the Custom Metrics Endpoint",
          instruction: "Create a service YAML file to expose the custom metrics endpoint.",
          summary: "Create a service YAML file to expose the custom metrics endpoint.",
          whyNeeded: "To expose the custom metrics endpoint to the outside world.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create service clusterip custom-metrics --tcp=80:80",
              explanation: "Create a ClusterIP service for the custom metrics endpoint."
            },
            {
              text: "kubectl create service nodeport custom-metrics --tcp=80:80",
              explanation: "Create a NodePort service for the custom metrics endpoint."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Custom Metrics Endpoint",
          instruction: "Verify that the custom metrics endpoint is exposed and accessible.",
          summary: "Verify that the custom metrics endpoint is exposed and accessible.",
          whyNeeded: "To ensure that the custom metrics endpoint is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get svc custom-metrics",
              explanation: "Get the status of the custom metrics service."
            },
            {
              text: "kubectl get pods -l app=custom-metrics",
              explanation: "Get the status of the custom metrics pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-3-17",
      environment: "kubernetes",
      description: "In this lab, you will learn how to build a Grafana dashboard for App RED metrics.",
      objective: "Create a Grafana dashboard for App RED metrics using Kubernetes.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster for the lab.",
          whyNeeded: "To deploy the Grafana dashboard and App RED metrics.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKS Cluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy Grafana and App RED Metrics",
          instruction: "Deploy Grafana and App RED metrics using Helm charts.",
          summary: "Deploy Grafana and App RED metrics to the Kubernetes cluster.",
          whyNeeded: "To visualize App RED metrics.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install grafana grafana/grafana",
              explanation: "Deploy Grafana using Helm."
            },
            {
              text: "helm install app-red-metrics app-red-metrics",
              explanation: "Deploy App RED metrics using Helm."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Grafana Dashboard",
          instruction: "Create a Grafana dashboard for App RED metrics.",
          summary: "Create a Grafana dashboard to visualize App RED metrics.",
          whyNeeded: "To visualize App RED metrics.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n grafana",
              explanation: "Get the Grafana pod name."
            },
            {
              text: "kubectl port-forward grafana-<pod-name> 3000:3000 -n grafana",
              explanation: "Forward the Grafana port to local machine."
            },
            {
              text: "http://localhost:3000",
              explanation: "Access the Grafana dashboard."
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure Grafana Dashboard",
          instruction: "Configure the Grafana dashboard to display App RED metrics.",
          summary: "Configure the Grafana dashboard to display App RED metrics.",
          whyNeeded: "To display App RED metrics in the Grafana dashboard.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get svc -n grafana",
              explanation: "Get the Grafana service name."
            },
            {
              text: "kubectl get secret grafana -n grafana",
              explanation: "Get the Grafana secret name."
            },
            {
              text: "http://grafana-<service-name>.<namespace>.svc.cluster.local:3000",
              explanation: "Access the Grafana dashboard."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-3-20",
      environment: "kubernetes",
      description: "In this lab, you will learn how to trace a request with OpenTelemetry in a Kubernetes pod.",
      objective: "Configure OpenTelemetry to trace a request in a Kubernetes pod.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install OpenTelemetry Operator",
          instruction: "Install the OpenTelemetry Operator on your Kubernetes cluster using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Install the OpenTelemetry Operator.",
          whyNeeded: "The OpenTelemetry Operator is required to configure OpenTelemetry in your Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/open-telemetry/opentelemetry-operator/releases/latest/download/opentelemetry-operator.yaml",
              explanation: "Apply the OpenTelemetry Operator manifest to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment with OpenTelemetry",
          instruction: "Create a deployment with OpenTelemetry using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Create a deployment with OpenTelemetry.",
          whyNeeded: "A deployment with OpenTelemetry is required to trace requests in your Kubernetes pod.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment opentelemetry --image=quay.io/open-telemetry/opentelemetry-operator:latest",
              explanation: "Create a deployment with OpenTelemetry."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure OpenTelemetry",
          instruction: "Configure OpenTelemetry using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Configure OpenTelemetry.",
          whyNeeded: "OpenTelemetry needs to be configured to trace requests in your Kubernetes pod.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f - <<EOF",
              explanation: "Apply the OpenTelemetry configuration manifest to your Kubernetes cluster."
            },
            {
              text: "apiVersion: opentelemetry.io/v1alpha1",
              explanation: "Specify the API version for OpenTelemetry."
            },
            {
              text: "kind: OpenTelemetry",
              explanation: "Specify the kind of OpenTelemetry configuration."
            },
            {
              text: "metadata:",
              explanation: "Specify the metadata for OpenTelemetry."
            },
            {
              text: "  name: opentelemetry",
              explanation: "Specify the name of OpenTelemetry."
            },
            {
              text: "spec:",
              explanation: "Specify the specification for OpenTelemetry."
            },
            {
              text: "  serviceAccountName: opentelemetry",
              explanation: "Specify the service account name for OpenTelemetry."
            },
            {
              text: "EOF",
              explanation: "End the OpenTelemetry configuration manifest."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify OpenTelemetry",
          instruction: "Verify that OpenTelemetry is working correctly using the following command.",
          summary: "Verify OpenTelemetry.",
          whyNeeded: "Verify that OpenTelemetry is working correctly to ensure that requests are being traced.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl logs -f opentelemetry",
              explanation: "Get the logs for the OpenTelemetry deployment."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-3-29",
      environment: "kubernetes",
      description: "Verify Application Deprecation Using API Version Check",
      objective: "Check if an application is deprecated by verifying its API version.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your preferred Kubernetes distribution (kubeadm, AKS, or EKS) and create a cluster.",
          summary: "Create a Kubernetes cluster for testing.",
          whyNeeded: "To test the application in a Kubernetes environment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a kubeadm cluster with a specified pod network CIDR."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster with a specified resource group, name, and node count."
            },
            {
              text: "aws eks create-cluster --name myEKSCLuster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster with a specified name and role ARN."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy the Application",
          instruction: "Deploy the application to the Kubernetes cluster.",
          summary: "Deploy the application to the cluster.",
          whyNeeded: "To test the application in a Kubernetes environment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration from the YAML file."
            },
            {
              text: "az aks get-credentials --resource-group myResourceGroup --name myAKSCluster",
              explanation: "Get the credentials for the AKS cluster."
            },
            {
              text: "aws eks get-token --cluster-name myEKSCLuster",
              explanation: "Get the token for the EKS cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify API Version",
          instruction: "Verify the API version of the application.",
          summary: "Check the API version of the application.",
          whyNeeded: "To determine if the application is deprecated.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployment --namespace default -o jsonpath='{.items[0].spec.template.spec.containers[0].image}'",
              explanation: "Get the image of the deployment in the default namespace."
            },
            {
              text: "az aks get-credentials --resource-group myResourceGroup --name myAKSCluster",
              explanation: "Get the credentials for the AKS cluster."
            },
            {
              text: "aws eks get-token --cluster-name myEKSCLuster",
              explanation: "Get the token for the EKS cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Check for Deprecation",
          instruction: "Check if the application is deprecated based on its API version.",
          summary: "Determine if the application is deprecated.",
          whyNeeded: "To determine if the application is deprecated.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployment --namespace default -o jsonpath='{.items[0].spec.template.spec.containers[0].image}' | grep -q deprecated",
              explanation: "Check if the image contains the word 'deprecated'."
            },
            {
              text: "az aks get-credentials --resource-group myResourceGroup --name myAKSCluster",
              explanation: "Get the credentials for the AKS cluster."
            },
            {
              text: "aws eks get-token --cluster-name myEKSCLuster",
              explanation: "Get the token for the EKS cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-09",
      environment: "kubernetes",
      description: "Create a ServiceAccount and Bind a Role in Kubernetes.",
      objective: "In this lab, you will learn how to create a ServiceAccount and bind a Role in Kubernetes.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a ServiceAccount",
          instruction: "Create a ServiceAccount using the `kubectl create sa` command. You can also use the `az aks create` command for AKS or `aws eks create-cluster` command for EKS.",
          summary: "Create a ServiceAccount to authenticate and authorize access to cluster resources.",
          whyNeeded: "ServiceAccounts are used to authenticate and authorize access to cluster resources.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create sa my-sa",
              explanation: "Create a ServiceAccount named my-sa."
            },
            {
              text: "az aks create --resource-group my-rg --name my-aks --service-principal my-sp --client-secret my-sp-secret",
              explanation: "Create an AKS cluster with a ServicePrincipal."
            },
            {
              text: "aws eks create-cluster --name my-eks --role-arn arn:aws:iam::123456789012:role/my-eks-role",
              explanation: "Create an EKS cluster with a Role."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Role",
          instruction: "Create a Role using the `kubectl create role` command. You can also use the `az role create` command for AKS or `aws iam create-role` command for EKS.",
          summary: "Create a Role to define permissions for a ServiceAccount.",
          whyNeeded: "Roles define permissions for a ServiceAccount.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create role my-role --verb=get --resource=pods",
              explanation: "Create a Role named my-role with get permission on pods."
            },
            {
              text: "az role create --name my-role --description 'My Role' --permissions 'Microsoft.ContainerService/managedClusters/*'",
              explanation: "Create an AKS Role with permissions."
            },
            {
              text: "aws iam create-role --role-name my-eks-role --assume-role-policy-document file://my-eks-role-policy.json",
              explanation: "Create an EKS Role with an assume role policy document."
            }
          ]
        },
        {
          id: "step-3",
          title: "Bind the Role to the ServiceAccount",
          instruction: "Bind the Role to the ServiceAccount using the `kubectl create rolebinding` command. You can also use the `az role assignment create` command for AKS or `aws iam attach-role-policy` command for EKS.",
          summary: "Bind the Role to the ServiceAccount to grant permissions.",
          whyNeeded: "Roles are bound to ServiceAccounts to grant permissions.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create rolebinding my-rolebinding --role=my-role --serviceaccount=my-sa",
              explanation: "Bind the Role my-role to the ServiceAccount my-sa."
            },
            {
              text: "az role assignment create --role my-role --assignee-object-id $(az aks show --resource-group my-rg --name my-aks --query id --output tsv)",
              explanation: "Bind the AKS Role to the ServicePrincipal."
            },
            {
              text: "aws iam attach-role-policy --role-name my-eks-role --policy-arn arn:aws:iam::123456789012:policy/my-eks-policy",
              explanation: "Attach an EKS Role policy to the Role."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-12",
      environment: "kubernetes",
      description: "Expose Pod Name and Namespace using Downward API in Kubernetes.",
      objective: "Create a Deployment and Service that exposes Pod Name and Namespace using Downward API.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment with Downward API",
          instruction: "Create a Deployment that exposes Pod Name and Namespace using Downward API. You can use kubeadm, AKS, or EKS.",
          summary: "Expose Pod Name and Namespace in a Deployment.",
          whyNeeded: "To demonstrate the use of Downward API in Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-4-12",
            url: "https://github.com/your-username/ckad-4-12",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment downward-api --image=nginx:latest",
              explanation: "Create a Deployment named 'downward-api' with the 'nginx:latest' image."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the Deployment has been created."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Service that Exposes Pod Name and Namespace",
          instruction: "Create a Service that exposes Pod Name and Namespace using Downward API. You can use kubeadm, AKS, or EKS.",
          summary: "Expose Pod Name and Namespace in a Service.",
          whyNeeded: "To demonstrate the use of Downward API in Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-4-12",
            url: "https://github.com/your-username/ckad-4-12",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment downward-api --type=ClusterIP --port=80",
              explanation: "Create a Service that exposes the Deployment on port 80."
            },
            {
              text: "kubectl get svc",
              explanation: "Verify the Service has been created."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Pod Name and Namespace Exposed",
          instruction: "Verify that the Pod Name and Namespace are exposed in the Service.",
          summary: "Verify Pod Name and Namespace exposure.",
          whyNeeded: "To ensure the Downward API is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-4-12",
            url: "https://github.com/your-username/ckad-4-12",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -l app=downward-api",
              explanation: "Get the Pod with the label 'app=downward-api'."
            },
            {
              text: "kubectl describe pod <pod-name> | grep -i name",
              explanation: "Verify the Pod Name is exposed in the Service."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Namespace Exposed",
          instruction: "Verify that the Namespace is exposed in the Service.",
          summary: "Verify Namespace exposure.",
          whyNeeded: "To ensure the Downward API is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "ckad-4-12",
            url: "https://github.com/your-username/ckad-4-12",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -l app=downward-api",
              explanation: "Get the Pod with the label 'app=downward-api'."
            },
            {
              text: "kubectl describe pod <pod-name> | grep -i namespace",
              explanation: "Verify the Namespace is exposed in the Service."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-15",
      environment: "kubernetes",
      description: "In this lab, you will learn how to set a Pod Security Context (fsGroup) in Kubernetes.",
      objective: "Configure a Pod Security Context to run a container with a specific fsGroup.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster for testing.",
          whyNeeded: "To test the configuration of the Pod Security Context.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using the Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using the AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment with a Pod Security Context",
          instruction: "Create a deployment with a Pod Security Context that sets the fsGroup.",
          summary: "Configure a deployment to run a container with a specific fsGroup.",
          whyNeeded: "To test the configuration of the Pod Security Context.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment using the nginx image."
            },
            {
              text: "kubectl get deployment my-deployment -o yaml > deployment.yaml",
              explanation: "Get the deployment YAML and save it to a file."
            },
            {
              text: "sed -i 's/  fsGroup: null/  fsGroup: 2000/' deployment.yaml",
              explanation: "Update the deployment YAML to set the fsGroup to 2000."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the updated deployment YAML."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Pod Security Context",
          instruction: "Verify that the Pod Security Context is set correctly.",
          summary: "Verify the configuration of the Pod Security Context.",
          whyNeeded: "To ensure that the configuration is correct.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pod my-deployment -o yaml",
              explanation: "Get the pod YAML and verify the fsGroup."
            },
            {
              text: "kubectl describe pod my-deployment | grep fsGroup",
              explanation: "Describe the pod and verify the fsGroup."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-17",
      environment: "kubernetes",
      description: "In this lab, you will learn how to drop all Linux capabilities from a container.",
      objective: "Drop all Linux capabilities from a container to improve security.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Pod with a Container",
          instruction: "Create a Pod with a Container using kubeadm, AKS, or EKS.",
          summary: "Create a Pod with a Container.",
          whyNeeded: "To demonstrate the container's capabilities.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl run my-container --image=ubuntu",
              explanation: "Create a Pod with a Container using the Ubuntu image."
            }
          ]
        },
        {
          id: "step-2",
          title: "Verify the Container's Capabilities",
          instruction: "Verify the container's capabilities using kubeadm, AKS, or EKS.",
          summary: "Verify the container's capabilities.",
          whyNeeded: "To understand the container's capabilities.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it my-container -- id -u",
              explanation: "Verify the container's user ID."
            },
            {
              text: "kubectl exec -it my-container -- getcap -r /",
              explanation: "Verify the container's capabilities."
            }
          ]
        },
        {
          id: "step-3",
          title: "Drop All Linux Capabilities from the Container",
          instruction: "Drop all Linux capabilities from the container using kubeadm, AKS, or EKS.",
          summary: "Drop all Linux capabilities from the container.",
          whyNeeded: "To improve security.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it my-container -- capsh --drop=CAP_ALL",
              explanation: "Drop all Linux capabilities from the container."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Container's Capabilities After Dropping",
          instruction: "Verify the container's capabilities after dropping using kubeadm, AKS, or EKS.",
          summary: "Verify the container's capabilities after dropping.",
          whyNeeded: "To confirm the capabilities were dropped.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it my-container -- getcap -r /",
              explanation: "Verify the container's capabilities after dropping."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-20",
      environment: "kubernetes",
      description: "Configure a Pod to Run in the Baseline PSA Profile",
      objective: "Configure a Pod to run in the Baseline PSA Profile to ensure security and reliability.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Namespace for the Pod",
          instruction: "Create a new namespace for the Pod using the following command. You can also use AKS or EKS by modifying the command accordingly.",
          summary: "Create a new namespace for the Pod.",
          whyNeeded: "To isolate the Pod from other resources in the cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace baseline-psa",
              explanation: "Create a new namespace named baseline-psa."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment YAML File",
          instruction: "Create a deployment YAML file to define the Pod configuration. You can use the following template or modify it according to your needs.",
          summary: "Create a deployment YAML file.",
          whyNeeded: "To define the Pod configuration and ensure it runs in the Baseline PSA Profile.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment baseline-psa --image=nginx:latest --namespace=baseline-psa",
              explanation: "Create a new deployment named baseline-psa using the nginx:latest image in the baseline-psa namespace."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the Deployment YAML File",
          instruction: "Apply the deployment YAML file to create the Pod. You can use the following command or modify it according to your needs.",
          summary: "Apply the deployment YAML file.",
          whyNeeded: "To create the Pod and ensure it runs in the Baseline PSA Profile.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to create the Pod."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Pod Status",
          instruction: "Verify the Pod status to ensure it is running in the Baseline PSA Profile. You can use the following command or modify it according to your needs.",
          summary: "Verify the Pod status.",
          whyNeeded: "To ensure the Pod is running correctly and securely.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n baseline-psa",
              explanation: "Get the Pod status in the baseline-psa namespace."
            }
          ]
        },
        {
          id: "step-5",
          title: "Clean Up Resources",
          instruction: "Clean up resources to avoid unnecessary costs and clutter. You can use the following command or modify it according to your needs.",
          summary: "Clean up resources.",
          whyNeeded: "To avoid unnecessary costs and clutter.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl delete namespace baseline-psa",
              explanation: "Delete the baseline-psa namespace and its resources."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-23",
      environment: "kubernetes",
      description: "In this lab, you will learn how to use LimitRange to set default resource requests in a Kubernetes cluster.",
      objective: "Configure a Kubernetes cluster to use LimitRange to set default resource requests.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster.",
          whyNeeded: "To test LimitRange in a real-world environment.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCLuster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a LimitRange",
          instruction: "Create a LimitRange to set default resource requests.",
          summary: "Create a LimitRange.",
          whyNeeded: "To set default resource requests for pods.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create -f limit-range.yaml",
              explanation: "Apply the LimitRange configuration to the cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the LimitRange",
          instruction: "Verify that the LimitRange is applied correctly.",
          summary: "Verify the LimitRange.",
          whyNeeded: "To ensure that the LimitRange is working as expected.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get limitrange",
              explanation: "List all LimitRanges in the cluster."
            },
            {
              text: "kubectl describe limitrange <limit-range-name>",
              explanation: "Describe the specified LimitRange."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-25",
      environment: "kubernetes",
      description: "Override a ConfigMap Value with a Direct Env Var Lab",
      objective: "Override a ConfigMap Value with a Direct Env Var",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a ConfigMap",
          instruction: "Create a ConfigMap using the following command. You can use this ConfigMap in your application to override the value.",
          summary: "Create a ConfigMap",
          whyNeeded: "To override the value in the ConfigMap.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create configmap my-configmap --from-literal=key=value",
              explanation: "Create a ConfigMap named my-configmap with a key-value pair."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Pod that uses the ConfigMap",
          instruction: "Create a Pod that uses the ConfigMap. You can use the following command. You can use this Pod to test the ConfigMap.",
          summary: "Create a Pod",
          whyNeeded: "To test the ConfigMap.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment named my-deployment using the nginx:latest image."
            },
            {
              text: "kubectl expose deployment my-deployment --type=NodePort --port=80",
              explanation: "Expose the deployment as a NodePort service."
            },
            {
              text: "kubectl set env deployment my-deployment KEY=value",
              explanation: "Set the environment variable KEY to value in the deployment."
            }
          ]
        },
        {
          id: "step-3",
          title: "Override the ConfigMap Value with a Direct Env Var",
          instruction: "Override the ConfigMap value with a direct env var. You can use the following command. You can use this to test the override.",
          summary: "Override the ConfigMap Value",
          whyNeeded: "To test the override.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl set env deployment my-deployment KEY=value",
              explanation: "Set the environment variable KEY to value in the deployment."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Override",
          instruction: "Verify the override by checking the environment variable in the Pod.",
          summary: "Verify the Override",
          whyNeeded: "To verify the override.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it my-deployment-<pod-name> -- printenv KEY",
              explanation: "Check the environment variable KEY in the Pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-27",
      environment: "kubernetes",
      description: "Run a Pod in a Custom Namespace with RBAC Access",
      objective: "Create a custom namespace, deploy a pod, and configure RBAC access.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Custom Namespace",
          instruction: "Create a custom namespace using the `kubectl create namespace` command.",
          summary: "Create a custom namespace for the pod.",
          whyNeeded: "To isolate the pod from the default namespace.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace my-namespace",
              explanation: "Create a custom namespace named 'my-namespace'."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment YAML Manifest",
          instruction: "Create a deployment YAML manifest using the `kubectl create deployment` command.",
          summary: "Create a deployment YAML manifest for the pod.",
          whyNeeded: "To define the pod's configuration and deployment strategy.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest --namespace=my-namespace",
              explanation: "Create a deployment named 'my-deployment' using the 'nginx:latest' image in the 'my-namespace' namespace."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Service Account and ClusterRole",
          instruction: "Create a service account and cluster role using the `kubectl create` command.",
          summary: "Create a service account and cluster role for RBAC access.",
          whyNeeded: "To grant the pod access to the cluster resources.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create serviceaccount my-serviceaccount --namespace=my-namespace",
              explanation: "Create a service account named 'my-serviceaccount' in the 'my-namespace' namespace."
            },
            {
              text: "kubectl create clusterrole my-clusterrole --verb=get,watch,list --resource=pods --namespace=my-namespace",
              explanation: "Create a cluster role named 'my-clusterrole' with get, watch, and list permissions on pods in the 'my-namespace' namespace."
            }
          ]
        },
        {
          id: "step-4",
          title: "Bind the ClusterRole to the Service Account",
          instruction: "Bind the cluster role to the service account using the `kubectl create rolebinding` command.",
          summary: "Bind the cluster role to the service account for RBAC access.",
          whyNeeded: "To grant the service account access to the cluster resources.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create rolebinding my-rolebinding --clusterrole=my-clusterrole --serviceaccount=my-namespace:my-serviceaccount",
              explanation: "Bind the 'my-clusterrole' cluster role to the 'my-serviceaccount' service account in the 'my-namespace' namespace."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Pod and RBAC Access",
          instruction: "Verify the pod and RBAC access using the `kubectl get` command.",
          summary: "Verify the pod and RBAC access.",
          whyNeeded: "To ensure the pod has access to the cluster resources.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods --namespace=my-namespace",
              explanation: "Get the pods in the 'my-namespace' namespace."
            },
            {
              text: "kubectl get clusterrolebindings --namespace=my-namespace",
              explanation: "Get the cluster role bindings in the 'my-namespace' namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-29",
      environment: "kubernetes",
      description: "Configure Admission Control with LimitRanger + Quota in Kubernetes",
      objective: "Implement Admission Control with LimitRanger and Quota in a Kubernetes cluster",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using your preferred method (kubeadm, AKS, or EKS).",
          summary: "Create a Kubernetes cluster for testing Admission Control.",
          whyNeeded: "To test Admission Control with LimitRanger and Quota.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a LimitRanger Deployment",
          instruction: "Create a LimitRanger deployment to enforce resource limits.",
          summary: "Deploy LimitRanger to enforce resource limits.",
          whyNeeded: "To enforce resource limits on pods.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/limit-range/master/deploy/limit-range.yaml",
              explanation: "Apply the LimitRanger deployment."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a Quota Deployment",
          instruction: "Create a Quota deployment to enforce resource quotas.",
          summary: "Deploy Quota to enforce resource quotas.",
          whyNeeded: "To enforce resource quotas on namespaces.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/quotas/master/deploy/quotas.yaml",
              explanation: "Apply the Quota deployment."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Verify Admission Control",
          instruction: "Verify that Admission Control is working correctly.",
          summary: "Verify Admission Control with LimitRanger and Quota.",
          whyNeeded: "To ensure Admission Control is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments -n default",
              explanation: "Get deployments in the default namespace."
            },
            {
              text: "kubectl get quota -n default",
              explanation: "Get quotas in the default namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-32",
      environment: "kubernetes",
      description: "This lab demonstrates how to hotload a ConfigMap change without restarting a pod in a Kubernetes cluster.",
      objective: "Hotload a ConfigMap change without restarting a pod in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a ConfigMap",
          instruction: "Create a ConfigMap using the following command. You can use AKS, EKS, or standard kubeadm for this step.",
          summary: "Create a ConfigMap to store configuration data.",
          whyNeeded: "To demonstrate how to hotload a ConfigMap change without restarting a pod.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create configmap my-config --from-literal=key=value",
              explanation: "Create a ConfigMap named 'my-config' with a key-value pair."
            },
            {
              text: "az aks get-credentials --resource-group <resource_group> --name <aks_cluster_name>",
              explanation: "Get the credentials for your AKS cluster."
            },
            {
              text: "aws eks get-token --cluster-name <eks_cluster_name>",
              explanation: "Get the token for your EKS cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Pod",
          instruction: "Create a pod that uses the ConfigMap created in the previous step. You can use AKS, EKS, or standard kubeadm for this step.",
          summary: "Create a pod that uses the ConfigMap.",
          whyNeeded: "To demonstrate how to hotload a ConfigMap change without restarting a pod.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx --configmap-name=my-config",
              explanation: "Create a deployment named 'my-deployment' that uses the ConfigMap 'my-config'."
            },
            {
              text: "az aks get-credentials --resource-group <resource_group> --name <aks_cluster_name>",
              explanation: "Get the credentials for your AKS cluster."
            },
            {
              text: "aws eks get-token --cluster-name <eks_cluster_name>",
              explanation: "Get the token for your EKS cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Update the ConfigMap",
          instruction: "Update the ConfigMap created in the first step. You can use AKS, EKS, or standard kubeadm for this step.",
          summary: "Update the ConfigMap.",
          whyNeeded: "To demonstrate how to hotload a ConfigMap change without restarting a pod.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit configmap my-config",
              explanation: "Edit the ConfigMap 'my-config'."
            },
            {
              text: "az aks get-credentials --resource-group <resource_group> --name <aks_cluster_name>",
              explanation: "Get the credentials for your AKS cluster."
            },
            {
              text: "aws eks get-token --cluster-name <eks_cluster_name>",
              explanation: "Get the token for your EKS cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Pod",
          instruction: "Verify that the pod has picked up the updated ConfigMap. You can use AKS, EKS, or standard kubeadm for this step.",
          summary: "Verify that the pod has picked up the updated ConfigMap.",
          whyNeeded: "To demonstrate how to hotload a ConfigMap change without restarting a pod.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl describe pod my-deployment-<pod_id>",
              explanation: "Describe the pod 'my-deployment-<pod_id>' to verify that it has picked up the updated ConfigMap."
            },
            {
              text: "az aks get-credentials --resource-group <resource_group> --name <aks_cluster_name>",
              explanation: "Get the credentials for your AKS cluster."
            },
            {
              text: "aws eks get-token --cluster-name <eks_cluster_name>",
              explanation: "Get the token for your EKS cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-35",
      environment: "kubernetes",
      description: "Configure a Pod with a Custom seccomp Profile",
      objective: "Create a Pod with a custom seccomp profile to restrict the system calls made by a container.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Custom seccomp Profile",
          instruction: "Create a custom seccomp profile to restrict the system calls made by a container. You can use the `seccomp` tool to generate a profile based on the system calls made by a container.",
          summary: "Create a custom seccomp profile to restrict system calls.",
          whyNeeded: "A custom seccomp profile is needed to restrict the system calls made by a container, improving the security and reliability of the Pod.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "seccomp generate default --archive=custom-profile.json",
              explanation: "Generate a default seccomp profile and save it to a file named `custom-profile.json`."
            },
            {
              text: "cat custom-profile.json",
              explanation: "View the generated seccomp profile."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Pod with a Custom seccomp Profile",
          instruction: "Create a Pod with a custom seccomp profile. You can use the `kubectl` command to create a Pod with a custom seccomp profile.",
          summary: "Create a Pod with a custom seccomp profile.",
          whyNeeded: "A Pod with a custom seccomp profile is needed to restrict the system calls made by a container, improving the security and reliability of the Pod.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create pod custom-profile-pod --image=ubuntu --securityContext.seccompProfile.name=custom-profile",
              explanation: "Create a Pod named `custom-profile-pod` with a custom seccomp profile named `custom-profile`."
            },
            {
              text: "kubectl get pod custom-profile-pod -o yaml",
              explanation: "View the Pod configuration with the custom seccomp profile."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Custom seccomp Profile",
          instruction: "Verify that the custom seccomp profile is being applied to the Pod. You can use the `kubectl` command to verify the Pod configuration.",
          summary: "Verify the custom seccomp profile.",
          whyNeeded: "Verifying the custom seccomp profile is needed to ensure that it is being applied correctly, improving the security and reliability of the Pod.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pod custom-profile-pod -o yaml",
              explanation: "View the Pod configuration with the custom seccomp profile."
            },
            {
              text: "kubectl exec -it custom-profile-pod -- /bin/bash",
              explanation: "Execute a command inside the Pod to verify the custom seccomp profile."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-40",
      environment: "kubernetes",
      description: "Audit all secret access in a namespace to ensure sensitive data is properly secured.",
      objective: "Identify and audit all secret access in a namespace to ensure sensitive data is properly secured.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Namespace",
          instruction: "Create a new namespace for the audit. You can use the following command for kubeadm, AKS, or EKS.",
          summary: "Create a new namespace for the audit.",
          whyNeeded: "To isolate the audit from other resources in the cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace my-namespace",
              explanation: "Create a new namespace named my-namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Get the Secret Access List",
          instruction: "Get the list of secrets and their access control lists (ACLs) in the namespace. You can use the following command for kubeadm, AKS, or EKS.",
          summary: "Get the list of secrets and their ACLs in the namespace.",
          whyNeeded: "To identify which secrets are accessible in the namespace.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get secrets -n my-namespace",
              explanation: "Get the list of secrets in the my-namespace namespace."
            },
            {
              text: "kubectl get rolebindings -n my-namespace",
              explanation: "Get the list of rolebindings in the my-namespace namespace."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Audit Secret Access",
          instruction: "Audit the secret access by checking the rolebindings and service accounts in the namespace. You can use the following command for kubeadm, AKS, or EKS.",
          summary: "Audit the secret access by checking the rolebindings and service accounts in the namespace.",
          whyNeeded: "To ensure that only authorized users and services have access to sensitive data.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get rolebindings -n my-namespace -o yaml",
              explanation: "Get the list of rolebindings in the my-namespace namespace in YAML format."
            },
            {
              text: "kubectl get serviceaccounts -n my-namespace -o yaml",
              explanation: "Get the list of service accounts in the my-namespace namespace in YAML format."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Review and Remediate",
          instruction: "Review the audit results and remediate any issues found. You can use the following command for kubeadm, AKS, or EKS.",
          summary: "Review the audit results and remediate any issues found.",
          whyNeeded: "To ensure that sensitive data is properly secured.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl delete rolebinding my-rolebinding -n my-namespace",
              explanation: "Delete the rolebinding named my-rolebinding in the my-namespace namespace."
            },
            {
              text: "kubectl delete serviceaccount my-serviceaccount -n my-namespace",
              explanation: "Delete the service account named my-serviceaccount in the my-namespace namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-46",
      environment: "kubernetes",
      description: "Use PodPreset-style injection via Kyverno policy to enforce security and reliability in your Kubernetes cluster.",
      objective: "Configure Kyverno to inject a PodPreset into a pod, demonstrating the application of security and reliability best practices.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Kyverno",
          instruction: "Install Kyverno on your Kubernetes cluster using the following methods: kubeadm, AKS, or EKS.",
          summary: "Install Kyverno to enable policy management and enforcement.",
          whyNeeded: "Kyverno is required to create and manage policies for PodPreset-style injection.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/kyverno/kyverno/releases/latest/download/kyverno.yaml",
              explanation: "Apply the Kyverno configuration to your cluster."
            },
            {
              text: "kubectl wait --for=condition=Ready pod/kyverno-<namespace>-<pod-id>",
              explanation: "Verify the Kyverno pod is running and ready."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kyverno Policy",
          instruction: "Create a Kyverno policy to inject a PodPreset into a pod.",
          summary: "Define a policy to enforce security and reliability best practices.",
          whyNeeded: "A policy is required to specify the PodPreset to be injected.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace kyverno",
              explanation: "Create a namespace for Kyverno."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kyverno/kyverno/master/examples/policies/podpreset-policy.yaml",
              explanation: "Apply the policy to your cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify PodPreset Injection",
          instruction: "Verify that the PodPreset is injected into the pod.",
          summary: "Check that the policy is enforced and the PodPreset is applied.",
          whyNeeded: "Verification is required to ensure the policy is working as expected.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n <namespace>",
              explanation: "List the pods in the specified namespace."
            },
            {
              text: "kubectl describe pod <pod-name> -n <namespace>",
              explanation: "Get detailed information about the pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-4-49",
      environment: "kubernetes",
      description: "Configure a Pod to run as a specific UID:GID in a Kubernetes cluster.",
      objective: "Understand how to configure a Pod to run as a specific User ID and Group ID.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a YAML file to specify the UID:GID for the Pod",
          instruction: "Create a YAML file named `pod-uid-gid.yaml` with the following content, or use your preferred editor to create the file.",
          summary: "Create a YAML file to specify the UID:GID for the Pod.",
          whyNeeded: "To configure the Pod to run as a specific UID:GID.",
          pillarConnection: "Security",
          repository: {
            name: "ckad-4-49",
            url: "https://github.com/your-username/ckad-4-49",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "nano pod-uid-gid.yaml",
              explanation: "Create a new file named `pod-uid-gid.yaml` using the `nano` editor."
            },
            {
              text: "cat pod-uid-gid.yaml",
              explanation: "View the contents of the `pod-uid-gid.yaml` file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Specify the UID:GID in the YAML file",
          instruction: "Add the following content to the `pod-uid-gid.yaml` file, or modify the existing content to match your requirements.",
          summary: "Specify the UID:GID in the YAML file.",
          whyNeeded: "To configure the Pod to run as a specific UID:GID.",
          pillarConnection: "Security",
          repository: {
            name: "ckad-4-49",
            url: "https://github.com/your-username/ckad-4-49",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: v1\\nkind: Pod\\nmetadata:\\n  name: my-pod\\nspec:\\n  securityContext:\\n    runAsUser: 1000\\n    fsGroup: 1000\" >> pod-uid-gid.yaml",
              explanation: "Add the content to the `pod-uid-gid.yaml` file using the `echo` command."
            },
            {
              text: "cat pod-uid-gid.yaml",
              explanation: "View the updated contents of the `pod-uid-gid.yaml` file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the YAML file to the Kubernetes cluster",
          instruction: "Apply the `pod-uid-gid.yaml` file to the Kubernetes cluster using the following command, or use your preferred method to apply the configuration.",
          summary: "Apply the YAML file to the Kubernetes cluster.",
          whyNeeded: "To configure the Pod to run as a specific UID:GID.",
          pillarConnection: "Security",
          repository: {
            name: "ckad-4-49",
            url: "https://github.com/your-username/ckad-4-49",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f pod-uid-gid.yaml",
              explanation: "Apply the `pod-uid-gid.yaml` file to the Kubernetes cluster using the `kubectl` command."
            },
            {
              text: "kubectl get pod my-pod -o yaml",
              explanation: "View the configuration of the `my-pod` Pod using the `kubectl` command."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-02",
      environment: "kubernetes",
      description: "Expose a Deployment with a NodePort Service in Kubernetes.",
      objective: "Create a NodePort Service to expose a Deployment in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment YAML Manifest",
          instruction: "Create a file named `deployment.yaml` with the following content, or use your preferred method to create a Deployment YAML manifest.",
          summary: "Create a Deployment YAML manifest.",
          whyNeeded: "To define the Deployment configuration.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: my-deployment\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: my-app\n  template:\n    metadata:\n      labels:\n        app: my-app\n    spec:\n      containers:\n      - name: my-container\n        image: nginx:latest\" > deployment.yaml",
              explanation: "Create a Deployment YAML manifest with the specified configuration."
            }
          ]
        },
        {
          id: "step-2",
          title: "Apply the Deployment YAML Manifest",
          instruction: "Apply the Deployment YAML manifest using the following command, or use your preferred method to create a Deployment in your Kubernetes cluster.",
          summary: "Apply the Deployment YAML manifest.",
          whyNeeded: "To create the Deployment in the Kubernetes cluster.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the Deployment YAML manifest to create the Deployment in the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a NodePort Service YAML Manifest",
          instruction: "Create a file named `service.yaml` with the following content, or use your preferred method to create a NodePort Service YAML manifest.",
          summary: "Create a NodePort Service YAML manifest.",
          whyNeeded: "To define the NodePort Service configuration.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: v1\nkind: Service\nmetadata:\n  name: my-service\nspec:\n  selector:\n    app: my-app\n  ports:\n  - name: http\n    port: 80\n    targetPort: 80\n    nodePort: 30080\n  type: NodePort\" > service.yaml",
              explanation: "Create a NodePort Service YAML manifest with the specified configuration."
            }
          ]
        },
        {
          id: "step-4",
          title: "Apply the NodePort Service YAML Manifest",
          instruction: "Apply the NodePort Service YAML manifest using the following command, or use your preferred method to create a NodePort Service in your Kubernetes cluster.",
          summary: "Apply the NodePort Service YAML manifest.",
          whyNeeded: "To create the NodePort Service in the Kubernetes cluster.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl apply -f service.yaml",
              explanation: "Apply the NodePort Service YAML manifest to create the NodePort Service in the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Expose the NodePort Service",
          instruction: "Expose the NodePort Service using the following command, or use your preferred method to expose the NodePort Service in your Kubernetes cluster.",
          summary: "Expose the NodePort Service.",
          whyNeeded: "To make the NodePort Service accessible from outside the Kubernetes cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl expose deployment my-deployment --type=NodePort --port=80",
              explanation: "Expose the NodePort Service using the specified configuration."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-05",
      environment: "kubernetes",
      description: "In this lab, you will learn how to debug a service with a wrong label selector in a Kubernetes cluster.",
      objective: "Debug a service with a wrong label selector in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster.",
          whyNeeded: "To deploy and run the service.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKS Cluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKS-NodeGroup-ServiceRole-12345678",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy a Service with Wrong Label Selector",
          instruction: "Deploy a service with a wrong label selector using a YAML manifest.",
          summary: "Deploy a service with a wrong label selector.",
          whyNeeded: "To demonstrate the issue with the wrong label selector.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f wrong-label-selector.yaml",
              explanation: "Apply the YAML manifest to deploy the service."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Service is Not Selected",
          instruction: "Verify that the service is not selected by the wrong label selector.",
          summary: "Verify the service is not selected.",
          whyNeeded: "To confirm the issue with the wrong label selector.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -l wrong-label-selector",
              explanation: "Get pods with the wrong label selector."
            }
          ]
        },
        {
          id: "step-4",
          title: "Update the Service with Correct Label Selector",
          instruction: "Update the service with the correct label selector using a YAML manifest.",
          summary: "Update the service with the correct label selector.",
          whyNeeded: "To fix the issue with the wrong label selector.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f correct-label-selector.yaml",
              explanation: "Apply the YAML manifest to update the service."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Service is Selected",
          instruction: "Verify that the service is selected by the correct label selector.",
          summary: "Verify the service is selected.",
          whyNeeded: "To confirm the fix with the correct label selector.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -l correct-label-selector",
              explanation: "Get pods with the correct label selector."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-07",
      environment: "kubernetes",
      description: "Create an Ingress with Path-based Routing in Kubernetes.",
      objective: "Configure an Ingress with path-based routing to expose multiple services behind a single IP address.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your preferred Kubernetes platform: kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster using your preferred platform.",
          whyNeeded: "To deploy and test the Ingress resource.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy a Sample Application",
          instruction: "Deploy a sample application with multiple services.",
          summary: "Deploy a sample application with multiple services.",
          whyNeeded: "To demonstrate the need for path-based routing.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/nginx-0.30.0/deploy/static/mandatory.yaml",
              explanation: "Deploy the Ingress controller."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/master/guestbook/all-in-one/guestbook-all-in-one.yaml",
              explanation: "Deploy the sample application."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create an Ingress Resource",
          instruction: "Create an Ingress resource with path-based routing.",
          summary: "Create an Ingress resource with path-based routing.",
          whyNeeded: "To expose multiple services behind a single IP address.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl create deployment hello-node --image=k8s.gcr.io/echoserver:1.10",
              explanation: "Deploy a new service."
            },
            {
              text: "kubectl expose deployment hello-node --type=NodePort --port=8080",
              explanation: "Expose the service as a NodePort."
            },
            {
              text: "kubectl apply -f ingress.yaml",
              explanation: "Apply the Ingress resource configuration."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Ingress Resource",
          instruction: "Verify the Ingress resource is working correctly.",
          summary: "Verify the Ingress resource is working correctly.",
          whyNeeded: "To ensure the Ingress resource is correctly configured.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get ingress",
              explanation: "Get the Ingress resource status."
            },
            {
              text: "kubectl get svc",
              explanation: "Get the service status."
            },
            {
              text: "curl http://localhost:8080",
              explanation: "Test the Ingress resource."
            }
          ]
        },
        {
          id: "step-5",
          title: "Optional: Push to GitHub",
          instruction: "Optional: Push your work to GitHub.",
          summary: "Optional: Push your work to GitHub.",
          whyNeeded: "To track your progress and share your work.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "git add . && git commit -m 'Lab completion' && git push",
              explanation: "Push your work to GitHub."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-09",
      environment: "kubernetes",
      description: "Secure an Ingress with a TLS Secret in a Kubernetes cluster.",
      objective: "Create a TLS secret and configure an Ingress resource to use it.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a TLS Secret",
          instruction: "Create a TLS secret using the `kubectl create secret tls` command. You can use either the `kubeadm`, `AKS`, or `EKS` platforms.",
          summary: "Create a TLS secret to secure the Ingress resource.",
          whyNeeded: "To secure the Ingress resource and protect it from unauthorized access.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm: kubectl create secret tls tls-secret --key tls.key --cert tls.crt",
              explanation: "Create a TLS secret using the `kubeadm` platform."
            },
            {
              text: "AKS: az aks update-credentials --resource-group <resource_group> --name <aks_cluster_name> --admin-username <admin_username> --admin-password <admin_password>",
              explanation: "Update the AKS cluster credentials to use the TLS secret."
            },
            {
              text: "EKS: aws eks update-kubeconfig --name <eks_cluster_name> --region <aws_region>",
              explanation: "Update the EKS cluster credentials to use the TLS secret."
            },
            {
              text: "kubectl create secret tls tls-secret --key tls.key --cert tls.crt",
              explanation: "Create a TLS secret using the standard `kubectl` command."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create an Ingress Resource",
          instruction: "Create an Ingress resource that uses the TLS secret created in Step 1. You can use either the `kubeadm`, `AKS`, or `EKS` platforms.",
          summary: "Create an Ingress resource to expose the application.",
          whyNeeded: "To expose the application to the outside world and secure it with the TLS secret.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm: kubectl apply -f ingress.yaml",
              explanation: "Apply the Ingress resource using the `kubeadm` platform."
            },
            {
              text: "AKS: az aks get-credentials --resource-group <resource_group> --name <aks_cluster_name>",
              explanation: "Get the AKS cluster credentials to apply the Ingress resource."
            },
            {
              text: "EKS: aws eks get-token --name <eks_cluster_name>",
              explanation: "Get the EKS cluster token to apply the Ingress resource."
            },
            {
              text: "kubectl apply -f ingress.yaml",
              explanation: "Apply the Ingress resource using the standard `kubectl` command."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Ingress Resource",
          instruction: "Verify that the Ingress resource is working correctly and using the TLS secret. You can use either the `kubeadm`, `AKS`, or `EKS` platforms.",
          summary: "Verify the Ingress resource to ensure it is working correctly.",
          whyNeeded: "To ensure that the Ingress resource is working correctly and secure.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm: kubectl get ingress",
              explanation: "Get the Ingress resource using the `kubeadm` platform."
            },
            {
              text: "AKS: az aks get-credentials --resource-group <resource_group> --name <aks_cluster_name>",
              explanation: "Get the AKS cluster credentials to verify the Ingress resource."
            },
            {
              text: "EKS: aws eks get-token --name <eks_cluster_name>",
              explanation: "Get the EKS cluster token to verify the Ingress resource."
            },
            {
              text: "kubectl get ingress",
              explanation: "Get the Ingress resource using the standard `kubectl` command."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-15",
      environment: "kubernetes",
      description: "In this lab, you will learn how to restrict network traffic to a specific namespace in a Kubernetes cluster.",
      objective: "Configure network policies to allow traffic only from a specific namespace.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster to work with.",
          whyNeeded: "To deploy and test network policies.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm with a specific pod network CIDR."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster with one node."
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKScluster",
              explanation: "Create an EKS cluster with a specific role ARN."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Namespace",
          instruction: "Create a namespace to restrict network traffic.",
          summary: "Create a namespace to restrict network traffic.",
          whyNeeded: "To isolate network traffic.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace restricted-namespace",
              explanation: "Create a namespace to restrict network traffic."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Network Policy",
          instruction: "Create a network policy to allow traffic only from a specific namespace.",
          summary: "Create a network policy to allow traffic only from a specific namespace.",
          whyNeeded: "To restrict network traffic.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create -f - <<EOF",
              explanation: "Create a network policy using a YAML manifest."
            },
            {
              text: "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: allow-traffic-from-restricted-namespace\nspec:\n  podSelector:\n    matchLabels:\n      app: my-app\n  ingress:\n  - from:\n      - namespaceSelector:\n          matchLabels:\n            namespace: restricted-namespace\n        ports:\n        - 80\nEOF",
              explanation: "Define a network policy to allow traffic only from a specific namespace."
            }
          ]
        },
        {
          id: "step-4",
          title: "Apply the Network Policy",
          instruction: "Apply the network policy to the cluster.",
          summary: "Apply the network policy to the cluster.",
          whyNeeded: "To restrict network traffic.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f - <<EOF",
              explanation: "Apply the network policy using a YAML manifest."
            },
            {
              text: "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: allow-traffic-from-restricted-namespace\nspec:\n  podSelector:\n    matchLabels:\n      app: my-app\n  ingress:\n  - from:\n      - namespaceSelector:\n          matchLabels:\n            namespace: restricted-namespace\n        ports:\n        - 80\nEOF",
              explanation: "Apply the network policy to the cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Network Policy",
          instruction: "Verify that the network policy is working as expected.",
          summary: "Verify that the network policy is working as expected.",
          whyNeeded: "To ensure the network policy is working correctly.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get networkpolicy",
              explanation: "Get a list of network policies in the cluster."
            },
            {
              text: "kubectl get pods -n restricted-namespace",
              explanation: "Get a list of pods in the restricted namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-17",
      environment: "kubernetes",
      description: "Create a Headless Service and Verify Pod DNS Records in a Kubernetes Cluster.",
      objective: "Create a headless service and verify pod DNS records in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Deployment",
          instruction: "Create a deployment using the kubeadm, AKS, or EKS platform.",
          summary: "Create a deployment to run a simple web server.",
          whyNeeded: "To create a deployment that will be exposed by the headless service.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment using the kubeadm platform."
            },
            {
              text: "az aks create -g myResourceGroup -n myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster."
            },
            {
              text: "eksctl create cluster --name myEKScluster",
              explanation: "Create an EKS cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Headless Service",
          instruction: "Create a headless service to expose the deployment.",
          summary: "Create a headless service to expose the deployment.",
          whyNeeded: "To expose the deployment to the outside world.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment my-deployment --type=ClusterIP --port=80",
              explanation: "Create a headless service using the kubeadm platform."
            },
            {
              text: "az aks get-credentials --resource-group myResourceGroup --name myAKSCluster",
              explanation: "Get the credentials for the AKS cluster."
            },
            {
              text: "kubectl expose deployment my-deployment --type=LoadBalancer --port=80",
              explanation: "Create a headless service using the AKS platform."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Verify Pod DNS Records",
          instruction: "Verify the pod DNS records.",
          summary: "Verify the pod DNS records.",
          whyNeeded: "To verify that the headless service is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get svc my-deployment",
              explanation: "Get the service details using the kubeadm platform."
            },
            {
              text: "kubectl get pods -l app=my-deployment",
              explanation: "Get the pod details using the kubeadm platform."
            },
            {
              text: "dig +short my-deployment.default.svc.cluster.local",
              explanation: "Verify the pod DNS records using the kubeadm platform."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-20",
      environment: "kubernetes",
      description: "Configure Session Affinity on a Service in a Kubernetes Cluster",
      objective: "Configure Session Affinity on a Service to ensure that incoming traffic is directed to the same pod for a session.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Service with Session Affinity",
          instruction: "Create a Service with Session Affinity using the kubeadm, AKS, or EKS platform.",
          summary: "Create a Service with Session Affinity to ensure that incoming traffic is directed to the same pod for a session.",
          whyNeeded: "Session Affinity is required to ensure that incoming traffic is directed to the same pod for a session.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/website/master/content/en/examples/service/loadbalancer/service.yaml",
              explanation: "Apply the Service configuration to the Kubernetes cluster."
            },
            {
              text: "kubectl get svc -o wide",
              explanation: "Verify the Service configuration."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Session Affinity using Annotations",
          instruction: "Configure Session Affinity using annotations on the Service.",
          summary: "Configure Session Affinity using annotations on the Service to ensure that incoming traffic is directed to the same pod for a session.",
          whyNeeded: "Annotations are used to configure Session Affinity on the Service.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl annotate svc my-service sessionAffinity=ClientIP",
              explanation: "Configure Session Affinity using annotations on the Service."
            },
            {
              text: "kubectl get svc my-service -o yaml",
              explanation: "Verify the Service configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Session Affinity",
          instruction: "Verify that Session Affinity is working correctly.",
          summary: "Verify that Session Affinity is working correctly to ensure that incoming traffic is directed to the same pod for a session.",
          whyNeeded: "Verify that Session Affinity is working correctly to ensure that incoming traffic is directed to the same pod for a session.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -o wide",
              explanation: "Verify the pods in the cluster."
            },
            {
              text: "kubectl describe svc my-service",
              explanation: "Verify the Service configuration."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-25",
      environment: "kubernetes",
      description: "Create a Multi-port Service and Target the Right Port",
      objective: "Create a multi-port service and target the right port in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster.",
          whyNeeded: "To deploy and test the multi-port service.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment",
          instruction: "Create a deployment YAML file and apply it to the cluster.",
          summary: "Create a deployment YAML file.",
          whyNeeded: "To deploy the multi-port service.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment using kubectl."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to the cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Service",
          instruction: "Create a service YAML file and apply it to the cluster.",
          summary: "Create a service YAML file.",
          whyNeeded: "To expose the multi-port service.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment my-deployment --type=NodePort --port=80",
              explanation: "Expose the deployment as a NodePort service."
            },
            {
              text: "kubectl apply -f service.yaml",
              explanation: "Apply the service YAML file to the cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Target the Right Port",
          instruction: "Target the right port of the service.",
          summary: "Target the right port of the service.",
          whyNeeded: "To access the multi-port service.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get svc",
              explanation: "Get the service details."
            },
            {
              text: "kubectl port-forward svc/my-service 8080:80",
              explanation: "Forward the port of the service."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Service",
          instruction: "Verify the service is working as expected.",
          summary: "Verify the service is working as expected.",
          whyNeeded: "To ensure the multi-port service is working correctly.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Get the pod details."
            },
            {
              text: "curl http://localhost:8080",
              explanation: "Verify the service is working as expected."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-27",
      environment: "kubernetes",
      description: "Configure Ingress Rate Limiting Annotation Lab",
      objective: "Configure Ingress Rate Limiting Annotation in a Kubernetes cluster",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS. For this lab, we will use kubeadm. You can also use AKS or EKS by following the provided instructions.",
          summary: "Create a Kubernetes cluster using kubeadm",
          whyNeeded: "To have a Kubernetes cluster to configure Ingress Rate Limiting Annotation",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo kubeadm init",
              explanation: "Initialize a Kubernetes cluster using kubeadm"
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI"
            },
            {
              text: "aws eks create-cluster --name myEKScluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI"
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment",
          instruction: "Create a Deployment using a YAML manifest. You can also use a JSON manifest by replacing the .yaml extension with .json.",
          summary: "Create a Deployment",
          whyNeeded: "To have a Deployment to configure Ingress Rate Limiting Annotation",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a Deployment using the nginx image"
            }
          ]
        },
        {
          id: "step-3",
          title: "Create an Ingress Resource",
          instruction: "Create an Ingress Resource using a YAML manifest. You can also use a JSON manifest by replacing the .yaml extension with .json.",
          summary: "Create an Ingress Resource",
          whyNeeded: "To have an Ingress Resource to configure Ingress Rate Limiting Annotation",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create ingress my-ingress --rule='my-deployment:80'",
              explanation: "Create an Ingress Resource"
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure Ingress Rate Limiting Annotation",
          instruction: "Configure Ingress Rate Limiting Annotation using a YAML manifest. You can also use a JSON manifest by replacing the .yaml extension with .json.",
          summary: "Configure Ingress Rate Limiting Annotation",
          whyNeeded: "To configure Ingress Rate Limiting Annotation",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl annotate ingress my-ingress nginx.ingress.kubernetes.io/rate-limit=10",
              explanation: "Configure Ingress Rate Limiting Annotation"
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify Ingress Rate Limiting Annotation",
          instruction: "Verify Ingress Rate Limiting Annotation using the kubectl get command.",
          summary: "Verify Ingress Rate Limiting Annotation",
          whyNeeded: "To verify Ingress Rate Limiting Annotation",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get ingress my-ingress -o yaml",
              explanation: "Verify Ingress Rate Limiting Annotation"
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-32",
      environment: "kubernetes",
      description: "This lab simulates a full exam experience for CKAD candidates, focusing on timed mock exams.",
      objective: "Complete a timed mock exam to assess your knowledge and skills in CKAD.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Set up a Kubernetes Cluster using kubeadm",
          instruction: "Choose your preferred Kubernetes distribution: kubeadm (default), AKS, or EKS.",
          summary: "Set up a Kubernetes cluster for the exam.",
          whyNeeded: "To have a functional Kubernetes environment for the exam.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "kubectl get nodes",
              explanation: "Verify the cluster nodes are up and running."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy a Sample Application",
          instruction: "Choose your preferred deployment method: kubectl apply, AKS, or EKS.",
          summary: "Deploy a sample application for the exam.",
          whyNeeded: "To test your deployment skills and knowledge.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/v1.24/staging/vertical-pod-autoscaler/deployment.yaml",
              explanation: "Deploy a sample application using kubectl apply."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment is successful."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Persistent Volume and Claim",
          instruction: "Choose your preferred storage class: local, NFS, or Ceph.",
          summary: "Create a persistent volume and claim for the exam.",
          whyNeeded: "To test your storage management skills and knowledge.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/v1.24/staging/persistent-volumes/local-pv.yaml",
              explanation: "Create a persistent volume using a local storage class."
            },
            {
              text: "kubectl get pv",
              explanation: "Verify the persistent volume is created."
            }
          ]
        },
        {
          id: "step-4",
          title: "Implement Network Policies",
          instruction: "Choose your preferred network policy: Calico or Cilium.",
          summary: "Implement network policies for the exam.",
          whyNeeded: "To test your network security skills and knowledge.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/projectcalico/calico/v3.24.0/manifests/calico.yaml",
              explanation: "Implement network policies using Calico."
            },
            {
              text: "kubectl get networkpolicies",
              explanation: "Verify the network policies are created."
            }
          ]
        },
        {
          id: "step-5",
          title: "Monitor and Troubleshoot the Cluster",
          instruction: "Choose your preferred monitoring tool: Prometheus or Grafana.",
          summary: "Monitor and troubleshoot the cluster for the exam.",
          whyNeeded: "To test your cluster management skills and knowledge.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/prometheus-operator/prometheus-operator/v1.10.0/bundle.yaml",
              explanation: "Deploy Prometheus using the Prometheus Operator."
            },
            {
              text: "kubectl get pods -n monitoring",
              explanation: "Verify the Prometheus pods are running."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-35",
      environment: "kubernetes",
      description: "This lab simulates a full CKAD exam experience, testing your skills in deploying, managing, and troubleshooting Kubernetes applications.",
      objective: "Deploy a sample application to a Kubernetes cluster, configure resource limits, and troubleshoot potential issues.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster using kubeadm",
          instruction: "Choose your Kubernetes distribution: kubeadm (default), AKS, or EKS. Then, create a Kubernetes cluster.",
          summary: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          whyNeeded: "To have a Kubernetes environment to deploy and manage applications.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-k8s-cluster",
            url: "https://github.com/my-k8s-cluster",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKS Cluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy a Sample Application",
          instruction: "Choose your Kubernetes distribution: kubeadm (default), AKS, or EKS. Then, deploy a sample application.",
          summary: "Deploy a sample application to the Kubernetes cluster.",
          whyNeeded: "To test your skills in deploying applications to a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-sample-app",
            url: "https://github.com/my-sample-app",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/master/guestbook/all-in-one/guestbook-all-in-one.yaml",
              explanation: "Deploy the Guestbook application to the Kubernetes cluster."
            },
            {
              text: "az aks get-credentials --resource-group myResourceGroup --name myAKSCluster",
              explanation: "Get the credentials for the AKS cluster."
            },
            {
              text: "aws eks get-token --cluster-name myEKS Cluster",
              explanation: "Get the token for the EKS cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure Resource Limits",
          instruction: "Choose your Kubernetes distribution: kubeadm (default), AKS, or EKS. Then, configure resource limits for the application.",
          summary: "Configure resource limits for the application to ensure optimal performance.",
          whyNeeded: "To ensure the application runs efficiently and effectively.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-resource-limits",
            url: "https://github.com/my-resource-limits",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl describe pod guestbook-6d7f5f7f7f7f7f7f7f7f7f",
              explanation: "Describe the Guestbook pod to view its resource usage."
            },
            {
              text: "kubectl edit deployment guestbook",
              explanation: "Edit the Guestbook deployment to configure resource limits."
            },
            {
              text: "az aks update --resource-group myResourceGroup --name myAKSCluster --node-count 3",
              explanation: "Update the AKS cluster to add more nodes."
            }
          ]
        },
        {
          id: "step-4",
          title: "Troubleshoot Potential Issues",
          instruction: "Choose your Kubernetes distribution: kubeadm (default), AKS, or EKS. Then, troubleshoot potential issues with the application.",
          summary: "Troubleshoot potential issues with the application to ensure it runs smoothly.",
          whyNeeded: "To identify and resolve issues that may affect the application's performance.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-troubleshooting",
            url: "https://github.com/my-troubleshooting",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get events",
              explanation: "View the events in the Kubernetes cluster to identify potential issues."
            },
            {
              text: "kubectl describe pod guestbook-6d7f5f7f7f7f7f7f7f7f7f --events",
              explanation: "Describe the Guestbook pod to view its events."
            },
            {
              text: "az aks debug --resource-group myResourceGroup --name myAKSCluster",
              explanation: "Debug the AKS cluster to identify potential issues."
            }
          ]
        }
      ]
    },
    {
      projectId: "ckad-5-39",
      environment: "kubernetes",
      description: "This lab simulates a full CKAD exam experience, testing your skills in deploying and managing Kubernetes applications.",
      objective: "Deploy a sample application to a Kubernetes cluster using kubeadm, AKS, or EKS, and verify its functionality.",
      missionNumber: 1,
      totalMissions: 138,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install kubeadm on your system",
          instruction: "Install kubeadm on your system using the package manager of your choice (e.g., apt, yum, or zypper).",
          summary: "Install kubeadm to deploy a Kubernetes cluster.",
          whyNeeded: "kubeadm is required to deploy a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo apt update && sudo apt install -y kubeadm",
              explanation: "Update the package index and install kubeadm on Ubuntu-based systems."
            },
            {
              text: "sudo yum install -y kubeadm",
              explanation: "Install kubeadm on RHEL-based systems."
            },
            {
              text: "sudo zypper install -y kubeadm",
              explanation: "Install kubeadm on openSUSE-based systems."
            }
          ]
        },
        {
          id: "step-2",
          title: "Initialize a Kubernetes cluster using kubeadm",
          instruction: "Initialize a Kubernetes cluster using kubeadm, or deploy an AKS or EKS cluster.",
          summary: "Initialize a Kubernetes cluster using kubeadm or deploy an AKS or EKS cluster.",
          whyNeeded: "A Kubernetes cluster is required to deploy applications.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo kubeadm init",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Deploy an AKS cluster using the Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKSCluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKSCluster",
              explanation: "Deploy an EKS cluster using the AWS CLI."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy a sample application to the Kubernetes cluster",
          instruction: "Deploy a sample application to the Kubernetes cluster using a YAML manifest file.",
          summary: "Deploy a sample application to the Kubernetes cluster.",
          whyNeeded: "A sample application is required to test the Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/master/guestbook/all-in-one/guestbook-all-in-one.yaml",
              explanation: "Deploy the Guestbook application to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the functionality of the sample application",
          instruction: "Verify the functionality of the sample application by accessing its UI or checking its logs.",
          summary: "Verify the functionality of the sample application.",
          whyNeeded: "The sample application must be functional to complete the lab.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Check the status of the pods in the Kubernetes cluster."
            },
            {
              text: "kubectl logs <pod-name>",
              explanation: "Check the logs of a specific pod in the Kubernetes cluster."
            }
          ]
        }
      ]
    }
];
