import { LabContent } from '../types/content';

export const prometheusLabs: LabContent[] = [
    {
      projectId: "linux-server-setup",
      environment: "kubernetes",
      description: "Deploy kube-prometheus-stack with Helm on a Kubernetes cluster.",
      objective: "Configure a Kubernetes cluster to deploy kube-prometheus-stack using Helm.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Helm",
          instruction: "Install Helm on your Kubernetes cluster using the following methods:",
          summary: "Install Helm on your Kubernetes cluster.",
          whyNeeded: "Helm is a package manager for Kubernetes that simplifies the deployment of applications and services.",
          pillarConnection: "Reliability",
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
              text: "helm init",
              explanation: "Initialize Helm on your Kubernetes cluster."
            },
            {
              text: "helm repo update",
              explanation: "Update the Helm repository to ensure you have the latest charts."
            }
          ]
        },
        {
          id: "step-2",
          title: "Add the Prometheus Operator Chart Repository",
          instruction: "Add the Prometheus Operator Chart repository to Helm using the following methods:",
          summary: "Add the Prometheus Operator Chart repository to Helm.",
          whyNeeded: "The Prometheus Operator Chart repository contains the necessary resources to deploy the Prometheus Operator.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm repo add prometheus-community https://prometheus-community.github.io/helm-chart",
              explanation: "Add the Prometheus Operator Chart repository to Helm."
            },
            {
              text: "helm repo update",
              explanation: "Update the Helm repository to ensure you have the latest charts."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy the kube-prometheus-stack Chart",
          instruction: "Deploy the kube-prometheus-stack Chart using the following methods:",
          summary: "Deploy the kube-prometheus-stack Chart.",
          whyNeeded: "The kube-prometheus-stack Chart contains the necessary resources to deploy the Prometheus Operator and other related components.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install kube-prometheus-stack prometheus-community/kube-prometheus-stack",
              explanation: "Deploy the kube-prometheus-stack Chart using the Prometheus Operator Chart repository."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Deployment",
          instruction: "Verify the deployment of the kube-prometheus-stack Chart using the following methods:",
          summary: "Verify the deployment of the kube-prometheus-stack Chart.",
          whyNeeded: "Verify that the deployment was successful and the necessary resources are running.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment of the kube-prometheus-stack Chart using the `kubectl get deployments` command."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the deployment of the kube-prometheus-stack Chart using the `kubectl get pods` command."
            }
          ]
        }
      ]
    },
    {
      projectId: "alertmanager-routing",
      environment: "kubernetes",
      description: "Configure Alertmanager to Route Alerts to Slack in a Kubernetes environment.",
      objective: "Configure Alertmanager to send alerts to Slack using a routing configuration.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Slack Webhook",
          instruction: "Create a Slack webhook to receive alerts from Alertmanager. You can use either the standard kubeadm, AKS (Azure Kubernetes Service), or EKS (Elastic Kubernetes Service) platforms.",
          summary: "Create a Slack webhook to receive alerts.",
          whyNeeded: "Alertmanager requires a webhook to send alerts to Slack.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "curl -X POST -H 'Content-type: application/json' --data '{\token\:\"YOUR_SLACK_TOKEN\",\channel\:\"YOUR_SLACK_CHANNEL\"}' https://slack.com/api/chat.postMessage",
              explanation: "Replace YOUR_SLACK_TOKEN and YOUR_SLACK_CHANNEL with your actual Slack token and channel."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create an Alertmanager Configuration",
          instruction: "Create an Alertmanager configuration file to route alerts to Slack. You can use either the standard kubeadm, AKS (Azure Kubernetes Service), or EKS (Elastic Kubernetes Service) platforms.",
          summary: "Create an Alertmanager configuration file.",
          whyNeeded: "Alertmanager requires a configuration file to route alerts.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create configmap alertmanager-config --from-file=alertmanager.yml",
              explanation: "Replace alertmanager.yml with your actual Alertmanager configuration file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Deploy Alertmanager",
          instruction: "Deploy Alertmanager to your Kubernetes cluster. You can use either the standard kubeadm, AKS (Azure Kubernetes Service), or EKS (Elastic Kubernetes Service) platforms.",
          summary: "Deploy Alertmanager.",
          whyNeeded: "Alertmanager requires deployment to send alerts.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f alertmanager-deployment.yml",
              explanation: "Replace alertmanager-deployment.yml with your actual Alertmanager deployment file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Configure Prometheus to Send Alerts to Alertmanager",
          instruction: "Configure Prometheus to send alerts to Alertmanager. You can use either the standard kubeadm, AKS (Azure Kubernetes Service), or EKS (Elastic Kubernetes Service) platforms.",
          summary: "Configure Prometheus to send alerts.",
          whyNeeded: "Prometheus requires configuration to send alerts to Alertmanager.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f prometheus-deployment.yml",
              explanation: "Replace prometheus-deployment.yml with your actual Prometheus deployment file."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify Alertmanager Configuration",
          instruction: "Verify that Alertmanager is configured correctly to send alerts to Slack. You can use either the standard kubeadm, AKS (Azure Kubernetes Service), or EKS (Elastic Kubernetes Service) platforms.",
          summary: "Verify Alertmanager configuration.",
          whyNeeded: "Verify that Alertmanager is configured correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -l app=alertmanager",
              explanation: "Verify that the Alertmanager pod is running."
            },
            {
              text: "kubectl logs -f alertmanager-<pod-name>",
              explanation: "Verify that Alertmanager is sending alerts to Slack."
            }
          ]
        }
      ]
    },
    {
      projectId: "servicemonitor",
      environment: "kubernetes",
      description: "Create a ServiceMonitor to Scrape a Custom App",
      objective: "Configure a ServiceMonitor to scrape metrics from a custom application in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a ServiceMonitor YAML File",
          instruction: "Create a new file named `servicemonitor.yaml` using your preferred text editor.",
          summary: "Create a ServiceMonitor YAML file.",
          whyNeeded: "To define the ServiceMonitor configuration.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "touch servicemonitor.yaml",
              explanation: "Create a new file named `servicemonitor.yaml`."
            },
            {
              text: "nano servicemonitor.yaml",
              explanation: "Open the `servicemonitor.yaml` file in the nano text editor."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Define the ServiceMonitor Configuration",
          instruction: "Paste the following YAML configuration into the `servicemonitor.yaml` file.",
          summary: "Define the ServiceMonitor configuration.",
          whyNeeded: "To specify the service and port to scrape.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "cat > servicemonitor.yaml <<EOF",
              explanation: "Paste the YAML configuration into the `servicemonitor.yaml` file."
            },
            {
              text: "apiVersion: monitoring.coreos.com/v1",
              explanation: "Specify the API version."
            },
            {
              text: "kind: ServiceMonitor",
              explanation: "Specify the ServiceMonitor kind."
            },
            {
              text: "metadata:",
              explanation: "Specify the metadata."
            },
            {
              text: "  name: custom-app-servicemonitor",
              explanation: "Specify the ServiceMonitor name."
            },
            {
              text: "spec:",
              explanation: "Specify the ServiceMonitor spec."
            },
            {
              text: "  selector:",
              explanation: "Specify the selector."
            },
            {
              text: "    matchLabels:",
              explanation: "Specify the match labels."
            },
            {
              text: "      app: custom-app",
              explanation: "Specify the app label."
            },
            {
              text: "  endpoints:",
              explanation: "Specify the endpoints."
            },
            {
              text: "  - port: http",
              explanation: "Specify the port."
            },
            {
              text: "    interval: 10s",
              explanation: "Specify the interval."
            },
            {
              text: "EOF",
              explanation: "End of file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Apply the ServiceMonitor Configuration",
          instruction: "Apply the ServiceMonitor configuration using the `kubectl apply` command.",
          summary: "Apply the ServiceMonitor configuration.",
          whyNeeded: "To create the ServiceMonitor resource.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f servicemonitor.yaml",
              explanation: "Apply the ServiceMonitor configuration."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Verify the ServiceMonitor Configuration",
          instruction: "Verify the ServiceMonitor configuration using the `kubectl get` command.",
          summary: "Verify the ServiceMonitor configuration.",
          whyNeeded: "To ensure the ServiceMonitor resource is created correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get servicemonitor",
              explanation: "Verify the ServiceMonitor resource."
            }
          ]
        }
      ]
    },
    {
      projectId: "nodejs-instrumentation",
      environment: "kubernetes",
      description: "Instrument a Node.js App and Expose /metrics Endpoint using Prometheus and Kubernetes.",
      objective: "Instrument a Node.js application to expose metrics using Prometheus and Kubernetes.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a New Node.js Project",
          instruction: "Create a new Node.js project using npm init.",
          summary: "Create a new Node.js project.",
          whyNeeded: "To create a new Node.js project that can be instrumented.",
          pillarConnection: "Security",
          repository: {
            name: "nodejs-instrumentation",
            url: "https://github.com/my-lab-repo/nodejs-instrumentation",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "npm init",
              explanation: "Create a new Node.js project using npm init."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Install Prometheus Client Library",
          instruction: "Install the Prometheus client library using npm install.",
          summary: "Install the Prometheus client library.",
          whyNeeded: "To instrument the Node.js application with Prometheus metrics.",
          pillarConnection: "Reliability",
          repository: {
            name: "nodejs-instrumentation",
            url: "https://github.com/my-lab-repo/nodejs-instrumentation",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "npm install prom-client",
              explanation: "Install the Prometheus client library using npm install."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Instrument Node.js Application",
          instruction: "Instrument the Node.js application using the Prometheus client library.",
          summary: "Instrument the Node.js application.",
          whyNeeded: "To expose metrics from the Node.js application using Prometheus.",
          pillarConnection: "Reliability",
          repository: {
            name: "nodejs-instrumentation",
            url: "https://github.com/my-lab-repo/nodejs-instrumentation",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "node --expose-gc --expose-heap-prof --expose-stack-prof nodejs-instrumentation.js",
              explanation: "Instrument the Node.js application using the Prometheus client library."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Create a Kubernetes Deployment",
          instruction: "Create a Kubernetes deployment using kubectl apply.",
          summary: "Create a Kubernetes deployment.",
          whyNeeded: "To deploy the instrumented Node.js application to a Kubernetes cluster.",
          pillarConnection: "Security",
          repository: {
            name: "nodejs-instrumentation",
            url: "https://github.com/my-lab-repo/nodejs-instrumentation",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Create a Kubernetes deployment using kubectl apply."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Expose /metrics Endpoint",
          instruction: "Expose the /metrics endpoint using a Kubernetes service.",
          summary: "Expose the /metrics endpoint.",
          whyNeeded: "To allow access to the Prometheus metrics from outside the Kubernetes cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "nodejs-instrumentation",
            url: "https://github.com/my-lab-repo/nodejs-instrumentation",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment nodejs-instrumentation --type=LoadBalancer --port=8080",
              explanation: "Expose the /metrics endpoint using a Kubernetes service."
            }
          ]
        }
      ]
    },
    {
      projectId: "prometheus-remote-write",
      environment: "kubernetes",
      description: "Configure Prometheus Remote Write to Thanos in a Kubernetes cluster.",
      objective: "Configure Prometheus to write data to Thanos using the remote write feature.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Thanos cluster",
          instruction: "Create a Thanos cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Thanos cluster to store Prometheus data.",
          whyNeeded: "Thanos is a highly available, distributed, and scalable storage solution for Prometheus data.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "thanos-cluster",
            url: "https://github.com/thanos-io/thanos",
            explanation: "Clone this repository to create a Thanos cluster or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm."
            },
            {
              text: "kubectl create namespace thanos",
              explanation: "Create a namespace for the Thanos cluster."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/thanos-io/thanos/master/examples/thanos.yaml",
              explanation: "Apply the Thanos configuration to the cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Prometheus deployment",
          instruction: "Create a Prometheus deployment using kubeadm, AKS, or EKS.",
          summary: "Create a Prometheus deployment to write data to Thanos.",
          whyNeeded: "Prometheus is a monitoring system that collects metrics from applications and services.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "prometheus-deployment",
            url: "https://github.com/prometheus/prometheus",
            explanation: "Clone this repository to create a Prometheus deployment or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment prometheus --image=prom/prometheus",
              explanation: "Create a Prometheus deployment using the official image."
            },
            {
              text: "kubectl expose deployment prometheus --type=NodePort --port=9090",
              explanation: "Expose the Prometheus deployment as a NodePort service."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Configure Prometheus remote write",
          instruction: "Configure Prometheus to write data to Thanos using the remote write feature.",
          summary: "Configure Prometheus to write data to Thanos.",
          whyNeeded: "Prometheus needs to be configured to write data to Thanos using the remote write feature.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "prometheus-config",
            url: "https://github.com/prometheus/prometheus",
            explanation: "Clone this repository to configure Prometheus or push your work."
          },
          commands: [
            {
              text: "kubectl edit deployment prometheus",
              explanation: "Edit the Prometheus deployment configuration."
            },
            {
              text: "prometheus.yml: add the Thanos remote write configuration",
              explanation: "Add the Thanos remote write configuration to the Prometheus YAML file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Verify the Thanos cluster",
          instruction: "Verify the Thanos cluster is running and storing data.",
          summary: "Verify the Thanos cluster is running and storing data.",
          whyNeeded: "Verify the Thanos cluster is running and storing data to ensure the remote write feature is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "thanos-verification",
            url: "https://github.com/thanos-io/thanos",
            explanation: "Clone this repository to verify the Thanos cluster or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n thanos",
              explanation: "Verify the Thanos pods are running."
            },
            {
              text: "kubectl get storage -n thanos",
              explanation: "Verify the Thanos storage is working correctly."
            }
          ]
        }
      ]
    },
    {
      projectId: "debug-missing-scrape-targets",
      environment: "kubernetes",
      description: "In this lab, you will learn how to debug missing scrape targets in the Prometheus /targets page.",
      objective: "Identify and resolve missing scrape targets in Prometheus.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Verify Prometheus Deployment",
          instruction: "Verify that Prometheus is deployed and running in your cluster. You can use the following methods:",
          summary: "Verify Prometheus deployment",
          whyNeeded: "To ensure that Prometheus is running and can scrape targets.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments -n monitoring",
              explanation: "Verify that Prometheus deployment is running."
            },
            {
              text: "kubectl get pods -n monitoring",
              explanation: "Verify that Prometheus pods are running."
            }
          ]
        },
        {
          id: "step-2",
          title: "Check Prometheus Configuration",
          instruction: "Check the Prometheus configuration to ensure that scrape targets are configured correctly. You can use the following methods:",
          summary: "Check Prometheus configuration",
          whyNeeded: "To ensure that scrape targets are configured correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get configmap prometheus-config -n monitoring -o yaml",
              explanation: "Verify Prometheus configuration."
            },
            {
              text: "kubectl get service prometheus -n monitoring",
              explanation: "Verify Prometheus service."
            }
          ]
        },
        {
          id: "step-3",
          title: "Check Target Configuration",
          instruction: "Check the target configuration to ensure that scrape targets are configured correctly. You can use the following methods:",
          summary: "Check target configuration",
          whyNeeded: "To ensure that scrape targets are configured correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get configmap prometheus-targets -n monitoring -o yaml",
              explanation: "Verify target configuration."
            },
            {
              text: "kubectl get service prometheus -n monitoring",
              explanation: "Verify Prometheus service."
            }
          ]
        },
        {
          id: "step-4",
          title: "Check Prometheus Logs",
          instruction: "Check the Prometheus logs to identify any errors or issues. You can use the following methods:",
          summary: "Check Prometheus logs",
          whyNeeded: "To identify any errors or issues.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl logs prometheus-0 -n monitoring",
              explanation: "Verify Prometheus logs."
            },
            {
              text: "kubectl logs prometheus-1 -n monitoring",
              explanation: "Verify Prometheus logs."
            }
          ]
        },
        {
          id: "step-5",
          title: "Update Prometheus Configuration",
          instruction: "Update the Prometheus configuration to include the missing scrape targets. You can use the following methods:",
          summary: "Update Prometheus configuration",
          whyNeeded: "To include the missing scrape targets.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f prometheus-config.yaml -n monitoring",
              explanation: "Update Prometheus configuration."
            },
            {
              text: "kubectl get configmap prometheus-config -n monitoring -o yaml",
              explanation: "Verify updated Prometheus configuration."
            }
          ]
        }
      ]
    },
    {
      projectId: "full-observability-stack",
      environment: "kubernetes",
      description: "This lab will guide you through setting up a full observability stack using Prometheus, Alertmanager, and Thanos in a Kubernetes environment.",
      objective: "To gain hands-on experience with deploying and configuring a full observability stack in Kubernetes.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Prometheus and Alertmanager",
          instruction: "Choose your Kubernetes platform: kubeadm, AKS, or EKS. Then, create a namespace for your observability stack and deploy Prometheus and Alertmanager.",
          summary: "Deploy Prometheus and Alertmanager in a Kubernetes environment.",
          whyNeeded: "To collect metrics and send alerts for your Kubernetes cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-observability-stack",
            url: "https://github.com/my-observability-stack",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace observability",
              explanation: "Create a namespace for your observability stack."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/prometheus/alertmanager/master/data/prometheus.yaml",
              explanation: "Deploy Prometheus in the observability namespace."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/prometheus/alertmanager/master/data/alertmanager.yaml",
              explanation: "Deploy Alertmanager in the observability namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Prometheus and Alertmanager",
          instruction: "Configure Prometheus to scrape metrics from your Kubernetes cluster and Alertmanager to send alerts to your desired notification channels.",
          summary: "Configure Prometheus and Alertmanager for your Kubernetes cluster.",
          whyNeeded: "To collect and send relevant metrics and alerts for your Kubernetes cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-observability-stack",
            url: "https://github.com/my-observability-stack",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit deployment prometheus -n observability",
              explanation: "Edit the Prometheus deployment to configure scraping."
            },
            {
              text: "kubectl edit deployment alertmanager -n observability",
              explanation: "Edit the Alertmanager deployment to configure notification channels."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy Thanos",
          instruction: "Deploy Thanos to store and query your Prometheus metrics.",
          summary: "Deploy Thanos for storing and querying Prometheus metrics.",
          whyNeeded: "To store and query your Prometheus metrics efficiently.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-observability-stack",
            url: "https://github.com/my-observability-stack",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/thanos-io/thanos/master/examples/prometheus.yaml",
              explanation: "Deploy Thanos in the observability namespace."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Observability Stack",
          instruction: "Verify that your observability stack is working correctly by checking Prometheus metrics and Alertmanager alerts.",
          summary: "Verify the observability stack.",
          whyNeeded: "To ensure that your observability stack is working correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-observability-stack",
            url: "https://github.com/my-observability-stack",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n observability",
              explanation: "Check the status of your observability stack pods."
            },
            {
              text: "kubectl get svc -n observability",
              explanation: "Check the status of your observability stack services."
            }
          ]
        }
      ]
    }
];
