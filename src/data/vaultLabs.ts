import { LabContent } from '../types/content';

export const vaultLabs: LabContent[] = [
    {
      projectId: "vault-agent-injector",
      environment: "kubernetes",
      description: "This lab demonstrates how to inject secrets into a pod using the Vault Agent Injector in a Kubernetes cluster.",
      objective: "Configure the Vault Agent Injector to inject secrets into a pod.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Vault and the Vault Agent Injector",
          instruction: "Choose your Kubernetes platform and follow the installation instructions for Vault and the Vault Agent Injector.",
          summary: "Install Vault and the Vault Agent Injector.",
          whyNeeded: "The Vault Agent Injector is required to inject secrets into a pod.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "vault-agent-injector",
            url: "https://github.com/hashicorp/vault-agent-injector",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/hashicorp/vault-agent-injector/main/deploy/vault-agent-injector.yaml",
              explanation: "Apply the Vault Agent Injector deployment YAML file."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/hashicorp/vault-agent-injector/main/deploy/vault-agent-injector-rbac.yaml",
              explanation: "Apply the Vault Agent Injector RBAC YAML file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure the Vault Agent Injector",
          instruction: "Choose your Kubernetes platform and follow the configuration instructions for the Vault Agent Injector.",
          summary: "Configure the Vault Agent Injector.",
          whyNeeded: "The Vault Agent Injector needs to be configured to inject secrets into a pod.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "vault-agent-injector",
            url: "https://github.com/hashicorp/vault-agent-injector",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create secret generic vault-agent-injector-config --from-literal=vault-address=<VAULT_ADDRESS>",
              explanation: "Create a secret for the Vault Agent Injector configuration."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/hashicorp/vault-agent-injector/main/deploy/vault-agent-injector-configmap.yaml",
              explanation: "Apply the Vault Agent Injector configuration map YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Pod with the Vault Agent Injector",
          instruction: "Choose your Kubernetes platform and follow the instructions to create a pod with the Vault Agent Injector.",
          summary: "Create a pod with the Vault Agent Injector.",
          whyNeeded: "The pod needs to be configured with the Vault Agent Injector to inject secrets.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "vault-agent-injector",
            url: "https://github.com/hashicorp/vault-agent-injector",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/hashicorp/vault-agent-injector/main/deploy/vault-agent-injector-pod.yaml",
              explanation: "Apply the Vault Agent Injector pod YAML file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Vault Agent Injector is Working",
          instruction: "Verify that the Vault Agent Injector is injecting secrets into the pod.",
          summary: "Verify the Vault Agent Injector is working.",
          whyNeeded: "Verify that the Vault Agent Injector is injecting secrets into the pod.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "vault-agent-injector",
            url: "https://github.com/hashicorp/vault-agent-injector",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it <POD_NAME> -- printenv VAULT_AGENT_INJECTOR_SECRET",
              explanation: "Verify that the Vault Agent Injector is injecting the secret into the pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "dynamic-postgres",
      environment: "kubernetes",
      description: "Configure Dynamic PostgreSQL Credentials with the Database Engine",
      objective: "Configure PostgreSQL credentials using Kubernetes and HashiCorp Vault",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install HashiCorp Vault",
          instruction: "Install HashiCorp Vault on your Kubernetes cluster using the following methods: kubeadm, AKS, or EKS.",
          summary: "Install HashiCorp Vault",
          whyNeeded: "HashiCorp Vault is used to manage sensitive data, such as PostgreSQL credentials.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/hashicorp/vault/v1.12.2/deploy/kubernetes/rbac.yaml",
              explanation: "Apply the HashiCorp Vault RBAC configuration to your Kubernetes cluster."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/hashicorp/vault/v1.12.2/deploy/kubernetes/vault.yaml",
              explanation: "Apply the HashiCorp Vault configuration to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a PostgreSQL Secret",
          instruction: "Create a PostgreSQL secret using the following methods: kubeadm, AKS, or EKS.",
          summary: "Create a PostgreSQL secret",
          whyNeeded: "The PostgreSQL secret is used to store sensitive data, such as database credentials.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create secret generic postgresql-secret --from-literal=POSTGRES_USER=myuser --from-literal=POSTGRES_PASSWORD=mypassword",
              explanation: "Create a PostgreSQL secret with the username and password."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure PostgreSQL",
          instruction: "Configure PostgreSQL to use the secret created in the previous step.",
          summary: "Configure PostgreSQL",
          whyNeeded: "PostgreSQL needs to be configured to use the secret created in the previous step.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/v1.12/postgresql/deployment.yaml",
              explanation: "Apply the PostgreSQL deployment configuration to your Kubernetes cluster."
            },
            {
              text: "kubectl patch deployment postgresql -p '{\spec\:{\template\:{\spec\:{\containers\:[{\name\:\"postgresql\",\env\:[{\name\:\"POSTGRES_USER\",\valueFrom\:{\secretKeyRef\:{\name\:\"postgresql-secret\",\key\:\"POSTGRES_USER\"}}},{\name\:\"POSTGRES_PASSWORD\",\valueFrom\:{\secretKeyRef\:{\name\:\"postgresql-secret\",\key\:\"POSTGRES_PASSWORD\"}}}]}}]}}}'",
              explanation: "Patch the PostgreSQL deployment to use the secret created in the previous step."
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure HashiCorp Vault",
          instruction: "Configure HashiCorp Vault to store and manage the PostgreSQL secret.",
          summary: "Configure HashiCorp Vault",
          whyNeeded: "HashiCorp Vault needs to be configured to store and manage the PostgreSQL secret.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it vault-0 -- vault secrets enable -path=postgresql secret",
              explanation: "Enable the PostgreSQL secret engine in HashiCorp Vault."
            },
            {
              text: "kubectl exec -it vault-0 -- vault write postgresql/creds/default name=my-postgres-cred",
              explanation: "Write a new PostgreSQL credential to HashiCorp Vault."
            }
          ]
        }
      ]
    },
    {
      projectId: "secret-leases",
      environment: "kubernetes",
      description: "Configure Secret Leases, Renewals and Revocation in a Kubernetes environment using HashiCorp Vault.",
      objective: "Understand how to configure secret leases, renewals, and revocation in a Kubernetes environment using HashiCorp Vault.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install HashiCorp Vault",
          instruction: "Choose your Kubernetes platform and follow the installation instructions.",
          summary: "Install HashiCorp Vault in your Kubernetes environment.",
          whyNeeded: "HashiCorp Vault is required for secret management and leasing.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://releases.hashicorp.com/vault/1.12.1/vault-1.12.1-kubernetes.yaml",
              explanation: "Apply the Vault Kubernetes configuration."
            },
            {
              text: "kubectl get pods -n vault",
              explanation: "Verify the Vault pod is running."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Secret Leases",
          instruction: "Create a secret lease configuration using the Vault Kubernetes operator.",
          summary: "Configure secret leases in your Kubernetes environment.",
          whyNeeded: "Secret leases are required for managing secret rotation and renewal.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/hashicorp/vault-k8s-operator/main/examples/lease-config.yaml",
              explanation: "Apply the secret lease configuration."
            },
            {
              text: "kubectl get leases -n vault",
              explanation: "Verify the secret lease is created."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure Secret Renewals",
          instruction: "Create a secret renewal configuration using the Vault Kubernetes operator.",
          summary: "Configure secret renewals in your Kubernetes environment.",
          whyNeeded: "Secret renewals are required for managing secret rotation and renewal.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/hashicorp/vault-k8s-operator/main/examples/renewal-config.yaml",
              explanation: "Apply the secret renewal configuration."
            },
            {
              text: "kubectl get renewals -n vault",
              explanation: "Verify the secret renewal is created."
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure Secret Revocation",
          instruction: "Create a secret revocation configuration using the Vault Kubernetes operator.",
          summary: "Configure secret revocation in your Kubernetes environment.",
          whyNeeded: "Secret revocation is required for managing secret rotation and renewal.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/hashicorp/vault-k8s-operator/main/examples/revocation-config.yaml",
              explanation: "Apply the secret revocation configuration."
            },
            {
              text: "kubectl get revocations -n vault",
              explanation: "Verify the secret revocation is created."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify Secret Leases, Renewals, and Revocation",
          instruction: "Verify the secret leases, renewals, and revocation configurations using the Vault Kubernetes operator.",
          summary: "Verify the secret leases, renewals, and revocation configurations.",
          whyNeeded: "Verification is required to ensure the configurations are correct.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get leases -n vault",
              explanation: "Verify the secret lease is created."
            },
            {
              text: "kubectl get renewals -n vault",
              explanation: "Verify the secret renewal is created."
            },
            {
              text: "kubectl get revocations -n vault",
              explanation: "Verify the secret revocation is created."
            }
          ]
        }
      ]
    },
    {
      projectId: "monitor-vault",
      environment: "kubernetes",
      description: "Monitor Vault health with Prometheus metrics in a Kubernetes environment.",
      objective: "Configure Vault to expose Prometheus metrics and create a Kubernetes service to access these metrics.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Vault and Prometheus on Kubernetes",
          instruction: "Choose your Kubernetes platform (kubeadm, AKS, or EKS) and install Vault and Prometheus.",
          summary: "Install Vault and Prometheus on your Kubernetes cluster.",
          whyNeeded: "To monitor Vault health with Prometheus metrics.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "monitor-vault-repo",
            url: "https://github.com/monitor-vault-repo",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/hashicorp/vault/main/docs/examples/kubernetes/vault.yaml",
              explanation: "Apply the Vault deployment YAML file."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/prometheus-operator/prometheus-operator/main/bundle.yaml",
              explanation: "Apply the Prometheus Operator YAML file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Vault to Expose Prometheus Metrics",
          instruction: "Configure Vault to expose Prometheus metrics using the `vault-telegraf` configuration.",
          summary: "Configure Vault to expose Prometheus metrics.",
          whyNeeded: "To enable Prometheus to scrape Vault metrics.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "monitor-vault-repo",
            url: "https://github.com/monitor-vault-repo",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it vault-0 -- vault write sys/mounts/prometheus/config \n               --data=@/etc/telegraf/telegraf.d/vault-telegraf.conf",
              explanation: "Configure Vault to expose Prometheus metrics."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Kubernetes Service for Prometheus",
          instruction: "Create a Kubernetes service to expose the Prometheus metrics.",
          summary: "Create a Kubernetes service for Prometheus.",
          whyNeeded: "To access the Prometheus metrics from outside the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "monitor-vault-repo",
            url: "https://github.com/monitor-vault-repo",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/prometheus-operator/prometheus-operator/main/bundle.yaml",
              explanation: "Apply the Prometheus Operator YAML file."
            },
            {
              text: "kubectl expose deployment prometheus-operator --type=NodePort --port=9090",
              explanation: "Expose the Prometheus Operator deployment as a NodePort service."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Prometheus Metrics",
          instruction: "Verify that Prometheus is scraping Vault metrics.",
          summary: "Verify Prometheus metrics.",
          whyNeeded: "To ensure that Prometheus is collecting Vault metrics.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "monitor-vault-repo",
            url: "https://github.com/monitor-vault-repo",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get svc prometheus-operator -o jsonpath='{.status.loadBalancer.ingress[0].hostname}'",
              explanation: "Get the external IP of the Prometheus Operator service."
            },
            {
              text: "curl http://<external-ip>:9090/targets",
              explanation: "Verify that Prometheus is scraping Vault metrics."
            }
          ]
        }
      ]
    }
];
