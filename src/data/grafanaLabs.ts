import { LabContent } from '../types/content';

export const grafanaLabs: LabContent[] = [
    {
      projectId: "cluster-overview-dashboard",
      environment: "kubernetes",
      description: "This lab guides you through importing the Kubernetes Cluster Overview Dashboard.",
      objective: "Upon completion, you will have successfully imported the Kubernetes Cluster Overview Dashboard.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Choose Your Kubernetes Cluster",
          instruction: "Select your preferred Kubernetes cluster type: kubeadm, AKS, or EKS.",
          summary: "Choose your Kubernetes cluster type.",
          whyNeeded: "This step is necessary to ensure compatibility with your existing infrastructure.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo 'Choose your Kubernetes cluster type: kubeadm, AKS, or EKS.'",
              explanation: "This command prompts you to select your preferred Kubernetes cluster type."
            },
            {
              text: "read -p 'Enter your choice (kubeadm/AKS/EKS): ' choice",
              explanation: "This command reads your input and stores it in the 'choice' variable."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a Namespace for the Dashboard",
          instruction: "Create a new namespace for the Cluster Overview Dashboard.",
          summary: "Create a namespace for the dashboard.",
          whyNeeded: "This step is necessary to isolate the dashboard from other resources in the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace dashboard-namespace",
              explanation: "This command creates a new namespace for the Cluster Overview Dashboard."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a Deployment for the Dashboard",
          instruction: "Create a deployment for the Cluster Overview Dashboard.",
          summary: "Create a deployment for the dashboard.",
          whyNeeded: "This step is necessary to ensure the dashboard is always running and available.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment dashboard-deployment --image=cluster-overview-dashboard",
              explanation: "This command creates a deployment for the Cluster Overview Dashboard."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Expose the Dashboard as a Service",
          instruction: "Expose the Cluster Overview Dashboard as a service.",
          summary: "Expose the dashboard as a service.",
          whyNeeded: "This step is necessary to make the dashboard accessible from outside the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl expose deployment dashboard-deployment --type=NodePort --port=30080",
              explanation: "This command exposes the Cluster Overview Dashboard as a service."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify the Dashboard",
          instruction: "Verify that the Cluster Overview Dashboard is running and accessible.",
          summary: "Verify the dashboard.",
          whyNeeded: "This step is necessary to ensure the dashboard is functioning correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "This command verifies that the deployment is running."
            },
            {
              text: "kubectl get svc",
              explanation: "This command verifies that the service is exposed."
            },
            {
              text: "minikube service dashboard-deployment --url",
              explanation: "This command verifies that the dashboard is accessible."
            }
          ]
        }
      ]
    },
    {
      projectId: "requests-per-second-panel",
      environment: "kubernetes",
      description: "In this lab, you will learn how to build a stat panel for total requests per second in Grafana.",
      objective: "Create a Grafana panel to display total requests per second.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Grafana and Prometheus on a Kubernetes Cluster",
          instruction: "Choose your Kubernetes distribution: kubeadm, AKS, or EKS.",
          summary: "Install Grafana and Prometheus on a Kubernetes cluster.",
          whyNeeded: "Grafana and Prometheus are required for building the stat panel.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/prometheus-operator/prometheus-operator/v0.55.0/bundle.yaml",
              explanation: "Apply the Prometheus Operator YAML file."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/grafana/helm-charts/master/stable/grafana/values.yaml",
              explanation: "Apply the Grafana YAML file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a ServiceMonitor for Prometheus",
          instruction: "Choose your Kubernetes distribution: kubeadm, AKS, or EKS.",
          summary: "Create a ServiceMonitor for Prometheus.",
          whyNeeded: "Prometheus needs a ServiceMonitor to scrape metrics.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/prometheus-operator/prometheus-operator/v0.55.0/example/prometheus-service-monitor.yaml",
              explanation: "Apply the ServiceMonitor YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Grafana Dashboard",
          instruction: "Choose your Kubernetes distribution: kubeadm, AKS, or EKS.",
          summary: "Create a Grafana dashboard.",
          whyNeeded: "Grafana needs a dashboard to display metrics.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n grafana | grep grafana | awk '{print $1}' | xargs kubectl exec -it -n grafana -- /bin/bash",
              explanation: "Get the Grafana pod name and execute a bash shell inside it."
            },
            {
              text: "grafana-cli --home-path=/var/lib/grafana --config-path=/etc/grafana/grafana.ini --data-path=/var/lib/grafana create-dashboards --folder-id=1",
              explanation: "Create a Grafana dashboard using the CLI."
            }
          ]
        },
        {
          id: "step-4",
          title: "Create a Panel for Total Requests per Second",
          instruction: "Choose your Kubernetes distribution: kubeadm, AKS, or EKS.",
          summary: "Create a panel for total requests per second.",
          whyNeeded: "Grafana needs a panel to display total requests per second.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n grafana | grep grafana | awk '{print $1}' | xargs kubectl exec -it -n grafana -- /bin/bash",
              explanation: "Get the Grafana pod name and execute a bash shell inside it."
            },
            {
              text: "grafana-cli --home-path=/var/lib/grafana --config-path=/etc/grafana/grafana.ini --data-path=/var/lib/grafana create-panel --dashboard-id=1 --panel-type=graph",
              explanation: "Create a panel for total requests per second using the CLI."
            }
          ]
        }
      ]
    },
    {
      projectId: "top-memory-pods-panel",
      environment: "kubernetes",
      description: "This lab guides you through the process of adding a table panel to Grafana to display the top 10 memory-using pods in your Kubernetes cluster.",
      objective: "Configure a Kubernetes cluster to display the top 10 memory-using pods in Grafana.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Grafana and Prometheus on Your Kubernetes Cluster",
          instruction: "Choose your Kubernetes distribution and install Grafana and Prometheus. For this example, we'll use kubeadm, but you can also use AKS or EKS.",
          summary: "Install Grafana and Prometheus on your Kubernetes cluster.",
          whyNeeded: "Grafana and Prometheus are required to display metrics in your Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/prometheus-operator/prometheus-operator/v0.55.0/bundle.yaml",
              explanation: "Apply the Prometheus Operator configuration to your Kubernetes cluster."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/grafana/helm-charts/master/stable/grafana/values.yaml",
              explanation: "Apply the Grafana configuration to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Service Account for Grafana",
          instruction: "Create a service account for Grafana to access the Kubernetes API.",
          summary: "Create a service account for Grafana.",
          whyNeeded: "Grafana needs a service account to access the Kubernetes API.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create serviceaccount grafana",
              explanation: "Create a service account for Grafana."
            },
            {
              text: "kubectl create clusterrolebinding grafana --clusterrole=cluster-admin --serviceaccount=default:grafana",
              explanation: "Bind the service account to the cluster-admin role."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Dashboard in Grafana",
          instruction: "Create a new dashboard in Grafana and add a table panel to display the top 10 memory-using pods.",
          summary: "Create a dashboard in Grafana and add a table panel.",
          whyNeeded: "Grafana is used to display metrics in a user-friendly interface.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl port-forward svc/grafana 3000:3000 &",
              explanation: "Forward the Grafana service port to your local machine."
            },
            {
              text: "http://localhost:3000/login",
              explanation: "Access the Grafana login page."
            }
          ]
        },
        {
          id: "step-4",
          title: "Add a Table Panel to the Dashboard",
          instruction: "Add a table panel to the dashboard to display the top 10 memory-using pods.",
          summary: "Add a table panel to the dashboard.",
          whyNeeded: "The table panel is used to display the top 10 memory-using pods.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "http://localhost:3000/d/your-dashboard-id",
              explanation: "Access the dashboard."
            },
            {
              text: "Click on the + button to add a new panel, then select Table.",
              explanation: "Add a new table panel to the dashboard."
            }
          ]
        },
        {
          id: "step-5",
          title: "Configure the Table Panel",
          instruction: "Configure the table panel to display the top 10 memory-using pods.",
          summary: "Configure the table panel.",
          whyNeeded: "The table panel needs to be configured to display the correct data.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "Select the Query tab and enter the following query: `sum(container_memory_usage_bytes) by (pod_name)`",
              explanation: "Configure the query for the table panel."
            },
            {
              text: "Click on the Run button to execute the query.",
              explanation: "Execute the query to display the data."
            }
          ]
        }
      ]
    },
    {
      projectId: "error-rate-alert-rule",
      environment: "k8s-grafana",
      description: "Configure a Grafana Alert Rule for High Error Rate in a Kubernetes environment.",
      objective: "Create a Grafana alert rule to notify when the error rate exceeds a specified threshold.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Grafana Alert Rule",
          instruction: "Create a new alert rule in Grafana to monitor the error rate of your application.",
          summary: "Create a Grafana alert rule to monitor error rate.",
          whyNeeded: "To receive notifications when the error rate exceeds a specified threshold.",
          pillarConnection: "Reliability",
          repository: {
            name: "grafana-alert-rule",
            url: "https://github.com/my-lab-repo/grafana-alert-rule",
            explanation: "Clone this repository to create a new alert rule or push your work."
          },
          commands: [
            {
              text: "kubectl get alertingrules -n monitoring",
              explanation: "List existing alerting rules in the monitoring namespace."
            },
            {
              text: "kubectl create alertingrule --generate-name --rule 'rule: ErrorRateAlert { evalMsg: \"Error rate exceeded threshold\", threshold: 0.5, period: 1m }' -n monitoring",
              explanation: "Create a new alert rule with a threshold of 0.5 and a period of 1 minute."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Configure Alert Rule Threshold",
          instruction: "Configure the threshold for the alert rule to a suitable value for your application.",
          summary: "Configure the threshold for the alert rule.",
          whyNeeded: "To set the correct threshold for the alert rule.",
          pillarConnection: "Reliability",
          repository: {
            name: "grafana-alert-rule",
            url: "https://github.com/my-lab-repo/grafana-alert-rule",
            explanation: "Clone this repository to create a new alert rule or push your work."
          },
          commands: [
            {
              text: "kubectl edit alertingrule error-rate-alert -n monitoring",
              explanation: "Edit the error-rate-alert rule to change the threshold."
            },
            {
              text: "kubectl get alertingrule error-rate-alert -n monitoring -o jsonpath='{.spec.threshold}'",
              explanation: "Verify the updated threshold for the error-rate-alert rule."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Test the Alert Rule",
          instruction: "Test the alert rule by simulating a high error rate.",
          summary: "Test the alert rule.",
          whyNeeded: "To verify that the alert rule is working correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "grafana-alert-rule",
            url: "https://github.com/my-lab-repo/grafana-alert-rule",
            explanation: "Clone this repository to create a new alert rule or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/my-lab-repo/grafana-alert-rule/main/test-error-rate.yaml",
              explanation: "Apply the test error rate configuration."
            },
            {
              text: "kubectl get alertingrule error-rate-alert -n monitoring -o jsonpath='{.status.lastFailedTime}'",
              explanation: "Verify that the alert rule triggered due to the high error rate."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Deploy to AKS (Optional)",
          instruction: "Deploy the Grafana alert rule to an AKS cluster.",
          summary: "Deploy to AKS.",
          whyNeeded: "To deploy the alert rule to an AKS cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "grafana-alert-rule",
            url: "https://github.com/my-lab-repo/grafana-alert-rule",
            explanation: "Clone this repository to create a new alert rule or push your work."
          },
          commands: [
            {
              text: "az aks get-credentials --resource-group my-resource-group --name my-aks-cluster",
              explanation: "Get the AKS cluster credentials."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/my-lab-repo/grafana-alert-rule/main/deploy-aks.yaml",
              explanation: "Deploy the alert rule to the AKS cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Deploy to EKS (Optional)",
          instruction: "Deploy the Grafana alert rule to an EKS cluster.",
          summary: "Deploy to EKS.",
          whyNeeded: "To deploy the alert rule to an EKS cluster.",
          pillarConnection: "Reliability",
          repository: {
            name: "grafana-alert-rule",
            url: "https://github.com/my-lab-repo/grafana-alert-rule",
            explanation: "Clone this repository to create a new alert rule or push your work."
          },
          commands: [
            {
              text: "aws eks get-token --cluster-name my-eks-cluster",
              explanation: "Get the EKS cluster token."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/my-lab-repo/grafana-alert-rule/main/deploy-eks.yaml",
              explanation: "Deploy the alert rule to the EKS cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "log-queries",
      environment: "kubernetes",
      description: "Query Kubernetes Pod Logs in Grafana Explore with LogQL",
      objective: "Configure Grafana Explore to query Kubernetes pod logs using LogQL",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Grafana and Loki on a Kubernetes Cluster",
          instruction: "Install Grafana and Loki on your Kubernetes cluster using Helm.",
          summary: "Install Grafana and Loki on your Kubernetes cluster.",
          whyNeeded: "To enable querying of Kubernetes pod logs in Grafana Explore.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "grafana-helm-chart",
            url: "https://github.com/grafana/helm-charts/tree/main/stable/grafana",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm repo add grafana https://grafana.github.io/helm-charts",
              explanation: "Add the Grafana Helm repository."
            },
            {
              text: "helm install grafana grafana/grafana",
              explanation: "Install Grafana using Helm."
            },
            {
              text: "helm install loki grafana/loki",
              explanation: "Install Loki using Helm."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Loki to Store Kubernetes Pod Logs",
          instruction: "Configure Loki to store Kubernetes pod logs.",
          summary: "Configure Loki to store Kubernetes pod logs.",
          whyNeeded: "To enable Loki to store Kubernetes pod logs.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "loki-config",
            url: "https://github.com/grafana/loki/tree/main/docs/examples/kubernetes",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create configmap loki-config --from-literal=loki.service.cluster-name=<cluster-name>",
              explanation: "Create a configmap for Loki with the cluster name."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/grafana/loki/master/docs/examples/kubernetes/loki-deployment.yaml",
              explanation: "Apply the Loki deployment YAML."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure Grafana Explore to Use LogQL",
          instruction: "Configure Grafana Explore to use LogQL.",
          summary: "Configure Grafana Explore to use LogQL.",
          whyNeeded: "To enable querying of Kubernetes pod logs in Grafana Explore.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "grafana-explore-config",
            url: "https://github.com/grafana/grafana/tree/main/packages/explore",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create secret generic grafana-explore-config --from-literal=grafana.explore.logql.enabled=true",
              explanation: "Create a secret for Grafana Explore with LogQL enabled."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/grafana/grafana/main/packages/explore/deploy/kubernetes/explore-deployment.yaml",
              explanation: "Apply the Grafana Explore deployment YAML."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify LogQL Queries in Grafana Explore",
          instruction: "Verify LogQL queries in Grafana Explore.",
          summary: "Verify LogQL queries in Grafana Explore.",
          whyNeeded: "To ensure LogQL queries are working correctly in Grafana Explore.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "logql-query",
            url: "https://github.com/grafana/loki/tree/main/docs/examples/kubernetes",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n grafana -l app=grafana-explore",
              explanation: "Get the Grafana Explore pod."
            },
            {
              text: "kubectl exec -it <grafana-explore-pod> -- curl http://localhost:3000/explore",
              explanation: "Execute a LogQL query in Grafana Explore."
            }
          ]
        }
      ]
    },
    {
      projectId: "tempo-deployment",
      environment: "kubernetes",
      description: "Deploy Tempo and Enable Distributed Tracing on Kubernetes",
      objective: "Deploy Tempo and enable distributed tracing on a Kubernetes cluster",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Tempo Namespace",
          instruction: "Create a new namespace for Tempo using the following command. You can also use AKS or EKS if you prefer.",
          summary: "Create a namespace for Tempo",
          whyNeeded: "Tempo requires a dedicated namespace for deployment and operation.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace tempo",
              explanation: "Create a new namespace named 'tempo'"
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Deploy Tempo",
          instruction: "Deploy Tempo to the newly created namespace using the following command. You can also use AKS or EKS if you prefer.",
          summary: "Deploy Tempo to the namespace",
          whyNeeded: "Tempo requires deployment to a Kubernetes cluster for operation.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/tempo-project/tempo/main/deploy/k8s/manifests/namespace.yaml",
              explanation: "Apply the Tempo namespace manifest"
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/tempo-project/tempo/main/deploy/k8s/manifests/deployment.yaml",
              explanation: "Apply the Tempo deployment manifest"
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Configure Tempo",
          instruction: "Configure Tempo by creating a configmap and secret. You can also use AKS or EKS if you prefer.",
          summary: "Configure Tempo",
          whyNeeded: "Tempo requires configuration for operation.",
          pillarConnection: "Security",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create configmap tempo-config --from-literal=tempo.storage.type=s3",
              explanation: "Create a configmap for Tempo"
            },
            {
              text: "kubectl create secret generic tempo-secret --from-literal=tempo.storage.bucket=my-bucket",
              explanation: "Create a secret for Tempo"
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Verify Tempo Deployment",
          instruction: "Verify that Tempo has been successfully deployed by checking the pod status. You can also use AKS or EKS if you prefer.",
          summary: "Verify Tempo deployment",
          whyNeeded: "Verify that Tempo is operational.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n tempo",
              explanation: "Check the pod status in the Tempo namespace"
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Enable Distributed Tracing",
          instruction: "Enable distributed tracing by creating a tracing configuration. You can also use AKS or EKS if you prefer.",
          summary: "Enable distributed tracing",
          whyNeeded: "Distributed tracing is required for Tempo operation.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create configmap tracing-config --from-literal=tempo.tracing.enabled=true",
              explanation: "Create a tracing configuration"
            }
          ]
        }
      ]
    },
    {
      projectId: "full-observability-platform",
      environment: "k8s-grafana",
      description: "This lab will guide you through setting up a full observability platform using metrics, logs, and traces in one dashboard.",
      objective: "To configure a Kubernetes cluster with Grafana, Prometheus, and Loki for full observability.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Kubernetes (kubeadm, AKS, or EKS)",
          instruction: "Choose your Kubernetes installation method: kubeadm (local), AKS (Azure), or EKS (AWS).",
          summary: "Set up a Kubernetes cluster for the observability platform.",
          whyNeeded: "To deploy the observability platform, we need a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "sudo apt-get update && sudo apt-get install -y docker.io",
              explanation: "Update the package list and install Docker for kubeadm."
            },
            {
              text: "sudo snap install kubectl --classic",
              explanation: "Install kubectl for AKS or EKS."
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy Prometheus and Grafana",
          instruction: "Choose your deployment method: Helm (local), AKS, or EKS.",
          summary: "Deploy Prometheus and Grafana for metrics and dashboards.",
          whyNeeded: "To collect and visualize metrics, we need Prometheus and Grafana.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install prometheus stable/prometheus",
              explanation: "Deploy Prometheus using Helm."
            },
            {
              text: "kubectl get svc -n monitoring",
              explanation: "Verify the Prometheus service."
            }
          ]
        },
        {
          id: "step-3",
          title: "Deploy Loki and Grafana",
          instruction: "Choose your deployment method: Helm (local), AKS, or EKS.",
          summary: "Deploy Loki and Grafana for logs and dashboards.",
          whyNeeded: "To collect and visualize logs, we need Loki and Grafana.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install loki stable/loki",
              explanation: "Deploy Loki using Helm."
            },
            {
              text: "kubectl get svc -n loki",
              explanation: "Verify the Loki service."
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure Grafana",
          instruction: "Choose your configuration method: local, AKS, or EKS.",
          summary: "Configure Grafana for metrics and logs.",
          whyNeeded: "To visualize metrics and logs, we need to configure Grafana.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get svc -n grafana",
              explanation: "Verify the Grafana service."
            },
            {
              text: "kubectl port-forward svc/grafana 3000:3000 -n grafana",
              explanation: "Forward the Grafana port."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Observability Platform",
          instruction: "Choose your verification method: local, AKS, or EKS.",
          summary: "Verify the observability platform for metrics, logs, and dashboards.",
          whyNeeded: "To ensure the observability platform is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n monitoring",
              explanation: "Verify the Prometheus and Loki pods."
            },
            {
              text: "kubectl get svc -n grafana",
              explanation: "Verify the Grafana service."
            }
          ]
        }
      ]
    }
];
