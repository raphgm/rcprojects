import { LabContent } from '../types/content';

export const argocdLabs: LabContent[] = [
    {
      projectId: "auto-sync-enablement",
      environment: "kubernetes",
      description: "Enable Auto-sync and Self-healing on an Application using Argo CD.",
      objective: "Configure Argo CD to enable auto-sync and self-healing on an application.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Argo CD on a Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform: kubeadm, AKS, or EKS.",
          summary: "Install Argo CD on a Kubernetes cluster.",
          whyNeeded: "Argo CD is a declarative, GitOps continuous delivery tool for Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace argocd",
              explanation: "Create a namespace for Argo CD."
            },
            {
              text: "kubectl create secret generic argocd-repo-cred --from-literal=username=<username> --from-literal=password=<password>",
              explanation: "Create a secret for the Argo CD repository credentials."
            },
            {
              text: "kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml",
              explanation: "Apply the Argo CD installation manifest."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Argo CD to Enable Auto-sync",
          instruction: "Choose your Kubernetes platform: kubeadm, AKS, or EKS.",
          summary: "Configure Argo CD to enable auto-sync.",
          whyNeeded: "Auto-sync ensures that the application is always up-to-date with the latest changes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "argocd repo add <repo-url> --username <username> --password <password>",
              explanation: "Add the repository to Argo CD."
            },
            {
              text: "argocd app create <app-name> --repo <repo-url> --project <project-name>",
              explanation: "Create an application in Argo CD."
            },
            {
              text: "argocd app sync <app-name>",
              explanation: "Enable auto-sync for the application."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure Argo CD to Enable Self-healing",
          instruction: "Choose your Kubernetes platform: kubeadm, AKS, or EKS.",
          summary: "Configure Argo CD to enable self-healing.",
          whyNeeded: "Self-healing ensures that the application is always available and running.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "argocd app set <app-name> --set status.selfHealing=true",
              explanation: "Enable self-healing for the application."
            },
            {
              text: "argocd app sync <app-name>",
              explanation: "Sync the application to apply the self-healing configuration."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Auto-sync and Self-healing",
          instruction: "Choose your Kubernetes platform: kubeadm, AKS, or EKS.",
          summary: "Verify that auto-sync and self-healing are working correctly.",
          whyNeeded: "Verify that the application is always up-to-date and available.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "argocd app status <app-name>",
              explanation: "Check the application status to verify auto-sync and self-healing."
            },
            {
              text: "kubectl get pods -n <namespace>",
              explanation: "Check the pods in the namespace to verify self-healing."
            }
          ]
        }
      ]
    },
    {
      projectId: "kustomize-deployment",
      environment: "kubernetes",
      description: "In this lab, you will learn how to deploy a kustomize overlay via ArgoCD.",
      objective: "Deploy a kustomize overlay via ArgoCD.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a kustomization.yaml file",
          instruction: "Create a new file named kustomization.yaml in your current directory.",
          summary: "Create a kustomization.yaml file to define the kustomize overlay.",
          whyNeeded: "This file is required to define the kustomize overlay.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "touch kustomization.yaml",
              explanation: "Create a new file named kustomization.yaml."
            },
            {
              text: "nano kustomization.yaml",
              explanation: "Open the kustomization.yaml file in the nano editor."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Define the kustomize overlay in kustomization.yaml",
          instruction: "Add the following content to the kustomization.yaml file to define the kustomize overlay.",
          summary: "Define the kustomize overlay in the kustomization.yaml file.",
          whyNeeded: "This is required to define the kustomize overlay.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: kustomize.config.k8s.io/v1beta1\nkind: Kustomization\nresources:\n  - deployment.yaml\"\n>> kustomization.yaml",
              explanation: "Add the kustomize overlay definition to the kustomization.yaml file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a deployment.yaml file",
          instruction: "Create a new file named deployment.yaml in your current directory.",
          summary: "Create a deployment.yaml file to define the deployment.",
          whyNeeded: "This file is required to define the deployment.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "touch deployment.yaml",
              explanation: "Create a new file named deployment.yaml."
            },
            {
              text: "nano deployment.yaml",
              explanation: "Open the deployment.yaml file in the nano editor."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Define the deployment in deployment.yaml",
          instruction: "Add the following content to the deployment.yaml file to define the deployment.",
          summary: "Define the deployment in the deployment.yaml file.",
          whyNeeded: "This is required to define the deployment.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: my-deployment\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: my-app\n  template:\n    metadata:\n      labels:\n        app: my-app\n    spec:\n      containers:\n      - name: my-container\n        image: my-image\"\n>> deployment.yaml",
              explanation: "Add the deployment definition to the deployment.yaml file."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Create an ArgoCD application",
          instruction: "Create a new ArgoCD application to deploy the kustomize overlay.",
          summary: "Create an ArgoCD application to deploy the kustomize overlay.",
          whyNeeded: "This is required to deploy the kustomize overlay.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "argocd app create my-app --repo https://github.com/my-lab-repo --path kustomization.yaml",
              explanation: "Create a new ArgoCD application to deploy the kustomize overlay."
            }
          ]
        },
        {
          id: "step-6",
          title: "Step 6: Sync the ArgoCD application",
          instruction: "Sync the ArgoCD application to deploy the kustomize overlay.",
          summary: "Sync the ArgoCD application to deploy the kustomize overlay.",
          whyNeeded: "This is required to deploy the kustomize overlay.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "argocd app sync my-app",
              explanation: "Sync the ArgoCD application to deploy the kustomize overlay."
            }
          ]
        }
      ]
    },
    {
      projectId: "rbac-configuration",
      environment: "kubernetes",
      description: "Configure ArgoCD RBAC to restrict developers to one namespace.",
      objective: "Configure ArgoCD RBAC to restrict developers to one namespace.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a new namespace for developers",
          instruction: "Create a new namespace for developers using kubeadm, AKS, or EKS. Then, create a new role and rolebinding to restrict access to this namespace.",
          summary: "Create a new namespace for developers and restrict access to it.",
          whyNeeded: "To restrict developers to one namespace and prevent them from accessing other namespaces.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace dev-namespace",
              explanation: "Create a new namespace for developers."
            },
            {
              text: "kubectl create role dev-role --verb=get,watch,list --resource=namespaces,deployments,pods",
              explanation: "Create a new role to restrict access to the dev-namespace."
            },
            {
              text: "kubectl create rolebinding dev-rolebinding --role=dev-role --user=developer-user --namespace=dev-namespace",
              explanation: "Create a new rolebinding to restrict access to the dev-namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Configure ArgoCD to use the new role and rolebinding",
          instruction: "Configure ArgoCD to use the new role and rolebinding to restrict access to the dev-namespace.",
          summary: "Configure ArgoCD to use the new role and rolebinding.",
          whyNeeded: "To restrict developers to one namespace and prevent them from accessing other namespaces.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "argocd login --username admin --password admin-password",
              explanation: "Login to ArgoCD."
            },
            {
              text: "argocd app create --name dev-app --repo https://github.com/argocd/argocd-example-apps.git --path dev-app --namespace dev-namespace",
              explanation: "Create a new app in ArgoCD."
            },
            {
              text: "argocd role update --name dev-role --namespace dev-namespace --verb=get,watch,list --resource=namespaces,deployments,pods",
              explanation: "Update the dev-role to restrict access to the dev-namespace."
            },
            {
              text: "argocd rolebinding update --name dev-rolebinding --role=dev-role --user=developer-user --namespace=dev-namespace",
              explanation: "Update the dev-rolebinding to restrict access to the dev-namespace."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Verify the RBAC configuration",
          instruction: "Verify the RBAC configuration to ensure that developers can only access the dev-namespace.",
          summary: "Verify the RBAC configuration.",
          whyNeeded: "To ensure that the RBAC configuration is working correctly.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get namespaces",
              explanation: "Get a list of all namespaces."
            },
            {
              text: "kubectl get deployments --namespace=dev-namespace",
              explanation: "Get a list of all deployments in the dev-namespace."
            },
            {
              text: "kubectl get pods --namespace=dev-namespace",
              explanation: "Get a list of all pods in the dev-namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "notification-implementation",
      environment: "k8s-argocd",
      description: "Implement notifications for sync success/failure to Slack in an Argo CD environment.",
      objective: "Configure Argo CD to send notifications to Slack upon successful or failed syncs.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Argo CD CLI",
          instruction: "Choose your Kubernetes platform and install the Argo CD CLI accordingly.",
          summary: "Install the Argo CD CLI to interact with the Argo CD server.",
          whyNeeded: "To interact with the Argo CD server and manage applications.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "curl -s https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml | kubectl apply -f -",
              explanation: "Apply the Argo CD installation manifest to the cluster."
            },
            {
              text: "kubectl get deployments -n argocd",
              explanation: "Verify the Argo CD deployment is running."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Slack Webhook",
          instruction: "Create a Slack webhook to receive notifications from Argo CD.",
          summary: "Create a Slack webhook to receive notifications.",
          whyNeeded: "To receive notifications from Argo CD.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "curl -X POST https://slack.com/api/chat.postMessage -H 'Content-Type: application/json' -d '{\channel\: \"#general\", \text\: \"Hello from Argo CD!\"}",
              explanation: "Create a Slack webhook to receive notifications."
            },
            {
              text: "curl -X POST https://slack.com/api/chat.postMessage -H 'Content-Type: application/json' -d '{\channel\: \"#general\", \text\: \"Hello from Argo CD!\"}",
              explanation: "Verify the Slack webhook is working."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure Argo CD to Send Notifications",
          instruction: "Configure Argo CD to send notifications to Slack upon successful or failed syncs.",
          summary: "Configure Argo CD to send notifications.",
          whyNeeded: "To receive notifications from Argo CD.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get cm argocd-notifications -n argocd -o yaml",
              explanation: "Verify the Argo CD notification configuration."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/notification-config.yaml",
              explanation: "Apply the Argo CD notification configuration."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Notifications",
          instruction: "Verify that notifications are being sent to Slack upon successful or failed syncs.",
          summary: "Verify notifications.",
          whyNeeded: "To ensure notifications are working correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n argocd",
              explanation: "Verify the Argo CD pod is running."
            },
            {
              text: "kubectl logs -f argocd-notifications -n argocd",
              explanation: "Verify notifications are being sent to Slack."
            }
          ]
        }
      ]
    }
];
