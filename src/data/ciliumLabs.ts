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
    }
];
