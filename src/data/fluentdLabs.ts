import { LabContent } from '../types/content';

export const fluentdLabs: LabContent[] = [
    {
      projectId: "collect-container-logs",
      environment: "k8s-fluentd",
      description: "This lab will guide you through collecting all container logs from /var/log/containers in a Kubernetes environment.",
      objective: "Collect and analyze container logs in a Kubernetes environment.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Install Fluentd",
          instruction: "Install Fluentd on your Kubernetes cluster using the following methods:",
          summary: "Install Fluentd to collect container logs.",
          whyNeeded: "Fluentd is required to collect and forward container logs.",
          pillarConnection: "Reliability",
          repository: {
            name: "fluentd-kubernetes-v0.20.0",
            url: "https://github.com/fluent/fluentd-kubernetes-v0.20.0",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/fluent/fluentd-kubernetes-v0.20.0/deploy/kubernetes/fluentd-deployment.yaml",
              explanation: "Apply the Fluentd deployment YAML file to your Kubernetes cluster."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/fluent/fluentd-kubernetes-v0.20.0/deploy/kubernetes/fluentd-ds.yaml",
              explanation: "Apply the Fluentd daemonset YAML file to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Configure Fluentd",
          instruction: "Configure Fluentd to collect container logs using the following methods:",
          summary: "Configure Fluentd to collect container logs.",
          whyNeeded: "Fluentd needs to be configured to collect container logs.",
          pillarConnection: "Reliability",
          repository: {
            name: "fluentd-kubernetes-v0.20.0",
            url: "https://github.com/fluent/fluentd-kubernetes-v0.20.0",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit deployment fluentd -n kube-system",
              explanation: "Edit the Fluentd deployment configuration to include the container log collection configuration."
            },
            {
              text: "kubectl edit ds fluentd -n kube-system",
              explanation: "Edit the Fluentd daemonset configuration to include the container log collection configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Verify Fluentd Configuration",
          instruction: "Verify that Fluentd is collecting container logs using the following methods:",
          summary: "Verify that Fluentd is collecting container logs.",
          whyNeeded: "Verify that Fluentd is collecting container logs correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "fluentd-kubernetes-v0.20.0",
            url: "https://github.com/fluent/fluentd-kubernetes-v0.20.0",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl logs -f fluentd -n kube-system",
              explanation: "Tail the Fluentd logs to verify that it is collecting container logs."
            },
            {
              text: "kubectl get pods -n kube-system | grep fluentd",
              explanation: "Verify that the Fluentd pods are running and collecting container logs."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Collect Container Logs",
          instruction: "Collect container logs using the following methods:",
          summary: "Collect container logs.",
          whyNeeded: "Collect container logs for analysis and troubleshooting.",
          pillarConnection: "Reliability",
          repository: {
            name: "fluentd-kubernetes-v0.20.0",
            url: "https://github.com/fluent/fluentd-kubernetes-v0.20.0",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl logs -f <pod-name> -n <namespace>",
              explanation: "Collect logs from a specific pod in a specific namespace."
            },
            {
              text: "kubectl get events -n <namespace>",
              explanation: "Collect events from a specific namespace."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Analyze Container Logs",
          instruction: "Analyze container logs using the following methods:",
          summary: "Analyze container logs.",
          whyNeeded: "Analyze container logs to troubleshoot issues.",
          pillarConnection: "Reliability",
          repository: {
            name: "fluentd-kubernetes-v0.20.0",
            url: "https://github.com/fluent/fluentd-kubernetes-v0.20.0",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl logs -f <pod-name> -n <namespace> | grep <keyword>",
              explanation: "Analyze logs from a specific pod in a specific namespace using a specific keyword."
            },
            {
              text: "kubectl get events -n <namespace> | grep <keyword>",
              explanation: "Analyze events from a specific namespace using a specific keyword."
            }
          ]
        }
      ]
    },
    {
      projectId: "route-logs-to-elasticsearch",
      environment: "kubernetes",
      description: "Route logs to Elasticsearch using the Elasticsearch Output Plugin with Fluentd.",
      objective: "Configure Fluentd to route logs to Elasticsearch on a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Fluentd on Your Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform (kubeadm, AKS, or EKS) and install Fluentd.",
          summary: "Install Fluentd on your Kubernetes cluster.",
          whyNeeded: "Fluentd is a data collector that can collect logs from various sources and forward them to Elasticsearch.",
          pillarConnection: "Security",
          repository: {
            name: "fluentd-kubernetes-v1.0.0",
            url: "https://github.com/fluent/fluentd-kubernetes-v1.0.0",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/fluent/fluentd-kubernetes-v1.0.0/master/deploy/kubernetes/fluentd-deployment.yaml",
              explanation: "Apply the Fluentd deployment YAML file to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Fluentd to Route Logs to Elasticsearch",
          instruction: "Choose your Kubernetes platform (kubeadm, AKS, or EKS) and configure Fluentd to route logs to Elasticsearch.",
          summary: "Configure Fluentd to route logs to Elasticsearch.",
          whyNeeded: "Fluentd needs to be configured to route logs to Elasticsearch.",
          pillarConnection: "Reliability",
          repository: {
            name: "fluentd-elasticsearch",
            url: "https://github.com/fluent/fluentd-elasticsearch",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit deployment fluentd -n kube-system",
              explanation: "Edit the Fluentd deployment configuration to add the Elasticsearch output plugin."
            },
            {
              text: "echo \\\" > fluentd-deployment.yaml && echo \\\" >> fluentd-deployment.yaml && echo \\\" >> fluentd-deployment.yaml",
              explanation: "Add the Elasticsearch output plugin configuration to the Fluentd deployment YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Fluentd is Routing Logs to Elasticsearch",
          instruction: "Verify that Fluentd is routing logs to Elasticsearch.",
          summary: "Verify Fluentd is routing logs to Elasticsearch.",
          whyNeeded: "Verify that Fluentd is routing logs to Elasticsearch.",
          pillarConnection: "Cost",
          repository: {
            name: "fluentd-elasticsearch",
            url: "https://github.com/fluent/fluentd-elasticsearch",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl logs -f fluentd -n kube-system",
              explanation: "Check the Fluentd logs to verify that it is routing logs to Elasticsearch."
            },
            {
              text: "curl http://localhost:9200/_search?q=*",
              explanation: "Verify that Elasticsearch is receiving logs from Fluentd."
            }
          ]
        }
      ]
    },
    {
      projectId: "deploy-fluent-bit",
      environment: "kubernetes",
      description: "Deploy Fluent Bit as a lightweight alternative to Fluentd on edge nodes in a Kubernetes cluster.",
      objective: "Configure and deploy Fluent Bit on edge nodes in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Choose Your Kubernetes Platform",
          instruction: "Choose your Kubernetes platform (kubeadm, AKS, or EKS) and set up your environment accordingly.",
          summary: "Select your Kubernetes platform and configure your environment.",
          whyNeeded: "To deploy Fluent Bit on edge nodes, you need to choose a Kubernetes platform and set up your environment.",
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
              text: "az aks create --resource-group <rg-name> --name <cluster-name> --node-count 3",
              explanation: "Create an AKS cluster using Azure CLI."
            },
            {
              text: "aws eks create-cluster --name <cluster-name> --role-arn <role-arn>",
              explanation: "Create an EKS cluster using AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Namespace for Fluent Bit",
          instruction: "Create a namespace for Fluent Bit to run in.",
          summary: "Create a namespace for Fluent Bit.",
          whyNeeded: "To deploy Fluent Bit, you need to create a namespace for it to run in.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace fluent-bit",
              explanation: "Create a namespace for Fluent Bit."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a Deployment for Fluent Bit",
          instruction: "Create a deployment for Fluent Bit using a YAML manifest.",
          summary: "Create a deployment for Fluent Bit.",
          whyNeeded: "To deploy Fluent Bit, you need to create a deployment for it.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment fluent-bit --image=docker.fluentbit.io/fluent-bit:1.9.0",
              explanation: "Create a deployment for Fluent Bit."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Create a Service for Fluent Bit",
          instruction: "Create a service for Fluent Bit to expose it to the cluster.",
          summary: "Create a service for Fluent Bit.",
          whyNeeded: "To expose Fluent Bit to the cluster, you need to create a service for it.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment fluent-bit --type=NodePort --port=24220",
              explanation: "Create a service for Fluent Bit."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify Fluent Bit Deployment",
          instruction: "Verify that Fluent Bit is deployed and running correctly.",
          summary: "Verify Fluent Bit deployment.",
          whyNeeded: "To ensure that Fluent Bit is deployed correctly, you need to verify its deployment.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Verify Fluent Bit deployment."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify Fluent Bit pods."
            }
          ]
        }
      ]
    },
    {
      projectId: "rotate-log-output-files",
      environment: "kubernetes",
      description: "In this lab, you will learn how to rotate log output files using the File Output plugin in Fluentd.",
      objective: "Configure Fluentd to rotate log output files using the File Output plugin.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Namespace for Fluentd",
          instruction: "Create a new namespace for Fluentd using kubeadm, AKS, or EKS.",
          summary: "Create a new namespace for Fluentd.",
          whyNeeded: "To isolate Fluentd from other applications and manage its resources effectively.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace fluentd",
              explanation: "Create a new namespace named 'fluentd' using kubectl."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy Fluentd Using a YAML Manifest",
          instruction: "Deploy Fluentd using a YAML manifest file.",
          summary: "Deploy Fluentd using a YAML manifest file.",
          whyNeeded: "To configure Fluentd with the required settings and plugins.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f fluentd-deployment.yaml",
              explanation: "Apply the Fluentd deployment YAML manifest file using kubectl."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure the File Output Plugin",
          instruction: "Configure the File Output plugin to rotate log output files.",
          summary: "Configure the File Output plugin to rotate log output files.",
          whyNeeded: "To manage log output files effectively and prevent them from growing indefinitely.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit deployment fluentd -n fluentd",
              explanation: "Edit the Fluentd deployment configuration using kubectl."
            },
            {
              text: "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: fluentd-config\n  namespace: fluentd\ndata: |",
              explanation: "Add the File Output plugin configuration to the Fluentd ConfigMap."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Log Rotation",
          instruction: "Verify that log rotation is working correctly.",
          summary: "Verify that log rotation is working correctly.",
          whyNeeded: "To ensure that log output files are being rotated effectively.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl logs -f fluentd -n fluentd",
              explanation: "Follow the Fluentd logs using kubectl."
            }
          ]
        },
        {
          id: "step-5",
          title: "Optional: Push Changes to GitHub",
          instruction: "Optional: Push changes to GitHub.",
          summary: "Optional: Push changes to GitHub.",
          whyNeeded: "To track changes and collaborate with others.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "git add . && git commit -m 'Rotate log output files' && git push origin main",
              explanation: "Push changes to GitHub using Git."
            }
          ]
        }
      ]
    }
];
