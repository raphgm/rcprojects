import { LabContent } from '../types/content';

export const istioLabs: LabContent[] = [
    {
      projectId: "linux-server-setup",
      environment: 'kubernetes',
      description: "This lab will guide you through installing Istio with istioctl and verifying the control plane.",
      objective: "Install Istio with istioctl and verify the control plane.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Istio with istioctl",
          instruction: "Choose your Kubernetes platform and install Istio with istioctl.",
          summary: "Install Istio with istioctl.",
          whyNeeded: "Istio is a service mesh that provides traffic management, security, and observability.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl add apt-repository \"https://packages.istio.io/gitops\"",
              explanation: "Add the Istio repository to your Kubernetes cluster."
            },
            {
              text: "kubectl create namespace istio-system",
              explanation: "Create a namespace for Istio."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/istio/istio/1.14.1/install/kubernetes/istio.yaml",
              explanation: "Apply the Istio configuration to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Verify the Control Plane",
          instruction: "Verify the Istio control plane is running.",
          summary: "Verify the Istio control plane.",
          whyNeeded: "Verify the Istio control plane is running.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n istio-system",
              explanation: "Get the pods in the Istio namespace."
            },
            {
              text: "kubectl get svc -n istio-system",
              explanation: "Get the services in the Istio namespace."
            },
            {
              text: "istioctl manifest apply",
              explanation: "Apply the Istio manifest to your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Control Plane (AKS/EKS)",
          instruction: "Verify the Istio control plane is running on AKS or EKS.",
          summary: "Verify the Istio control plane on AKS or EKS.",
          whyNeeded: "Verify the Istio control plane on AKS or EKS.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "az aks get-credentials --resource-group <group_name> --name <cluster_name>",
              explanation: "Get the credentials for your AKS cluster."
            },
            {
              text: "eks get-credentials --cluster-name <cluster_name>",
              explanation: "Get the credentials for your EKS cluster."
            },
            {
              text: "kubectl get pods -n istio-system",
              explanation: "Get the pods in the Istio namespace."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Control Plane (kubeadm)",
          instruction: "Verify the Istio control plane is running on kubeadm.",
          summary: "Verify the Istio control plane on kubeadm.",
          whyNeeded: "Verify the Istio control plane on kubeadm.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize your kubeadm cluster."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/istio/istio/1.14.1/install/kubernetes/istio.yaml",
              explanation: "Apply the Istio configuration to your kubeadm cluster."
            },
            {
              text: "kubectl get pods -n istio-system",
              explanation: "Get the pods in the Istio namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "canary-release",
      environment: 'kubernetes',
      description: "Run a canary release using VirtualService weight splits in a Kubernetes cluster.",
      objective: "Configure a canary release using VirtualService weight splits in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster.",
          whyNeeded: "To deploy the canary release.",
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
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster."
            },
            {
              text: "aws eks create-cluster --name myEKSCluster --role-arn arn:aws:iam::123456789012:role/eks-service-role-myEKSCluster",
              explanation: "Create an EKS cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Deploy the Application",
          instruction: "Deploy the application using Helm.",
          summary: "Deploy the application.",
          whyNeeded: "To deploy the canary release.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install my-app",
              explanation: "Install the application using Helm."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a VirtualService",
          instruction: "Create a VirtualService using Istio.",
          summary: "Create a VirtualService.",
          whyNeeded: "To configure the canary release.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f virtualservice.yaml",
              explanation: "Apply the VirtualService configuration."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Configure Weight Splits",
          instruction: "Configure weight splits for the VirtualService.",
          summary: "Configure weight splits.",
          whyNeeded: "To configure the canary release.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f weightsplits.yaml",
              explanation: "Apply the weight splits configuration."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Verify the Canary Release",
          instruction: "Verify the canary release.",
          summary: "Verify the canary release.",
          whyNeeded: "To ensure the canary release is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods."
            },
            {
              text: "kubectl get svc",
              explanation: "Get the list of services."
            }
          ]
        }
      ]
    },
    {
      projectId: "timeout-and-circuit-breaker",
      environment: "kubernetes",
      description: "Configure a timeout and circuit breaker in a DestinationRule to improve the reliability and resilience of your microservices.",
      objective: "Configure a timeout and circuit breaker in a DestinationRule to improve the reliability and resilience of your microservices.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a new file for the DestinationRule",
          instruction: "Create a new file named `timeout-and-circuit-breaker.yaml` to define the DestinationRule.",
          summary: "Create a new file to define the DestinationRule.",
          whyNeeded: "To define the timeout and circuit breaker settings for the DestinationRule.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "touch timeout-and-circuit-breaker.yaml",
              explanation: "Create a new file named `timeout-and-circuit-breaker.yaml`."
            }
          ]
        },
        {
          id: "step-2",
          title: "Define the timeout and circuit breaker settings",
          instruction: "Add the following YAML to the `timeout-and-circuit-breaker.yaml` file to define the timeout and circuit breaker settings.",
          summary: "Define the timeout and circuit breaker settings.",
          whyNeeded: "To configure the timeout and circuit breaker settings for the DestinationRule.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "echo \"apiVersion: networking.istio.io/v1beta1\nkind: DestinationRule\nmetadata:\n  name: timeout-and-circuit-breaker\nspec:\n  host: my-service\n  trafficPolicy:\n    timeout: 10s\n    circuitBreaker:\n      maxConnections: 100\n      maxRequests: 100\" >> timeout-and-circuit-breaker.yaml",
              explanation: "Add the YAML to define the timeout and circuit breaker settings."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the DestinationRule",
          instruction: "Apply the DestinationRule using the `kubectl apply` command.",
          summary: "Apply the DestinationRule.",
          whyNeeded: "To apply the timeout and circuit breaker settings to the DestinationRule.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f timeout-and-circuit-breaker.yaml",
              explanation: "Apply the DestinationRule using the `kubectl apply` command."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the timeout and circuit breaker settings",
          instruction: "Verify the timeout and circuit breaker settings using the `kubectl get` command.",
          summary: "Verify the timeout and circuit breaker settings.",
          whyNeeded: "To verify that the timeout and circuit breaker settings have been applied correctly.",
          pillarConnection: "Reliability",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get destinationrule timeout-and-circuit-breaker -o yaml",
              explanation: "Verify the timeout and circuit breaker settings using the `kubectl get` command."
            }
          ]
        }
      ]
    },
    {
      projectId: "full-mesh-setup",
      environment: "kubernetes",
      description: "This lab covers setting up a full mesh network with mTLS, AuthPolicy, Canary, Traces, and Kiali in a Kubernetes environment.",
      objective: "Configure a full mesh network with mTLS, AuthPolicy, Canary, Traces, and Kiali in a Kubernetes environment.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install Istio on a Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform and follow the installation instructions.",
          summary: "Install Istio on a Kubernetes cluster.",
          whyNeeded: "Istio is required for setting up a full mesh network.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "istio/istio",
            url: "https://github.com/istio/istio",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl add repo https://storage.googleapis.com/istio-release/releases/1.14.1/charts/istio-charts",
              explanation: "Add the Istio repository to your Kubernetes cluster."
            },
            {
              text: "helm install istio-1.14.1 istio/charts/istio",
              explanation: "Install Istio on your Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure mTLS",
          instruction: "Choose your Kubernetes platform and follow the mTLS configuration instructions.",
          summary: "Configure mTLS in the Istio mesh.",
          whyNeeded: "mTLS is required for secure communication between services in the mesh.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "istio/istio",
            url: "https://github.com/istio/istio",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f samples/multe-namespace/multe-namespace.yaml",
              explanation: "Create a namespace for the multe-namespace example."
            },
            {
              text: "kubectl apply -f samples/multe-namespace/multe-namespace-gateway.yaml",
              explanation: "Create a gateway for the multe-namespace example."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure AuthPolicy",
          instruction: "Choose your Kubernetes platform and follow the AuthPolicy configuration instructions.",
          summary: "Configure AuthPolicy in the Istio mesh.",
          whyNeeded: "AuthPolicy is required for authentication and authorization in the mesh.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "istio/istio",
            url: "https://github.com/istio/istio",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f samples/bookinfo/bookinfo.yaml",
              explanation: "Create a deployment for the bookinfo example."
            },
            {
              text: "kubectl apply -f samples/bookinfo/bookinfo-gateway.yaml",
              explanation: "Create a gateway for the bookinfo example."
            }
          ]
        },
        {
          id: "step-4",
          title: "Configure Canary",
          instruction: "Choose your Kubernetes platform and follow the Canary configuration instructions.",
          summary: "Configure Canary in the Istio mesh.",
          whyNeeded: "Canary is required for gradual rollouts and rollbacks in the mesh.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "istio/istio",
            url: "https://github.com/istio/istio",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f samples/canary/canary.yaml",
              explanation: "Create a deployment for the canary example."
            },
            {
              text: "kubectl apply -f samples/canary/canary-gateway.yaml",
              explanation: "Create a gateway for the canary example."
            }
          ]
        },
        {
          id: "step-5",
          title: "Configure Traces",
          instruction: "Choose your Kubernetes platform and follow the Traces configuration instructions.",
          summary: "Configure Traces in the Istio mesh.",
          whyNeeded: "Traces are required for monitoring and debugging in the mesh.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "istio/istio",
            url: "https://github.com/istio/istio",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f samples/tracing/tracing.yaml",
              explanation: "Create a deployment for the tracing example."
            },
            {
              text: "kubectl apply -f samples/tracing/tracing-gateway.yaml",
              explanation: "Create a gateway for the tracing example."
            }
          ]
        },
        {
          id: "step-6",
          title: "Configure Kiali",
          instruction: "Choose your Kubernetes platform and follow the Kiali configuration instructions.",
          summary: "Configure Kiali in the Istio mesh.",
          whyNeeded: "Kiali is required for visualization and monitoring in the mesh.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "kiali/kiali",
            url: "https://github.com/kiali/kiali",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f samples/kiali/kiali.yaml",
              explanation: "Create a deployment for the Kiali example."
            },
            {
              text: "kubectl apply -f samples/kiali/kiali-gateway.yaml",
              explanation: "Create a gateway for the Kiali example."
            }
          ]
        }
      ]
    }
];
