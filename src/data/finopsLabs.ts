import { LabContent } from '../types/content';

export const finopsLabs: LabContent[] = [
    {
      projectId: "linux-server-setup",
      environment: "linux",
      description: "This lab guides you through setting up a Linux server for FinOps, focusing on security, reliability, and cost optimization.",
      objective: "Configure a Linux server to meet FinOps requirements, ensuring secure data storage, reliable data processing, and cost-effective resource utilization.",
      missionNumber: 1,
      totalMissions: 4,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Update and Upgrade the Linux Distribution",
          instruction: "Update the Linux distribution to the latest version and upgrade all installed packages.",
          summary: "Ensure the Linux server is running with the latest security patches and features.",
          whyNeeded: "To ensure the Linux server is secure and reliable.",
          pillarConnection: "Security/Reliability",
          commands: [
            {
              text: "sudo apt update",
              explanation: "Update the package list to ensure the latest packages are available for installation."
            },
            {
              text: "sudo apt full-upgrade -y",
              explanation: "Upgrade all installed packages to the latest version, including security patches."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure SSH for Secure Remote Access",
          instruction: "Configure SSH to enable secure remote access to the Linux server.",
          summary: "Set up SSH keys for passwordless authentication and configure SSH to use a secure protocol.",
          whyNeeded: "To enable secure remote access to the Linux server.",
          pillarConnection: "Security",
          commands: [
            {
              text: "sudo ssh-keygen -t rsa -b 4096",
              explanation: "Generate a new SSH key pair for passwordless authentication."
            },
            {
              text: "sudo ssh-copy-id user@remote-host",
              explanation: "Copy the local host's public key to the remote host's authorized_keys file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure Firewall Rules for FinOps",
          instruction: "Configure firewall rules to allow incoming traffic on specific ports required for FinOps.",
          summary: "Set up firewall rules to allow incoming traffic on ports 22 (SSH), 80 (HTTP), and 443 (HTTPS).",
          whyNeeded: "To allow incoming traffic on specific ports required for FinOps.",
          pillarConnection: "Security/Cost",
          commands: [
            {
              text: "sudo ufw allow ssh",
              explanation: "Allow incoming SSH traffic on port 22."
            },
            {
              text: "sudo ufw allow http",
              explanation: "Allow incoming HTTP traffic on port 80."
            },
            {
              text: "sudo ufw allow https",
              explanation: "Allow incoming HTTPS traffic on port 443."
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure Disk Quotas for Cost Optimization",
          instruction: "Configure disk quotas to limit storage usage and prevent disk space exhaustion.",
          summary: "Set up disk quotas to limit storage usage to 90% of the total disk space.",
          whyNeeded: "To prevent disk space exhaustion and optimize storage costs.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "sudo quota -m -f /dev/sda1",
              explanation: "Enable disk quotas on the specified disk partition."
            },
            {
              text: "sudo edquota -u user",
              explanation: "Edit the disk quota settings for the specified user."
            }
          ]
        }
      ]
    },
    {
      projectId: "kubernetes-cost-visibility",
      environment: "linux",
      description: "Implementing Kubernetes Cost Visibility with Kubecost",
      objective: "To understand how to implement Kubernetes cost visibility using Kubecost",
      missionNumber: 1,
      totalMissions: 4,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Kubecost",
          instruction: "Install Kubecost on your Kubernetes cluster.",
          summary: "Install Kubecost to enable cost visibility in your Kubernetes cluster.",
          whyNeeded: "Kubecost provides cost visibility and optimization for Kubernetes clusters.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubecost/cost-analyzer/main/deploy.yaml",
              explanation: "Apply the Kubecost deployment YAML file to your Kubernetes cluster."
            },
            {
              text: "kubectl get deployments -n kubecost",
              explanation: "Verify that the Kubecost deployment is running successfully."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure Kubecost",
          instruction: "Configure Kubecost to connect to your Kubernetes cluster.",
          summary: "Configure Kubecost to enable cost visibility in your Kubernetes cluster.",
          whyNeeded: "Kubecost requires configuration to connect to your Kubernetes cluster.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl get configmap kubecost-config -n kubecost -o yaml",
              explanation: "Verify that the Kubecost configuration is correctly applied."
            },
            {
              text: "kubectl edit configmap kubecost-config -n kubecost",
              explanation: "Edit the Kubecost configuration to connect to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Access Kubecost UI",
          instruction: "Access the Kubecost UI to view cost visibility data.",
          summary: "Access the Kubecost UI to view cost visibility data.",
          whyNeeded: "Kubecost UI provides a user-friendly interface to view cost visibility data.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl port-forward svc/kubecost-app -n kubecost 9090:9090 &",
              explanation: "Forward the Kubecost UI port to access it from your local machine."
            },
            {
              text: "http://localhost:9090",
              explanation: "Access the Kubecost UI using your web browser."
            }
          ]
        },
        {
          id: "step-4",
          title: "Monitor Cost Visibility",
          instruction: "Monitor cost visibility data in the Kubecost UI.",
          summary: "Monitor cost visibility data in the Kubecost UI.",
          whyNeeded: "Kubecost provides real-time cost visibility data.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl get pods -n kubecost",
              explanation: "Verify that the Kubecost pods are running successfully."
            },
            {
              text: "http://localhost:9090/#/costs",
              explanation: "Access the cost visibility dashboard in the Kubecost UI."
            }
          ]
        }
      ]
    },
    {
      projectId: "aws-cost-explorer-automation",
      environment: "linux",
      description: "This lab will guide you through automating AWS Cost Explorer for enhanced visibility and cost optimization.",
      objective: "By the end of this lab, you will be able to automate AWS Cost Explorer and gain better visibility into your AWS costs.",
      missionNumber: 1,
      totalMissions: 4,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create an IAM Role for Cost Explorer",
          instruction: "Create an IAM role that allows Cost Explorer to access your AWS account.",
          summary: "Create an IAM role for Cost Explorer.",
          whyNeeded: "Cost Explorer needs an IAM role to access your AWS account and retrieve cost data.",
          pillarConnection: "Security",
          commands: [
            {
              text: "aws iam create-role --role-name CostExplorerRole --description 'Role for Cost Explorer'",
              explanation: "Create a new IAM role named CostExplorerRole with a description."
            },
            {
              text: "aws iam attach-role-policy --role-name CostExplorerRole --policy-arn arn:aws:iam::aws:policy/AmazonCostExplorerReadOnlyAccess",
              explanation: "Attach the AmazonCostExplorerReadOnlyAccess policy to the CostExplorerRole."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Configure Cost Explorer",
          instruction: "Configure Cost Explorer to access your AWS account and retrieve cost data.",
          summary: "Configure Cost Explorer.",
          whyNeeded: "Cost Explorer needs to be configured to access your AWS account and retrieve cost data.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "aws cost-explorer update-service-settings --service-settings '{\serviceSetting\: {\service\: \"cost-explorer\", \setting\: \"serviceSetting\", \value\: \"true\"}}'",
              explanation: "Update the service settings for Cost Explorer to enable it."
            },
            {
              text: "aws cost-explorer update-service-settings --service-settings '{\serviceSetting\: {\service\: \"cost-explorer\", \setting\: \"serviceSetting\", \value\: \"true\"}}'",
              explanation: "Update the service settings for Cost Explorer to enable it."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a Cost Explorer Dashboard",
          instruction: "Create a new Cost Explorer dashboard to visualize your AWS costs.",
          summary: "Create a new Cost Explorer dashboard.",
          whyNeeded: "A Cost Explorer dashboard provides a visual representation of your AWS costs, making it easier to identify areas for cost optimization.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "aws cost-explorer create-dashboard --dashboard-name 'My Cost Explorer Dashboard'",
              explanation: "Create a new Cost Explorer dashboard named 'My Cost Explorer Dashboard'."
            },
            {
              text: "aws cost-explorer add-dashboard-widget --dashboard-name 'My Cost Explorer Dashboard' --widget-type 'PieChart'",
              explanation: "Add a pie chart widget to the 'My Cost Explorer Dashboard'."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Automate Cost Explorer with AWS Lambda",
          instruction: "Create an AWS Lambda function to automate Cost Explorer and retrieve cost data on a schedule.",
          summary: "Automate Cost Explorer with AWS Lambda.",
          whyNeeded: "Automating Cost Explorer with AWS Lambda allows you to retrieve cost data on a schedule, providing real-time visibility into your AWS costs.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "aws lambda create-function --function-name 'CostExplorerLambda' --runtime python3.9 --role 'arn:aws:iam::123456789012:role/LambdaExecutionRole' --handler 'index.handler'",
              explanation: "Create a new AWS Lambda function named 'CostExplorerLambda' with a Python 3.9 runtime and the 'LambdaExecutionRole' role."
            },
            {
              text: "aws lambda add-permission --function-name 'CostExplorerLambda' --statement-id 'AllowCloudWatchEvents' --action 'lambda:InvokeFunction' --principal 'events.amazonaws.com'",
              explanation: "Add a permission to the 'CostExplorerLambda' function to allow CloudWatch Events to invoke it."
            }
          ]
        }
      ]
    },
    {
      projectId: "gcp-billing-export-to-bigquery",
      environment: "linux",
      description: "This lab will guide you through exporting Google Cloud Platform (GCP) billing data to BigQuery for advanced analysis.",
      objective: "Export GCP billing data to BigQuery to enable data-driven decision making and cost optimization.",
      missionNumber: 1,
      totalMissions: 4,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Enable BigQuery and Billing APIs",
          instruction: "Enable the BigQuery and Billing APIs in the GCP Console to allow data export.",
          summary: "Enable necessary APIs for data export.",
          whyNeeded: "To enable data export from GCP to BigQuery.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "gcloud services enable bigquery.googleapis.com billing.googleapis.com",
              explanation: "Enable the BigQuery and Billing APIs using the gcloud command-line tool."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Service Account and Key",
          instruction: "Create a service account and key to authenticate with the BigQuery API.",
          summary: "Create a service account and key for authentication.",
          whyNeeded: "To authenticate with the BigQuery API and export data.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "gcloud iam service-accounts create billing-export-sa",
              explanation: "Create a service account using the gcloud command-line tool."
            },
            {
              text: "gcloud iam service-accounts keys create billing-export-key.json --iam-account billing-export-sa@<PROJECT_ID>.iam.gserviceaccount.com",
              explanation: "Create a key for the service account using the gcloud command-line tool."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a BigQuery Dataset and Table",
          instruction: "Create a BigQuery dataset and table to store the exported data.",
          summary: "Create a BigQuery dataset and table for data storage.",
          whyNeeded: "To store the exported data in a structured format.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "bq mk --dataset <DATASET_ID>",
              explanation: "Create a BigQuery dataset using the bq command-line tool."
            },
            {
              text: "bq mk --table <DATASET_ID>.<TABLE_ID> id:STRING,amount:FLOAT,usage_type:STRING",
              explanation: "Create a BigQuery table using the bq command-line tool."
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure Billing Data Export",
          instruction: "Configure the billing data export to BigQuery using the GCP Console.",
          summary: "Configure billing data export to BigQuery.",
          whyNeeded: "To export billing data to BigQuery for analysis.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "gcloud beta billing budgets export create --billing-account <BILLING_ACCOUNT_ID> --destination-bigquery-table <DATASET_ID>.<TABLE_ID> --service-account-email billing-export-sa@<PROJECT_ID>.iam.gserviceaccount.com --key-file billing-export-key.json",
              explanation: "Configure billing data export to BigQuery using the gcloud command-line tool."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify Data Export",
          instruction: "Verify that the billing data is being exported to BigQuery.",
          summary: "Verify data export to BigQuery.",
          whyNeeded: "To ensure that the data is being exported correctly.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "bq query --use_legacy_sql=false 'SELECT * FROM <DATASET_ID>.<TABLE_ID> LIMIT 10'",
              explanation: "Verify data export using the bq command-line tool."
            }
          ]
        }
      ]
    }
];
