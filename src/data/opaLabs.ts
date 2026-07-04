import { LabContent } from '../types/content';

export const opaLabs: LabContent[] = [
    {
      projectId: "linux-server-setup",
      environment: "kubernetes",
      description: "Install OPA Gatekeeper with Helm on a Kubernetes cluster.",
      objective: "Configure a Kubernetes cluster to use OPA Gatekeeper for policy enforcement.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Helm",
          instruction: "Install Helm on your Kubernetes cluster using the following methods:",
          summary: "Install Helm on your Kubernetes cluster.",
          whyNeeded: "Helm is a package manager for Kubernetes that simplifies the installation and management of applications.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl kustomize https://raw.githubusercontent.com/helm/helm/master/docs/install/helm_install.yaml | kubectl apply -f -",
              explanation: "Install Helm using the official Helm installation YAML file."
            },
            {
              text: "helm repo add stable https://kubernetes-charts.storage.googleapis.com/",
              explanation: "Add the stable Helm repository."
            },
            {
              text: "helm repo update",
              explanation: "Update the Helm repository cache."
            }
          ]
        },
        {
          id: "step-2",
          title: "Add the OPA Gatekeeper Helm Repository",
          instruction: "Add the OPA Gatekeeper Helm repository to your Helm installation.",
          summary: "Add the OPA Gatekeeper Helm repository.",
          whyNeeded: "OPA Gatekeeper is a policy enforcement engine that uses OPA to evaluate policy decisions.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm repo add gatekeeper https://opam.github.io/gatekeeper-charts/",
              explanation: "Add the OPA Gatekeeper Helm repository."
            },
            {
              text: "helm repo update",
              explanation: "Update the Helm repository cache."
            }
          ]
        },
        {
          id: "step-3",
          title: "Install OPA Gatekeeper",
          instruction: "Install OPA Gatekeeper using Helm.",
          summary: "Install OPA Gatekeeper.",
          whyNeeded: "OPA Gatekeeper is a policy enforcement engine that uses OPA to evaluate policy decisions.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install gatekeeper/gatekeeper --set global.config.syncConfig=true --set global.config.policyNamespace=gatekeeper --set global.config.policyName=example-policy",
              explanation: "Install OPA Gatekeeper using Helm."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify OPA Gatekeeper Installation",
          instruction: "Verify that OPA Gatekeeper is installed and running correctly.",
          summary: "Verify OPA Gatekeeper installation.",
          whyNeeded: "Verify that OPA Gatekeeper is installed and running correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n gatekeeper",
              explanation: "Verify that the OPA Gatekeeper pods are running."
            },
            {
              text: "kubectl get deployments -n gatekeeper",
              explanation: "Verify that the OPA Gatekeeper deployments are running."
            }
          ]
        }
      ]
    },
    {
      projectId: "constraint-template-block-privileged-pods",
      environment: "kubernetes",
      description: "Create a ConstraintTemplate to block privileged pods in a Kubernetes cluster.",
      objective: "Design and apply a ConstraintTemplate to prevent the creation of privileged pods in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install the required tools and dependencies",
          instruction: "Choose your Kubernetes platform and install the required tools and dependencies.",
          summary: "Install kubectl, kustomize, and the OPA CLI.",
          whyNeeded: "To manage and apply the ConstraintTemplate.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo apt-get update && sudo apt-get install -y kubectl kustomize",
              explanation: "Install kubectl and kustomize on Ubuntu-based systems."
            },
            {
              text: "brew install kubectl kustomize",
              explanation: "Install kubectl and kustomize on macOS using Homebrew."
            },
            {
              text: "pip3 install python-openshift",
              explanation: "Install the OPA CLI on Linux or macOS."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a ConstraintTemplate",
          instruction: "Create a ConstraintTemplate to block privileged pods.",
          summary: "Define the ConstraintTemplate using Rego.",
          whyNeeded: "To enforce the constraint on the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "opa init",
              explanation: "Initialize the OPA CLI."
            },
            {
              text: "opa run --server --port 8181",
              explanation: "Start the OPA server."
            },
            {
              text: "echo 'package constraint-template\nimport data.kubernetes\nimport data.kubernetes.namespaces\nvar privilegedPods = data.kubernetes.pods | filter(.spec.hostNetwork == true or .spec.hostPID == true)' | opa encode --format json",
              explanation: "Define the ConstraintTemplate using Rego."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the ConstraintTemplate",
          instruction: "Apply the ConstraintTemplate to the cluster.",
          summary: "Use kustomize to apply the ConstraintTemplate.",
          whyNeeded: "To enforce the constraint on the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kustomize build . | kubectl apply -f -",
              explanation: "Apply the ConstraintTemplate using kustomize."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the ConstraintTemplate",
          instruction: "Verify that the ConstraintTemplate is working as expected.",
          summary: "Check the cluster logs and pod status.",
          whyNeeded: "To ensure the constraint is enforced.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -o wide",
              explanation: "Check the pod status."
            },
            {
              text: "kubectl logs <pod-name>",
              explanation: "Check the cluster logs."
            }
          ]
        }
      ]
    },
    {
      projectId: "constraint-required-label",
      environment: "kubernetes",
      description: "Create a constraint that requires a required label on namespaces.",
      objective: "Implement a constraint that enforces the presence of a required label on namespaces.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Constraint YAML File",
          instruction: "Create a new file named `constraint.yaml` using your preferred text editor.",
          summary: "Create a new constraint YAML file.",
          whyNeeded: "This step is necessary to define the constraint that will enforce the presence of a required label on namespaces.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "nano constraint.yaml",
              explanation: "Create a new file named `constraint.yaml` using the `nano` text editor."
            }
          ]
        },
        {
          id: "step-2",
          title: "Define the Constraint",
          instruction: "Add the following content to the `constraint.yaml` file. You can use your preferred text editor to add the content.",
          summary: "Define the constraint that enforces the presence of a required label on namespaces.",
          whyNeeded: "This step is necessary to define the constraint that will enforce the presence of a required label on namespaces.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this repository to run locally or push your work."
          }
        }
      ]
    },
    {
      projectId: "run-as-non-root",
      environment: "kubernetes",
      description: "This lab will guide you through enforcing runAsNonRoot on all pods in a Kubernetes cluster.",
      objective: "Configure a Kubernetes cluster to enforce runAsNonRoot on all pods.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          whyNeeded: "To have a Kubernetes cluster to configure.",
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
              text: "az aks create --resource-group <group_name> --name <cluster_name> --node-count 1",
              explanation: "Create an AKS cluster."
            },
            {
              text: "aws eks create-cluster --name <cluster_name> --role-arn <role_arn>",
              explanation: "Create an EKS cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Kubernetes Namespace",
          instruction: "Create a Kubernetes namespace to isolate the configuration.",
          summary: "Create a Kubernetes namespace to isolate the configuration.",
          whyNeeded: "To isolate the configuration from other resources.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace <namespace_name>",
              explanation: "Create a Kubernetes namespace."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a Kubernetes ConfigMap",
          instruction: "Create a Kubernetes ConfigMap to store the runAsNonRoot configuration.",
          summary: "Create a Kubernetes ConfigMap to store the runAsNonRoot configuration.",
          whyNeeded: "To store the runAsNonRoot configuration.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create configmap <configmap_name> --from-literal=runAsNonRoot=true",
              explanation: "Create a Kubernetes ConfigMap."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Create a Kubernetes Pod Security Policy",
          instruction: "Create a Kubernetes Pod Security Policy to enforce runAsNonRoot.",
          summary: "Create a Kubernetes Pod Security Policy to enforce runAsNonRoot.",
          whyNeeded: "To enforce runAsNonRoot on all pods.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create psp <psp_name> --type=PodSecurityPolicy --configmap=<configmap_name>",
              explanation: "Create a Kubernetes Pod Security Policy."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Apply the Pod Security Policy to the Namespace",
          instruction: "Apply the Pod Security Policy to the namespace.",
          summary: "Apply the Pod Security Policy to the namespace.",
          whyNeeded: "To enforce runAsNonRoot on all pods in the namespace.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl label namespace <namespace_name> psp=<psp_name>",
              explanation: "Apply the Pod Security Policy to the namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "audit-policy-violations",
      environment: "kubernetes",
      description: "This lab will guide you through auditing existing resources for policy violations using k8s-opa.",
      objective: "To understand how to use k8s-opa to audit existing resources for policy violations.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Install k8s-opa",
          instruction: "Install k8s-opa on your Kubernetes cluster using the following methods:",
          summary: "Install k8s-opa on your Kubernetes cluster.",
          whyNeeded: "k8s-opa is required to audit existing resources for policy violations.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/open-policy-agent/opa/master/deploy/kube/k8s-opa.yaml",
              explanation: "Apply the k8s-opa deployment YAML file to your Kubernetes cluster."
            },
            {
              text: "kubectl get deployments -n open-policy-agent",
              explanation: "Verify that the k8s-opa deployment is running in the open-policy-agent namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a k8s-opa policy",
          instruction: "Create a k8s-opa policy to audit existing resources for policy violations using the following methods:",
          summary: "Create a k8s-opa policy to audit existing resources for policy violations.",
          whyNeeded: "A k8s-opa policy is required to define the rules for auditing existing resources.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "opa init policy",
              explanation: "Initialize a new k8s-opa policy."
            },
            {
              text: "opa edit policy",
              explanation: "Edit the k8s-opa policy to define the rules for auditing existing resources."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Audit existing resources for policy violations",
          instruction: "Audit existing resources for policy violations using the following methods:",
          summary: "Audit existing resources for policy violations.",
          whyNeeded: "Auditing existing resources for policy violations is required to ensure compliance with security policies.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "opa eval policy",
              explanation: "Evaluate the k8s-opa policy against existing resources in the Kubernetes cluster."
            },
            {
              text: "kubectl get policy-violations",
              explanation: "Verify that the k8s-opa policy has detected any policy violations."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Remediate policy violations",
          instruction: "Remediate policy violations using the following methods:",
          summary: "Remediate policy violations.",
          whyNeeded: "Remediating policy violations is required to ensure compliance with security policies.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "opa remediate policy-violations",
              explanation: "Remediate policy violations detected by the k8s-opa policy."
            },
            {
              text: "kubectl get policy-violations",
              explanation: "Verify that the policy violations have been remediated."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify remediation",
          instruction: "Verify remediation using the following methods:",
          summary: "Verify remediation.",
          whyNeeded: "Verifying remediation is required to ensure that policy violations have been successfully remediated.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "opa verify remediation",
              explanation: "Verify that the policy violations have been successfully remediated."
            },
            {
              text: "kubectl get policy-violations",
              explanation: "Verify that there are no policy violations remaining."
            }
          ]
        }
      ]
    },
    {
      projectId: "full-policy-framework",
      environment: "kubernetes",
      description: "Implement a full policy framework using Gatekeeper, conftest CI Gate, Audit, and Mutations.",
      objective: "Configure and test a comprehensive policy framework for Kubernetes.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Gatekeeper and conftest",
          instruction: "Choose your Kubernetes platform and install Gatekeeper and conftest. For this example, we will use kubeadm, but you can also use AKS or EKS.",
          summary: "Install Gatekeeper and conftest for policy enforcement and CI gate.",
          whyNeeded: "Gatekeeper and conftest are essential for enforcing policies and validating configurations in Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/open-policy-agent/gatekeeper/master/deploy/gatekeeper.yaml",
              explanation: "Apply the Gatekeeper deployment YAML to your Kubernetes cluster."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/open-policy-agent/conftest/master/deploy/conftest.yaml",
              explanation: "Apply the conftest deployment YAML to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Policy using Rego",
          instruction: "Create a policy using Rego to enforce a specific rule. For this example, we will enforce a rule to ensure all pods have a label.",
          summary: "Create a policy using Rego to enforce a specific rule.",
          whyNeeded: "Policies are essential for enforcing rules and ensuring compliance in Kubernetes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'package mypolicy\nrule deny unlabeled pods { allow { input.kind == \"Pod\" && input.metadata.labels != null } }' | kubectl apply -f -",
              explanation: "Apply the policy using Rego to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a CI Gate using conftest",
          instruction: "Create a CI gate using conftest to validate configurations before applying them to your Kubernetes cluster.",
          summary: "Create a CI gate using conftest to validate configurations.",
          whyNeeded: "CI gates are essential for validating configurations and preventing non-compliant changes.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'package mygate\nimport data.kubernetes.core/v1\nrule validate pod labels { allow { input.kind == \"Pod\" && input.metadata.labels != null } }' | conftest test -",
              explanation: "Apply the CI gate using conftest to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create an Audit Policy using Rego",
          instruction: "Create an audit policy using Rego to track and report on non-compliant resources in your Kubernetes cluster.",
          summary: "Create an audit policy using Rego to track and report on non-compliant resources.",
          whyNeeded: "Audit policies are essential for tracking and reporting on non-compliant resources.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'package myaudit\nrule report non-compliant pods { allow { input.kind == \"Pod\" && input.metadata.labels == null } }' | kubectl apply -f -",
              explanation: "Apply the audit policy using Rego to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Create a Mutation using Gatekeeper",
          instruction: "Create a mutation using Gatekeeper to automatically correct non-compliant resources in your Kubernetes cluster.",
          summary: "Create a mutation using Gatekeeper to automatically correct non-compliant resources.",
          whyNeeded: "Mutations are essential for automatically correcting non-compliant resources.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'package mymutation\nrule add labels to pods { allow { input.kind == \"Pod\" && input.metadata.labels == null } }' | kubectl apply -f -",
              explanation: "Apply the mutation using Gatekeeper to your Kubernetes cluster."
            }
          ]
        }
      ]
    }
];
