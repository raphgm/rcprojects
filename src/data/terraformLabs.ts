import { LabContent } from '../types/content';

export const terraformLabs: LabContent[] = [
    {
      projectId: "linux-server-setup",
      environment: "k8s-terraform",
      description: "Install Terraform and Configure the Azure Provider for Kubernetes",
      objective: "Configure Terraform to work with Azure Provider for Kubernetes",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Terraform",
          instruction: "Choose your Kubernetes platform and install Terraform accordingly.",
          summary: "Install Terraform on your local machine.",
          whyNeeded: "Terraform is required to configure Azure Provider for Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "curl -fsSL https://apt.releases.hashicorp.com/gpg | sudo apt-key add -",
              explanation: "Add the HashiCorp repository GPG key."
            },
            {
              text: "sudo apt-add-repository \"deb [arch=\\$UBUNTU_ARCH] https://apt.releases.hashicorp.com $(lsb_release -cs)\"",
              explanation: "Add the HashiCorp repository."
            },
            {
              text: "sudo apt-get update && sudo apt-get install terraform",
              explanation: "Install Terraform using apt-get."
            }
          ]
        },
        {
          id: "step-2",
          title: "Install Azure Provider",
          instruction: "Choose your Kubernetes platform and install Azure Provider accordingly.",
          summary: "Install Azure Provider for Terraform.",
          whyNeeded: "Azure Provider is required to configure Azure resources using Terraform.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform and download the Azure Provider plugin."
            },
            {
              text: "terraform providers",
              explanation: "Verify that the Azure Provider is installed."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure Azure Provider",
          instruction: "Choose your Kubernetes platform and configure Azure Provider accordingly.",
          summary: "Configure Azure Provider for Terraform.",
          whyNeeded: "Azure Provider needs to be configured to work with Terraform.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "provider \"azurerm\" { version = \"~> 2.34\" }",
              explanation: "Configure Azure Provider in the Terraform configuration file."
            },
            {
              text: "terraform apply -auto-approve",
              explanation: "Apply the Terraform configuration and configure Azure Provider."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform and create a cluster accordingly.",
          summary: "Create a Kubernetes cluster using your chosen platform.",
          whyNeeded: "A Kubernetes cluster is required to deploy applications.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Create a Kubernetes cluster using kubeadm."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/coreos/flannel/master/Documentation/kube-flannel.yml",
              explanation: "Deploy the Flannel network plugin."
            }
          ]
        },
        {
          id: "step-5",
          title: "Deploy an Application",
          instruction: "Choose your Kubernetes platform and deploy an application accordingly.",
          summary: "Deploy an application to the Kubernetes cluster.",
          whyNeeded: "An application needs to be deployed to the Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-app --image=my-app-image",
              explanation: "Deploy an application to the Kubernetes cluster."
            },
            {
              text: "kubectl expose deployment my-app --type=LoadBalancer --port=80",
              explanation: "Expose the application as a LoadBalancer service."
            }
          ]
        }
      ]
    },
    {
      projectId: "aks-node-pool-configuration",
      environment: "kubernetes",
      description: "In this lab, you will learn how to add a node pool to an AKS cluster using Terraform.",
      objective: "Configure a node pool in an AKS cluster using Terraform.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Initialize Terraform and Configure AKS Provider",
          instruction: "Initialize Terraform and configure the AKS provider for your cluster.",
          summary: "Initialize Terraform and configure the AKS provider.",
          whyNeeded: "Terraform needs to be initialized and the AKS provider configured to create the node pool.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform."
            },
            {
              text: "terraform provider register azurerm",
              explanation: "Register the Azure provider with Terraform."
            },
            {
              text: "terraform provider configure azurerm",
              explanation: "Configure the Azure provider with your subscription information."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Node Pool in AKS",
          instruction: "Create a node pool in your AKS cluster using Terraform.",
          summary: "Create a node pool in AKS.",
          whyNeeded: "A node pool is required to run pods in your cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \\\" > main.tf",
              explanation: "Create a new Terraform configuration file."
            },
            {
              text: "echo \"provider \\\" >> main.tf",
              explanation: "Add the provider configuration to the Terraform file."
            },
            {
              text: "echo \"resource \\\" >> main.tf",
              explanation: "Add the node pool resource to the Terraform file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Apply the Terraform Configuration",
          instruction: "Apply the Terraform configuration to create the node pool.",
          summary: "Apply the Terraform configuration.",
          whyNeeded: "The Terraform configuration needs to be applied to create the node pool.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "terraform apply -auto-approve",
              explanation: "Apply the Terraform configuration to create the node pool."
            }
          ]
        }
      ]
    },
    {
      projectId: "deployment-and-service",
      environment: "kubernetes",
      description: "This lab guides you through deploying a deployment and service using the Kubernetes provider with Terraform.",
      objective: "Deploy a deployment and service using Terraform with the Kubernetes provider.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Initialize Terraform and Configure Kubernetes Provider",
          instruction: "Initialize Terraform and configure the Kubernetes provider for your chosen Kubernetes platform (kubeadm, AKS, or EKS).",
          summary: "Initialize Terraform and configure the Kubernetes provider.",
          whyNeeded: "To set up Terraform and the Kubernetes provider for deployment and service creation.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "terraform init",
              explanation: "Initialize Terraform to set up the working directory."
            },
            {
              text: "terraform config output -raw kubernetes_config",
              explanation: "Output the Kubernetes configuration for use in the next step."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment using Terraform, specifying the container image and port.",
          summary: "Create a Kubernetes deployment.",
          whyNeeded: "To create a deployment that can be scaled and managed.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: apps/v1\\nkind: Deployment\\nmetadata:\\n  name: my-deployment\\nspec:\\n  replicas: 3\\n  selector:\\n    matchLabels:\\n      app: my-app\\n  template:\\n    metadata:\\n      labels:\\n        app: my-app\\n    spec:\\n      containers:\\n      - name: my-container\\n        image: my-image:latest\\n        ports:\\n        - containerPort: 80\" | terraform console > deployment.yaml",
              explanation: "Create a deployment manifest using Terraform's console output."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment manifest to create the deployment."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Kubernetes Service",
          instruction: "Create a Kubernetes service using Terraform, specifying the port and selector.",
          summary: "Create a Kubernetes service.",
          whyNeeded: "To expose the deployment to the outside world.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: v1\\nkind: Service\\nmetadata:\\n  name: my-service\\nspec:\\n  selector:\\n    app: my-app\\n  ports:\\n  - name: http\\n    port: 80\\n    targetPort: 80\" | terraform console > service.yaml",
              explanation: "Create a service manifest using Terraform's console output."
            },
            {
              text: "kubectl apply -f service.yaml",
              explanation: "Apply the service manifest to create the service."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Deployment and Service",
          instruction: "Verify the deployment and service using `kubectl` commands.",
          summary: "Verify deployment and service.",
          whyNeeded: "To ensure the deployment and service are created correctly.",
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
              text: "kubectl get services",
              explanation: "Get the list of services."
            }
          ]
        }
      ]
    },
    {
      projectId: "terraform-cloud-integration",
      environment: "k8s-terraform",
      description: "This lab guides you through setting up Terraform Cloud for remote runs and plan history.",
      objective: "Configure Terraform Cloud for remote runs and plan history.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Terraform Cloud Account",
          instruction: "Sign up for a Terraform Cloud account at <https://app.terraform.io/signup>.",
          summary: "Create a Terraform Cloud account for remote runs and plan history.",
          whyNeeded: "Terraform Cloud provides a centralized platform for managing infrastructure as code, enabling remote runs and plan history.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "curl -s https://install.terraform.io/tf2/init.sh | sh && source ~/.bashrc",
              explanation: "Install Terraform CLI."
            },
            {
              text: "terraform login",
              explanation: "Log in to Terraform Cloud using the Terraform CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Terraform Cloud Workspace",
          instruction: "Create a new workspace in Terraform Cloud by following these steps:",
          summary: "Create a Terraform Cloud workspace for remote runs and plan history.",
          whyNeeded: "A workspace in Terraform Cloud is a container for your infrastructure as code configurations, enabling remote runs and plan history.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "terraform workspace new <workspace-name>",
              explanation: "Create a new workspace in Terraform Cloud."
            },
            {
              text: "terraform workspace select <workspace-name>",
              explanation: "Select the newly created workspace."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Configure Terraform Cloud for Remote Runs",
          instruction: "Configure Terraform Cloud for remote runs by following these steps:",
          summary: "Configure Terraform Cloud for remote runs.",
          whyNeeded: "Remote runs in Terraform Cloud enable you to run Terraform configurations on a remote server, improving scalability and reliability.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "terraform init -upgrade",
              explanation: "Initialize Terraform with the latest version."
            },
            {
              text: "terraform apply -auto-approve",
              explanation: "Apply the Terraform configuration for remote runs."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Configure Terraform Cloud for Plan History",
          instruction: "Configure Terraform Cloud for plan history by following these steps:",
          summary: "Configure Terraform Cloud for plan history.",
          whyNeeded: "Plan history in Terraform Cloud enables you to track changes to your infrastructure as code configurations over time.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "terraform plan -out=plan.out",
              explanation: "Generate a Terraform plan."
            },
            {
              text: "terraform apply -auto-approve -input=false",
              explanation: "Apply the Terraform configuration for plan history."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify Terraform Cloud Configuration",
          instruction: "Verify that Terraform Cloud is configured correctly by following these steps:",
          summary: "Verify Terraform Cloud configuration.",
          whyNeeded: "Verifying Terraform Cloud configuration ensures that remote runs and plan history are working as expected.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "terraform show",
              explanation: "Display the Terraform configuration."
            },
            {
              text: "terraform state list",
              explanation: "List the Terraform state."
            }
          ]
        }
      ]
    }
];
