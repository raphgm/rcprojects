import { LabContent } from '../types/content';

export const helmLabs: LabContent[] = [
    {
      projectId: "linux-server-setup",
      environment: 'kubernetes',
      description: "Deploy Nginx with Helm Install and Override Values",
      objective: "Configure Helm to deploy Nginx with custom values",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Helm",
          instruction: "Install Helm on your Kubernetes cluster using the following methods: kubeadm, AKS, or EKS.",
          summary: "Install Helm on your Kubernetes cluster",
          whyNeeded: "Helm is a package manager for Kubernetes that simplifies the process of installing and managing applications.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo apt-get update && sudo apt-get install helm",
              explanation: "Update the package index and install Helm on a kubeadm cluster"
            },
            {
              text: "az aks install-cli",
              explanation: "Install the Azure CLI AKS tools on an AKS cluster"
            },
            {
              text: "aws eks --region <region> update-kubeconfig --name <cluster-name>",
              explanation: "Update the EKS cluster configuration on an EKS cluster"
            }
          ]
        },
        {
          id: "step-2",
          title: "Initialize Helm",
          instruction: "Initialize Helm on your Kubernetes cluster using the following methods: kubeadm, AKS, or EKS.",
          summary: "Initialize Helm on your Kubernetes cluster",
          whyNeeded: "Helm needs to be initialized to function properly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm init",
              explanation: "Initialize Helm on a kubeadm cluster"
            },
            {
              text: "az aks install-cli",
              explanation: "Install the Azure CLI AKS tools on an AKS cluster"
            },
            {
              text: "aws eks --region <region> update-kubeconfig --name <cluster-name>",
              explanation: "Update the EKS cluster configuration on an EKS cluster"
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Helm Chart",
          instruction: "Create a Helm chart for Nginx using the following methods: kubeadm, AKS, or EKS.",
          summary: "Create a Helm chart for Nginx",
          whyNeeded: "A Helm chart is required to deploy Nginx using Helm.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm create nginx",
              explanation: "Create a new Helm chart for Nginx on a kubeadm cluster"
            },
            {
              text: "az aks install-cli",
              explanation: "Install the Azure CLI AKS tools on an AKS cluster"
            },
            {
              text: "aws eks --region <region> update-kubeconfig --name <cluster-name>",
              explanation: "Update the EKS cluster configuration on an EKS cluster"
            }
          ]
        },
        {
          id: "step-4",
          title: "Override Values",
          instruction: "Override the default values in the Helm chart to customize the Nginx deployment.",
          summary: "Override the default values in the Helm chart",
          whyNeeded: "Customizing the Nginx deployment is necessary to meet specific requirements.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install nginx --set image.repository=nginx:latest",
              explanation: "Install Nginx with the latest image on a kubeadm cluster"
            },
            {
              text: "az aks install-cli",
              explanation: "Install the Azure CLI AKS tools on an AKS cluster"
            },
            {
              text: "aws eks --region <region> update-kubeconfig --name <cluster-name>",
              explanation: "Update the EKS cluster configuration on an EKS cluster"
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Deployment",
          instruction: "Verify the Nginx deployment using the following methods: kubeadm, AKS, or EKS.",
          summary: "Verify the Nginx deployment",
          whyNeeded: "Verifying the deployment ensures that Nginx is running correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get the list of deployments on a kubeadm cluster"
            },
            {
              text: "az aks install-cli",
              explanation: "Install the Azure CLI AKS tools on an AKS cluster"
            },
            {
              text: "aws eks --region <region> update-kubeconfig --name <cluster-name>",
              explanation: "Update the EKS cluster configuration on an EKS cluster"
            }
          ]
        }
      ]
    },
    {
      projectId: "linux-server-setup",
      environment: 'kubernetes',
      description: "This lab focuses on listing and inspecting the release history with Helm History.",
      objective: "To understand how to use Helm History to manage and track releases in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Helm",
          instruction: "Install Helm on your Kubernetes cluster using the following methods: kubeadm, AKS, or EKS.",
          summary: "Install Helm on your Kubernetes cluster.",
          whyNeeded: "Helm is a package manager for Kubernetes that allows you to easily install and manage applications.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl kustomize https://raw.githubusercontent.com/helm/helm/master/docs/install/helm_install.yaml | kubectl apply -f -",
              explanation: "Install Helm using the kustomize command."
            },
            {
              text: "helm init --upgrade",
              explanation: "Upgrade Helm to the latest version."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Release",
          instruction: "Create a new release using Helm by specifying the chart and values.",
          summary: "Create a new release using Helm.",
          whyNeeded: "To demonstrate how to use Helm History to track releases.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm create my-release",
              explanation: "Create a new release using the helm create command."
            },
            {
              text: "helm upgrade my-release ./my-release",
              explanation: "Upgrade the release using the helm upgrade command."
            }
          ]
        },
        {
          id: "step-3",
          title: "List Releases",
          instruction: "List all releases using Helm History.",
          summary: "List all releases using Helm History.",
          whyNeeded: "To demonstrate how to use Helm History to track releases.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm history my-release",
              explanation: "List all releases using the helm history command."
            }
          ]
        },
        {
          id: "step-4",
          title: "Inspect a Release",
          instruction: "Inspect a specific release using Helm History.",
          summary: "Inspect a specific release using Helm History.",
          whyNeeded: "To demonstrate how to use Helm History to track releases.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm history my-release --all",
              explanation: "Inspect a specific release using the helm history command."
            }
          ]
        },
        {
          id: "step-5",
          title: "Delete a Release",
          instruction: "Delete a specific release using Helm.",
          summary: "Delete a specific release using Helm.",
          whyNeeded: "To demonstrate how to use Helm to manage releases.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm delete my-release",
              explanation: "Delete a specific release using the helm delete command."
            }
          ]
        }
      ]
    },
    {
      projectId: "linux-server-setup",
      environment: "kubernetes",
      description: "Template a deployment with values and helpers using Helm.",
      objective: "Configure a Helm chart to deploy a web application with customizable values and helpers.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Helm Chart",
          instruction: "Create a new Helm chart using the 'helm create' command. For this example, we will use the 'kubernetes-helm' package. You can also use AKS or EKS by specifying the respective provider in the 'helm create' command.",
          summary: "Create a new Helm chart with the required structure.",
          whyNeeded: "To define the structure of the Helm chart and its dependencies.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-helm-chart",
            url: "https://github.com/my-helm-chart",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm create my-helm-chart",
              explanation: "Create a new Helm chart with the required structure."
            },
            {
              text: "helm create my-helm-chart --set provider=aks",
              explanation: "Create a new Helm chart with the required structure for AKS."
            },
            {
              text: "helm create my-helm-chart --set provider=eks",
              explanation: "Create a new Helm chart with the required structure for EKS."
            }
          ]
        },
        {
          id: "step-2",
          title: "Define Values and Helpers",
          instruction: "Define values and helpers in the 'values.yaml' file. You can customize the values and helpers to suit your application's requirements.",
          summary: "Define values and helpers for the Helm chart.",
          whyNeeded: "To provide a way to customize the deployment and to define reusable functions.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-helm-chart",
            url: "https://github.com/my-helm-chart",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "nano values.yaml",
              explanation: "Edit the 'values.yaml' file to define values and helpers."
            },
            {
              text: "helm install my-helm-chart --set-string global.domain=mydomain.com",
              explanation: "Install the Helm chart with customized values."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Deployment Manifest",
          instruction: "Create a deployment manifest in the 'templates/deployment.yaml' file. You can customize the manifest to suit your application's requirements.",
          summary: "Create a deployment manifest for the Helm chart.",
          whyNeeded: "To define the deployment configuration.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-helm-chart",
            url: "https://github.com/my-helm-chart",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "nano templates/deployment.yaml",
              explanation: "Edit the 'deployment.yaml' file to create a deployment manifest."
            },
            {
              text: "helm install my-helm-chart",
              explanation: "Install the Helm chart with the default values."
            }
          ]
        },
        {
          id: "step-4",
          title: "Test the Deployment",
          instruction: "Test the deployment by verifying that the application is running and accessible.",
          summary: "Test the deployment to ensure it is working as expected.",
          whyNeeded: "To verify that the deployment is successful.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-helm-chart",
            url: "https://github.com/my-helm-chart",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Verify that the deployment is running."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify that the pods are running."
            },
            {
              text: "kubectl port-forward svc/my-service 8080:80",
              explanation: "Forward the port to access the application."
            }
          ]
        }
      ]
    },
    {
      projectId: "linux-server-setup",
      environment: "kubernetes",
      description: "In this lab, you will learn how to manage Dev, Staging, and Prod environments using Helmfile.",
      objective: "Set up a Helmfile to manage multiple environments in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Initialize Helm",
          instruction: "Initialize Helm on your Kubernetes cluster. You can use kubeadm, AKS, or EKS.",
          summary: "Initialize Helm to manage packages and environments.",
          whyNeeded: "Helm is required to manage packages and environments in Kubernetes.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm init",
              explanation: "Initialize Helm on your Kubernetes cluster."
            },
            {
              text: "helm init --history-max 0",
              explanation: "Initialize Helm with a maximum history of 0."
            },
            {
              text: "az aks helm init --resource-group <group_name> --name <cluster_name>",
              explanation: "Initialize Helm on AKS cluster."
            },
            {
              text: "aws eks update-kubeconfig --name <cluster_name>",
              explanation: "Update EKS kubeconfig."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Helmfile",
          instruction: "Create a Helmfile to manage your environments. You can use the provided template or create your own.",
          summary: "Create a Helmfile to manage environments.",
          whyNeeded: "A Helmfile is required to manage environments in Kubernetes.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm create my-helmfile",
              explanation: "Create a new Helmfile using the provided template."
            },
            {
              text: "helm create my-helmfile --repo <repo_url>",
              explanation: "Create a new Helmfile using a custom template."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Define Environments",
          instruction: "Define your environments in the Helmfile. You can use the provided template or create your own.",
          summary: "Define environments in the Helmfile.",
          whyNeeded: "Environments are required to manage different configurations in Kubernetes.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm env create dev",
              explanation: "Create a new environment named 'dev'."
            },
            {
              text: "helm env create staging",
              explanation: "Create a new environment named 'staging'."
            },
            {
              text: "helm env create prod",
              explanation: "Create a new environment named 'prod'."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Install Helm Charts",
          instruction: "Install Helm charts for each environment. You can use the provided charts or create your own.",
          summary: "Install Helm charts for each environment.",
          whyNeeded: "Helm charts are required to manage packages in Kubernetes.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install my-chart --set env=dev",
              explanation: "Install a Helm chart for the 'dev' environment."
            },
            {
              text: "helm install my-chart --set env=staging",
              explanation: "Install a Helm chart for the 'staging' environment."
            },
            {
              text: "helm install my-chart --set env=prod",
              explanation: "Install a Helm chart for the 'prod' environment."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify Environments",
          instruction: "Verify that each environment is correctly configured and running.",
          summary: "Verify environments.",
          whyNeeded: "Verification is required to ensure environments are correctly configured.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm status my-chart --set env=dev",
              explanation: "Verify the 'dev' environment."
            },
            {
              text: "helm status my-chart --set env=staging",
              explanation: "Verify the 'staging' environment."
            },
            {
              text: "helm status my-chart --set env=prod",
              explanation: "Verify the 'prod' environment."
            }
          ]
        }
      ]
    },
    {
      projectId: "linux-server-setup",
      environment: 'kubernetes',
      description: "This lab demonstrates the use of the Helm Secrets Plugin to encrypt values.yaml files in a Kubernetes environment.",
      objective: "Configure Helm Secrets Plugin to encrypt values.yaml files.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Helm and Helm Secrets Plugin",
          instruction: "Choose your Kubernetes platform and install Helm and the Helm Secrets Plugin.",
          summary: "Install Helm and the Helm Secrets Plugin.",
          whyNeeded: "To use the Helm Secrets Plugin, you need to have Helm installed on your Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm version",
              explanation: "Verify that Helm is installed."
            },
            {
              text: "helm plugin install https://github.com/jkroepke/helm-secrets",
              explanation: "Install the Helm Secrets Plugin."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a values.yaml File",
          instruction: "Create a values.yaml file with sensitive data.",
          summary: "Create a values.yaml file with sensitive data.",
          whyNeeded: "To demonstrate the encryption of sensitive data using the Helm Secrets Plugin.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"username: admin\" > values.yaml",
              explanation: "Create a values.yaml file with a sensitive value."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure the Helm Secrets Plugin",
          instruction: "Configure the Helm Secrets Plugin to encrypt the values.yaml file.",
          summary: "Configure the Helm Secrets Plugin to encrypt the values.yaml file.",
          whyNeeded: "To encrypt the sensitive data in the values.yaml file.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm secrets init",
              explanation: "Initialize the Helm Secrets Plugin."
            },
            {
              text: "helm secrets add values.yaml username",
              explanation: "Add the sensitive value to the Helm Secrets Plugin."
            }
          ]
        },
        {
          id: "step-4",
          title: "Encrypt the values.yaml File",
          instruction: "Encrypt the values.yaml file using the Helm Secrets Plugin.",
          summary: "Encrypt the values.yaml file using the Helm Secrets Plugin.",
          whyNeeded: "To encrypt the sensitive data in the values.yaml file.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm secrets encode values.yaml",
              explanation: "Encrypt the values.yaml file."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Encryption",
          instruction: "Verify that the values.yaml file is encrypted.",
          summary: "Verify that the values.yaml file is encrypted.",
          whyNeeded: "To ensure that the sensitive data is encrypted.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "cat values.yaml",
              explanation: "Verify that the values.yaml file is encrypted."
            }
          ]
        }
      ]
    }
];
