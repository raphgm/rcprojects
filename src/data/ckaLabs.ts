import { LabContent } from '../types/content';

export const ckaLabs: LabContent[] = [
    {
      projectId: "cka-linux-server-setup",
      environment: "kubernetes",
      description: "This lab will guide you through setting up a Linux server for Kubernetes.",
      objective: "Configure a Linux server to run a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install the Required Packages",
          instruction: "Install the required packages for Kubernetes on your Linux server.",
          summary: "Install the necessary packages for Kubernetes.",
          whyNeeded: "To ensure the Kubernetes cluster is installed correctly.",
          pillarConnection: "Security",
          commands: [
            {
              text: "sudo apt update",
              explanation: "Update the package list to ensure you have the latest packages available."
            },
            {
              text: "sudo apt install -y apt-transport-https curl",
              explanation: "Install the necessary packages for HTTPS transport and curl."
            }
          ]
        },
        {
          id: "step-2",
          title: "Add the Kubernetes Repository",
          instruction: "Add the Kubernetes repository to your Linux server.",
          summary: "Add the Kubernetes repository.",
          whyNeeded: "To ensure you have the latest Kubernetes packages available.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "curl -s https://packages.cloud.google.com/apt/doc/apt-key.gpg | sudo apt-key add -",
              explanation: "Add the Kubernetes apt key to your system."
            },
            {
              text: "sudo apt-add-repository \"deb https://apt.kubernetes.io/ kubernetes-xenial main\"",
              explanation: "Add the Kubernetes repository to your system."
            }
          ]
        },
        {
          id: "step-3",
          title: "Install Kubernetes",
          instruction: "Install Kubernetes on your Linux server.",
          summary: "Install Kubernetes.",
          whyNeeded: "To ensure the Kubernetes cluster is installed correctly.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "sudo apt update",
              explanation: "Update the package list to ensure you have the latest packages available."
            },
            {
              text: "sudo apt install -y kubeadm",
              explanation: "Install the kubeadm package."
            }
          ]
        },
        {
          id: "step-4",
          title: "Initialize the Kubernetes Cluster",
          instruction: "Initialize the Kubernetes cluster on your Linux server.",
          summary: "Initialize the Kubernetes cluster.",
          whyNeeded: "To ensure the Kubernetes cluster is installed correctly.",
          pillarConnection: "Security",
          commands: [
            {
              text: "sudo kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize the Kubernetes cluster with the specified pod network CIDR."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Kubernetes Cluster",
          instruction: "Verify the Kubernetes cluster on your Linux server.",
          summary: "Verify the Kubernetes cluster.",
          whyNeeded: "To ensure the Kubernetes cluster is installed correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get nodes",
              explanation: "Verify the Kubernetes cluster by checking the nodes."
            }
          ]
        }
      ]
    },
    {
      projectId: "add-worker-node",
      environment: "kubernetes",
      description: "In this lab, you will learn how to add a worker node to an existing Kubernetes cluster.",
      objective: "Add a worker node to an existing Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Prepare the New Worker Node",
          instruction: "Prepare the new worker node by installing the required packages and configuring the network settings.",
          summary: "Prepare the new worker node for joining the existing cluster.",
          whyNeeded: "To ensure the new worker node can communicate with the existing cluster and participate in the cluster's workload.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize the new worker node with the kubeadm tool and specify the pod network CIDR range."
            },
            {
              text: "sudo kubectl get nodes",
              explanation: "Verify that the new worker node is listed as 'NotReady' and has a status of 'Initializing'."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Join the New Worker Node to the Existing Cluster",
          instruction: "Join the new worker node to the existing cluster using the kubeadm join command.",
          summary: "Join the new worker node to the existing cluster.",
          whyNeeded: "To enable the new worker node to participate in the cluster's workload and communicate with the existing cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo kubeadm join <existing-cluster-ip>:8443 --token <token-value>",
              explanation: "Join the new worker node to the existing cluster using the kubeadm join command and the provided token value."
            },
            {
              text: "sudo kubectl get nodes",
              explanation: "Verify that the new worker node is listed as 'Ready' and has a status of 'Ready'."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Verify the New Worker Node",
          instruction: "Verify that the new worker node is functioning correctly and participating in the cluster's workload.",
          summary: "Verify the new worker node.",
          whyNeeded: "To ensure the new worker node is functioning correctly and participating in the cluster's workload.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "sudo kubectl get nodes",
              explanation: "Verify that the new worker node is listed as 'Ready' and has a status of 'Ready'."
            },
            {
              text: "sudo kubectl get pods -o wide",
              explanation: "Verify that the new worker node is running the pods and participating in the cluster's workload."
            }
          ]
        }
      ]
    },
    {
      projectId: "upgrade-control-plane",
      environment: "kubernetes",
      description: "In this lab, you will learn how to upgrade a control plane with kubeadm.",
      objective: "Upgrade a control plane with kubeadm to a newer version.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Backup the Control Plane Configuration",
          instruction: "Backup the control plane configuration to prevent data loss during the upgrade process.",
          summary: "Backup the control plane configuration to prevent data loss.",
          whyNeeded: "To prevent data loss in case something goes wrong during the upgrade process.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubeadm config backup --config=/etc/kubernetes/admin.conf",
              explanation: "Backup the control plane configuration using kubeadm config backup command."
            }
          ]
        },
        {
          id: "step-2",
          title: "Upgrade the Control Plane Components",
          instruction: "Upgrade the control plane components to the desired version.",
          summary: "Upgrade the control plane components to the desired version.",
          whyNeeded: "To ensure the control plane is running with the latest security patches and features.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubeadm upgrade apply --force --force-join",
              explanation: "Upgrade the control plane components to the desired version using kubeadm upgrade apply command."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Upgrade",
          instruction: "Verify the upgrade was successful by checking the control plane components version.",
          summary: "Verify the upgrade was successful.",
          whyNeeded: "To ensure the control plane is running with the desired version.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get componentstatuses",
              explanation: "Verify the control plane components version using kubectl get componentstatuses command."
            }
          ]
        },
        {
          id: "step-4",
          title: "Restart the Control Plane Components",
          instruction: "Restart the control plane components to apply the changes.",
          summary: "Restart the control plane components.",
          whyNeeded: "To apply the changes made during the upgrade process.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubeadm init phase control-plane start",
              explanation: "Restart the control plane components using kubeadm init phase control-plane start command."
            }
          ]
        }
      ]
    },
    {
      projectId: "configure-high-availability-etcd",
      environment: "kubernetes",
      description: "Configure a high-availability etcd cluster for a Kubernetes environment.",
      objective: "Configure a high-availability etcd cluster to ensure etcd data persistence and availability.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Prepare the Environment",
          instruction: "Prepare the environment for a high-availability etcd cluster.",
          summary: "Prepare the environment by creating a Kubernetes cluster and deploying etcd.",
          whyNeeded: "A high-availability etcd cluster is required for a Kubernetes environment to ensure etcd data persistence and availability.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16",
              explanation: "Initialize a Kubernetes cluster using kubeadm and specify the pod network CIDR."
            },
            {
              text: "kubectl create deployment etcd --image=k8s.gcr.io/etcd:3.5.0-0",
              explanation: "Create a Kubernetes deployment for etcd using the official etcd image."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Configure etcd Cluster",
          instruction: "Configure the etcd cluster for high availability.",
          summary: "Configure the etcd cluster by creating a StatefulSet and specifying the etcd cluster size.",
          whyNeeded: "A high-availability etcd cluster requires multiple etcd members to ensure data persistence and availability.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl create statefulset etcd --replicas=3 --image=k8s.gcr.io/etcd:3.5.0-0",
              explanation: "Create a StatefulSet for etcd with 3 replicas and specify the etcd image."
            },
            {
              text: "kubectl patch statefulset etcd -p '[\spec\:{\template\:{\spec\:{\containers\:[{\name\:\"etcd\",\args\:[\"--name\",\"etcd-0\",\"--data-dir\",\"/var/lib/etcd/data.etcd-0\",\"--listen-peer-urls\",\"http://etcd-0:2380\",\"--listen-client-urls\",\"http://etcd-0:2379\"]}]}}}]\"}]'",
              explanation: "Patch the StatefulSet to configure the etcd cluster with the specified arguments."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Verify etcd Cluster",
          instruction: "Verify the etcd cluster for high availability.",
          summary: "Verify the etcd cluster by checking the etcd member list and cluster status.",
          whyNeeded: "Verifying the etcd cluster ensures that it is functioning correctly and providing high availability.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get pods -l app=etcd",
              explanation: "Get the pods for the etcd deployment and verify that they are running."
            },
            {
              text: "kubectl exec -it etcd-0 -- etcdctl member list",
              explanation: "Execute a command in the etcd-0 pod to list the etcd members and verify that they are part of the cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "backup-restore-etcd",
      environment: "kubernetes",
      description: "In this lab, you will learn how to backup and restore etcd snapshots in a Kubernetes cluster.",
      objective: "Backup and restore etcd snapshots in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster with etcd Backup",
          instruction: "Create a Kubernetes cluster with etcd enabled and configure etcd backup.",
          summary: "Create a Kubernetes cluster with etcd enabled and configure etcd backup.",
          whyNeeded: "To demonstrate how to backup and restore etcd snapshots in a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubeadm init --pod-network-cidr 10.244.0.0/16 --apiserver-advertise-address 192.168.1.100",
              explanation: "Initialize a Kubernetes cluster with etcd enabled and configure the pod network CIDR and API server advertise address."
            },
            {
              text: "kubectl get nodes",
              explanation: "Verify that the Kubernetes cluster is up and running."
            },
            {
              text: "kubectl get etcd -o jsonpath='{.items[0].metadata.name}'",
              explanation: "Get the name of the etcd pod."
            }
          ]
        },
        {
          id: "step-2",
          title: "Backup etcd Snapshots",
          instruction: "Backup etcd snapshots using the etcdctl command.",
          summary: "Backup etcd snapshots using the etcdctl command.",
          whyNeeded: "To demonstrate how to backup etcd snapshots in a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "ETCDCTL_API=3 etcdctl snapshot save /tmp/etcd-snapshot.db",
              explanation: "Backup etcd snapshots using the etcdctl command."
            },
            {
              text: "kubectl get etcd -o jsonpath='{.items[0].metadata.name}'",
              explanation: "Get the name of the etcd pod."
            }
          ]
        },
        {
          id: "step-3",
          title: "Restore etcd Snapshots",
          instruction: "Restore etcd snapshots using the etcdctl command.",
          summary: "Restore etcd snapshots using the etcdctl command.",
          whyNeeded: "To demonstrate how to restore etcd snapshots in a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "ETCDCTL_API=3 etcdctl snapshot restore /tmp/etcd-snapshot.db",
              explanation: "Restore etcd snapshots using the etcdctl command."
            },
            {
              text: "kubectl get etcd -o jsonpath='{.items[0].metadata.name}'",
              explanation: "Get the name of the etcd pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "configure-tls-certificates",
      environment: "kubernetes",
      description: "Configure TLS certificates for the API server in a Kubernetes cluster.",
      objective: "Configure TLS certificates for the API server to ensure secure communication between the API server and clients.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a TLS Private Key and Certificate",
          instruction: "Create a TLS private key and certificate for the API server using OpenSSL.",
          summary: "Generate a TLS private key and certificate for the API server.",
          whyNeeded: "TLS certificates are required for secure communication between the API server and clients.",
          pillarConnection: "Security",
          commands: [
            {
              text: "openssl req -x509 -newkey rsa:4096 -nodes -keyout tls.key -out tls.crt -days 365 -subj \"/C=US/ST=State/L=Locality/O=Organization/CN=api-server\"",
              explanation: "Generate a TLS private key and certificate using OpenSSL. The -x509 flag indicates that we want to generate a self-signed certificate, and the -newkey flag indicates that we want to generate a new private key. The -nodes flag indicates that we don't want to encrypt the private key. The -keyout flag specifies the output file for the private key, and the -out flag specifies the output file for the certificate. The -subj flag specifies the subject of the certificate."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Kubernetes Secret for the TLS Certificate",
          instruction: "Create a Kubernetes Secret to store the TLS certificate and private key.",
          summary: "Store the TLS certificate and private key in a Kubernetes Secret.",
          whyNeeded: "Kubernetes Secrets are used to store sensitive information, such as TLS certificates and private keys.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create secret tls tls-secret --key tls.key --cert tls.crt",
              explanation: "Create a Kubernetes Secret to store the TLS certificate and private key. The --key flag specifies the file containing the private key, and the --cert flag specifies the file containing the certificate."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure the API Server to Use the TLS Certificate",
          instruction: "Configure the API server to use the TLS certificate and private key.",
          summary: "Configure the API server to use the TLS certificate and private key.",
          whyNeeded: "The API server needs to be configured to use the TLS certificate and private key for secure communication.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl edit deployments.apps kubernetes-dashboard",
              explanation: "Edit the Kubernetes Dashboard deployment to configure the API server to use the TLS certificate and private key."
            },
            {
              text: "spec:\n  containers:\n  - name: kubernetes-dashboard\n    image: kubernetes-dashboard/kubernetes-dashboard:v2.0.1\n    args:\n    - --tls-cert=tls.crt\n    - --tls-key=tls.key",
              explanation: "Configure the API server to use the TLS certificate and private key by adding the --tls-cert and --tls-key flags to the container arguments."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the TLS Configuration",
          instruction: "Verify that the API server is using the TLS certificate and private key.",
          summary: "Verify that the API server is using the TLS certificate and private key for secure communication.",
          whyNeeded: "Verify that the API server is using the TLS certificate and private key to ensure secure communication.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get deployments kubernetes-dashboard -o yaml",
              explanation: "Get the YAML configuration of the Kubernetes Dashboard deployment to verify that the API server is using the TLS certificate and private key."
            }
          ]
        }
      ]
    },
    {
      projectId: "rotate-expired-certificates",
      environment: "kubernetes",
      description: "In this lab, you will learn how to rotate expired certificates with kubeadm.",
      objective: "Rotate expired certificates with kubeadm to maintain cluster security and reliability.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Verify Expired Certificates",
          instruction: "Verify if any certificates in the cluster have expired.",
          summary: "Check for expired certificates in the cluster.",
          whyNeeded: "Expired certificates can compromise cluster security and reliability.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get csr",
              explanation: "List all pending certificate signing requests (CSRs) in the cluster."
            },
            {
              text: "kubectl get certificates",
              explanation: "List all certificates in the cluster, including their expiration dates."
            }
          ]
        },
        {
          id: "step-2",
          title: "Check kubeadm Certificate Rotation",
          instruction: "Check if kubeadm is configured to rotate certificates automatically.",
          summary: "Verify kubeadm's certificate rotation configuration.",
          whyNeeded: "kubeadm's certificate rotation configuration is crucial for maintaining cluster security.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubeadm config view",
              explanation: "View the current kubeadm configuration, including certificate rotation settings."
            }
          ]
        },
        {
          id: "step-3",
          title: "Rotate Certificates with kubeadm",
          instruction: "Rotate certificates using kubeadm.",
          summary: "Use kubeadm to rotate expired certificates.",
          whyNeeded: "Rotating certificates with kubeadm ensures cluster security and reliability.",
          pillarConnection: "Security/Reliability",
          commands: [
            {
              text: "kubeadm init phase certificates rotate",
              explanation: "Rotate certificates using kubeadm's init phase."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Certificate Rotation",
          instruction: "Verify if the certificates have been rotated successfully.",
          summary: "Check if the certificates have been updated.",
          whyNeeded: "Verifying certificate rotation ensures cluster security and reliability.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get certificates",
              explanation: "List all certificates in the cluster, including their updated expiration dates."
            }
          ]
        }
      ]
    },
    {
      projectId: "configure-rbac",
      environment: "kubernetes",
      description: "Configure Role-Based Access Control (RBAC) in a Kubernetes cluster by creating roles and role bindings.",
      objective: "Create a role and a role binding to restrict user access to specific resources in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Role",
          instruction: "Create a new role that allows users to read pods in the default namespace.",
          summary: "Create a role with the necessary permissions.",
          whyNeeded: "To restrict user access to specific resources in the cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create role my-reader --verb=get --resource=pods",
              explanation: "Create a new role named 'my-reader' that allows users to get pods in the default namespace."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Role Binding",
          instruction: "Create a new role binding that assigns the 'my-reader' role to a user.",
          summary: "Assign the role to a user.",
          whyNeeded: "To grant users the necessary permissions to access resources in the cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create rolebinding my-reader-binding --role=my-reader --user=my-user",
              explanation: "Create a new role binding named 'my-reader-binding' that assigns the 'my-reader' role to the user 'my-user'."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Role Binding",
          instruction: "Verify that the role binding has been created successfully.",
          summary: "Check the role binding.",
          whyNeeded: "To ensure that the role binding has been created correctly.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get rolebinding my-reader-binding -o yaml",
              explanation: "Get the role binding 'my-reader-binding' in YAML format to verify its creation."
            }
          ]
        },
        {
          id: "step-4",
          title: "Delete the Role and Role Binding",
          instruction: "Delete the role and role binding to clean up resources.",
          summary: "Delete the role and role binding.",
          whyNeeded: "To clean up resources and avoid clutter in the cluster.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl delete role my-reader",
              explanation: "Delete the role 'my-reader'."
            },
            {
              text: "kubectl delete rolebinding my-reader-binding",
              explanation: "Delete the role binding 'my-reader-binding'."
            }
          ]
        }
      ]
    },
    {
      projectId: "create-service-account",
      environment: "kubernetes",
      description: "In this lab, you will learn how to create and bind a ServiceAccount with Role-Based Access Control (RBAC) in a Kubernetes cluster.",
      objective: "Create a ServiceAccount and bind it to a Role using RBAC in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a New Namespace",
          instruction: "Create a new namespace for your ServiceAccount.",
          summary: "Create a new namespace to isolate your ServiceAccount.",
          whyNeeded: "Namespaces provide a way to isolate resources and prevent conflicts between different applications.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create namespace my-namespace",
              explanation: "Create a new namespace named 'my-namespace' using the kubectl command."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Role",
          instruction: "Create a new Role that defines the permissions for your ServiceAccount.",
          summary: "Define the permissions for your ServiceAccount using a Role.",
          whyNeeded: "Roles provide a way to define permissions and access control for ServiceAccounts.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create role my-role --verb=get --resource=pods",
              explanation: "Create a new Role named 'my-role' that allows get access to pods using the kubectl command."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a RoleBinding",
          instruction: "Create a new RoleBinding that binds the Role to the ServiceAccount.",
          summary: "Bind the Role to the ServiceAccount using a RoleBinding.",
          whyNeeded: "RoleBindings provide a way to bind Roles to ServiceAccounts and grant permissions.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create rolebinding my-rolebinding --role=my-role --serviceaccount=my-namespace:my-serviceaccount",
              explanation: "Create a new RoleBinding named 'my-rolebinding' that binds the 'my-role' Role to the 'my-serviceaccount' ServiceAccount in the 'my-namespace' namespace using the kubectl command."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the ServiceAccount Permissions",
          instruction: "Verify that the ServiceAccount has the correct permissions using the Role.",
          summary: "Verify the permissions of the ServiceAccount using the Role.",
          whyNeeded: "Verify that the ServiceAccount has the correct permissions to ensure access control.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl auth can-i get pods --as=my-serviceaccount",
              explanation: "Verify that the 'my-serviceaccount' ServiceAccount has get access to pods using the kubectl command."
            }
          ]
        }
      ]
    },
    {
      projectId: "restrict-api-server-access",
      environment: "kubernetes",
      description: "In this lab, you will learn how to restrict API server access with audit policies in a Kubernetes cluster.",
      objective: "Restrict API server access with audit policies to ensure security and compliance in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Kubernetes Cluster with Audit Logging Enabled",
          instruction: "Create a Kubernetes cluster with audit logging enabled to collect logs of API server access.",
          summary: "Create a Kubernetes cluster with audit logging enabled.",
          whyNeeded: "Audit logging is necessary to track API server access and ensure security and compliance.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubeadm init --apiserver-admission-control=Initializers,NamespaceLifecycle,NodeRestriction,ServiceAccount,DefaultStorageClass --audit-log-path=/var/log/audit.log",
              explanation: "Initialize a Kubernetes cluster with audit logging enabled and specify the audit log path."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Role-Based Access Control (RBAC) Policy",
          instruction: "Create a RBAC policy to restrict API server access to specific users or groups.",
          summary: "Create a RBAC policy to restrict API server access.",
          whyNeeded: "RBAC policies are necessary to restrict API server access and ensure security and compliance.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create role myrole --verb=get --verb=list --resource=pods",
              explanation: "Create a RBAC role with the necessary permissions to access pods."
            },
            {
              text: "kubectl create rolebinding myrolebinding --role=myrole --user=myuser",
              explanation: "Bind the RBAC role to a specific user."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create an Audit Policy",
          instruction: "Create an audit policy to specify the audit logging configuration.",
          summary: "Create an audit policy to specify audit logging configuration.",
          whyNeeded: "Audit policies are necessary to specify the audit logging configuration and ensure security and compliance.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create auditpolicy myauditpolicy --level=Metadata --resource=pods",
              explanation: "Create an audit policy with the necessary configuration to log metadata of pods."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Audit Logs",
          instruction: "Verify the audit logs to ensure that the audit policy is working correctly.",
          summary: "Verify audit logs to ensure the audit policy is working correctly.",
          whyNeeded: "Verifying audit logs is necessary to ensure that the audit policy is working correctly and that security and compliance are maintained.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get auditlogs --namespace=mynamespace",
              explanation: "Get the audit logs for a specific namespace."
            }
          ]
        }
      ]
    },
    {
      projectId: "enable-node-authorizer",
      environment: "kubernetes",
      description: "In this lab, you will learn how to enable and configure the Node Authorizer in a Kubernetes cluster.",
      objective: "Enable and configure the Node Authorizer to enforce authorization policies in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Enable the Node Authorizer",
          instruction: "Enable the Node Authorizer in the Kubernetes cluster.",
          summary: "Enable the Node Authorizer to enforce authorization policies.",
          whyNeeded: "The Node Authorizer is required to enforce authorization policies in the cluster.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get nodes -o jsonpath='{.items[*].metadata.name}' | xargs -I {} kubectl patch node {} -p '{\spec\:{\authorization\:{\mode\:\"AlwaysAllow\"}}}'",
              explanation: "This command enables the Node Authorizer on each node in the cluster by setting the authorization mode to AlwaysAllow."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create a ClusterRole and ClusterRoleBinding",
          instruction: "Create a ClusterRole and ClusterRoleBinding to manage the Node Authorizer.",
          summary: "Create a ClusterRole and ClusterRoleBinding to manage the Node Authorizer.",
          whyNeeded: "A ClusterRole and ClusterRoleBinding are required to manage the Node Authorizer.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create clusterrole node-authorizer-role --verb=get --resource=nodes",
              explanation: "This command creates a ClusterRole named node-authorizer-role with the get verb on the nodes resource."
            },
            {
              text: "kubectl create clusterrolebinding node-authorizer-role-binding --clusterrole=node-authorizer-role --user=system:node:node-name",
              explanation: "This command creates a ClusterRoleBinding named node-authorizer-role-binding that binds the node-authorizer-role ClusterRole to the system:node:node-name user."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Configure the Node Authorizer",
          instruction: "Configure the Node Authorizer to enforce authorization policies.",
          summary: "Configure the Node Authorizer to enforce authorization policies.",
          whyNeeded: "The Node Authorizer must be configured to enforce authorization policies.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get nodes -o jsonpath='{.items[*].metadata.name}' | xargs -I {} kubectl patch node {} -p '{\spec\:{\authorization\:{\mode\:\"AlwaysDeny\"}}}'",
              explanation: "This command configures the Node Authorizer on each node in the cluster by setting the authorization mode to AlwaysDeny."
            }
          ]
        }
      ]
    },
    {
      projectId: "manage-kubeconfig",
      environment: "kubernetes",
      description: "This lab covers managing kubeconfig files and contexts in a Kubernetes cluster.",
      objective: "Manage kubeconfig files and contexts to switch between different clusters and users.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a New Kubeconfig File",
          instruction: "Create a new kubeconfig file using the 'kubectl config' command.",
          summary: "Create a new kubeconfig file to manage multiple clusters and users.",
          whyNeeded: "To manage multiple clusters and users, you need to create separate kubeconfig files.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl config view",
              explanation: "View the current kubeconfig settings to understand the default configuration."
            },
            {
              text: "kubectl config set-cluster <cluster-name> --server=<server-url> --insecure-skip-tls-verify=true",
              explanation: "Create a new cluster entry in the kubeconfig file with the specified server URL and insecure skip TLS verification flag."
            },
            {
              text: "kubectl config set-credentials <username> --token=<token>",
              explanation: "Create a new user entry in the kubeconfig file with the specified username and token."
            },
            {
              text: "kubectl config set-context <context-name> --cluster=<cluster-name> --user=<username>",
              explanation: "Create a new context entry in the kubeconfig file that links the cluster and user entries."
            },
            {
              text: "kubectl config use-context <context-name>",
              explanation: "Switch to the newly created context using the 'kubectl config use-context' command."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: List and Describe Kubeconfig Files",
          instruction: "List and describe the available kubeconfig files using the 'kubectl config' command.",
          summary: "List and describe the available kubeconfig files to understand the configuration.",
          whyNeeded: "To manage multiple clusters and users, you need to understand the available kubeconfig files.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl config list",
              explanation: "List the available kubeconfig files and their corresponding contexts."
            },
            {
              text: "kubectl config describe",
              explanation: "Describe the specified kubeconfig file to understand its configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Switch Between Kubeconfig Files",
          instruction: "Switch between different kubeconfig files using the 'kubectl config use-context' command.",
          summary: "Switch between different kubeconfig files to manage multiple clusters and users.",
          whyNeeded: "To manage multiple clusters and users, you need to switch between different kubeconfig files.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl config use-context <context-name>",
              explanation: "Switch to the specified context using the 'kubectl config use-context' command."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Delete Kubeconfig Files",
          instruction: "Delete a kubeconfig file using the 'kubectl config delete-cluster', 'kubectl config delete-credentials', and 'kubectl config delete-context' commands.",
          summary: "Delete a kubeconfig file to remove the corresponding cluster, user, and context entries.",
          whyNeeded: "To manage multiple clusters and users, you need to delete unnecessary kubeconfig files.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl config delete-cluster <cluster-name>",
              explanation: "Delete the specified cluster entry from the kubeconfig file."
            },
            {
              text: "kubectl config delete-credentials <username>",
              explanation: "Delete the specified user entry from the kubeconfig file."
            },
            {
              text: "kubectl config delete-context <context-name>",
              explanation: "Delete the specified context entry from the kubeconfig file."
            }
          ]
        }
      ]
    },
    {
      projectId: "inspect-control-plane-logs",
      environment: "kubernetes",
      description: "Inspect Control Plane Component Logs Lab: This lab focuses on inspecting control plane component logs in a Kubernetes cluster.",
      objective: "Inspect control plane component logs to troubleshoot and debug issues in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Enable Logging for Control Plane Components",
          instruction: "Enable logging for control plane components to collect logs for inspection.",
          summary: "Enable logging for control plane components.",
          whyNeeded: "To collect logs for inspection and troubleshooting.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get nodes -o jsonpath='{.items[*].metadata.name}' | xargs -I {} kubectl get pods -n kube-system -o jsonpath='{.items[*].metadata.name}' | grep etcd | xargs -I {} kubectl logs -f {} -n kube-system",
              explanation: "Get the names of the control plane nodes, then get the names of the etcd pods running on those nodes, and finally get the logs for those etcd pods."
            },
            {
              text: "kubectl get nodes -o jsonpath='{.items[*].metadata.name}' | xargs -I {} kubectl get pods -n kube-system -o jsonpath='{.items[*].metadata.name}' | grep controller-manager | xargs -I {} kubectl logs -f {} -n kube-system",
              explanation: "Get the names of the control plane nodes, then get the names of the controller-manager pods running on those nodes, and finally get the logs for those controller-manager pods."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Inspect Control Plane Component Logs",
          instruction: "Inspect the logs collected in Step 1 to identify any issues or errors.",
          summary: "Inspect control plane component logs.",
          whyNeeded: "To identify any issues or errors in the control plane components.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get pods -n kube-system -o jsonpath='{.items[*].metadata.name}' | grep etcd | xargs -I {} kubectl logs {} -n kube-system",
              explanation: "Get the names of the etcd pods running in the kube-system namespace, and then get the logs for those etcd pods."
            },
            {
              text: "kubectl get pods -n kube-system -o jsonpath='{.items[*].metadata.name}' | grep controller-manager | xargs -I {} kubectl logs {} -n kube-system",
              explanation: "Get the names of the controller-manager pods running in the kube-system namespace, and then get the logs for those controller-manager pods."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Analyze Control Plane Component Logs",
          instruction: "Analyze the logs collected in Step 2 to identify any patterns or anomalies.",
          summary: "Analyze control plane component logs.",
          whyNeeded: "To identify any patterns or anomalies in the control plane components.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get pods -n kube-system -o jsonpath='{.items[*].metadata.name}' | grep etcd | xargs -I {} kubectl logs {} -n kube-system | grep ERROR",
              explanation: "Get the names of the etcd pods running in the kube-system namespace, get the logs for those etcd pods, and then filter the logs to show only the ERROR messages."
            },
            {
              text: "kubectl get pods -n kube-system -o jsonpath='{.items[*].metadata.name}' | grep controller-manager | xargs -I {} kubectl logs {} -n kube-system | grep ERROR",
              explanation: "Get the names of the controller-manager pods running in the kube-system namespace, get the logs for those controller-manager pods, and then filter the logs to show only the ERROR messages."
            }
          ]
        }
      ]
    },
    {
      projectId: "understand-kube-scheduler",
      environment: "kubernetes",
      description: "This lab is designed to help you understand the decision flow of the Kubernetes scheduler.",
      objective: "By the end of this lab, you will be able to explain the decision flow of the Kubernetes scheduler and identify the factors that influence its decisions.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Understand the Kubernetes Scheduler",
          instruction: "Understand the basic components and functions of the Kubernetes scheduler.",
          summary: "The Kubernetes scheduler is responsible for assigning pods to nodes in a cluster.",
          whyNeeded: "Understanding the scheduler is crucial for optimizing cluster resource utilization and ensuring high availability.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get nodes",
              explanation: "List all nodes in the cluster to understand the available resources."
            },
            {
              text: "kubectl get pods",
              explanation: "List all pods in the cluster to understand the workload."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Identify the Scheduler's Decision Flow",
          instruction: "Identify the factors that influence the scheduler's decisions and understand the decision flow.",
          summary: "The scheduler's decision flow involves evaluating node affinity, anti-affinity, and taints.",
          whyNeeded: "Understanding the decision flow is crucial for optimizing pod placement and ensuring high availability.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get node <node-name> -o yaml",
              explanation: "View the node's configuration to understand its affinity and anti-affinity settings."
            },
            {
              text: "kubectl get pod <pod-name> -o yaml",
              explanation: "View the pod's configuration to understand its affinity and anti-affinity settings."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Evaluate Node Affinity and Anti-Affinity",
          instruction: "Evaluate the node affinity and anti-affinity settings to understand how they influence the scheduler's decisions.",
          summary: "Node affinity and anti-affinity settings can be used to restrict or require pod placement on specific nodes.",
          whyNeeded: "Understanding node affinity and anti-affinity is crucial for optimizing pod placement and ensuring high availability.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get node <node-name> -o yaml | grep affinity",
              explanation: "View the node's affinity settings to understand its requirements."
            },
            {
              text: "kubectl get pod <pod-name> -o yaml | grep affinity",
              explanation: "View the pod's affinity settings to understand its requirements."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Evaluate Taints and Toleration",
          instruction: "Evaluate the taints and toleration settings to understand how they influence the scheduler's decisions.",
          summary: "Taints and toleration settings can be used to restrict or require pod placement on specific nodes based on their conditions.",
          whyNeeded: "Understanding taints and toleration is crucial for optimizing pod placement and ensuring high availability.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get node <node-name> -o yaml | grep taints",
              explanation: "View the node's taints to understand its restrictions."
            },
            {
              text: "kubectl get pod <pod-name> -o yaml | grep toleration",
              explanation: "View the pod's toleration settings to understand its requirements."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Optimize Pod Placement",
          instruction: "Use the knowledge gained to optimize pod placement and ensure high availability.",
          summary: "By understanding the scheduler's decision flow and the factors that influence its decisions, you can optimize pod placement and ensure high availability.",
          whyNeeded: "Optimizing pod placement is crucial for ensuring high availability and efficient resource utilization.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get pods -o wide",
              explanation: "List all pods in the cluster to understand their placement."
            },
            {
              text: "kubectl describe pod <pod-name>",
              explanation: "View the pod's details to understand its placement and configuration."
            }
          ]
        }
      ]
    },
    {
      projectId: "configure-static-pods",
      environment: "kubernetes",
      description: "In this lab, you will learn how to configure static pods on a control plane node in a Kubernetes cluster.",
      objective: "Configure static pods on a control plane node in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Create a YAML File for the Static Pod",
          instruction: "Create a YAML file that defines the static pod configuration.",
          summary: "Create a YAML file for the static pod.",
          whyNeeded: "To define the configuration for the static pod.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get nodes -o yaml > nodes.yaml",
              explanation: "Get the node information and save it to a YAML file named nodes.yaml."
            },
            {
              text: "kubectl get pods -o yaml > pods.yaml",
              explanation: "Get the pod information and save it to a YAML file named pods.yaml."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Define the Static Pod Configuration",
          instruction: "Define the configuration for the static pod in the YAML file.",
          summary: "Define the static pod configuration.",
          whyNeeded: "To specify the configuration for the static pod.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "cat <<EOF > static-pod.yaml",
              explanation: "Create a new YAML file named static-pod.yaml and start defining the static pod configuration."
            },
            {
              text: "apiVersion: v1",
              explanation: "Specify the API version for the static pod configuration."
            },
            {
              text: "kind: Pod",
              explanation: "Specify the kind of resource for the static pod configuration."
            },
            {
              text: "metadata:",
              explanation: "Start defining the metadata for the static pod configuration."
            },
            {
              text: "  name: static-pod",
              explanation: "Specify the name of the static pod."
            },
            {
              text: "spec:",
              explanation: "Start defining the specification for the static pod configuration."
            },
            {
              text: "  containers:",
              explanation: "Start defining the containers for the static pod configuration."
            },
            {
              text: "  - name: static-pod-container",
              explanation: "Specify the name of the container."
            },
            {
              text: "    image: k8s.gcr.io/static-pod/container",
              explanation: "Specify the image for the container."
            },
            {
              text: "EOF",
              explanation: "End defining the static pod configuration."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create the Static Pod",
          instruction: "Create the static pod using the YAML file.",
          summary: "Create the static pod.",
          whyNeeded: "To create the static pod based on the configuration.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl create -f static-pod.yaml",
              explanation: "Create the static pod using the YAML file."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: Verify the Static Pod",
          instruction: "Verify that the static pod is created successfully.",
          summary: "Verify the static pod.",
          whyNeeded: "To ensure that the static pod is created correctly.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Get the list of pods, including the static pod."
            }
          ]
        }
      ]
    },
    {
      projectId: "manage-etcd",
      environment: "kubernetes",
      description: "This lab focuses on managing etcd using etcdctl, a command-line tool for interacting with etcd clusters.",
      objective: "To understand how to use etcdctl to manage etcd clusters, including creating, listing, and deleting keys.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Step 1: Install etcdctl",
          instruction: "Install etcdctl on your system to interact with etcd clusters.",
          summary: "Install etcdctl to manage etcd clusters.",
          whyNeeded: "etcdctl is required to manage etcd clusters.",
          pillarConnection: "Security",
          commands: [
            {
              text: "sudo apt-get update && sudo apt-get install etcd",
              explanation: "Update the package list and install etcdctl on Ubuntu-based systems."
            },
            {
              text: "sudo yum install etcd",
              explanation: "Update the package list and install etcdctl on RHEL-based systems."
            }
          ]
        },
        {
          id: "step-2",
          title: "Step 2: Create an etcd cluster",
          instruction: "Create a new etcd cluster using etcdctl.",
          summary: "Create a new etcd cluster.",
          whyNeeded: "An etcd cluster is required to store and retrieve data.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "etcdctl member add <node-name> --data-dir=<data-dir> --initial-advertise-peer-urls=<node-url>",
              explanation: "Add a new member to the etcd cluster."
            },
            {
              text: "etcdctl cluster-health",
              explanation: "Check the health of the etcd cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Step 3: Create a key in etcd",
          instruction: "Create a new key in the etcd cluster using etcdctl.",
          summary: "Create a new key in etcd.",
          whyNeeded: "Keys are used to store data in etcd.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "etcdctl put <key> <value>",
              explanation: "Create a new key-value pair in etcd."
            },
            {
              text: "etcdctl get <key>",
              explanation: "Retrieve the value associated with a key in etcd."
            }
          ]
        },
        {
          id: "step-4",
          title: "Step 4: List keys in etcd",
          instruction: "List all keys in the etcd cluster using etcdctl.",
          summary: "List all keys in etcd.",
          whyNeeded: "Listing keys is useful for debugging and troubleshooting.",
          pillarConnection: "Security",
          commands: [
            {
              text: "etcdctl ls",
              explanation: "List all keys in the etcd cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Step 5: Delete a key in etcd",
          instruction: "Delete a key from the etcd cluster using etcdctl.",
          summary: "Delete a key from etcd.",
          whyNeeded: "Deleting keys is useful for cleaning up data in etcd.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "etcdctl del <key>",
              explanation: "Delete a key-value pair from etcd."
            }
          ]
        }
      ]
    },
    {
      projectId: "set-up-multi-node-cluster",
      environment: "kubernetes",
      description: "In this lab, you will learn how to set up a multi-node cluster with kind locally.",
      objective: "Set up a multi-node cluster with kind locally and understand the configuration and deployment process.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install kind and kubectl",
          instruction: "Install kind and kubectl on your local machine.",
          summary: "Install kind and kubectl to set up a multi-node cluster.",
          whyNeeded: "kind and kubectl are required to create and manage Kubernetes clusters.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "curl -Lo ./kind https://kind.sigs.k8s.io/dl/v0.14.0/kind-linux-amd64 && chmod +x ./kind && sudo mv ./kind /usr/local/bin/kind",
              explanation: "Download and install kind on your local machine."
            },
            {
              text: "curl -Lo kubectl https://storage.googleapis.com/kubernetes-release/release/v1.24.0/bin/linux/amd64/kubectl && chmod +x ./kubectl && sudo mv ./kubectl /usr/local/bin/kubectl",
              explanation: "Download and install kubectl on your local machine."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a kind cluster",
          instruction: "Create a kind cluster with multiple nodes.",
          summary: "Create a kind cluster with multiple nodes to set up a multi-node cluster.",
          whyNeeded: "A kind cluster is required to deploy and manage Kubernetes applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kind create cluster --name multi-node-cluster --config kind-config.yaml",
              explanation: "Create a kind cluster with the name 'multi-node-cluster' using the configuration in kind-config.yaml."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure kind cluster",
          instruction: "Configure the kind cluster to have multiple nodes.",
          summary: "Configure the kind cluster to have multiple nodes to set up a multi-node cluster.",
          whyNeeded: "A kind cluster with multiple nodes is required to deploy and manage Kubernetes applications.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get nodes",
              explanation: "Verify that the kind cluster has multiple nodes."
            },
            {
              text: "kubectl config view",
              explanation: "Verify that the kind cluster configuration is correct."
            }
          ]
        },
        {
          id: "step-4",
          title: "Deploy a sample application",
          instruction: "Deploy a sample application to the kind cluster.",
          summary: "Deploy a sample application to the kind cluster to verify its functionality.",
          whyNeeded: "A sample application is required to verify the functionality of the kind cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/examples/master/guestbook/all-in-one/guestbook-all-in-one.yaml",
              explanation: "Deploy a sample application to the kind cluster."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the application",
          instruction: "Verify that the sample application is deployed correctly.",
          summary: "Verify that the sample application is deployed correctly to ensure the functionality of the kind cluster.",
          whyNeeded: "A sample application is required to verify the functionality of the kind cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get pods",
              explanation: "Verify that the sample application pods are running."
            },
            {
              text: "kubectl get svc",
              explanation: "Verify that the sample application services are running."
            }
          ]
        }
      ]
    },
    {
      projectId: "configure-pod-security-standards",
      environment: "kubernetes",
      description: "Configure PodSecurity Standards Cluster-wide lab for CKA.",
      objective: "Configure PodSecurity Standards cluster-wide to ensure secure pod creation and execution.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a PodSecurityPolicy (PSP)",
          instruction: "Create a PSP to define the security standards for pods.",
          summary: "Create a PSP to restrict pod creation based on security requirements.",
          whyNeeded: "To ensure that pods are created with the required security standards.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create -f psp.yaml",
              explanation: "Create a PSP from the psp.yaml file."
            },
            {
              text: "kubectl get psp",
              explanation: "Verify the PSP has been created."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a Role and RoleBinding",
          instruction: "Create a Role and RoleBinding to manage PSP access.",
          summary: "Create a Role and RoleBinding to restrict PSP access.",
          whyNeeded: "To manage access to PSPs and ensure that only authorized users can create pods.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create -f role.yaml",
              explanation: "Create a Role from the role.yaml file."
            },
            {
              text: "kubectl create -f rolebinding.yaml",
              explanation: "Create a RoleBinding from the rolebinding.yaml file."
            },
            {
              text: "kubectl get rolebindings",
              explanation: "Verify the RoleBinding has been created."
            }
          ]
        },
        {
          id: "step-3",
          title: "Create a Pod that uses the PSP",
          instruction: "Create a pod that uses the PSP to test its configuration.",
          summary: "Create a pod that uses the PSP to test its configuration.",
          whyNeeded: "To test the PSP configuration and ensure that the pod can be created successfully.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create -f pod.yaml",
              explanation: "Create a pod from the pod.yaml file."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the pod has been created successfully."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify PSP restrictions",
          instruction: "Verify that the PSP restrictions are enforced.",
          summary: "Verify that the PSP restrictions are enforced and the pod cannot be created without the required permissions.",
          whyNeeded: "To ensure that the PSP restrictions are enforced and the pod cannot be created without the required permissions.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create -f pod.yaml --as=normal-user",
              explanation: "Attempt to create the pod as a normal user without the required permissions."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify that the pod cannot be created without the required permissions."
            }
          ]
        }
      ]
    },
    {
      projectId: "apply-cis-kubernetes-benchmark",
      environment: "kubernetes",
      description: "In this lab, you will learn how to apply the CIS Kubernetes Benchmark using kube-bench.",
      objective: "Apply the CIS Kubernetes Benchmark to ensure your Kubernetes cluster meets the required security standards.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Install kube-bench on the Kubernetes Cluster",
          instruction: "Install kube-bench on the Kubernetes cluster to run the CIS Kubernetes Benchmark.",
          summary: "Install kube-bench on the cluster to run the benchmark.",
          whyNeeded: "kube-bench is required to run the CIS Kubernetes Benchmark.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create namespace kube-bench",
              explanation: "Create a namespace for kube-bench to run in."
            },
            {
              text: "kubectl create secret generic kube-bench-config --from-literal=apiServer=\"https://$KUBE_APISERVER\"",
              explanation: "Create a secret for kube-bench to use the Kubernetes API server."
            },
            {
              text: "kubectl run -n kube-bench --rm --image=nicolaka/netdata:latest --restart=Never -- kube-bench --config /etc/kube-bench/config.yaml",
              explanation: "Run kube-bench in the namespace and configure it to run the CIS Kubernetes Benchmark."
            }
          ]
        },
        {
          id: "step-2",
          title: "Run the CIS Kubernetes Benchmark",
          instruction: "Run the CIS Kubernetes Benchmark using kube-bench.",
          summary: "Run the benchmark to identify security vulnerabilities.",
          whyNeeded: "The CIS Kubernetes Benchmark is required to ensure the cluster meets security standards.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl exec -it -n kube-bench kube-bench -- /bin/bash",
              explanation: "Enter the kube-bench container to run commands."
            },
            {
              text: "kube-bench --config /etc/kube-bench/config.yaml",
              explanation: "Run the CIS Kubernetes Benchmark using the configured settings."
            }
          ]
        },
        {
          id: "step-3",
          title: "Analyze the Benchmark Results",
          instruction: "Analyze the results of the CIS Kubernetes Benchmark.",
          summary: "Analyze the results to identify security vulnerabilities.",
          whyNeeded: "The benchmark results are required to identify security vulnerabilities.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kube-bench --config /etc/kube-bench/config.yaml --report",
              explanation: "Run the benchmark and generate a report."
            },
            {
              text: "kubectl logs -f -n kube-bench kube-bench",
              explanation: "View the logs of the kube-bench container to see the benchmark results."
            }
          ]
        }
      ]
    },
    {
      projectId: "deploy-and-scale-deployment",
      environment: "kubernetes",
      description: "In this lab, you will learn how to deploy and scale a deployment in a Kubernetes cluster.",
      objective: "Deploy and scale a deployment in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment YAML File",
          instruction: "Create a YAML file that defines a deployment.",
          summary: "Create a YAML file that defines a deployment.",
          whyNeeded: "To define the deployment configuration.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=nginx:latest",
              explanation: "Create a deployment named 'my-deployment' with the 'nginx:latest' image."
            }
          ]
        },
        {
          id: "step-2",
          title: "Apply the Deployment YAML File",
          instruction: "Apply the deployment YAML file to the cluster.",
          summary: "Apply the deployment YAML file to the cluster.",
          whyNeeded: "To create the deployment in the cluster.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment configuration from the YAML file to the cluster."
            }
          ]
        },
        {
          id: "step-3",
          title: "Verify the Deployment",
          instruction: "Verify that the deployment is created successfully.",
          summary: "Verify that the deployment is created successfully.",
          whyNeeded: "To ensure the deployment is created correctly.",
          pillarConnection: "Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get a list of all deployments in the cluster."
            },
            {
              text: "kubectl get pods",
              explanation: "Get a list of all pods in the cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Scale the Deployment",
          instruction: "Scale the deployment to a specific number of replicas.",
          summary: "Scale the deployment to a specific number of replicas.",
          whyNeeded: "To increase or decrease the number of replicas in the deployment.",
          pillarConnection: "Security",
          commands: [
            {
              text: "kubectl scale deployment my-deployment --replicas=3",
              explanation: "Scale the 'my-deployment' deployment to 3 replicas."
            }
          ]
        },
        {
          id: "step-5",
          title: "Verify the Scaled Deployment",
          instruction: "Verify that the deployment is scaled successfully.",
          summary: "Verify that the deployment is scaled successfully.",
          whyNeeded: "To ensure the deployment is scaled correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get a list of all deployments in the cluster."
            },
            {
              text: "kubectl get pods",
              explanation: "Get a list of all pods in the cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "roll-out-and-roll-back-deployment",
      environment: "kubernetes",
      description: "In this lab, you will learn how to roll out and roll back a deployment in a Kubernetes cluster.",
      objective: "You will be able to roll out and roll back a deployment in a Kubernetes cluster.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment",
          instruction: "Create a deployment with a replica set of 3 and an image of nginx:latest.",
          summary: "Create a deployment with a replica set of 3 and an image of nginx:latest.",
          whyNeeded: "To understand how to create a deployment in a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl create deployment nginx --image=nginx:latest",
              explanation: "Create a deployment with a replica set of 3 and an image of nginx:latest."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment has been created."
            }
          ]
        },
        {
          id: "step-2",
          title: "Roll Out the Deployment",
          instruction: "Roll out the deployment with a new image of nginx:1.19.1.",
          summary: "Roll out the deployment with a new image of nginx:1.19.1.",
          whyNeeded: "To understand how to roll out a deployment in a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl set image deployment/nginx nginx=nginx:1.19.1",
              explanation: "Roll out the deployment with a new image of nginx:1.19.1."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment has been rolled out."
            }
          ]
        },
        {
          id: "step-3",
          title: "Roll Back the Deployment",
          instruction: "Roll back the deployment to the previous version of nginx:latest.",
          summary: "Roll back the deployment to the previous version of nginx:latest.",
          whyNeeded: "To understand how to roll back a deployment in a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl rollout undo deployment/nginx",
              explanation: "Roll back the deployment to the previous version of nginx:latest."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment has been rolled back."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the Roll Back",
          instruction: "Verify that the roll back was successful by checking the deployment's status and the pods' status.",
          summary: "Verify that the roll back was successful by checking the deployment's status and the pods' status.",
          whyNeeded: "To understand how to verify the roll back of a deployment in a Kubernetes cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment's status."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify the pods' status."
            }
          ]
        }
      ]
    },
    {
      projectId: "configure-liveness-readiness-probes",
      environment: "kubernetes",
      description: "Configure Liveness, Readiness & Startup Probes Lab",
      objective: "Configure Liveness, Readiness & Startup Probes for a Kubernetes Deployment",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a Deployment with Liveness Probe",
          instruction: "Create a Deployment with a Liveness Probe to ensure the container is running and responding to requests.",
          summary: "Configure a Liveness Probe for a Deployment",
          whyNeeded: "Liveness Probes ensure that containers are running and responding to requests, preventing the container from running indefinitely.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl create deployment liveness-probe --image=nginx:latest",
              explanation: "Create a Deployment named 'liveness-probe' using the 'nginx:latest' image."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the Deployment has been created."
            }
          ]
        },
        {
          id: "step-2",
          title: "Configure a Readiness Probe",
          instruction: "Configure a Readiness Probe to ensure the container is ready to receive requests.",
          summary: "Configure a Readiness Probe for a Deployment",
          whyNeeded: "Readiness Probes ensure that containers are ready to receive requests, preventing the container from being scheduled until it is ready.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl set resources deployment liveness-probe --readinessProbe=command=/bin/echo,initialDelay=5s,periodSeconds=10",
              explanation: "Configure a Readiness Probe for the 'liveness-probe' Deployment."
            },
            {
              text: "kubectl get deployment liveness-probe -o yaml",
              explanation: "Verify the Readiness Probe has been configured."
            }
          ]
        },
        {
          id: "step-3",
          title: "Configure a Startup Probe",
          instruction: "Configure a Startup Probe to ensure the container starts up correctly.",
          summary: "Configure a Startup Probe for a Deployment",
          whyNeeded: "Startup Probes ensure that containers start up correctly, preventing the container from being scheduled until it is started.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl set resources deployment liveness-probe --startupProbe=command=/bin/echo,initialDelay=5s,periodSeconds=10",
              explanation: "Configure a Startup Probe for the 'liveness-probe' Deployment."
            },
            {
              text: "kubectl get deployment liveness-probe -o yaml",
              explanation: "Verify the Startup Probe has been configured."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify Probe Configuration",
          instruction: "Verify that the Liveness, Readiness, and Startup Probes are configured correctly.",
          summary: "Verify Probe Configuration",
          whyNeeded: "Verify that the Probes are configured correctly to ensure the container is running, ready, and started up correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get deployment liveness-probe -o yaml",
              explanation: "Verify the Probe configuration for the 'liveness-probe' Deployment."
            }
          ]
        }
      ]
    },
    {
      projectId: "create-daemonset",
      environment: "kubernetes",
      description: "Create a DaemonSet for Node Monitoring Agent to ensure all nodes in the cluster are monitored and their health is tracked.",
      objective: "Create a DaemonSet for Node Monitoring Agent to ensure all nodes in the cluster are monitored and their health is tracked.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a YAML file for the DaemonSet",
          instruction: "Create a YAML file named node-monitoring-agent-daemonset.yaml with the following content.",
          summary: "Create a YAML file for the DaemonSet.",
          whyNeeded: "We need to define the DaemonSet configuration in a YAML file to deploy the Node Monitoring Agent on all nodes in the cluster.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat > node-monitoring-agent-daemonset.yaml <<EOF",
              explanation: "Create a new file named node-monitoring-agent-daemonset.yaml and start writing its content."
            },
            {
              text: "apiVersion: apps/v1\nkind: DaemonSet\nmetadata:\n  name: node-monitoring-agent-daemonset\nspec:\n  selector:\n    matchLabels:\n      name: node-monitoring-agent-daemonset\n  template:\n    metadata:\n      labels:\n        name: node-monitoring-agent-daemonset\n    spec:\n      containers:\n      - name: node-monitoring-agent\n        image: prom/node-exporter:v1.3.1\n        volumeMounts:\n        - name: node-monitoring-agent-config\n          mountPath: /etc/prometheus/node.d/\n  volumes:\n  - name: node-monitoring-agent-config\n    configMap:\n      name: node-monitoring-agent-config",
              explanation: "Write the DaemonSet configuration in the YAML file. This configuration defines a DaemonSet named node-monitoring-agent-daemonset that runs the prom/node-exporter:v1.3.1 image on all nodes in the cluster."
            },
            {
              text: "EOF",
              explanation: "End of file marker to indicate the end of the YAML content."
            }
          ]
        },
        {
          id: "step-2",
          title: "Create a ConfigMap for the Node Monitoring Agent",
          instruction: "Create a ConfigMap named node-monitoring-agent-config with the following content.",
          summary: "Create a ConfigMap for the Node Monitoring Agent.",
          whyNeeded: "We need to define the configuration for the Node Monitoring Agent in a ConfigMap to make it available to the DaemonSet.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "cat > node-monitoring-agent-config.yaml <<EOF",
              explanation: "Create a new file named node-monitoring-agent-config.yaml and start writing its content."
            },
            {
              text: "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: node-monitoring-agent-config\ndata:\n  node.d.conf: |-\n    node_exporter:\n      scrape_interval: 10s\n      scrape_timeout: 5s",
              explanation: "Write the ConfigMap configuration in the YAML file. This configuration defines a ConfigMap named node-monitoring-agent-config with a single key-value pair named node.d.conf that contains the configuration for the Node Monitoring Agent."
            },
            {
              text: "EOF",
              explanation: "End of file marker to indicate the end of the YAML content."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the DaemonSet and ConfigMap",
          instruction: "Apply the DaemonSet and ConfigMap configurations to the Kubernetes cluster using the kubectl apply command.",
          summary: "Apply the DaemonSet and ConfigMap configurations.",
          whyNeeded: "We need to apply the DaemonSet and ConfigMap configurations to the Kubernetes cluster to deploy the Node Monitoring Agent on all nodes.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl apply -f node-monitoring-agent-daemonset.yaml",
              explanation: "Apply the DaemonSet configuration to the Kubernetes cluster."
            },
            {
              text: "kubectl apply -f node-monitoring-agent-config.yaml",
              explanation: "Apply the ConfigMap configuration to the Kubernetes cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the DaemonSet and ConfigMap",
          instruction: "Verify that the DaemonSet and ConfigMap have been successfully applied to the Kubernetes cluster.",
          summary: "Verify the DaemonSet and ConfigMap.",
          whyNeeded: "We need to verify that the DaemonSet and ConfigMap have been successfully applied to the Kubernetes cluster to ensure that the Node Monitoring Agent is running on all nodes.",
          pillarConnection: "Security/Reliability/Cost",
          commands: [
            {
              text: "kubectl get daemonset node-monitoring-agent-daemonset",
              explanation: "Verify that the DaemonSet has been successfully applied to the Kubernetes cluster."
            },
            {
              text: "kubectl get configmap node-monitoring-agent-config",
              explanation: "Verify that the ConfigMap has been successfully applied to the Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      projectId: "create-statefulset",
      environment: "kubernetes",
      description: "Create a StatefulSet with Ordered Pod Identity to manage stateful applications in Kubernetes.",
      objective: "Design and deploy a StatefulSet with Ordered Pod Identity to ensure data consistency and reliability in stateful applications.",
      missionNumber: 1,
      totalMissions: 24,
      xpReward: 250,
      steps: [
        {
          id: "step-1",
          title: "Create a YAML File for the StatefulSet",
          instruction: "Create a YAML file to define the StatefulSet with Ordered Pod Identity.",
          summary: "Define the StatefulSet configuration in a YAML file.",
          whyNeeded: "To specify the desired state of the application and ensure data consistency.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl create namespace statefulset-ns",
              explanation: "Create a namespace for the StatefulSet to isolate it from other resources."
            },
            {
              text: "cat > statefulset.yaml",
              explanation: "Create a new file to define the StatefulSet configuration."
            },
            {
              text: "echo \"apiVersion: apps/v1\\nkind: StatefulSet\\nmetadata:\\n  name: web\\n  namespace: statefulset-ns\\nspec:\\n  serviceName: \" >> statefulset.yaml",
              explanation: "Define the StatefulSet configuration in the YAML file."
            }
          ]
        },
        {
          id: "step-2",
          title: "Define the StatefulSet Configuration",
          instruction: "Define the StatefulSet configuration, including the pod template, service name, and ordered pod identity.",
          summary: "Complete the StatefulSet configuration in the YAML file.",
          whyNeeded: "To ensure data consistency and reliability in stateful applications.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "echo \"  replicas: 3\\n  selector:\\n    matchLabels:\\n      app: web\\n  template:\\n    metadata:\\n      labels:\\n        app: web\\n    spec:\\n      containers:\\n      - name: nginx\\n        image: nginx:latest\\n        ports:\\n        - containerPort: 80\\n  serviceName: web\\n  podManagementPolicy: OrderedReady\\n\" >> statefulset.yaml",
              explanation: "Complete the StatefulSet configuration in the YAML file."
            }
          ]
        },
        {
          id: "step-3",
          title: "Apply the StatefulSet Configuration",
          instruction: "Apply the StatefulSet configuration to the Kubernetes cluster.",
          summary: "Deploy the StatefulSet to the cluster.",
          whyNeeded: "To create the StatefulSet and its associated resources.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl apply -f statefulset.yaml",
              explanation: "Apply the StatefulSet configuration to the cluster."
            }
          ]
        },
        {
          id: "step-4",
          title: "Verify the StatefulSet Deployment",
          instruction: "Verify that the StatefulSet has been deployed successfully.",
          summary: "Check the StatefulSet status and pod deployment.",
          whyNeeded: "To ensure that the StatefulSet has been created correctly.",
          pillarConnection: "Reliability",
          commands: [
            {
              text: "kubectl get statefulsets -n statefulset-ns",
              explanation: "Check the StatefulSet status."
            },
            {
              text: "kubectl get pods -n statefulset-ns",
              explanation: "Check the pod deployment."
            }
          ]
        }
      ]
    }
];
