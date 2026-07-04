import { LabContent } from '../types/content';

export const ciliumLabs: LabContent[] = [
    {
      projectId: "cilium-l3-l4-policy",
      environment: "kubernetes",
      description: "Apply a Cilium L3/L4 NetworkPolicy (allow by identity) in a Kubernetes cluster.",
      objective: "Configure a Cilium L3/L4 NetworkPolicy to allow traffic between pods based on identity.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Cilium NetworkPolicy",
          instruction: "Create a Cilium NetworkPolicy that allows traffic between pods based on identity.",
          summary: "Create a Cilium NetworkPolicy to allow traffic between pods.",
          whyNeeded: "This step is necessary to configure the network policy for the Cilium cluster.",
          pillarConnection: "Security",
          repository: {
            name: "cilium-l3-l4-policy",
            url: "https://github.com/cilium/cilium/tree/main/examples/kubernetes",
            explanation: "Clone this repository to run the example locally or push your work to GitHub."
          },
          commands: [
            {
              text: "kubectl create -f https://raw.githubusercontent.com/cilium/cilium/main/examples/kubernetes/01-netpolicy.yaml",
              explanation: "Apply the Cilium NetworkPolicy configuration to the cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Verify the NetworkPolicy",
          instruction: "Verify that the NetworkPolicy is applied correctly.",
          summary: "Verify the NetworkPolicy configuration.",
          whyNeeded: "This step is necessary to ensure the NetworkPolicy is correctly applied.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get netpol -o yaml",
              explanation: "Get the NetworkPolicy configuration."
            },
            {
              text: "kubectl get pods -o yaml",
              explanation: "Get the pods in the cluster to verify the NetworkPolicy is applied."
            }
          ]
        },
        {
          id: "step-3",
          title: "Test the NetworkPolicy",
          instruction: "Test the NetworkPolicy by sending traffic between pods.",
          summary: "Test the NetworkPolicy by sending traffic between pods.",
          whyNeeded: "This step is necessary to verify that the NetworkPolicy allows traffic between pods.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl exec -it <pod-name> -- curl http://<other-pod-name>:80",
              explanation: "Test the NetworkPolicy by sending traffic between pods."
            }
          ]
        }
      ]
    },
    {
      projectId: "cilium-hubble-cli",
      environment: "kubernetes",
      description: "This lab will guide you through using the Hubble CLI to filter flows by namespace and pod.",
      objective: "Filter flows by namespace and pod using the Hubble CLI.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Hubble CLI on Your Kubernetes Cluster",
          instruction: "Install the Hubble CLI on your Kubernetes cluster using the following command.",
          summary: "Install Hubble CLI on your Kubernetes cluster.",
          whyNeeded: "To use the Hubble CLI to filter flows by namespace and pod.",
          pillarConnection: "Security",
          repository: {
            name: "cilium-hubble-cli",
            url: "https://github.com/cilium/cilium-hubble-cli",
            explanation: "Clone this repository to run the Hubble CLI locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/cilium/cilium-hubble-cli/main/deploy/hubble.yaml",
              explanation: "Apply the Hubble CLI deployment to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Get the Hubble CLI Token",
          instruction: "Get the Hubble CLI token using the following command.",
          summary: "Get the Hubble CLI token.",
          whyNeeded: "To authenticate with the Hubble CLI.",
          pillarConnection: "Security",
          repository: {
            name: "cilium-hubble-cli",
            url: "https://github.com/cilium/cilium-hubble-cli",
            explanation: "Clone this repository to run the Hubble CLI locally or push your work."
          },
          commands: [
            {
              text: "kubectl get secret hubble-token -o jsonpath='{.data.token}' | base64 --decode",
              explanation: "Get the Hubble CLI token from the secret."
            }
          ]
        },
        {
          id: "step-3",
          title: "Filter Flows by Namespace",
          instruction: "Filter flows by namespace using the following command.",
          summary: "Filter flows by namespace.",
          whyNeeded: "To view flows for a specific namespace.",
          pillarConnection: "Security",
          repository: {
            name: "cilium-hubble-cli",
            url: "https://github.com/cilium/cilium-hubble-cli",
            explanation: "Clone this repository to run the Hubble CLI locally or push your work."
          },
          commands: [
            {
              text: "hubble flow list --namespace <namespace>",
              explanation: "List flows for the specified namespace."
            }
          ]
        },
        {
          id: "step-4",
          title: "Filter Flows by Pod",
          instruction: "Filter flows by pod using the following command.",
          summary: "Filter flows by pod.",
          whyNeeded: "To view flows for a specific pod.",
          pillarConnection: "Security",
          repository: {
            name: "cilium-hubble-cli",
            url: "https://github.com/cilium/cilium-hubble-cli",
            explanation: "Clone this repository to run the Hubble CLI locally or push your work."
          },
          commands: [
            {
              text: "hubble flow list --pod <pod>",
              explanation: "List flows for the specified pod."
            }
          ]
        },
        {
          id: "step-5",
          title: "Filter Flows by Namespace and Pod",
          instruction: "Filter flows by namespace and pod using the following command.",
          summary: "Filter flows by namespace and pod.",
          whyNeeded: "To view flows for a specific namespace and pod.",
          pillarConnection: "Security",
          repository: {
            name: "cilium-hubble-cli",
            url: "https://github.com/cilium/cilium-hubble-cli",
            explanation: "Clone this repository to run the Hubble CLI locally or push your work."
          },
          commands: [
            {
              text: "hubble flow list --namespace <namespace> --pod <pod>",
              explanation: "List flows for the specified namespace and pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "cilium-debug-flow",
      environment: "kubernetes",
      description: "In this lab, you will learn how to debug a dropped flow in Hubble using Cilium.",
      objective: "Debug a dropped flow in Hubble using Cilium.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Cilium and Hubble",
          instruction: "Install Cilium and Hubble on your Kubernetes cluster using the following command. For AKS, use the following command instead: `az aks install-cilium --resource-group <resource_group> --cluster-name <cluster_name>`. For EKS, use the following command instead: `aws eks update-kubeconfig --name <cluster_name> && kubectl get nodes --cluster-name <cluster_name>`. For standard kubeadm, use the following command instead: `kubectl get nodes`.",
          summary: "Install Cilium and Hubble on your Kubernetes cluster.",
          whyNeeded: "To debug a dropped flow in Hubble, you need to have Cilium and Hubble installed on your Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "cilium-hubble-debug",
            url: "https://github.com/cilium/cilium-hubble-debug",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get nodes",
              explanation: "Check if your Kubernetes nodes are up and running."
            },
            {
              text: "kubectl get pods -n cilium",
              explanation: "Check if the Cilium pods are up and running."
            },
            {
              text: "cilium node list",
              explanation: "Check if the Cilium nodes are up and running."
            }
          ]
        },
        {
          id: "step-2",
          title: "Enable Hubble",
          instruction: "Enable Hubble on your Kubernetes cluster using the following command. For AKS, use the following command instead: `az aks enable-hubble --resource-group <resource_group> --cluster-name <cluster_name>`. For EKS, use the following command instead: `aws eks update-kubeconfig --name <cluster_name> && kubectl get nodes --cluster-name <cluster_name>`. For standard kubeadm, use the following command instead: `kubectl get nodes`.",
          summary: "Enable Hubble on your Kubernetes cluster.",
          whyNeeded: "To debug a dropped flow in Hubble, you need to have Hubble enabled on your Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "cilium-hubble-debug",
            url: "https://github.com/cilium/cilium-hubble-debug",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get hubble --namespace=cilium",
              explanation: "Check if Hubble is enabled on your Kubernetes cluster."
            },
            {
              text: "hubble status",
              explanation: "Check the status of Hubble on your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Test Pod",
          instruction: "Create a test pod using the following command. For AKS, use the following command instead: `az aks create-test-pod --resource-group <resource_group> --cluster-name <cluster_name>`. For EKS, use the following command instead: `aws eks update-kubeconfig --name <cluster_name> && kubectl get nodes --cluster-name <cluster_name>`. For standard kubeadm, use the following command instead: `kubectl get nodes`.",
          summary: "Create a test pod to test the flow.",
          whyNeeded: "To debug a dropped flow in Hubble, you need to create a test pod to test the flow.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "cilium-hubble-debug",
            url: "https://github.com/cilium/cilium-hubble-debug",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl run test-pod --image=nginx --restart=Never",
              explanation: "Create a test pod using the nginx image."
            },
            {
              text: "kubectl get pods",
              explanation: "Check if the test pod is up and running."
            }
          ]
        },
        {
          id: "step-4",
          title: "Test the Flow",
          instruction: "Test the flow by accessing the test pod using the following command. For AKS, use the following command instead: `az aks test-flow --resource-group <resource_group> --cluster-name <cluster_name>`. For EKS, use the following command instead: `aws eks update-kubeconfig --name <cluster_name> && kubectl get nodes --cluster-name <cluster_name>`. For standard kubeadm, use the following command instead: `kubectl get nodes`.",
          summary: "Test the flow by accessing the test pod.",
          whyNeeded: "To debug a dropped flow in Hubble, you need to test the flow by accessing the test pod.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "cilium-hubble-debug",
            url: "https://github.com/cilium/cilium-hubble-debug",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl exec -it test-pod -- curl http://localhost:80",
              explanation: "Access the test pod using curl."
            },
            {
              text: "kubectl get hubble --namespace=cilium",
              explanation: "Check if the flow is working as expected."
            }
          ]
        },
        {
          id: "step-5",
          title: "Debug the Flow",
          instruction: "Debug the flow by checking the Hubble logs using the following command. For AKS, use the following command instead: `az aks debug-flow --resource-group <resource_group> --cluster-name <cluster_name>`. For EKS, use the following command instead: `aws eks update-kubeconfig --name <cluster_name> && kubectl get nodes --cluster-name <cluster_name>`. For standard kubeadm, use the following command instead: `kubectl get nodes`.",
          summary: "Debug the flow by checking the Hubble logs.",
          whyNeeded: "To debug a dropped flow in Hubble, you need to debug the flow by checking the Hubble logs.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "cilium-hubble-debug",
            url: "https://github.com/cilium/cilium-hubble-debug",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl logs -f hubble --namespace=cilium",
              explanation: "Check the Hubble logs for any errors or issues."
            },
            {
              text: "cilium node list",
              explanation: "Check if the Cilium nodes are up and running."
            }
          ]
        }
      ]
    },
    {
      projectId: "cilium-global-services",
      environment: 'kubernetes',
      description: "This lab enables global services across a cluster mesh using Cilium.",
      objective: "Configure Cilium to enable global services across a cluster mesh.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Cilium on a Kubernetes Cluster",
          instruction: "Install Cilium on your Kubernetes cluster using the following methods: kubeadm, AKS, or EKS.",
          summary: "Install Cilium on your Kubernetes cluster.",
          whyNeeded: "Cilium is a required component for enabling global services across a cluster mesh.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "cilium-hub",
            url: "https://github.com/cilium/cilium-hub",
            explanation: "Clone this repository to run the lab locally or push your work to GitHub."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/cilium/cilium/1.12/installation/kubernetes/1.22/cilium.yaml",
              explanation: "Apply the Cilium installation manifest to your cluster."
            },
            {
              text: "kubectl wait --for=condition=ready pod -l app=cilium --timeout=300s",
              explanation: "Wait for the Cilium pods to become ready."
            }
          ]
        },
        {
          id: "step-2",
          title: "Enable Global Services",
          instruction: "Enable global services on your Cilium cluster using the following methods: kubeadm, AKS, or EKS.",
          summary: "Enable global services on your Cilium cluster.",
          whyNeeded: "Global services are required for enabling communication between pods across the cluster mesh.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "cilium-hub",
            url: "https://github.com/cilium/cilium-hub",
            explanation: "Clone this repository to run the lab locally or push your work to GitHub."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/cilium/cilium/1.12/installation/kubernetes/1.22/global-services.yaml",
              explanation: "Apply the global services manifest to your cluster."
            },
            {
              text: "kubectl wait --for=condition=ready pod -l app=global-service --timeout=300s",
              explanation: "Wait for the global service pods to become ready."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify Global Services",
          instruction: "Verify that global services are working correctly on your Cilium cluster using the following methods: kubeadm, AKS, or EKS.",
          summary: "Verify global services on your Cilium cluster.",
          whyNeeded: "Verify that global services are working correctly to ensure the cluster mesh is functioning as expected.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "cilium-hub",
            url: "https://github.com/cilium/cilium-hub",
            explanation: "Clone this repository to run the lab locally or push your work to GitHub."
          },
          commands: [
            {
              text: "kubectl get svc -o wide",
              explanation: "Get a list of services in the cluster."
            },
            {
              text: "kubectl exec -it <pod-name> -- curl http://global-service.default.svc.cluster.local",
              explanation: "Verify that the global service is reachable from a pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "cilium-wireguard",
      environment: "kubernetes",
      description: "This lab enables encrypted pod-to-pod traffic using WireGuard on a Kubernetes cluster.",
      objective: "Configure a Kubernetes cluster to use WireGuard for encrypted pod-to-pod traffic.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Cilium on Your Kubernetes Cluster",
          instruction: "Choose your Kubernetes distribution and follow the installation instructions for Cilium.",
          summary: "Install Cilium on your Kubernetes cluster.",
          whyNeeded: "Cilium provides network policy and security features for Kubernetes clusters.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "cilium-hub",
            url: "https://github.com/cilium/cilium-hub",
            explanation: "Clone this repository to run Cilium on your cluster."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/cilium/cilium/1.11/installation/kubernetes/1.21/cilium.yaml",
              explanation: "Apply the Cilium installation manifest to your cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a WireGuard Configuration",
          instruction: "Create a WireGuard configuration file to enable encrypted pod-to-pod traffic.",
          summary: "Create a WireGuard configuration file.",
          whyNeeded: "WireGuard provides secure and encrypted communication between pods.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this repository to store your WireGuard configuration."
          },
          commands: [
            {
              text: "cat > wireguard.conf <<EOF",
              explanation: "Create a new file called wireguard.conf."
            },
            {
              text: "[Interface]",
              explanation: "Specify the WireGuard interface configuration."
            },
            {
              text: "Address = 10.0.2.15/32",
              explanation: "Set the WireGuard interface address."
            },
            {
              text: "ListenPort = 51820",
              explanation: "Set the WireGuard listen port."
            },
            {
              text: "[Peer]",
              explanation: "Specify the WireGuard peer configuration."
            },
            {
              text: "PublicKey = <public_key>",
              explanation: "Set the WireGuard peer public key."
            },
            {
              text: "Endpoint = <endpoint>:51820",
              explanation: "Set the WireGuard peer endpoint."
            },
            {
              text: "EOF",
              explanation: "End the WireGuard configuration file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the WireGuard Configuration",
          instruction: "Apply the WireGuard configuration to your Kubernetes cluster.",
          summary: "Apply the WireGuard configuration.",
          whyNeeded: "Apply the WireGuard configuration to enable encrypted pod-to-pod traffic.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this repository to store your WireGuard configuration."
          },
          commands: [
            {
              text: "kubectl apply -f wireguard.conf",
              explanation: "Apply the WireGuard configuration to your cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify WireGuard Configuration",
          instruction: "Verify that the WireGuard configuration is applied correctly.",
          summary: "Verify WireGuard configuration.",
          whyNeeded: "Verify that the WireGuard configuration is applied correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this repository to store your WireGuard configuration."
          },
          commands: [
            {
              text: "kubectl get pods -l app=wireguard",
              explanation: "Get the WireGuard pods."
            },
            {
              text: "kubectl logs -f wireguard-<pod_name>",
              explanation: "Get the WireGuard logs."
            }
          ]
        }
      ]
    },
    {
      projectId: "cilium-clusterwide-policy",
      environment: "kubernetes",
      description: "Apply a Cilium Clusterwide Network Policy for Global Deny-all",
      objective: "Configure a Cilium Clusterwide Network Policy to deny all traffic globally",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Cilium on Your Kubernetes Cluster",
          instruction: "Choose your Kubernetes distribution and follow the installation instructions for Cilium.",
          summary: "Install Cilium on your Kubernetes cluster",
          whyNeeded: "To enable Cilium Clusterwide Network Policies",
          pillarConnection: "Security",
          repository: {
            name: "cilium-hub",
            url: "https://github.com/cilium/cilium-hub",
            explanation: "Clone this repository to run Cilium on your cluster"
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/cilium/cilium/master/install/kubernetes/manifests/cilium-operator.yaml",
              explanation: "Apply the Cilium Operator manifest to your cluster"
            },
            {
              text: "kubectl wait --for=condition=Available --timeout=300s deployment/cilium-operator",
              explanation: "Wait for the Cilium Operator deployment to become available"
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Cilium Clusterwide Network Policy",
          instruction: "Choose your Kubernetes distribution and follow the instructions to create a Cilium Clusterwide Network Policy.",
          summary: "Create a Cilium Clusterwide Network Policy",
          whyNeeded: "To deny all traffic globally",
          pillarConnection: "Security",
          repository: {
            name: "cilium-hub",
            url: "https://github.com/cilium/cilium-hub",
            explanation: "Clone this repository to create a Cilium Clusterwide Network Policy"
          },
          commands: [
            {
              text: "kubectl create namespace cilium",
              explanation: "Create a namespace for Cilium"
            },
            {
              text: "kubectl apply -f - <<EOF",
              explanation: "Apply the Cilium Clusterwide Network Policy manifest"
            },
            {
              text: "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: deny-all\n  namespace: cilium\nspec:\n  podSelector: {}\n  policyTypes:\n  - Ingress\n  - Egress\n  ingress:\n  - {}",
              explanation: "Define the Cilium Clusterwide Network Policy"
            },
            {
              text: "EOF",
              explanation: "End the manifest"
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Cilium Clusterwide Network Policy",
          instruction: "Verify that the Cilium Clusterwide Network Policy is applied correctly.",
          summary: "Verify the Cilium Clusterwide Network Policy",
          whyNeeded: "To ensure the policy is working as expected",
          pillarConnection: "Security",
          repository: {
            name: "cilium-hub",
            url: "https://github.com/cilium/cilium-hub",
            explanation: "Clone this repository to verify the Cilium Clusterwide Network Policy"
          },
          commands: [
            {
              text: "kubectl get networkpolicy -n cilium",
              explanation: "Get the Cilium Clusterwide Network Policy"
            },
            {
              text: "kubectl describe networkpolicy deny-all -n cilium",
              explanation: "Describe the Cilium Clusterwide Network Policy"
            }
          ]
        }
      ]
    }
];
