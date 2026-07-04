import { LabContent } from '../types/content';

export const crossplaneLabs: LabContent[] = [
    {
      projectId: "linux-server-setup",
      environment: "kubernetes",
      description: "Install Crossplane and the Azure Provider on a Kubernetes Cluster.",
      objective: "Configure a Kubernetes cluster to use Crossplane and the Azure Provider.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Crossplane and the Azure Provider on a Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform and follow the instructions below.",
          summary: "Install Crossplane and the Azure Provider on a Kubernetes cluster.",
          whyNeeded: "To manage Azure resources using Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl cluster-info",
              explanation: "Verify your Kubernetes cluster is running."
            },
            {
              text: "kubectl get nodes",
              explanation: "Verify your Kubernetes nodes are running."
            }
          ]
        },
        {
          id: "step-2",
          title: "Install Crossplane on a Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform and follow the instructions below.",
          summary: "Install Crossplane on a Kubernetes cluster.",
          whyNeeded: "To manage infrastructure as code.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace crossplane-system",
              explanation: "Create a namespace for Crossplane."
            },
            {
              text: "kubectl apply -f https://github.com/crossplane/crossplane/releases/latest/download/crossplane.yaml",
              explanation: "Install Crossplane on your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Install the Azure Provider on a Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform and follow the instructions below.",
          summary: "Install the Azure Provider on a Kubernetes cluster.",
          whyNeeded: "To manage Azure resources using Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace azure-system",
              explanation: "Create a namespace for the Azure Provider."
            },
            {
              text: "kubectl apply -f https://github.com/crossplane/provider-azure/releases/latest/download/provider-azure.yaml",
              explanation: "Install the Azure Provider on your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Crossplane and the Azure Provider",
          instruction: "Verify Crossplane and the Azure Provider are installed and running.",
          summary: "Verify Crossplane and the Azure Provider.",
          whyNeeded: "To ensure Crossplane and the Azure Provider are installed correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get namespaces",
              explanation: "Verify the Crossplane and Azure Provider namespaces are created."
            },
            {
              text: "kubectl get deployments -n crossplane-system",
              explanation: "Verify the Crossplane deployment is running."
            },
            {
              text: "kubectl get deployments -n azure-system",
              explanation: "Verify the Azure Provider deployment is running."
            }
          ]
        }
      ]
    },
    {
      projectId: "aws-rds-postgresql",
      environment: "k8s-crossplane",
      description: "Provision an RDS PostgreSQL instance on AWS using Crossplane.",
      objective: "Create a PostgreSQL database instance on AWS using Crossplane and Kubernetes.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Crossplane on your Kubernetes Cluster",
          instruction: "Choose your Kubernetes distribution and follow the installation instructions.",
          summary: "Install Crossplane on your Kubernetes cluster.",
          whyNeeded: "Crossplane is required to provision AWS resources.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "crossplane",
            url: "https://github.com/crossplane/crossplane",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/crossplane/crossplane/releases/latest/download/crossplane.yaml",
              explanation: "Apply the Crossplane YAML configuration to your Kubernetes cluster."
            },
            {
              text: "kubectl get deployments -n crossplane-system",
              explanation: "Verify that the Crossplane deployment is successful."
            }
          ]
        },
        {
          id: "step-2",
          title: "Install the AWS Provider for Crossplane",
          instruction: "Choose your Kubernetes distribution and follow the installation instructions.",
          summary: "Install the AWS provider for Crossplane.",
          whyNeeded: "The AWS provider is required to provision AWS resources.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "aws-provider",
            url: "https://github.com/crossplane/provider-aws",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/crossplane/provider-aws/releases/latest/download/provider-aws.yaml",
              explanation: "Apply the AWS provider YAML configuration to your Kubernetes cluster."
            },
            {
              text: "kubectl get packages -n crossplane-system",
              explanation: "Verify that the AWS provider package is available."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create an AWS RDS PostgreSQL Instance",
          instruction: "Choose your Kubernetes distribution and follow the installation instructions.",
          summary: "Create an AWS RDS PostgreSQL instance using Crossplane.",
          whyNeeded: "A PostgreSQL database instance is required for your application.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "aws-rds-postgresql",
            url: "https://github.com/crossplane/provider-aws/tree/main/examples/rds-postgresql",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/crossplane/provider-aws/blob/main/examples/rds-postgresql/rds-postgresql.yaml",
              explanation: "Apply the RDS PostgreSQL YAML configuration to your Kubernetes cluster."
            },
            {
              text: "kubectl get rdsinstances -n crossplane-system",
              explanation: "Verify that the RDS PostgreSQL instance is created."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the RDS PostgreSQL Instance",
          instruction: "Choose your Kubernetes distribution and follow the installation instructions.",
          summary: "Verify the RDS PostgreSQL instance is created and accessible.",
          whyNeeded: "Verify that the RDS PostgreSQL instance is created and accessible.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "aws-rds-postgresql",
            url: "https://github.com/crossplane/provider-aws/tree/main/examples/rds-postgresql",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get rdsinstances -n crossplane-system",
              explanation: "Verify that the RDS PostgreSQL instance is created."
            },
            {
              text: "psql -h <rds-instance-endpoint> -U <rds-instance-username>",
              explanation: "Verify that you can connect to the RDS PostgreSQL instance."
            }
          ]
        }
      ]
    },
    {
      projectId: "composite-resource-definition",
      environment: "kubernetes",
      description: "In this lab, you will learn how to define a CompositeResourceDefinition (XRD) for a Platform API using Crossplane.",
      objective: "Define a CompositeResourceDefinition (XRD) for a Platform API using Crossplane.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Set up your environment",
          instruction: "Choose your Kubernetes environment: kubeadm, AKS, or EKS.",
          summary: "Set up your environment to run the lab.",
          whyNeeded: "To run the lab, you need a Kubernetes environment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl version --client",
              explanation: "Check the version of your kubectl client."
            },
            {
              text: "kubectl cluster-info",
              explanation: "Check the status of your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a new Crossplane provider",
          instruction: "Choose your provider: kubeadm, AKS, or EKS.",
          summary: "Create a new Crossplane provider.",
          whyNeeded: "To define a CompositeResourceDefinition (XRD), you need a Crossplane provider.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "crossplane init",
              explanation: "Initialize Crossplane."
            },
            {
              text: "crossplane provider create --name my-provider --type kubeadm",
              explanation: "Create a new Crossplane provider for kubeadm."
            },
            {
              text: "crossplane provider create --name my-provider --type aks",
              explanation: "Create a new Crossplane provider for AKS."
            },
            {
              text: "crossplane provider create --name my-provider --type eks",
              explanation: "Create a new Crossplane provider for EKS."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Define a CompositeResourceDefinition (XRD)",
          instruction: "Choose your provider: kubeadm, AKS, or EKS.",
          summary: "Define a CompositeResourceDefinition (XRD).",
          whyNeeded: "To define a CompositeResourceDefinition (XRD), you need to specify the provider.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "crossplane xrd create --name my-xrd --provider my-provider",
              explanation: "Create a new CompositeResourceDefinition (XRD) for kubeadm."
            },
            {
              text: "crossplane xrd create --name my-xrd --provider aks",
              explanation: "Create a new CompositeResourceDefinition (XRD) for AKS."
            },
            {
              text: "crossplane xrd create --name my-xrd --provider eks",
              explanation: "Create a new CompositeResourceDefinition (XRD) for EKS."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Verify the CompositeResourceDefinition (XRD)",
          instruction: "Verify the CompositeResourceDefinition (XRD).",
          summary: "Verify the CompositeResourceDefinition (XRD).",
          whyNeeded: "To verify the CompositeResourceDefinition (XRD), you need to check its status.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "crossplane xrd get --name my-xrd",
              explanation: "Get the status of the CompositeResourceDefinition (XRD)."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Clean up",
          instruction: "Clean up your environment.",
          summary: "Clean up your environment.",
          whyNeeded: "To clean up your environment, you need to delete the Crossplane provider and the CompositeResourceDefinition (XRD).",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "crossplane provider delete --name my-provider",
              explanation: "Delete the Crossplane provider."
            },
            {
              text: "crossplane xrd delete --name my-xrd",
              explanation: "Delete the CompositeResourceDefinition (XRD)."
            }
          ]
        }
      ]
    },
    {
      projectId: "observe-patch-resources",
      environment: "kubernetes",
      description: "Observe and Patch Resources in a Composition Lab",
      objective: "Understand how to observe and patch resources in a Kubernetes composition using Crossplane.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Set Up Your Environment",
          instruction: "Choose your Kubernetes platform: kubeadm, AKS, or EKS.",
          summary: "Set up your environment to run the lab.",
          whyNeeded: "To configure your environment for the lab.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl version --client",
              explanation: "Verify the Kubernetes client version."
            },
            {
              text: "kubectl cluster-info",
              explanation: "Verify the Kubernetes cluster information."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Composition",
          instruction: "Create a composition using Crossplane.",
          summary: "Create a composition to observe and patch resources.",
          whyNeeded: "To create a composition to observe and patch resources.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "crossplane composition create --name my-composition",
              explanation: "Create a new composition."
            },
            {
              text: "kubectl get composition --all-namespaces",
              explanation: "Verify the composition creation."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Observe Resources",
          instruction: "Observe resources in the composition.",
          summary: "Observe resources in the composition.",
          whyNeeded: "To observe resources in the composition.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get resources --all-namespaces",
              explanation: "Observe resources in the composition."
            },
            {
              text: "kubectl describe resources --all-namespaces",
              explanation: "Observe detailed information about resources."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Patch Resources",
          instruction: "Patch resources in the composition.",
          summary: "Patch resources in the composition.",
          whyNeeded: "To patch resources in the composition.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl patch resources --all-namespaces -p '{\spec\: {\desiredState\: {\resourceSpec\: {\name\: \"my-resource\"}}}}'",
              explanation: "Patch resources in the composition."
            },
            {
              text: "kubectl get resources --all-namespaces",
              explanation: "Verify the patching of resources."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Clean Up",
          instruction: "Clean up resources created in the lab.",
          summary: "Clean up resources created in the lab.",
          whyNeeded: "To clean up resources created in the lab.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl delete composition my-composition --all-namespaces",
              explanation: "Delete the composition."
            },
            {
              text: "kubectl delete resources --all-namespaces",
              explanation: "Delete resources created in the lab."
            }
          ]
        }
      ]
    },
    {
      projectId: "rbac-configuration",
      environment: "kubernetes",
      description: "Configure Role-Based Access Control (RBAC) for Platform Consumers and Platform Admins in a k8s-crossplane environment.",
      objective: "Understand how to configure RBAC for different roles in a k8s-crossplane environment.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster with RBAC Enabled",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS with RBAC enabled.",
          summary: "Create a Kubernetes cluster with RBAC enabled.",
          whyNeeded: "RBAC is essential for managing access and permissions in a Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --apiserver-advertise-address 192.168.1.100 --apiserver-bind-port 6443 --service-cidr 10.96.0.0/12 --pod-cidr 10.244.0.0/16 --service-cluster-ip-range 10.96.0.0/12 --node-name node1 --kubernetes-version v1.23.0 --pod-network-cidr 10.244.0.0/16 --service-cidr 10.96.0.0/12 --apiserver-count 1 --apiserver-advertise-address 192.168.1.100 --apiserver-bind-port 6443 --service-cidr 10.96.0.0/12 --pod-cidr 10.244.0.0/16 --service-cluster-ip-range 10.96.0.0/12 --node-name node1 --kubernetes-version v1.23.0 --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster with RBAC enabled using kubeadm."
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1 --enable-addons monitoring",
              explanation: "Create an AKS cluster with RBAC enabled."
            },
            {
              text: "aws eks create-cluster --name myEKS_cluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKS_cluster",
              explanation: "Create an EKS cluster with RBAC enabled."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Service Account for Platform Consumers",
          instruction: "Create a service account for platform consumers and assign the necessary permissions.",
          summary: "Create a service account for platform consumers.",
          whyNeeded: "Platform consumers need a service account to interact with the Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create serviceaccount platform-consumer-sa",
              explanation: "Create a service account for platform consumers."
            },
            {
              text: "kubectl create clusterrolebinding platform-consumer-crb --clusterrole=cluster-admin --serviceaccount=default:platform-consumer-sa",
              explanation: "Assign the necessary permissions to the service account."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a ClusterRole for Platform Admins",
          instruction: "Create a cluster role for platform admins and assign the necessary permissions.",
          summary: "Create a cluster role for platform admins.",
          whyNeeded: "Platform admins need a cluster role to manage the Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create clusterrole platform-admin-cr --verb=get --verb=list --verb=watch --resource=pods",
              explanation: "Create a cluster role for platform admins."
            },
            {
              text: "kubectl create clusterrolebinding platform-admin-crb --clusterrole=platform-admin-cr --user=admin",
              explanation: "Assign the necessary permissions to the cluster role."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify RBAC Configuration",
          instruction: "Verify that the RBAC configuration is correct and functional.",
          summary: "Verify RBAC configuration.",
          whyNeeded: "Verify that the RBAC configuration is correct and functional.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl auth can-i get pods --as system:serviceaccount:default:platform-consumer-sa",
              explanation: "Verify that the platform consumer service account has the necessary permissions."
            },
            {
              text: "kubectl auth can-i get pods --as admin",
              explanation: "Verify that the platform admin has the necessary permissions."
            }
          ]
        }
      ]
    },
    {
      projectId: "argocd-integration",
      environment: "k8s-crossplane",
      description: "Integrate ArgoCD with Crossplane for GitOps Infrastructure",
      objective: "Configure ArgoCD to manage infrastructure using Crossplane",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Crossplane on a Kubernetes Cluster",
          instruction: "Choose your Kubernetes cluster setup: kubeadm, AKS, or EKS.",
          summary: "Install Crossplane on your Kubernetes cluster.",
          whyNeeded: "Crossplane is required for infrastructure management.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/crossplane/crossplane/releases/latest/download/crossplane.yaml",
              explanation: "Apply the Crossplane installation YAML."
            },
            {
              text: "kubectl get deployments -n crossplane-system",
              explanation: "Verify Crossplane deployment status."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Crossplane with a Provider",
          instruction: "Choose your provider: AWS, Azure, GCP, or OpenStack.",
          summary: "Configure Crossplane with a provider.",
          whyNeeded: "Providers are required for infrastructure management.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/crossplane/provider-aws/main/config/install.yaml",
              explanation: "Apply the AWS provider installation YAML."
            },
            {
              text: "kubectl get providers -n crossplane-system",
              explanation: "Verify the provider status."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create an ArgoCD Application",
          instruction: "Choose your Git repository: GitHub or GitLab.",
          summary: "Create an ArgoCD application.",
          whyNeeded: "ArgoCD is required for GitOps infrastructure management.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace argocd",
              explanation: "Create the ArgoCD namespace."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml",
              explanation: "Apply the ArgoCD installation YAML."
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure ArgoCD with Crossplane",
          instruction: "Choose your Crossplane provider: AWS, Azure, GCP, or OpenStack.",
          summary: "Configure ArgoCD with Crossplane.",
          whyNeeded: "ArgoCD requires Crossplane for infrastructure management.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/crossplane.yaml",
              explanation: "Apply the ArgoCD Crossplane configuration YAML."
            },
            {
              text: "kubectl get applications -n argocd",
              explanation: "Verify the ArgoCD application status."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify ArgoCD with Crossplane",
          instruction: "Verify the infrastructure management.",
          summary: "Verify ArgoCD with Crossplane.",
          whyNeeded: "Verify the integration.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get infrastructure -n argocd",
              explanation: "Verify the infrastructure status."
            },
            {
              text: "kubectl get applications -n argocd",
              explanation: "Verify the ArgoCD application status."
            }
          ]
        }
      ]
    },
    {
      projectId: "full-platform-engineering",
      environment: "kubernetes",
      description: "In this lab, you will learn how to deploy a full platform using XRD, Composition, ArgoCD, and Dev Self-service on a Kubernetes cluster.",
      objective: "Deploy a full platform using XRD, Composition, ArgoCD, and Dev Self-service on a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Set up a Kubernetes Cluster",
          instruction: "Choose your Kubernetes cluster setup: kubeadm (default), AKS, or EKS.",
          summary: "Set up a Kubernetes cluster using kubeadm, AKS, or EKS.",
          whyNeeded: "To deploy a full platform, you need a Kubernetes cluster.",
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
              text: "eksctl create cluster --name myEKSCluster --node-type t3.medium --nodes 1",
              explanation: "Create an EKS cluster using eksctl."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Install Crossplane",
          instruction: "Install Crossplane on your Kubernetes cluster.",
          summary: "Install Crossplane on your Kubernetes cluster.",
          whyNeeded: "Crossplane is a platform for building and managing infrastructure as code.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/crossplane/crossplane/releases/latest/download/crossplane.yaml",
              explanation: "Apply the Crossplane YAML configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Deploy XRD and Composition",
          instruction: "Deploy XRD and Composition on your Kubernetes cluster.",
          summary: "Deploy XRD and Composition on your Kubernetes cluster.",
          whyNeeded: "XRD and Composition are essential components of the full platform.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/xrd/xrd/releases/latest/download/xrd.yaml",
              explanation: "Apply the XRD YAML configuration."
            },
            {
              text: "kubectl apply -f https://github.com/composition/composition/releases/latest/download/composition.yaml",
              explanation: "Apply the Composition YAML configuration."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Deploy ArgoCD",
          instruction: "Deploy ArgoCD on your Kubernetes cluster.",
          summary: "Deploy ArgoCD on your Kubernetes cluster.",
          whyNeeded: "ArgoCD is a continuous delivery tool for Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/argocd/argocd/releases/latest/download/argocd.yaml",
              explanation: "Apply the ArgoCD YAML configuration."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Configure Dev Self-service",
          instruction: "Configure Dev Self-service on your Kubernetes cluster.",
          summary: "Configure Dev Self-service on your Kubernetes cluster.",
          whyNeeded: "Dev Self-service is a platform for developers to manage their own infrastructure.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://github.com/dev-self-service/dev-self-service/releases/latest/download/dev-self-service.yaml",
              explanation: "Apply the Dev Self-service YAML configuration."
            }
          ]
        }
      ]
    }
];
