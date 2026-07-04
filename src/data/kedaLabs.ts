import { LabContent } from '../types/content';

export const kedaLabs: LabContent[] = [
    {
      projectId: "rabbitmq-queue-depth-scaling",
      environment: "kubernetes",
      description: "This lab demonstrates how to scale a worker based on RabbitMQ queue depth using KEDA (Kubernetes-based Event Driven Autoscaling).",
      objective: "Design and implement a scalable worker that adjusts to RabbitMQ queue depth using KEDA.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install KEDA on Your Kubernetes Cluster",
          instruction: "Choose your Kubernetes distribution and follow the installation instructions.",
          summary: "Install KEDA on your Kubernetes cluster.",
          whyNeeded: "KEDA is required for event-driven autoscaling.",
          pillarConnection: "Reliability",
          repository: {
            name: "keda",
            url: "https://github.com/kedacore/keda",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/kedacore/keda/releases/download/v0.10.0/keda.yaml",
              explanation: "Apply the KEDA manifest to your cluster."
            },
            {
              text: "kubectl apply -f https://github.com/kedacore/keda/releases/download/v0.10.0/keda-scaledobject.yaml",
              explanation: "Apply the KEDA scaled object manifest to your cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a RabbitMQ Cluster",
          instruction: "Choose your RabbitMQ distribution and follow the installation instructions.",
          summary: "Create a RabbitMQ cluster.",
          whyNeeded: "RabbitMQ is required for message queuing.",
          pillarConnection: "Reliability",
          repository: {
            name: "rabbitmq",
            url: "https://github.com/rabbitmq/rabbitmq-server",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/rabbitmq/rabbitmq-server/v3.9.0/deploy/kubernetes/cluster.yaml",
              explanation: "Apply the RabbitMQ manifest to your cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a KEDA Trigger",
          instruction: "Choose your trigger type (e.g., RabbitMQ queue depth) and follow the instructions.",
          summary: "Create a KEDA trigger.",
          whyNeeded: "KEDA triggers are required for event-driven autoscaling.",
          pillarConnection: "Reliability",
          repository: {
            name: "keda-triggers",
            url: "https://github.com/kedacore/keda/tree/master/examples/triggers",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kedacore/keda/master/examples/triggers/rabbitmq-queue-depth-trigger.yaml",
              explanation: "Apply the RabbitMQ queue depth trigger manifest to your cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a KEDA Scaled Object",
          instruction: "Choose your scaled object type (e.g., deployment) and follow the instructions.",
          summary: "Create a KEDA scaled object.",
          whyNeeded: "KEDA scaled objects are required for event-driven autoscaling.",
          pillarConnection: "Reliability",
          repository: {
            name: "keda-scaled-objects",
            url: "https://github.com/kedacore/keda/tree/master/examples/scaled-objects",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kedacore/keda/master/examples/scaled-objects/deployment-scaled-object.yaml",
              explanation: "Apply the deployment scaled object manifest to your cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify KEDA Autoscaling",
          instruction: "Verify that KEDA is autoscaling your worker based on RabbitMQ queue depth.",
          summary: "Verify KEDA autoscaling.",
          whyNeeded: "Verify that KEDA is working correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get scaledobjects -n default",
              explanation: "Get the scaled object status."
            },
            {
              text: "kubectl get deployments -n default",
              explanation: "Get the deployment status."
            }
          ]
        }
      ]
    },
    {
      projectId: "azure-storage-queue-length-scaling",
      environment: "kubernetes",
      description: "This lab demonstrates how to scale a job based on Azure Storage Queue length using KEDA (Kubernetes-based Event Driven Autoscaling).",
      objective: "Configure KEDA to scale a job based on Azure Storage Queue length.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install KEDA",
          instruction: "Install KEDA on your Kubernetes cluster using the following command. You can use AKS, EKS, or kubeadm.",
          summary: "Install KEDA on your Kubernetes cluster.",
          whyNeeded: "KEDA is required to scale jobs based on Azure Storage Queue length.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "keda-lab-repo",
            url: "https://github.com/keda-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/kedacore/keda/releases/download/v${KEDA_VERSION}/keda.yaml",
              explanation: "Apply the KEDA manifest to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create an Azure Storage Queue",
          instruction: "Create an Azure Storage Queue using the Azure CLI or Azure Portal. You can use the following command to create a queue using the Azure CLI.",
          summary: "Create an Azure Storage Queue.",
          whyNeeded: "KEDA requires an Azure Storage Queue to scale jobs.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "az storage queue create --name ${QUEUE_NAME} --resource-group ${RESOURCE_GROUP} --account-name ${STORAGE_ACCOUNT}",
              explanation: "Create an Azure Storage Queue using the Azure CLI."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a KEDA Scale Target",
          instruction: "Create a KEDA scale target using the following command. You can use AKS, EKS, or kubeadm.",
          summary: "Create a KEDA scale target.",
          whyNeeded: "KEDA requires a scale target to scale jobs.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f https://github.com/kedacore/keda/releases/download/v${KEDA_VERSION}/keda-target.yaml",
              explanation: "Apply the KEDA scale target manifest to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Job",
          instruction: "Create a job using the following command. You can use AKS, EKS, or kubeadm.",
          summary: "Create a job.",
          whyNeeded: "KEDA requires a job to scale.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl create job ${JOB_NAME} --image=${IMAGE_NAME}",
              explanation: "Create a job using the Kubernetes CLI."
            }
          ]
        },
        {
          id: "step-5",
          title: "Configure KEDA to Scale the Job",
          instruction: "Configure KEDA to scale the job based on the Azure Storage Queue length using the following command. You can use AKS, EKS, or kubeadm.",
          summary: "Configure KEDA to scale the job.",
          whyNeeded: "KEDA requires configuration to scale the job.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f https://github.com/kedacore/keda/releases/download/v${KEDA_VERSION}/keda-config.yaml",
              explanation: "Apply the KEDA configuration manifest to your Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "scale-to-zero-with-keda",
      environment: "kubernetes",
      description: "Implement Scale-to-zero with KEDA ScaledObject in a Kubernetes cluster.",
      objective: "Configure a Kubernetes cluster to scale to zero using KEDA ScaledObject.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install KEDA on Your Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform and install KEDA accordingly.",
          summary: "Install KEDA on your Kubernetes cluster.",
          whyNeeded: "KEDA is required to scale to zero using ScaledObject.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/kedacore/keda/releases/download/v${KEDA_VERSION}/keda.yaml",
              explanation: "Apply the KEDA manifest to your cluster."
            },
            {
              text: "kubectl get deployments -n keda",
              explanation: "Verify KEDA deployment."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a ScaledObject YAML File",
          instruction: "Create a ScaledObject YAML file for your application.",
          summary: "Create a ScaledObject YAML file.",
          whyNeeded: "ScaledObject is required to scale to zero.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace my-namespace",
              explanation: "Create a namespace for your application."
            },
            {
              text: "kubectl create -f scaledobject.yaml",
              explanation: "Apply the ScaledObject YAML file to your cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Trigger for Your ScaledObject",
          instruction: "Create a trigger for your ScaledObject.",
          summary: "Create a trigger for your ScaledObject.",
          whyNeeded: "Trigger is required to scale to zero.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create -f trigger.yaml",
              explanation: "Apply the trigger YAML file to your cluster."
            },
            {
              text: "kubectl get triggers -n my-namespace",
              explanation: "Verify the trigger."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify ScaledObject Scaling",
          instruction: "Verify ScaledObject scaling.",
          summary: "Verify ScaledObject scaling.",
          whyNeeded: "Verify ScaledObject scaling.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n my-namespace",
              explanation: "Verify pod scaling."
            },
            {
              text: "kubectl get scaledobjects -n my-namespace",
              explanation: "Verify ScaledObject scaling."
            }
          ]
        },
        {
          id: "step-5",
          title: "Optional: Deploy to AKS or EKS",
          instruction: "Choose your Kubernetes platform and deploy accordingly.",
          summary: "Deploy to AKS or EKS.",
          whyNeeded: "Optional deployment to AKS or EKS.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "az aks create -g my-resource-group -n my-aks-cluster",
              explanation: "Create an AKS cluster."
            },
            {
              text: "eksctl create cluster -f cluster.yaml",
              explanation: "Create an EKS cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "scaled-job-configuration",
      environment: "kubernetes",
      description: "Configure ScaledJob for Batch Processing on Events using KEDA (Kubernetes-based Event Driven Autoscaling) on Kubernetes.",
      objective: "Understand how to configure ScaledJob for batch processing on events using KEDA on Kubernetes.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install KEDA on Kubernetes",
          instruction: "Choose your Kubernetes platform and follow the installation instructions.",
          summary: "Install KEDA on your Kubernetes cluster.",
          whyNeeded: "KEDA is required for event-driven autoscaling.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "keda-scaled-job-configuration",
            url: "https://github.com/my-lab-repo/keda-scaled-job-configuration",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/kedacore/keda/releases/download/v${KEDA_VERSION}/keda.yaml",
              explanation: "Apply the KEDA installation YAML file."
            },
            {
              text: "kubectl wait deployment keda-operator --for=condition=Available=true --timeout=300s",
              explanation: "Wait for the KEDA operator to become available."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a ScaledJob YAML file",
          instruction: "Choose your Kubernetes platform and follow the instructions to create a ScaledJob YAML file.",
          summary: "Create a ScaledJob YAML file for batch processing on events.",
          whyNeeded: "A ScaledJob YAML file is required for batch processing on events.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "keda-scaled-job-configuration",
            url: "https://github.com/my-lab-repo/keda-scaled-job-configuration",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-scaledjob --image=nginx --replicas=1",
              explanation: "Create a deployment for the ScaledJob."
            },
            {
              text: "kubectl expose deployment my-scaledjob --type=ClusterIP --port=80",
              explanation: "Expose the deployment as a service."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure KEDA for ScaledJob",
          instruction: "Choose your Kubernetes platform and follow the instructions to configure KEDA for ScaledJob.",
          summary: "Configure KEDA for ScaledJob batch processing on events.",
          whyNeeded: "KEDA requires configuration for ScaledJob batch processing on events.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "keda-scaled-job-configuration",
            url: "https://github.com/my-lab-repo/keda-scaled-job-configuration",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/kedacore/keda/releases/download/v${KEDA_VERSION}/keda-scaledjob.yaml",
              explanation: "Apply the KEDA ScaledJob YAML file."
            },
            {
              text: "kubectl wait deployment keda-scaledjob --for=condition=Available=true --timeout=300s",
              explanation: "Wait for the KEDA ScaledJob to become available."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify ScaledJob Configuration",
          instruction: "Verify that the ScaledJob configuration is correct and functional.",
          summary: "Verify ScaledJob configuration for batch processing on events.",
          whyNeeded: "Verify that the ScaledJob configuration is correct and functional.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "keda-scaled-job-configuration",
            url: "https://github.com/my-lab-repo/keda-scaled-job-configuration",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments -n keda",
              explanation: "Get the list of deployments in the KEDA namespace."
            },
            {
              text: "kubectl get pods -n keda",
              explanation: "Get the list of pods in the KEDA namespace."
            }
          ]
        },
        {
          id: "step-5",
          title: "Test ScaledJob Configuration",
          instruction: "Test the ScaledJob configuration by triggering an event and verifying that the ScaledJob scales correctly.",
          summary: "Test ScaledJob configuration for batch processing on events.",
          whyNeeded: "Test the ScaledJob configuration to ensure it is correct and functional.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "keda-scaled-job-configuration",
            url: "https://github.com/my-lab-repo/keda-scaled-job-configuration",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/kedacore/keda/releases/download/v${KEDA_VERSION}/keda-event.yaml",
              explanation: "Apply the KEDA event YAML file."
            },
            {
              text: "kubectl get events -n keda",
              explanation: "Get the list of events in the KEDA namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "multiple-triggers-configuration",
      environment: "kubernetes",
      description: "Configure multiple triggers for a single ScaledObject in KEDA.",
      objective: "Understand how to configure multiple triggers for a single ScaledObject in KEDA.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a new Kubernetes cluster using kubeadm.",
          instruction: "Choose your preferred platform (kubeadm, AKS, or EKS) and follow the instructions below.",
          summary: "Create a new Kubernetes cluster.",
          whyNeeded: "To deploy and test the ScaledObject.",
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
              options: "Use 'az aks create' command to create an AKS cluster."
            },
            {
              text: "aws eks create-cluster --name myEKS_cluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKS_cluster",
              explanation: "Create a new EKS cluster using AWS CLI.",
              options: "Use 'aws eks create-cluster' command to create an EKS cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a new ScaledObject YAML file.",
          instruction: "Choose your preferred platform (kubeadm, AKS, or EKS) and follow the instructions below.",
          summary: "Create a new ScaledObject YAML file.",
          whyNeeded: "To define the ScaledObject configuration.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-scaledobject --image=nginx:latest",
              explanation: "Create a new deployment for the ScaledObject."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment was created successfully."
            },
            {
              text: "kubectl create -f scaledobject.yaml",
              explanation: "Apply the ScaledObject YAML file to the cluster.",
              options: "Use 'kubectl create -f' command to apply the YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure multiple triggers for the ScaledObject.",
          instruction: "Choose your preferred platform (kubeadm, AKS, or EKS) and follow the instructions below.",
          summary: "Configure multiple triggers for the ScaledObject.",
          whyNeeded: "To enable multiple triggers for the ScaledObject.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit scaledobject my-scaledobject",
              explanation: "Edit the ScaledObject configuration to add multiple triggers."
            },
            {
              text: "kubectl get scaledobject my-scaledobject -o yaml",
              explanation: "Verify the multiple triggers were added successfully."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the ScaledObject is scaled correctly.",
          instruction: "Choose your preferred platform (kubeadm, AKS, or EKS) and follow the instructions below.",
          summary: "Verify the ScaledObject is scaled correctly.",
          whyNeeded: "To ensure the ScaledObject is scaled correctly with multiple triggers.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments my-scaledobject",
              explanation: "Verify the deployment is scaled correctly."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the pods are scaled correctly."
            }
          ]
        }
      ]
    },
    {
      projectId: "cluster-trigger-authentication-configuration",
      environment: "kubernetes",
      description: "Configure ClusterTriggerAuthentication for cross-namespace reuse in a Kubernetes cluster.",
      objective: "Configure ClusterTriggerAuthentication to enable cross-namespace reuse in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster with ClusterTriggerAuthentication",
          instruction: "Create a Kubernetes cluster with ClusterTriggerAuthentication enabled. You can use kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster with ClusterTriggerAuthentication enabled.",
          whyNeeded: "ClusterTriggerAuthentication is required for cross-namespace reuse in a Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16 --apiserver-advertise-address 192.168.1.100 --service-cidr 10.96.0.0/12",
              explanation: "Initialize a Kubernetes cluster with kubeadm, specifying the pod network CIDR, API server advertise address, and service CIDR."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1 --generate-ssh-keys",
              explanation: "Create an AKS cluster with the specified resource group, cluster name, node count, and generate SSH keys."
            },
            {
              text: "aws eks create-cluster --name myEKSCluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKSCluster",
              explanation: "Create an EKS cluster with the specified cluster name and role ARN."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a ClusterTriggerAuthentication Manifest",
          instruction: "Create a ClusterTriggerAuthentication manifest file to enable cross-namespace reuse.",
          summary: "Create a ClusterTriggerAuthentication manifest file.",
          whyNeeded: "ClusterTriggerAuthentication is required for cross-namespace reuse in a Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment with the specified image."
            },
            {
              text: "kubectl expose deployment my-deployment --type=NodePort --port=80",
              explanation: "Expose the deployment as a NodePort service."
            },
            {
              text: "kubectl get deployments,svc -o yaml > deployment.yaml",
              explanation: "Get the deployments and services in YAML format."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the ClusterTriggerAuthentication Manifest",
          instruction: "Apply the ClusterTriggerAuthentication manifest file to enable cross-namespace reuse.",
          summary: "Apply the ClusterTriggerAuthentication manifest file.",
          whyNeeded: "ClusterTriggerAuthentication is required for cross-namespace reuse in a Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the ClusterTriggerAuthentication manifest file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify ClusterTriggerAuthentication",
          instruction: "Verify that ClusterTriggerAuthentication is enabled and working correctly.",
          summary: "Verify ClusterTriggerAuthentication.",
          whyNeeded: "Verify that ClusterTriggerAuthentication is enabled and working correctly.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments,svc -o yaml",
              explanation: "Get the deployments and services in YAML format."
            },
            {
              text: "kubectl get pods -o yaml",
              explanation: "Get the pods in YAML format."
            }
          ]
        }
      ]
    },
    {
      projectId: "night-mode-scale-down-schedule",
      environment: "kubernetes",
      description: "Implement a cost-saving night-mode scale-down schedule using KEDA (Kubernetes-based Event Driven Autoscaling) to scale down your Kubernetes applications during off-peak hours.",
      objective: "Design and implement a night-mode scale-down schedule using KEDA to reduce costs by scaling down applications during off-peak hours.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Install KEDA",
          instruction: "Install KEDA on your Kubernetes cluster using the following command. For AKS, use the Azure CLI. For EKS, use the AWS CLI. For standard kubeadm, use the kubectl command.",
          summary: "Install KEDA on your Kubernetes cluster.",
          whyNeeded: "KEDA is required to scale down applications during off-peak hours.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "az aks install-keda --resource-group <resource-group-name> --name <aks-cluster-name>",
              explanation: "Install KEDA on AKS using the Azure CLI."
            },
            {
              text: "aws eks update-kubeconfig --name <eks-cluster-name>",
              explanation: "Update the kubeconfig for EKS using the AWS CLI."
            },
            {
              text: "kubectl keda install",
              explanation: "Install KEDA on standard kubeadm using the kubectl command."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a KEDA Scale Down Schedule",
          instruction: "Create a KEDA scale down schedule using a YAML manifest. For AKS, use the Azure CLI. For EKS, use the AWS CLI. For standard kubeadm, use the kubectl command.",
          summary: "Create a KEDA scale down schedule.",
          whyNeeded: "A scale down schedule is required to scale down applications during off-peak hours.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "az keda scale-down-schedule create --resource-group <resource-group-name> --name <aks-cluster-name> --schedule '0 0 0 * * *'",
              explanation: "Create a KEDA scale down schedule on AKS using the Azure CLI."
            },
            {
              text: "aws keda scale-down-schedule create --name <eks-cluster-name> --schedule 'cron(0 0 * * *)'",
              explanation: "Create a KEDA scale down schedule on EKS using the AWS CLI."
            },
            {
              text: "kubectl create -f scale-down-schedule.yaml",
              explanation: "Create a KEDA scale down schedule on standard kubeadm using the kubectl command."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Verify the Scale Down Schedule",
          instruction: "Verify the KEDA scale down schedule using the following command. For AKS, use the Azure CLI. For EKS, use the AWS CLI. For standard kubeadm, use the kubectl command.",
          summary: "Verify the KEDA scale down schedule.",
          whyNeeded: "Verification is required to ensure the scale down schedule is working correctly.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "az keda scale-down-schedule show --resource-group <resource-group-name> --name <aks-cluster-name>",
              explanation: "Verify the KEDA scale down schedule on AKS using the Azure CLI."
            },
            {
              text: "aws keda scale-down-schedule show --name <eks-cluster-name>",
              explanation: "Verify the KEDA scale down schedule on EKS using the AWS CLI."
            },
            {
              text: "kubectl get scale-down-schedule",
              explanation: "Verify the KEDA scale down schedule on standard kubeadm using the kubectl command."
            }
          ]
        }
      ]
    }
];
