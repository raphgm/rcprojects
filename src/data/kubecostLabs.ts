import { LabContent } from '../types/content';

export const kubecostLabs: LabContent[] = [
    {
      projectId: "kubecost-ui-exploration",
      environment: "kubernetes",
      description: "Explore the Kubecost UI to understand cluster, namespace, and deployment metrics.",
      objective: "Gain hands-on experience with the Kubecost UI to monitor and optimize Kubernetes resources.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Access the Kubecost UI",
          instruction: "Access the Kubecost UI using the following methods: kubeadm, AKS, or EKS.",
          summary: "Access the Kubecost UI to view cluster, namespace, and deployment metrics.",
          whyNeeded: "To understand the metrics and optimize Kubernetes resources.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments -A",
              explanation: "List all deployments across all namespaces."
            },
            {
              text: "kubectl get namespaces",
              explanation: "List all namespaces in the cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Explore Cluster Metrics",
          instruction: "Explore cluster metrics using the Kubecost UI.",
          summary: "View cluster metrics to understand resource utilization and costs.",
          whyNeeded: "To understand the cluster's resource utilization and costs.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get cluster -o jsonpath='{.items[0].metadata.name}'",
              explanation: "Get the name of the cluster."
            },
            {
              text: "kubectl get cluster -o jsonpath='{.items[0].status.phase}'",
              explanation: "Get the phase of the cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Explore Namespace Metrics",
          instruction: "Explore namespace metrics using the Kubecost UI.",
          summary: "View namespace metrics to understand resource utilization and costs.",
          whyNeeded: "To understand the namespace's resource utilization and costs.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get namespace -o jsonpath='{.items[0].metadata.name}'",
              explanation: "Get the name of the namespace."
            },
            {
              text: "kubectl get namespace -o jsonpath='{.items[0].status.phase}'",
              explanation: "Get the phase of the namespace."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Explore Deployment Metrics",
          instruction: "Explore deployment metrics using the Kubecost UI.",
          summary: "View deployment metrics to understand resource utilization and costs.",
          whyNeeded: "To understand the deployment's resource utilization and costs.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get deployments -o jsonpath='{.items[0].metadata.name}'",
              explanation: "Get the name of the deployment."
            },
            {
              text: "kubectl get deployments -o jsonpath='{.items[0].status.phase}'",
              explanation: "Get the phase of the deployment."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Create a Custom Dashboard",
          instruction: "Create a custom dashboard using the Kubecost UI.",
          summary: "Create a custom dashboard to view specific metrics.",
          whyNeeded: "To create a custom dashboard to view specific metrics.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get dashboard -o jsonpath='{.items[0].metadata.name}'",
              explanation: "Get the name of the dashboard."
            },
            {
              text: "kubectl get dashboard -o jsonpath='{.items[0].status.phase}'",
              explanation: "Get the phase of the dashboard."
            }
          ]
        }
      ]
    },
    {
      projectId: "aws-cost-export",
      environment: "k8s-kubecost",
      description: "Configure Cloud Billing Integration (AWS Cost and Usage Report) using Kubecost.",
      objective: "Export AWS cost and usage data to Kubecost for cost optimization and analysis.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Kubecost",
          instruction: "Choose your Kubernetes platform and follow the installation instructions.",
          summary: "Install Kubecost on your Kubernetes cluster.",
          whyNeeded: "Kubecost is required to export AWS cost and usage data.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost",
            url: "https://github.com/kubecost",
            explanation: "Clone this repository to run Kubecost locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace kubecost",
              explanation: "Create a namespace for Kubecost."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubecost/kubecost/main/deploy/kubecost.yaml",
              explanation: "Apply the Kubecost deployment YAML file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure AWS Cost and Usage Report",
          instruction: "Choose your AWS region and follow the configuration instructions.",
          summary: "Configure AWS Cost and Usage Report.",
          whyNeeded: "AWS Cost and Usage Report is required to export cost and usage data.",
          pillarConnection: "Cost",
          repository: {
            name: "aws-cost-usage-report",
            url: "https://github.com/aws-samples/aws-cost-usage-report",
            explanation: "Clone this repository to run AWS Cost and Usage Report locally or push your work."
          },
          commands: [
            {
              text: "aws s3 mb s3://my-bucket",
              explanation: "Create an S3 bucket for storing the cost and usage report."
            },
            {
              text: "aws configure set preview.iam_full_access true",
              explanation: "Configure AWS credentials for IAM full access."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create AWS Cost and Usage Report Manifest",
          instruction: "Choose your Kubernetes platform and follow the manifest creation instructions.",
          summary: "Create a manifest for AWS Cost and Usage Report.",
          whyNeeded: "The manifest is required to deploy AWS Cost and Usage Report.",
          pillarConnection: "Cost",
          repository: {
            name: "aws-cost-usage-report-manifest",
            url: "https://github.com/aws-samples/aws-cost-usage-report-manifest",
            explanation: "Clone this repository to run AWS Cost and Usage Report manifest locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace aws-cost-usage-report",
              explanation: "Create a namespace for AWS Cost and Usage Report."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/aws-samples/aws-cost-usage-report-manifest/main/deploy/aws-cost-usage-report.yaml",
              explanation: "Apply the AWS Cost and Usage Report deployment YAML file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure Kubecost to Export AWS Cost and Usage Data",
          instruction: "Choose your Kubernetes platform and follow the configuration instructions.",
          summary: "Configure Kubecost to export AWS cost and usage data.",
          whyNeeded: "Kubecost is required to export AWS cost and usage data.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost-aws-cost-usage",
            url: "https://github.com/kubecost/kubecost-aws-cost-usage",
            explanation: "Clone this repository to run Kubecost AWS Cost and Usage locally or push your work."
          },
          commands: [
            {
              text: "kubectl get configmap kubecost -o yaml",
              explanation: "Get the Kubecost configuration map."
            },
            {
              text: "kubectl patch configmap kubecost -p '{\data\:{\awsCostAndUsageReport\:{\enabled\:true}}}'",
              explanation: "Patch the Kubecost configuration map to enable AWS Cost and Usage Report."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify AWS Cost and Usage Data in Kubecost",
          instruction: "Choose your Kubernetes platform and follow the verification instructions.",
          summary: "Verify AWS cost and usage data in Kubecost.",
          whyNeeded: "Verify that AWS cost and usage data is being exported to Kubecost.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost-aws-cost-usage-verification",
            url: "https://github.com/kubecost/kubecost-aws-cost-usage-verification",
            explanation: "Clone this repository to run Kubecost AWS Cost and Usage Verification locally or push your work."
          },
          commands: [
            {
              text: "kubectl get cost -n kubecost",
              explanation: "Get the cost data in Kubecost."
            },
            {
              text: "kubectl get usage -n kubecost",
              explanation: "Get the usage data in Kubecost."
            }
          ]
        }
      ]
    },
    {
      projectId: "budget-alert",
      environment: "kubernetes",
      description: "Set a budget alert for a namespace in a Kubernetes cluster using Kubecost.",
      objective: "Configure a budget alert for a namespace to receive notifications when costs exceed a specified threshold.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Kubecost",
          instruction: "Choose your Kubernetes platform and install Kubecost accordingly.",
          summary: "Install Kubecost on your Kubernetes cluster.",
          whyNeeded: "Kubecost is required to set budget alerts for namespaces.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost",
            url: "https://github.com/kubecost",
            explanation: "Clone this repository to run Kubecost locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubecost/kubecost/main/deploy/kubecost.yaml",
              explanation: "Apply the Kubecost deployment YAML file to your cluster."
            },
            {
              text: "kubectl get deployments -n kubecost",
              explanation: "Verify the Kubecost deployment is running."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Budget Alert",
          instruction: "Choose your Kubernetes platform and create a budget alert for a namespace accordingly.",
          summary: "Create a budget alert for a namespace to receive notifications when costs exceed a specified threshold.",
          whyNeeded: "Budget alerts are required to notify users when costs exceed a specified threshold.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost-budget-alert",
            url: "https://github.com/kubecost/kubecost-budget-alert",
            explanation: "Clone this repository to run Kubecost budget alerts locally or push your work."
          },
          commands: [
            {
              text: "kubectl create namespace my-namespace",
              explanation: "Create a new namespace for the budget alert."
            },
            {
              text: "kubecost alert create --namespace my-namespace --threshold 100 --currency USD",
              explanation: "Create a budget alert for the namespace with a threshold of $100 in USD."
            },
            {
              text: "kubecost alert list",
              explanation: "Verify the budget alert is created and configured correctly."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure Alert Notifications",
          instruction: "Choose your Kubernetes platform and configure alert notifications accordingly.",
          summary: "Configure alert notifications for budget alerts.",
          whyNeeded: "Alert notifications are required to notify users when costs exceed a specified threshold.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost-alert-notifications",
            url: "https://github.com/kubecost/kubecost-alert-notifications",
            explanation: "Clone this repository to run Kubecost alert notifications locally or push your work."
          },
          commands: [
            {
              text: "kubecost alert notification create --namespace my-namespace --channel slack",
              explanation: "Create a new notification channel for the budget alert using Slack."
            },
            {
              text: "kubecost alert notification list",
              explanation: "Verify the notification channel is created and configured correctly."
            }
          ]
        }
      ]
    },
    {
      projectId: "right-sizing",
      environment: "kubernetes",
      description: "This lab focuses on identifying idle or unused resources in a Kubernetes cluster using Kubecost.",
      objective: "To learn how to identify and right-size underutilized resources in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Kubecost",
          instruction: "Choose your Kubernetes platform and install Kubecost accordingly.",
          summary: "Install Kubecost on your Kubernetes cluster.",
          whyNeeded: "Kubecost provides cost and resource optimization insights.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubecost/cost-analyzer/main/deploy/cost-analyzer.yaml",
              explanation: "Apply the Kubecost deployment YAML file."
            },
            {
              text: "kubectl get deployments -n cost-analyzer",
              explanation: "Verify the Kubecost deployment status."
            }
          ]
        },
        {
          id: "step-2",
          title: "Access Kubecost UI",
          instruction: "Choose your Kubernetes platform and access the Kubecost UI accordingly.",
          summary: "Access the Kubecost UI to view cost and resource insights.",
          whyNeeded: "Kubecost provides a user-friendly interface for cost and resource optimization.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl port-forward svc/cost-analyzer 9090:9090 -n cost-analyzer",
              explanation: "Forward the Kubecost UI port to access it locally."
            },
            {
              text: "http://localhost:9090",
              explanation: "Access the Kubecost UI in your web browser."
            }
          ]
        },
        {
          id: "step-3",
          title: "Identify Idle Resources",
          instruction: "Use Kubecost to identify idle or underutilized resources in your cluster.",
          summary: "Identify resources that can be right-sized to optimize costs.",
          whyNeeded: "Kubecost provides insights to optimize resource utilization and costs.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get nodes -o jsonpath='{.items[*].status.conditions[?(@.type==\"Ready\")].status}'",
              explanation: "Verify node readiness status."
            },
            {
              text: "kubectl get pods -o jsonpath='{.items[*].status.conditions[?(@.type==\"Ready\")].status}'",
              explanation: "Verify pod readiness status."
            }
          ]
        },
        {
          id: "step-4",
          title: "Right-Size Resources",
          instruction: "Choose your Kubernetes platform and right-size resources accordingly.",
          summary: "Right-size resources to optimize costs and improve cluster efficiency.",
          whyNeeded: "Right-sizing resources helps optimize costs and improve cluster efficiency.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl scale deployment <deployment-name> --replicas=<new-replicas>",
              explanation: "Scale a deployment to adjust resource utilization."
            },
            {
              text: "kubectl autoscale deployment <deployment-name> --min=<min-replicas> --max=<max-replicas>",
              explanation: "Configure autoscaling to adjust resource utilization."
            }
          ]
        },
        {
          id: "step-5",
          title: "Monitor Resource Utilization",
          instruction: "Use Kubecost to monitor resource utilization and adjust as needed.",
          summary: "Monitor resource utilization to ensure optimal cluster efficiency.",
          whyNeeded: "Monitoring resource utilization helps ensure optimal cluster efficiency.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get nodes -o jsonpath='{.items[*].status.conditions[?(@.type==\"Ready\")].status}'",
              explanation: "Verify node readiness status."
            },
            {
              text: "kubectl get pods -o jsonpath='{.items[*].status.conditions[?(@.type==\"Ready\")].status}'",
              explanation: "Verify pod readiness status."
            }
          ]
        }
      ]
    },
    {
      projectId: "allocation-api",
      environment: "kubernetes",
      description: "Query Kubecost Allocation API Programmatically Lab",
      objective: "Understand how to query the Kubecost Allocation API using kubectl and Python.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Kubecost and kubectl",
          instruction: "Choose your Kubernetes platform and follow the instructions below.",
          summary: "Install Kubecost and kubectl on your preferred Kubernetes platform.",
          whyNeeded: "To query the Kubecost Allocation API, you need to have Kubecost and kubectl installed.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get nodes",
              explanation: "Verify that kubectl is working correctly."
            },
            {
              text: "helm repo add kubecost https://kubecost.github.io/charts",
              explanation: "Add the Kubecost Helm repository."
            },
            {
              text: "helm install kubecost/kubecost --set kubecost.enabled=true",
              explanation: "Install Kubecost using Helm."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubecost API Token",
          instruction: "Create a Kubecost API token to use for authentication.",
          summary: "Create a Kubecost API token to use for authentication.",
          whyNeeded: "To query the Kubecost Allocation API, you need to have a valid API token.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get secret kubecost-api-token -o jsonpath='{.data.api-token}' | base64 --decode",
              explanation: "Get the Kubecost API token from the secret."
            }
          ]
        },
        {
          id: "step-3",
          title: "Query the Kubecost Allocation API",
          instruction: "Choose your programming language and follow the instructions below.",
          summary: "Query the Kubecost Allocation API using your preferred programming language.",
          whyNeeded: "To query the Kubecost Allocation API, you need to use a programming language like Python or Bash.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "pip install kubecost-api",
              explanation: "Install the Kubecost API library for Python."
            },
            {
              text: "python -c 'import kubecost_api; print(kubecost_api.get_allocation())'",
              explanation: "Query the Kubecost Allocation API using Python."
            },
            {
              text: "curl -X GET 'https://your-kubecost-instance.com/api/v1/allocation'",
              explanation: "Query the Kubecost Allocation API using Bash."
            }
          ]
        },
        {
          id: "step-4",
          title: "Visualize the Allocation Data",
          instruction: "Choose your visualization tool and follow the instructions below.",
          summary: "Visualize the allocation data using your preferred tool.",
          whyNeeded: "To understand the allocation data, you need to visualize it.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "pip install plotly",
              explanation: "Install the Plotly library for Python."
            },
            {
              text: "python -c 'import plotly; import kubecost_api; data = kubecost_api.get_allocation(); plotly.plot(data)'",
              explanation: "Visualize the allocation data using Plotly."
            },
            {
              text: "kubectl get nodes -o json | jq '.items[] | .metadata.name'",
              explanation: "Get the node names from the Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "spot-vs-on-demand",
      environment: "kubernetes",
      description: "This lab compares the cost of running nodes on-demand versus spot instances in a Kubernetes cluster.",
      objective: "Determine the cost savings of using spot instances versus on-demand instances in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Kubecost",
          instruction: "Choose your Kubernetes distribution and install Kubecost using the following methods.",
          summary: "Install Kubecost to monitor and analyze Kubernetes cluster costs.",
          whyNeeded: "Kubecost provides cost analysis and optimization recommendations for Kubernetes clusters.",
          pillarConnection: "Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl kustomize https://github.com/kubecost/kubecost-installer/tree/main/kustomize | kubectl apply -f -",
              explanation: "Apply the Kubecost installation manifest to your cluster."
            },
            {
              text: "helm install kubecost https://charts.kubecost.com/stable/kubecost",
              explanation: "Install Kubecost using Helm."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Spot Instance Node Pool",
          instruction: "Create a spot instance node pool using your preferred method.",
          summary: "Create a spot instance node pool to compare costs with on-demand instances.",
          whyNeeded: "Spot instances can provide cost savings, but may have higher failure rates.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl create nodepool spot-pool --num-nodes=3 --instance-type=t3.medium --spot",
              explanation: "Create a spot instance node pool using kubeadm."
            },
            {
              text: "aws eks update-nodegroup-config --cluster-name my-cluster --nodegroup-name spot-pool --instance-types t3.medium --spot",
              explanation: "Create a spot instance node pool using EKS."
            },
            {
              text: "az aks nodepool update --name spot-pool --cluster-name my-cluster --node-vm-size Standard_DS3_v2 --spot",
              explanation: "Create a spot instance node pool using AKS."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create an On-Demand Instance Node Pool",
          instruction: "Create an on-demand instance node pool using your preferred method.",
          summary: "Create an on-demand instance node pool to compare costs with spot instances.",
          whyNeeded: "On-demand instances provide consistent performance, but may be more expensive.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl create nodepool on-demand-pool --num-nodes=3 --instance-type=t3.medium",
              explanation: "Create an on-demand instance node pool using kubeadm."
            },
            {
              text: "aws eks update-nodegroup-config --cluster-name my-cluster --nodegroup-name on-demand-pool --instance-types t3.medium",
              explanation: "Create an on-demand instance node pool using EKS."
            },
            {
              text: "az aks nodepool update --name on-demand-pool --cluster-name my-cluster --node-vm-size Standard_DS3_v2",
              explanation: "Create an on-demand instance node pool using AKS."
            }
          ]
        },
        {
          id: "step-4",
          title: "Run Workloads on Both Node Pools",
          instruction: "Run workloads on both the spot instance node pool and the on-demand instance node pool.",
          summary: "Run workloads on both node pools to compare costs and performance.",
          whyNeeded: "Compare costs and performance of spot instances versus on-demand instances.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl run --image=nginx:latest --replicas=3 --node-selector=node-pool=spot-pool spot-nginx",
              explanation: "Run a workload on the spot instance node pool using kubeadm."
            },
            {
              text: "kubectl run --image=nginx:latest --replicas=3 --node-selector=node-pool=on-demand-pool on-demand-nginx",
              explanation: "Run a workload on the on-demand instance node pool using kubeadm."
            }
          ]
        },
        {
          id: "step-5",
          title: "Analyze Costs with Kubecost",
          instruction: "Analyze costs with Kubecost to compare costs of spot instances versus on-demand instances.",
          summary: "Analyze costs with Kubecost to determine cost savings of spot instances.",
          whyNeeded: "Kubecost provides cost analysis and optimization recommendations for Kubernetes clusters.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubecost analyze --node-pool=spot-pool",
              explanation: "Analyze costs of the spot instance node pool using Kubecost."
            },
            {
              text: "kubecost analyze --node-pool=on-demand-pool",
              explanation: "Analyze costs of the on-demand instance node pool using Kubecost."
            }
          ]
        }
      ]
    },
    {
      projectId: "chargeback-report",
      environment: "kubernetes",
      description: "Implement a Chargeback Report Exported to CSV using Kubecost in a Kubernetes Environment.",
      objective: "Export a chargeback report from Kubecost to a CSV file in a Kubernetes environment.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Kubecost in your Kubernetes Cluster",
          instruction: "Choose your Kubernetes distribution and follow the installation instructions for Kubecost.",
          summary: "Install Kubecost in your Kubernetes cluster.",
          whyNeeded: "Kubecost provides cost and resource allocation data for your Kubernetes cluster.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost",
            url: "https://github.com/kubecost",
            explanation: "Clone this repository to run Kubecost locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubecost/kubecost/main/deploy/kubecost.yaml",
              explanation: "Apply the Kubecost deployment YAML file to your Kubernetes cluster."
            },
            {
              text: "kubectl get deployments -n kubecost",
              explanation: "Verify the Kubecost deployment is running in the kubecost namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Kubecost to Export Chargeback Data to CSV",
          instruction: "Choose your Kubernetes distribution and follow the configuration instructions for Kubecost to export chargeback data to a CSV file.",
          summary: "Configure Kubecost to export chargeback data to a CSV file.",
          whyNeeded: "Exporting chargeback data to a CSV file allows for easier analysis and reporting.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost",
            url: "https://github.com/kubecost",
            explanation: "Clone this repository to run Kubecost locally or push your work."
          },
          commands: [
            {
              text: "kubectl edit configmap kubecost-config -n kubecost",
              explanation: "Edit the Kubecost configuration map to enable CSV export."
            },
            {
              text: "kubectl get configmap kubecost-config -n kubecost -o yaml",
              explanation: "Verify the Kubecost configuration map has been updated to enable CSV export."
            }
          ]
        },
        {
          id: "step-3",
          title: "Run the Kubecost Chargeback Report Export",
          instruction: "Choose your Kubernetes distribution and follow the instructions to run the Kubecost chargeback report export.",
          summary: "Run the Kubecost chargeback report export.",
          whyNeeded: "Running the Kubecost chargeback report export generates the CSV file with chargeback data.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost",
            url: "https://github.com/kubecost",
            explanation: "Clone this repository to run Kubecost locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it $(kubectl get pods -n kubecost -l app=kubecost -o jsonpath='{.items[0].metadata.name}') -n kubecost -- /bin/bash",
              explanation: "SSH into the Kubecost pod to run the chargeback report export command."
            },
            {
              text: "kubecost export --format csv > chargeback-report.csv",
              explanation: "Run the Kubecost chargeback report export command to generate the CSV file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Chargeback Report CSV File",
          instruction: "Verify the chargeback report CSV file has been generated and contains the expected data.",
          summary: "Verify the chargeback report CSV file.",
          whyNeeded: "Verifying the chargeback report CSV file ensures the data is accurate and complete.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost",
            url: "https://github.com/kubecost",
            explanation: "Clone this repository to run Kubecost locally or push your work."
          },
          commands: [
            {
              text: "kubectl cp $(kubectl get pods -n kubecost -l app=kubecost -o jsonpath='{.items[0].metadata.name}'):/home/kubecost/chargeback-report.csv chargeback-report.csv -n kubecost",
              explanation: "Copy the chargeback report CSV file from the Kubecost pod to the local machine."
            },
            {
              text: "cat chargeback-report.csv",
              explanation: "Verify the chargeback report CSV file contents."
            }
          ]
        }
      ]
    },
    {
      projectId: "slack-alerts",
      environment: "k8s-kubecost",
      description: "Set up Slack alerts for spend anomalies in a Kubernetes environment.",
      objective: "Configure Slack alerts for spend anomalies using Kubecost and Kubernetes.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Kubecost",
          instruction: "Choose your Kubernetes platform and follow the installation instructions for Kubecost.",
          summary: "Install Kubecost to monitor Kubernetes costs.",
          whyNeeded: "Kubecost is required to monitor and alert on spend anomalies.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost",
            url: "https://github.com/kubecost",
            explanation: "Clone this repository to run Kubecost locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubecost/kubecost/main/deploy/kubecost.yaml",
              explanation: "Apply the Kubecost deployment YAML file."
            },
            {
              text: "kubectl get deployments -n kubecost",
              explanation: "Verify the Kubecost deployment status."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Slack Alerts",
          instruction: "Choose your Kubernetes platform and follow the configuration instructions for Slack alerts in Kubecost.",
          summary: "Configure Slack alerts for spend anomalies in Kubecost.",
          whyNeeded: "Slack alerts are required to notify users of spend anomalies.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost-slack-alerts",
            url: "https://github.com/kubecost/kubecost-slack-alerts",
            explanation: "Clone this repository to run Kubecost Slack alerts locally or push your work."
          },
          commands: [
            {
              text: "kubectl get configmap kubecost-slack-config -n kubecost -o yaml",
              explanation: "Verify the Kubecost Slack configuration."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubecost/kubecost-slack-alerts/main/deploy/kubecost-slack-alerts.yaml",
              explanation: "Apply the Kubecost Slack alerts deployment YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Slack Alerts",
          instruction: "Choose your Kubernetes platform and follow the verification instructions for Slack alerts in Kubecost.",
          summary: "Verify the Slack alerts for spend anomalies in Kubecost.",
          whyNeeded: "Verify the Slack alerts to ensure they are working correctly.",
          pillarConnection: "Cost",
          repository: {
            name: "kubecost-slack-alerts",
            url: "https://github.com/kubecost/kubecost-slack-alerts",
            explanation: "Clone this repository to run Kubecost Slack alerts locally or push your work."
          },
          commands: [
            {
              text: "kubectl logs -f -n kubecost deployment/kubecost-slack-alerts",
              explanation: "Verify the Kubecost Slack alerts logs."
            },
            {
              text: "kubectl get pods -n kubecost",
              explanation: "Verify the Kubecost Slack alerts pod status."
            }
          ]
        }
      ]
    }
];
