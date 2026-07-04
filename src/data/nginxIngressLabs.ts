import { LabContent } from '../types/content';

export const nginxIngressLabs: LabContent[] = [
    {
      projectId: "kni-02",
      environment: "kubernetes",
      description: "Create an Ingress for a Single Service using k8s-nginx-ingress.",
      objective: "Configure an Ingress resource for a single service in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a Kubernetes Cluster",
          instruction: "Create a Kubernetes cluster using kubeadm, AKS, or EKS.",
          summary: "Create a Kubernetes cluster using your preferred method.",
          whyNeeded: "To deploy the Ingress resource, we need a running Kubernetes cluster.",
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
              explanation: "Create an AKS cluster using the Azure CLI."
            },
            {
              text: "aws eks create-cluster --name myEKS Cluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster using the AWS CLI."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Deploy the Ingress Controller",
          instruction: "Deploy the Ingress controller using the k8s-nginx-ingress Helm chart.",
          summary: "Deploy the Ingress controller.",
          whyNeeded: "The Ingress controller is responsible for routing traffic to the Ingress resource.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "helm install nginx-ingress kubernetes/ingress-nginx",
              explanation: "Deploy the Ingress controller using Helm."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create an Ingress Resource",
          instruction: "Create an Ingress resource for the single service.",
          summary: "Create an Ingress resource.",
          whyNeeded: "The Ingress resource defines the routing rules for the Ingress controller.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f ingress.yaml",
              explanation: "Apply the Ingress resource configuration."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Verify the Ingress Resource",
          instruction: "Verify that the Ingress resource is working correctly.",
          summary: "Verify the Ingress resource.",
          whyNeeded: "To ensure that the Ingress resource is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get ingress",
              explanation: "Get the status of the Ingress resource."
            },
            {
              text: "curl http://<ingress-ip>",
              explanation: "Test the Ingress resource by accessing the service."
            }
          ]
        }
      ]
    },
    {
      projectId: "kni-04",
      environment: "kubernetes",
      description: "Configure Host-based Virtual Hosting using k8s-nginx-ingress.",
      objective: "Configure host-based virtual hosting using k8s-nginx-ingress.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install k8s-nginx-ingress on your Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform and install k8s-nginx-ingress.",
          summary: "Install k8s-nginx-ingress on your Kubernetes cluster.",
          whyNeeded: "k8s-nginx-ingress is required for host-based virtual hosting.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v0.46.0/deploy/static/mandatory.yaml",
              explanation: "Apply the mandatory configuration for k8s-nginx-ingress."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v0.46.0/deploy/static/provider/cloud.yaml",
              explanation: "Apply the cloud-specific configuration for k8s-nginx-ingress."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Deployment for your Application",
          instruction: "Create a deployment for your application using your preferred Kubernetes platform.",
          summary: "Create a deployment for your application.",
          whyNeeded: "A deployment is required to run your application.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create deployment my-app --image=my-app-image",
              explanation: "Create a deployment for your application using the specified image."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create an Ingress Resource for Host-based Virtual Hosting",
          instruction: "Create an ingress resource for host-based virtual hosting using your preferred Kubernetes platform.",
          summary: "Create an ingress resource for host-based virtual hosting.",
          whyNeeded: "An ingress resource is required for host-based virtual hosting.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v0.46.0/deploy/static/mandatory.yaml",
              explanation: "Apply the mandatory configuration for k8s-nginx-ingress."
            },
            {
              text: "kubectl apply -f ingress.yaml",
              explanation: "Apply the ingress resource configuration."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Host-based Virtual Hosting",
          instruction: "Verify host-based virtual hosting using your preferred Kubernetes platform.",
          summary: "Verify host-based virtual hosting.",
          whyNeeded: "Verify that host-based virtual hosting is working correctly.",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "my-lab-repo",
            url: "https://github.com/my-lab-repo",
            explanation: "Clone this to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get pods -n ingress-nginx",
              explanation: "Verify that the ingress-nginx pods are running."
            },
            {
              text: "kubectl get ingress",
              explanation: "Verify that the ingress resource is created."
            }
          ]
        }
      ]
    },
    {
      projectId: "kni-14",
      environment: "kubernetes",
      description: "Expose a gRPC Service Through an Ingress using k8s-nginx-ingress",
      objective: "Configure a k8s-nginx-ingress controller to expose a gRPC service",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster",
          instruction: "Choose your Kubernetes platform: kubeadm (default), AKS, or EKS",
          summary: "Create a Kubernetes cluster using your preferred method",
          whyNeeded: "To deploy and test the gRPC service",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "kni-14-cluster",
            url: "https://github.com/my-lab-repo/kni-14-cluster",
            explanation: "Clone this to run locally or push your work"
          },
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a kubeadm cluster with the specified pod network"
            },
            {
              text: "az aks create --resource-group myResourceGroup --name myAKSCluster --node-count 1",
              explanation: "Create an AKS cluster with the specified resource group and node count"
            },
            {
              text: "aws eks create-cluster --name myEKSCluster --role-arn arn:aws:iam::123456789012:role/eksServiceRole",
              explanation: "Create an EKS cluster with the specified name and role ARN"
            }
          ]
        },
        {
          id: "step-2",
          title: "Deploy the gRPC Service",
          instruction: "Deploy the gRPC service using a YAML manifest",
          summary: "Create a YAML manifest to deploy the gRPC service",
          whyNeeded: "To make the service available for ingress",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "kni-14-grpc-service",
            url: "https://github.com/my-lab-repo/kni-14-grpc-service",
            explanation: "Clone this to run locally or push your work"
          },
          commands: [
            {
              text: "kubectl create deployment grpc-service --image=myregistry/grpc-service:latest",
              explanation: "Create a deployment for the gRPC service using the specified image"
            },
            {
              text: "kubectl expose deployment grpc-service --type=LoadBalancer --port=50051",
              explanation: "Expose the gRPC service as a LoadBalancer with the specified port"
            }
          ]
        },
        {
          id: "step-3",
          title: "Create an Ingress Resource",
          instruction: "Create an Ingress resource using a YAML manifest",
          summary: "Create a YAML manifest to create an Ingress resource",
          whyNeeded: "To expose the gRPC service to the outside world",
          pillarConnection: "Security/Reliability/Cost",
          repository: {
            name: "kni-14-ingress",
            url: "https://github.com/my-lab-repo/kni-14-ingress",
            explanation: "Clone this to run locally or push your work"
          },
          commands: [
            {
              text: "kubectl create ingress grpc-ingress --rule='*.*.*.*/*:50051'",
              explanation: "Create an Ingress resource with the specified rule"
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Ingress Resource",
          instruction: "Verify the Ingress resource using the kubectl get command",
          summary: "Verify the Ingress resource is created and available",
          whyNeeded: "To ensure the Ingress resource is created correctly",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get ingress grpc-ingress",
              explanation: "Get the Ingress resource with the specified name"
            }
          ]
        }
      ]
    },
    {
      projectId: "kni-18",
      environment: "kubernetes",
      description: "This lab enables ModSecurity WAF on the Ingress Controller for improved security and reliability.",
      objective: "Configure ModSecurity WAF on the Ingress Controller to protect against common web attacks.",
      missionNumber: 1,
      totalMissions: 20,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install ModSecurity WAF on the Ingress Controller",
          instruction: "Choose your Kubernetes platform and install ModSecurity WAF on the Ingress Controller.",
          summary: "Install ModSecurity WAF on the Ingress Controller.",
          whyNeeded: "ModSecurity WAF provides an additional layer of security against common web attacks.",
          pillarConnection: "Security",
          repository: {
            name: "mod-security-waf",
            url: "https://github.com/my-lab-repo/mod-security-waf",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v0.46.0/deploy/static/mandatory.yaml",
              explanation: "Apply the Ingress Controller deployment."
            },
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/nginxinc/kubernetes-ingress/master/deployments/modsecurity/modsecurity-deployment.yaml",
              explanation: "Apply the ModSecurity WAF deployment."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure ModSecurity WAF Rules",
          instruction: "Choose your Kubernetes platform and configure ModSecurity WAF rules.",
          summary: "Configure ModSecurity WAF rules.",
          whyNeeded: "ModSecurity WAF rules provide specific security configurations.",
          pillarConnection: "Security",
          repository: {
            name: "mod-security-waf-rules",
            url: "https://github.com/my-lab-repo/mod-security-waf-rules",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl create configmap modsecurity-crs --from-file=crs/modsecurity_crs_10_setup.conf",
              explanation: "Create a ConfigMap for ModSecurity WAF rules."
            },
            {
              text: "kubectl create configmap modsecurity-crs --from-file=crs/modsecurity_crs_10_setup.conf --from-file=crs/modsecurity_crs_10_setup.conf",
              explanation: "Apply the ConfigMap to the Ingress Controller."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify ModSecurity WAF Configuration",
          instruction: "Verify the ModSecurity WAF configuration on your chosen Kubernetes platform.",
          summary: "Verify ModSecurity WAF configuration.",
          whyNeeded: "Verify the ModSecurity WAF configuration to ensure it's working correctly.",
          pillarConnection: "Security",
          repository: {
            name: "mod-security-waf-verification",
            url: "https://github.com/my-lab-repo/mod-security-waf-verification",
            explanation: "Clone this repository to run locally or push your work."
          },
          commands: [
            {
              text: "kubectl get configmap modsecurity-crs -o yaml",
              explanation: "Verify the ConfigMap for ModSecurity WAF rules."
            },
            {
              text: "kubectl get deployment modsecurity -o yaml",
              explanation: "Verify the ModSecurity WAF deployment."
            }
          ]
        }
      ]
    }
];
