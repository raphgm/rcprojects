import { CourseContent } from '../types/content';
import { generateFallbackLessons } from './lessonGenerator';

export const courseContents: CourseContent[] = [
  {
    courseId: 'linux-basics',
    lessons: [
      {
        id: 'linux-intro',
        title: 'Linux for DevOps Engineers',
        content: `
# Linux: The Foundation of the Cloud
For a DevOps engineer, Linux is not just an OS; it is the substrate upon which all modern infrastructure is built. Whether it is a container, a virtual machine, or a serverless function, understanding the Linux kernel and userland is non-negotiable.

## Why Linux for DevOps?
- **Cloud Dominance**: Over 90% of the world's cloud infrastructure runs on Linux.
- **Containerization**: Technologies like Docker and Kubernetes are built on Linux-native primitives (cgroups, namespaces).
- **Automation Sovereignty**: The Linux shell is the ultimate interface for high-fidelity automation and scripting.

## The DevOps Toolkit
The terminal is your primary workspace. Mastering the command line allows you to orchestrate complex deployments with precision.
        `,
        task: 'Identify your current engineering context by running `whoami` and `uname -a`.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Engineering Context Initialized. Verify your identity and kernel version.',
          availableCommands: ['ls', 'pwd', 'whoami', 'uname -a', 'date', 'clear']
        },
        commands: [
          { text: 'whoami', explanation: 'Displays the current user context.' },
          { text: 'uname -a', explanation: 'Provides detailed information about the system kernel and architecture.' },
          { text: 'pwd', explanation: 'Confirms your current working directory in the hierarchy.' }
        ]
      },
      {
        id: 'package-management',
        title: 'Automated Package Management',
        content: `
# Orchestrating Software Lifecycles
In a DevOps workflow, manual installations are a failure. Package managers provide the declarative foundation for automated builds and immutable infrastructure.

## Idempotency in Management
Using package managers like \`apt\`, \`yum\`, or \`apk\` allows you to define the desired state of a system. When integrated into CI/CD pipelines, these tools ensure that every environment is configured identically.

## The DevOps Choice
- **Ubuntu/Debian (apt)**: The standard for most CI/CD runners and application servers.
- **Alpine (apk)**: The lightweight choice for minimized container images, reducing attack surface and build times.
        `,
        task: 'Sync your local package metadata by executing `sudo apt update` or your flavor\'s equivalent.',
        flavorContent: {
          ubuntu: {
            content: `
# APT: The Debian Standard
Most production-grade DevOps pipelines use Ubuntu-based runners. Understanding APT is essential for managing these nodes.
            `,
            task: 'Run `sudo apt update` to refresh the package cache.'
          },
          centos: {
            content: `
# YUM/DNF: Enterprise Management
YUM and DNF are the backbone of RHEL-based systems, commonly used in high-compliance financial and government cloud environments.
            `,
            task: 'Run `sudo yum check-update` to verify system state.'
          },
          alpine: {
            content: `
# APK: Container Optimized
Alpine Linux is the "gold standard" for thin container images. Mastery of APK is critical for minimizing image bloat.
            `,
            task: 'Run `apk update` to refresh the lightweight repository index.'
          }
        },
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Package Manager Initialized. Execute the sync command to begin.',
          availableCommands: ['apt', 'yum', 'dnf', 'apk', 'clear']
        },
        commands: [
          { text: 'sudo apt update', explanation: 'Synchronizes local metadata with remote repositories.' },
          { text: 'sudo apt list --upgradable', explanation: 'Identifies packages requiring maintenance updates.' },
          { text: 'sudo apt install -y curl', explanation: 'Installs the curl utility to facilitate network troubleshooting.' }
        ]
      },
      {
        id: 'file-system',
        title: 'Cloud-Native File Hierarchy',
        content: `
# Navigating the Infrastructure Substrate
Understanding where critical system configurations and logs reside is vital for debugging distributed systems and hardening cloud nodes.

## Critical DevOps Paths
- **/etc**: The "Configuration Layer". This is where your Ansible or Chef scripts will inject system state.
- **/var/log**: The "Observability Layer". Centralized logging agents pull data from here.
- **/proc & /sys**: The "Kernel Interface". Real-time resource monitoring tools like \`top\` or \`Prometheus\` scrape data from these virtual file systems.
        `,
        task: 'Inspect the configuration directory using `cd /etc` and observe the system hierarchy.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Hierarchy Exploration Mode Active. Navigate to the configuration root.',
          availableCommands: ['ls', 'pwd', 'cd', 'mkdir', 'touch', 'clear']
        },
        commands: [
          { text: 'cd /etc', explanation: 'Navigate to the global configuration directory.' },
          { text: 'ls -la', explanation: 'Audit all files, including hidden dotfiles and permissions.' },
          { text: 'cd ~', explanation: 'Return to the home context.' }
        ]
      },
      ...generateFallbackLessons('linux-basics', 'Linux Basics', 98)
    ]
  },
  {
    courseId: 'devops-intro',
    lessons: [
      {
        id: 'devops-engineering-foundations',
        title: 'Modern DevOps Engineering',
        content: `
# Beyond the Buzzword: DevOps Engineering
Modern DevOps is not just "Dev + Ops"; it is the engineering discipline of building, deploying, and operating distributed systems at scale using high-fidelity automation and data-driven feedback loops.

## The Evolution of Delivery
- **Monolithic Silos**: Manual handoffs, snowflake servers, and infrequent, risky deployments.
- **Continuous Delivery**: Automated CI/CD pipelines that treat infrastructure as code (IaC) and deployments as repeatable events.
- **Site Reliability Engineering (SRE)**: Using software engineering practices to solve operational problems, balancing feature velocity with strict availability SLOs.

## Core Engineering Pillars
1. **Infrastructure as Code (IaC)**: Eliminating configuration drift by defining your entire environment in version-controlled manifests.
2. **GitOps & Reconciliation**: Using Git as the single source of truth and automated agents (like ArgoCD) to reconcile the live state with the desired state.
3. **Automated Governance**: Shifting security and compliance "left" by integrating policy engines directly into the delivery pipeline.
4. **Observability & SLIs**: Moving beyond "up/down" monitoring to deep introspection of system health using metrics, logs, and traces.
        `,
        task: 'Initialize your DevOps engineering workspace by verifying the presence of core toolchains (Terraform, Kubectl, and ArgoCD).',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Engineering Workspace Initialized. [Operation 1: Environment Verification]',
          availableCommands: ['terraform --version', 'kubectl version --client', 'argocd version --client', 'ls', 'clear']
        },
        commands: [
          { text: 'terraform --version', explanation: 'Verifies the Infrastructure as Code engine is ready for provisioning.' },
          { text: 'kubectl version --client', explanation: 'Ensures the Kubernetes control plane communicator is active.' },
          { text: 'argocd version --client', explanation: 'Validates the GitOps synchronization utility.' }
        ]
      },
      ...generateFallbackLessons('devops-intro', 'DevOps Engineering', 316)
    ]
  },
  {
    courseId: 'cicd-pipelines',
    lessons: [
      {
        id: 'cicd-foundations',
        title: 'High-Fidelity CI/CD Architectures',
        content: `
# The Pulse of Modern Engineering
A CI/CD pipeline is the central nervous system of any high-velocity engineering team. It transforms manual, error-prone releases into a predictable, automated, and auditable stream of value.

## The "Shift Left" Philosophy
- **Continuous Integration (CI)**: Automatically building and testing code on every commit to identify regressions before they reach the main branch.
- **Continuous Delivery (CD)**: Ensuring that the code is always in a deployable state, with automated staging environments that mirror production.
- **Automated Quality Gates**: Using static analysis (Sonarqube), security scanning (Trivy), and unit tests as mandatory blockers for low-quality code.

## Production-Grade Components
1. **Source Control (Git)**: The trigger for all automated workflows.
2. **Build Stage**: Compiling binaries or building container images in isolated, ephemeral environments.
3. **Verification Stage**: Running the test suite (Unit, Integration, E2E).
4. **Promotion Stage**: Moving artifacts through environments (Dev -> Staging -> Prod) based on automated approval criteria.
        `,
        task: 'Initialize a new CI/CD pipeline configuration by verifying the presence of the Jenkins and GitLab-CI runners.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Pipeline Runner Context Initialized. [Operation 1: Runner Verification]',
          availableCommands: ['jenkins-cli --version', 'git status', 'ls', 'clear']
        },
        commands: [
          { text: 'jenkins-cli --version', explanation: 'Verifies the primary automation controller is reachable.' },
          { text: 'git status', explanation: 'Checks the state of the local repository before triggering a build.' },
          { text: 'ls -R', explanation: 'Inspects the directory structure for pipeline manifest files (Jenkinsfile, .gitlab-ci.yml).' }
        ]
      },
      ...generateFallbackLessons('cicd-pipelines', 'CI/CD Engineering', 29)
    ]
  },
  {
    courseId: 'linux-admin',
    lessons: [
      {
        id: 'sre-user-governance',
        title: 'SRE: Identity & Access Governance',
        content: `
# Managing Human and Machine Identities
In a production-grade DevOps environment, user management is about more than just adding accounts; it is about enforcing the **Principle of Least Privilege (PoLP)** and managing service account lifecycles.

## Identity Primitives
- **Users**: Human operators with specific administrative scopes.
- **Groups**: Role-based access control (RBAC) containers that simplify permission management across large fleets.
- **Service Accounts**: Non-human identities used by CI/CD runners, monitoring agents, and application processes.

## Auditing and Compliance
Every engineering environment must be auditable. Understanding who has access and what they can do is a core requirement for SOC2 and ISO 27001 compliance.
        `,
        task: 'Audit the system identity database by inspecting `/etc/passwd` and identifying non-human service accounts.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Governance Audit Mode. Review system identities.',
          availableCommands: ['useradd', 'ls', 'cat /etc/passwd', 'groups', 'clear']
        },
        commands: [
          { text: 'cat /etc/passwd', explanation: 'Streams the primary identity database to verify active user shells and UIDs.' },
          { text: 'groups', explanation: 'Displays the current user\'s group memberships to verify RBAC alignment.' },
          { text: 'lastlog', explanation: 'Identifies the most recent login events for all system accounts.' }
        ]
      },
      {
        id: 'immutable-permissions',
        title: 'Immutable Resource Permissions',
        content: `
# Security Hardening: Chown & Chmod
Infrastructure as Code ensures that permissions are set correctly during provisioning. However, a DevOps engineer must be able to audit and troubleshoot these settings in real-time.

## The DevOps Security Model
- **Ownership (chown)**: Ensuring that application processes do not run as \`root\`.
- **Permissions (chmod)**: Restricting access to sensitive configuration files and SSH keys.

## Best Practices
- **Never 777**: Avoid broad permissions that allow any user to modify critical binaries or secrets.
- **Sticky Bits**: Use advanced permissions to prevent accidental deletion in shared directories like \`/tmp\`.
        `,
        task: 'Verify the security posture of a deployment manifest by checking its permissions and adjusting ownership.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Security Hardening Sandbox. Audit and restrict file access.',
          availableCommands: ['ls -l', 'chmod', 'chown', 'touch', 'clear']
        },
        commands: [
          { text: 'ls -l', explanation: 'Lists files with detailed metadata, including permission bits and ownership.' },
          { text: 'chmod 600 config.yaml', explanation: 'Restricts a file to be readable and writable only by the owner.' },
          { text: 'chown www-data:www-data index.html', explanation: 'Assigns file ownership to the web service account.' }
        ]
      },
      ...generateFallbackLessons('linux-admin', 'Advanced Administration', 98)
    ]
  },
  {
    courseId: 'iac-terraform',
    lessons: [
      {
        id: 'terraform-foundations',
        title: 'Declarative Infrastructure Engineering',
        content: `
# The IaC Paradigm Shift
Infrastructure as Code (IaC) is the practice of managing and provisioning computing infrastructure through machine-readable definition files, rather than physical hardware configuration or interactive configuration tools.

## Why Terraform?
- **Declarative State**: You define the *desired state* of your infrastructure, and Terraform handles the complex orchestration required to reach that state.
- **Immutable Infrastructure**: Instead of updating existing resources (and risking configuration drift), Terraform favors replacing resources to ensure a clean, predictable environment.
- **Provider Agnostic**: Orchestrate resources across AWS, Azure, GCP, Kubernetes, and SaaS providers like Cloudflare or Okta using a single, unified syntax (HCL).

## Core Engineering Pillars
1. **Providers**: The translation layer between HCL and the target cloud API.
2. **Resource Graph**: Terraform builds a dependency map to ensure resources are created in the correct order.
3. **State Sovereignty**: The \`terraform.tfstate\` file is the single source of truth that maps your configuration to real-world resources.
4. **Plan & Apply**: A strict two-phase execution model that provides a "speculative run" to audit changes before they are committed.
        `,
        task: 'Initialize your Terraform workspace and inspect the provider ecosystem by running `terraform init`.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Terraform CLI Initialized. [Operation 1: Provider Provisioning]',
          availableCommands: ['terraform init', 'terraform plan', 'terraform apply', 'ls', 'clear']
        },
        commands: [
          { text: 'terraform init', explanation: 'Initializes the backend and downloads the required provider plugins.' },
          { text: 'terraform plan', explanation: 'Generates an execution plan, showing exactly what resources will be created, modified, or destroyed.' },
          { text: 'terraform version', explanation: 'Verifies the core engine and active provider versions.' }
        ]
      },
      ...generateFallbackLessons('iac-terraform', 'Terraform Mastery', 99)
    ]
  },
  {
    courseId: 'ansible-config',
    lessons: [
      {
        id: 'ansible-foundations',
        title: 'Orchestrating Idempotent Infrastructure',
        content: `
# The Power of Agentless Automation
Ansible is a powerful configuration management and orchestration engine that allows you to manage thousands of servers using simple, human-readable YAML.

## The Ansible Advantage
- **Agentless Architecture**: Unlike other tools, Ansible requires no software installed on the target nodes. It communicates over standard SSH or WinRM.
- **Idempotency**: Playbooks are designed to be executed multiple times without changing the system unless a change is required to reach the desired state.
- **Declarative YAML**: Describe *what* the system should look like, not *how* to get there.

## Engineering Primitives
1. **Inventory**: A source of truth for your managed hosts, organized into groups and subgroups.
2. **Playbooks**: The top-level orchestration files that map groups of hosts to specific tasks.
3. **Roles**: Modular, reusable units of automation that encapsulate variables, tasks, and templates.
4. **Ansible Vault**: A secure encryption layer for managing sensitive data (passwords, keys) within your playbooks.
        `,
        task: 'Verify your connectivity to the managed node fleet by executing the Ansible ad-hoc ping module.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Ansible Controller Initialized. [Operation 1: Fleet Verification]',
          availableCommands: ['ansible all -m ping', 'ansible-inventory --list', 'ls', 'clear']
        },
        commands: [
          { text: 'ansible all -m ping', explanation: 'Verifies that the controller can reach and authenticate with all managed nodes.' },
          { text: 'ansible-inventory --list', explanation: 'Inspects the active host inventory and group mappings.' },
          { text: 'ansible --version', explanation: 'Checks the installed version and core configuration paths.' }
        ]
      },
      ...generateFallbackLessons('ansible-config', 'Ansible Orchestration', 19)
    ]
  },
  {
    courseId: 'jenkins-mastery',
    lessons: [
      {
        id: 'jenkins-foundations',
        title: 'Architecting Distributed CI/CD Systems',
        content: `
# The Enterprise Automation Standard
Jenkins remains the industry standard for complex, highly-customizable CI/CD workflows. Mastering it requires understanding its distributed, agent-based architecture.

## Core Architectural Pillars
- **Controller/Agent Model**: The Jenkins Controller manages the UI and job scheduling, while ephemeral agents (often running in Docker or Kubernetes) execute the actual build tasks.
- **Pipeline-as-Code (DSL)**: Workflows are defined in a \`Jenkinsfile\` using a Groovy-based Domain Specific Language, ensuring they are version-controlled alongside the application code.
- **Ephemeral Build Environments**: To ensure build isolation and reproducibility, modern Jenkins pipelines leverage containerized agents that are destroyed after the operation completes.

## Engineering Objectives
1. **Mastering the Groovy DSL**: Understanding Declarative vs. Scripted pipeline syntax.
2. **Shared Libraries**: Standardizing pipeline logic across an entire organization to reduce boilerplate and enforce security.
3. **Plugin Governance**: Managing the ecosystem of 1800+ plugins without compromising system stability or security.
4. **Secret Management**: Integrating with HashiCorp Vault or native Jenkins Credentials to secure deployment keys.
        `,
        task: 'Verify the health of the distributed agent pool and inspect the Jenkins controller configuration using the CLI.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Jenkins Management Context Initialized. [Operation 1: Grid Verification]',
          availableCommands: ['jenkins-cli list-nodes', 'jenkins-cli version', 'ls', 'clear']
        },
        commands: [
          { text: 'jenkins-cli list-nodes', explanation: 'Audits the active build agent pool and identifies available capacity.' },
          { text: 'jenkins-cli version', explanation: 'Verifies the core automation engine version and connectivity.' },
          { text: 'cat Jenkinsfile', explanation: 'Inspects the declarative pipeline manifest for the current project.' }
        ]
      },
      ...generateFallbackLessons('jenkins-mastery', 'Jenkins Engineering', 44)
    ]
  },
  {
    courseId: 'k8s-fundamentals',
    lessons: [
      {
        id: 'k8s-intro',
        title: 'Introduction to Kubernetes',
        content: `
# What is Kubernetes?
Kubernetes (K8s) is an open-source system for automating deployment, scaling, and management of containerized applications.

## Key Concepts
- **Nodes**: Worker machines in the cluster.
- **Pods**: The smallest deployable units in K8s.
- **Deployments**: Manage the desired state of your pods.
- **Services**: Expose your pods to the network.

## Architecture
- **Control Plane**: Manages the cluster (API Server, Scheduler, etc).
- **Data Plane**: Where the applications run (Kubelet, Kube-proxy).
        `,
        task: 'Check the status of your cluster nodes by running `kubectl get nodes`.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Kubernetes cluster ready. Try "kubectl get nodes".',
          availableCommands: ['kubectl get nodes', 'kubectl get pods', 'kubectl cluster-info', 'clear']
        },
        commands: [
          { text: 'kubectl get nodes', explanation: 'List all nodes currently active in the cluster.' },
          { text: 'kubectl cluster-info', explanation: 'Display endpoint information about the control plane and services.' },
          { text: 'kubectl get namespaces', explanation: 'List all isolated namespaces in the cluster.' }
        ]
      },
      ...generateFallbackLessons('k8s-fundamentals', 'Kubernetes Fundamentals', 99)
    ]
  },
  {
    courseId: 'linux-security',
    lessons: [
      {
        id: 'sec-intro',
        title: 'Linux Security Basics',
        content: `
# Securing your Linux System
Security is a multi-layered approach. In Linux, it starts with user permissions and extends to firewalls and encryption.

## Key Security Principles
- **Least Privilege**: Users should only have the permissions they need.
- **Regular Updates**: Keep your system patched.
- **Strong Passwords**: Use complex passwords and SSH keys.
        `,
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Security sandbox initialized.',
          availableCommands: ['ufw status', 'last', 'who', 'clear']
        }
      }
    ]
  },
  {
    courseId: 'linux-networking',
    lessons: [
      {
        id: 'net-intro',
        title: 'Linux Networking Fundamentals',
        content: `
# Networking in Linux
Linux is the backbone of the internet. Understanding how it handles networking is crucial.

## Common Tools
- \`ip\`: Manage network interfaces.
- \`ping\`: Test connectivity.
- \`netstat\` / \`ss\`: View network connections.
        `,
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Networking sandbox initialized.',
          availableCommands: ['ip addr', 'ping -c 4 google.com', 'ss -tulpn', 'clear']
        }
      }
    ]
  },
  {
    courseId: 'linux-storage',
    lessons: [
      {
        id: 'storage-intro',
        title: 'Linux Storage Management',
        content: `
# Managing Storage in Linux
Learn about partitions, filesystems, and logical volume management (LVM).

## Key Concepts
- **Partitions**: Dividing a disk into logical sections.
- **Filesystems**: How data is organized (ext4, xfs).
- **Mounting**: Attaching a filesystem to the directory tree.
        `,
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Storage sandbox initialized.',
          availableCommands: ['df -h', 'lsblk', 'mount', 'clear']
        }
      }
    ]
  },
  {
    courseId: 'linux-performance',
    lessons: [
      {
        id: 'perf-intro',
        title: 'Linux Performance Tuning',
        content: `
# Performance Monitoring and Tuning
Identify bottlenecks in CPU, memory, and I/O.

## Monitoring Tools
- \`top\` / \`htop\`: Real-time process monitoring.
- \`iostat\`: I/O statistics.
- \`vmstat\`: Virtual memory statistics.
        `,
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Performance sandbox initialized.',
          availableCommands: ['top', 'vmstat 1 5', 'iostat', 'clear']
        }
      }
    ]
  },
  {
    courseId: 'linux-kernel',
    lessons: [
      {
        id: 'kernel-intro',
        title: 'Introduction to the Linux Kernel',
        content: `
# The Linux Kernel
The heart of the operating system. It manages hardware and provides services to applications.

## Kernel Modules
- \`lsmod\`: List loaded modules.
- \`modprobe\`: Load or unload modules.
- \`uname -r\`: Check kernel version.
        `,
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Kernel sandbox initialized.',
          availableCommands: ['uname -a', 'lsmod', 'dmesg | tail', 'clear']
        }
      }
    ]
  },
  {
    courseId: 'ai-fundamentals',
    lessons: [
      {
        id: 'ai-intro',
        title: 'Introduction to Artificial Intelligence',
        content: `
# What is Artificial Intelligence?
Artificial Intelligence (AI) is the simulation of human intelligence processes by machines, especially computer systems.

## Key Concepts
- **Machine Learning**: Algorithms that improve through experience.
- **Neural Networks**: Computing systems inspired by biological brains.
- **Deep Learning**: Neural networks with many layers.
- **Generative AI**: AI that can create new content (text, images, code).

## Large Language Models (LLMs)
LLMs like Gemini are trained on vast amounts of text data to understand and generate human-like language.
        `,
        task: 'Ask the AI assistant in the demo below to explain a complex topic in simple terms.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'AI Assistant ready. Type your prompt.',
          availableCommands: ['help', 'clear']
        }
      },
      {
        id: 'prompt-basics',
        title: 'Prompt Engineering Basics',
        content: `
# The Art of Prompting
Prompt Engineering is the process of structuring text that can be interpreted and understood by a generative AI model.

## Effective Prompting Techniques
1. **Be Specific**: Provide clear instructions and context.
2. **Give Examples**: Use few-shot prompting to guide the model.
3. **Set Constraints**: Tell the model what NOT to do.
4. **Iterate**: Refine your prompts based on the output.

## Zero-Shot vs. Few-Shot
- **Zero-Shot**: Asking a question without examples.
- **Few-Shot**: Providing examples to show the desired pattern.
        `,
        task: 'Try writing a prompt that asks the AI to summarize a long text into three bullet points.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Prompt Sandbox. Try different prompting styles.',
          availableCommands: ['help', 'clear']
        }
      }
    ]
  },
  {
    courseId: 'finops-fundamentals',
    lessons: [
      {
        id: 'finops-what-is',
        title: 'What Is FinOps?',
        content: `
# 🚨 Quest: Cloud Cost Emergency
**Quest 2 of 7 · 300 XP · 🟢 Beginner · ⏱ 20 minutes**

## 🎯 Quest Briefing
It's Monday morning. Your engineering team receives an alert.

Yesterday's cloud bill jumped from **$210/day** to **$1,480/day**.

The CFO is demanding answers. Your assignment is to identify the cost issue before more money is wasted.

## 📖 Background — Learning Objectives
- ✅ Learn what FinOps is
- ✅ Understand who participates in FinOps
- ✅ Find expensive cloud resources
- ✅ Make your first optimization

---

## 📖 Scenario
You have just joined **AcmeCloud** as a Junior Cloud FinOps Engineer. The finance team has reported an unexpected increase in cloud spending. You must investigate the environment. Every decision you make affects the company's cloud budget.

Your goal is **not just to reduce costs**. Your goal is to balance:
- Performance
- Reliability
- Business Value
- Cost

Exactly what FinOps is about.

## 🧪 Lab Environment (auto-provisioned)
- Azure Subscription
- Resource Group \`FinOps-RG\`
- 3 Virtual Machines (\`VM-Web01\`, \`VM-Test01\`, \`VM-Analytics\`)
- Storage Account \`StorageAccount01\`
- SQL Database \`SQL-Production\`
- Azure Cost Management + Cloud Shell

---

## 🧭 Operation 1 — Connect to Azure  (+25 XP)
**Objective:** Access the cloud environment.

Open Cloud Shell and verify your account:
\`\`\`bash
az account show
\`\`\`

**Expected output:**
\`\`\`json
{
  "name": "SkillSch-Lab",
  "state": "Enabled"
}
\`\`\`

## 🧭 Operation 2 — Discover Your Resources  (+30 XP)
**Objective:** Find what is consuming money.

\`\`\`bash
az resource list --output table
\`\`\`

You should see \`VM-Web01\`, \`VM-Test01\`, \`VM-Analytics\`, \`StorageAccount01\`, and \`SQL-Production\`.

## 🧭 Operation 3 — Meet the FinOps Team  (+40 XP)
Match each responsibility to the correct team:

| Team | Responsibility |
|------|----------------|
| **Engineering** | Builds workloads |
| **Finance** | Reviews spending |
| **Leadership** | Sets business priorities |
| **Platform Team** | Optimizes infrastructure |

FinOps is the shared operating model that ties all four together.

## 🧭 Operation 4 — Identify Cost Drivers  (+50 XP)
Open Cost Explorer. You discover:

| Resource | Daily Cost |
|----------|-----------|
| VM-Web01 | $18 |
| **VM-Test01** | **$320** |
| SQL | $55 |
| Storage | $4 |

**Question:** Which resource should you investigate first?
- ⬜ Storage
- ⬜ SQL
- ✅ **VM-Test01**

## 🧭 Operation 5 — Investigate the VM
Inspect the suspect VM:
\`\`\`bash
az vm show --resource-group FinOps-RG --name VM-Test01
\`\`\`

Notice the size:
\`\`\`
Size: Standard_D16s_v5
\`\`\`

**Question:** Is this oversized for a development VM?  →  **Yes.** A 16-vCPU class SKU is production-grade — a dev box rarely needs more than 2 vCPUs.

## 🧭 Operation 6 — Rightsize the VM  (+60 XP)
\`\`\`bash
az vm resize --resource-group FinOps-RG --name VM-Test01 --size Standard_B2ms
\`\`\`

**Expected output:**
\`\`\`
Updating VM...
Succeeded
\`\`\`

## 🧭 Operation 7 — Measure the Savings  (+70 XP)

| Metric | Value |
|--------|-------|
| Before | $320/day |
| After | $42/day |
| **Daily savings** | **$278/day** |
| **Annual savings** | **$101,470** |

## 🧭 Operation 8 — FinOps Decision
**Question:** Did we optimize cost while maintaining business value?  →  **Yes.**

FinOps is not about making everything cheap. It is about making cloud spending **intentional** and delivering **maximum business value**.

---

## � Executive Report

| Line | Answer |
|------|--------|
| Cloud spend yesterday | **$1,480** |
| Most expensive resource | **VM-Test01** |
| Optimization performed | **Rightsized VM** |
| Estimated annual savings | **$101,470** |

## 🏆 Quest Complete — 300 XP Earned
**Unlocked:** Quest 3 — *The Hidden Cost of Idle Resources*
**Badge:** 🏅 First FinOps Investigation

## 🎁 Bonus Challenge (Optional)
Find **three additional cost optimization opportunities** — each worth **+25 XP**:
- An unattached managed disk
- An idle public IP address
- An overprovisioned SQL database
        `,
        task: 'Complete Operations 1 through 8: connect to Azure, discover resources, identify the cost driver, and rightsize VM-Test01 to Standard_B2ms.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'AcmeCloud FinOps Lab — Cloud Shell ready. Yesterday: $210/day. Today: $1,480/day. Start with `az account show`.',
          availableCommands: ['az', 'echo', 'cat', 'clear']
        },
        commands: [
          { text: 'az account show', explanation: 'Operation 1 — verify you are connected to the SkillSch-Lab Azure subscription before touching any resource.' },
          { text: 'az resource list --output table', explanation: 'Operation 2 — enumerate everything in the resource group so you can see what is consuming money.' },
          { text: 'az vm show --resource-group FinOps-RG --name VM-Test01', explanation: 'Operation 5 — inspect the suspect VM and confirm it is running a production-grade SKU (Standard_D16s_v5) for a dev workload.' },
          { text: 'az vm resize --resource-group FinOps-RG --name VM-Test01 --size Standard_B2ms', explanation: 'Operation 6 — rightsize the oversized VM to a burstable dev-appropriate SKU. Saves ~$278/day (~$101,470/year).' }
        ]
      },
      {
        id: 'finops-cloud-economics',
        title: 'Cloud Economics and Unit Costs',
        content: `
# 🚀 Quest: Cloud Economics Crisis
**Quest 2 of 7 · 300 XP · Module: FinOps Fundamentals**

## 🎯 Quest Briefing
You're the new FinOps Engineer at **SkillCloud**, a fast-growing SaaS startup. Yesterday everything looked great. Today your CEO messages you:

> "We gained 2,000 new customers, but somehow we're losing money on every user."

Your assignment is to discover **why**.

## 📖 Background — Learning Objectives
- ✅ Cloud Economics
- ✅ Fixed vs Variable Costs
- ✅ Cost per Customer
- ✅ Cost per Transaction
- ✅ Gross Margin
- ✅ Unit Economics
- ✅ Why FinOps matters

## SaaS Architecture
\`\`\`
Customers → Load Balancer → Web Servers → API Servers → Database → Storage → Monitoring
\`\`\`

---

## 🧭 Operation 1 — Explore the Business  (+20 XP)
Get the company snapshot:

| Metric | Value |
|--------|-------|
| Company | SkillCloud |
| Monthly Customers | 20,000 |
| Transactions | 2,400,000 |
| Monthly Revenue | **$120,000** |

## 🧭 Operation 2 — Inspect Cloud Costs  (+30 XP)
Pull the monthly cloud bill:

| Service | Cost |
|---------|------|
| **Compute** | **$52,000** |
| Database | $24,000 |
| Networking | $15,000 |
| Storage | $7,000 |
| Monitoring | $6,000 |
| Support | $2,000 |
| **Total** | **$106,000** |

**Question:** Which service contributes the most to cloud spend?  →  **Compute.**

## 🧭 Operation 3 — Cost per Customer  (+35 XP)
\`\`\`
Cost Per Customer = Cloud Cost ÷ Customers
                  = $106,000 ÷ 20,000
                  = $5.30
\`\`\`

## 🧭 Operation 4 — Cost per Transaction  (+40 XP)
\`\`\`
Cost Per Transaction = Cloud Cost ÷ Transactions
                     = $106,000 ÷ 2,400,000
                     = $0.044
\`\`\`
Every payment costs **$0.044** to process.

## 🧭 Operation 5 — Is the Business Profitable?  (+40 XP)

| Line | Value |
|------|-------|
| Revenue | $120,000 |
| Cloud Cost | –$106,000 |
| Other Expenses | –$18,000 |
| **Profit** | **–$4,000** ❌ |

The business is **losing money**. Time to act.

## 🧭 Operation 6 — Optimize the Business  (+50 XP)
You discover a smoking gun:

\`\`\`
VM-Analytics
  vCPUs:            64
  CPU Utilization:  4 %
  Monthly Cost:     $9,600
\`\`\`

Rightsize it to a medium SKU:
- **New monthly cost:** $2,100
- **Savings:** **$7,500 / month**

## 🧭 Operation 7 — Recalculate Unit Economics  (+50 XP)

| Metric | Before | After |
|--------|--------|-------|
| Cloud Cost | $106,000 | **$98,500** |
| Cost / Customer | $5.30 | **$4.93** |
| Cost / Transaction | $0.044 | **$0.041** |

Unit economics **improved** — the same customer now costs 37¢ less to serve.

---

## � Executive Report

| Metric | Value |
|--------|-------|
| Revenue | $120,000 |
| Cloud spend before | $106,000 |
| Cloud spend after | $98,500 |
| Cost per customer | **$4.93** |
| Cost per transaction | **$0.041** |
| Monthly savings | **$7,500** |

## 🏆 Quest Complete — Unit Economics Analyst · +300 XP
**Unlocked:** Quest 3 — *The Hidden Cost of Idle Resources*

## Why Unit Economics Matter
Instead of the formula **Cost ÷ Customers**, you *discovered* it by investigating a live SaaS business — pulling the bill, finding the oversized VM, resizing it, and watching cost-per-customer drop in real time. That is exactly what a FinOps engineer does day-to-day.
        `,
        task: 'Run the SkillCloud investigation: compute total cloud spend, cost/customer, cost/transaction, then apply the VM-Analytics rightsizing and recompute the metrics.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'SkillCloud FinOps Console — SaaS in the red. Revenue $120k, cloud spend $106k, profit –$4k. Find the leak.',
          availableCommands: ['python3', 'echo', 'cat', 'clear']
        },
        commands: [
          { text: 'echo "SkillCloud | 20000 customers | 2.4M tx | Revenue \\$120000"', explanation: 'Operation 1 — pull the company snapshot: customers, transactions, monthly revenue.' },
          { text: 'echo "Compute \\$52000\\nDatabase \\$24000\\nNetworking \\$15000\\nStorage \\$7000\\nMonitoring \\$6000\\nSupport \\$2000\\nTotal \\$106000"', explanation: 'Operation 2 — dump the monthly cloud bill by service. Compute dominates at $52k.' },
          { text: 'python3 -c "cloud=106000; cust=20000; tx=2400000; print(f\'Cost/customer: \\${cloud/cust:.2f}  |  Cost/tx: \\${cloud/tx:.4f}\')"', explanation: 'Operations 3 & 4 — compute unit economics: $5.30/customer and $0.044/transaction at current spend.' },
          { text: 'python3 -c "rev=120000; cloud=106000; other=18000; print(f\'Profit: \\${rev-cloud-other}\')"', explanation: 'Operation 5 — profit check. Revenue minus cloud minus other expenses = –$4,000. Company is bleeding.' },
          { text: 'python3 -c "before=9600; after=2100; save=before-after; new_cloud=106000-save; print(f\'VM-Analytics savings: \\${save}/mo | New cloud spend: \\${new_cloud} | New cost/customer: \\${new_cloud/20000:.2f}\')"', explanation: 'Operations 6 & 7 — rightsize VM-Analytics (64 vCPU @ 4% util → medium): save $7,500/mo, cloud drops to $98,500, cost/customer falls from $5.30 → $4.93.' }
        ]
      },
      {
        id: 'finops-reading-bills',
        title: 'The Kubernetes Cost Model',
        content: `
# 🚀 Quest: The Kubernetes Cost Detective
**Quest 3 of 7 · 300 XP**

## 🎯 Quest Briefing
The engineering team migrated every application to Kubernetes expecting costs to decrease. Instead, the Kubernetes bill increased by **155%**. Leadership believes Kubernetes is too expensive.

Your assignment: investigate the cluster, identify where money is being spent, determine whether resources are being wasted, and prepare an **Executive Cost Assessment**.

## 📖 Background — Learning Objectives
By the end of this quest you will be able to:
- Explain the Kubernetes cost model
- Identify where Kubernetes costs originate
- Understand nodes, pods, namespaces and workloads
- Distinguish **requests** from **actual usage**
- Analyze cluster utilization
- Explain why idle capacity still incurs costs

---

## 🧭 Operation 1 — Establish Situational Awareness  (+20 XP)
Inspect the cluster:
\`\`\`bash
kubectl get nodes
\`\`\`
You should see \`master\` plus \`worker-01\`, \`worker-02\`, \`worker-03\` all **Ready**.

**Investigation Questions:**
- How many worker nodes exist?  →  **3**
- Which node acts as the control plane?  →  **master**
- Which resources are billed even when applications are idle?  →  **All nodes** (compute is billed by uptime, not by workload).

## 🧭 Operation 2 — Discover Every Running Workload  (+20 XP)
\`\`\`bash
kubectl get pods -A
\`\`\`
You'll find: \`frontend\`, \`backend\`, \`payments\`, \`orders\`, \`inventory\`, \`redis\`, \`prometheus\`, \`grafana\`, \`logging\`.

- **Business workloads:** frontend, backend, payments, orders, inventory
- **Data services:** redis
- **Platform / observability:** prometheus, grafana, logging

## 🧭 Operation 3 — Map the Cluster Architecture  (+25 XP)
\`\`\`bash
kubectl get all -A
\`\`\`
The Kubernetes object hierarchy:
\`\`\`
Cluster
  └── Nodes
       └── Namespaces
            └── Deployments
                 └── ReplicaSets
                      └── Pods
                           └── Containers
\`\`\`

## 🧭 Operation 4 — Investigate Resource Requests  (+30 XP)
\`\`\`bash
kubectl describe pod payments
\`\`\`

| Field | Value |
|-------|-------|
| CPU Request | **500m** |
| CPU Limit | 2 |
| Memory Request | **1Gi** |
| Memory Limit | 4Gi |

**Intel:** The **scheduler** places pods based on **requests**, not limits. If every pod over-requests, the cluster will scale out unnecessarily — you pay for CPU that is *reserved* but never used.

## 🧭 Operation 5 — Measure Actual Usage  (+35 XP)
\`\`\`bash
kubectl top pod payments
\`\`\`

| Metric | Value |
|--------|-------|
| Requested CPU | 500m |
| **Actual CPU** | **92m** |
| **Unused Reserved CPU** | **408m** (82% of request!) |

The payments pod is holding **~5x** the CPU it actually uses. Multiply by every over-requested pod and this is where the 155% bill hike lives.

## 🧭 Operation 6 — Investigate Node Utilization  (+35 XP)
\`\`\`bash
kubectl top nodes
\`\`\`

| Node | Utilization |
|------|-------------|
| worker-01 | 78% |
| worker-02 | 18% |
| **worker-03** | **11%** |

worker-03 is idle. Workloads on 02 + 03 could be consolidated onto a single node — **removing one node cuts VM cost immediately**.

## 🧭 Operation 7 — Explore Namespace Spending  (+35 XP)
\`\`\`bash
kubectl cost namespace
\`\`\`

| Namespace | Cost |
|-----------|------|
| **payments** | **$320** |
| monitoring | $185 |
| logging | $130 |
| frontend | $96 |
| orders | $88 |

**Intel:** Monitoring often costs more than expected because Prometheus scrapes at high frequency and stores time-series long-term. Retention policy is a cost lever.

## 🧭 Operation 8 — Identify Idle Capacity  (+40 XP)
\`\`\`bash
kubectl cost idle
\`\`\`

| Resource | Idle % |
|----------|--------|
| **Idle CPU** | **41%** |
| Idle Memory | 36% |
| Idle Storage | 12% |
| **Estimated Waste** | **$287 / month** |

CPU is the biggest leak. Rightsize requests → bin-pack pods → drain worker-03.

## 🧭 Operation 9 — Compare Requested vs Allocated Resources  (+40 XP)
\`\`\`bash
kubectl cost allocation
\`\`\`

| Metric | vCPU |
|--------|------|
| Allocated (node capacity) | 12 |
| Requested (by pods) | 8 |
| **Actually used** | **2.4** |

**Cost math:**
- Allocation efficiency: **8 / 12 = 67%** (33% of the node is unschedulable overhead)
- Utilization: **2.4 / 8 = 30%** (70% of requested CPU is wasted)
- Reserved-but-unused: **5.6 vCPU** — enough to shrink the cluster by ~1 node

## 🧭 Operation 10 — Analyze Storage Consumption  (+30 XP)
\`\`\`bash
kubectl get pvc
\`\`\`

| PVC | Size |
|-----|------|
| payments-db | 100Gi |
| monitoring-data | 80Gi |
| redis-cache | 20Gi |

**Intel:** Persistent volumes are billed by **provisioned size**, not usage. A 100Gi PVC with 5Gi of data still bills for 100Gi. And storage keeps billing even when the pod is idle or deleted (unless the PVC's reclaim policy is \`Delete\`).

## 🧭 Operation 11 — Build the Kubernetes Cost Model  (+40 XP)
\`\`\`
Cloud Provider
     │
     ▼
Virtual Machines (Nodes)
     │
     ▼
CPU • Memory • Storage • Network
     │
     ▼
Namespaces → Deployments → Pods → Containers
     │
     ▼
Business Applications
\`\`\`

Every layer inherits cost from the one above. You don't pay Kubernetes — you pay for the **VMs, disks, and network** the pods reserve.

## 📝 Operation 12 — Executive Cost Assessment

| Finding | Value |
|---------|-------|
| Worker Nodes | **3** |
| Highest-cost namespace | **payments** ($320) |
| Idle CPU | **41%** |
| Idle Memory | **36%** |
| Most expensive platform workload | **monitoring** ($185) |
| Biggest optimization opportunity | **Rightsize requests + drain worker-03** |
| Estimated monthly savings | **~$287** |

---

## 🏆 Quest Complete — Kubernetes Cost Investigator
**Rewards:** ⭐ 300 XP · 🏅 Kubernetes Cost Investigator Badge · 🔓 Unlocks *Resource Requests vs. Limits* · 📊 Executive Cost Report added to your learner portfolio.
        `,
        task: 'Investigate the SkillCloud K8s cluster: count nodes, compare payments-pod requests vs actual usage, find idle CPU/memory %, and prepare the Executive Cost Assessment.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'SkillCloud K8s Cost Console — bill up 155%. Start with `kubectl get nodes` and follow the Operations.',
          availableCommands: ['kubectl', 'python3', 'echo', 'cat', 'clear']
        },
        commands: [
          { text: 'kubectl get nodes', explanation: 'Operation 1 — enumerate the control plane + 3 worker nodes. All nodes bill continuously regardless of pod activity.' },
          { text: 'kubectl get pods -A', explanation: 'Operation 2 — list every workload across all namespaces. Separates business apps (payments, orders) from platform services (prometheus, grafana, logging).' },
          { text: 'kubectl describe pod payments', explanation: 'Operation 4 — read the payments pod\'s CPU/memory requests + limits. Requests drive scheduling and cost reservation.' },
          { text: 'kubectl top pod payments', explanation: 'Operation 5 — actual usage: 92m CPU vs 500m requested = 408m reserved but unused. Multiply across the fleet to see the waste.' },
          { text: 'kubectl top nodes', explanation: 'Operation 6 — worker-01 at 78%, worker-02 at 18%, worker-03 at 11%. Consolidate → drain worker-03 → cut a full VM from the bill.' },
          { text: 'python3 -c "alloc=12; req=8; used=2.4; print(f\'Alloc eff: {req/alloc*100:.0f}% | Utilization: {used/req*100:.0f}% | Wasted vCPU: {req-used:.1f}\')"', explanation: 'Operation 9 — compute allocation efficiency (67%), utilization (30%), and the 5.6 wasted vCPU that could shrink the cluster.' }
        ]
      }
    ]
  },
  {
    courseId: 'cloud-cost-optimization',
    lessons: [
      {
        id: 'cco-finding-waste',
        title: 'Module 1 — Finding Cloud Waste',
        content: `
# The Seven Categories of Cloud Waste

Waste is not accidental — it is the natural consequence of moving fast without cost visibility. Understanding waste categories is the first step to eliminating them.

## The Waste Taxonomy
| Category | Description | Typical % of Bill |
|----------|-------------|------------------|
| **Idle VMs** | Instances running with <5% CPU utilisation | 15–25% |
| **Zombie Storage** | EBS volumes, S3 buckets with zero reads for 30+ days | 8–12% |
| **Old Snapshots** | Snapshots older than 90 days from deleted instances | 3–6% |
| **Unattached Disks** | EBS volumes not attached to any instance | 4–8% |
| **Orphaned Load Balancers** | ALBs/NLBs with no registered targets | 2–4% |
| **Idle Elastic IPs** | EIPs not attached to a running instance | 1–2% |
| **Oversized Kubernetes Nodes** | Node pools with consistent <30% utilisation | 10–20% |

## Real-World Example
A startup launched 45 EC2 instances for a Black Friday traffic spike. Traffic returned to normal within 72 hours, but only 8 instances were actually needed. The remaining 37 kept running.

**Monthly waste: $5,800**
**Annual waste: $69,600**

This is the most common FinOps finding across organisations of every size.

## The Detection Toolkit
- **AWS**: Cost Explorer + Trusted Advisor + Compute Optimizer
- **Azure**: Cost Management + Advisor Recommendations
- **GCP**: Cloud Billing + Recommender API
- **Multi-cloud**: Kubecost, Infracost, CloudHealth
        `,
        task: 'Use AWS CLI to list EC2 instances with CPU utilisation below 5% over the last 7 days.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Cloud Waste Detection Sandbox. Query AWS for idle resources.',
          availableCommands: ['aws', 'python3', 'jq', 'clear']
        },
        commands: [
          { text: 'aws ec2 describe-instances --filters "Name=instance-state-name,Values=running" --query "Reservations[*].Instances[*].{ID:InstanceId,Type:InstanceType,Launch:LaunchTime}" --output table', explanation: 'Lists all running EC2 instances with their ID, type, and launch date — the starting point for an idle resource audit.' },
          { text: 'aws cloudwatch get-metric-statistics --metric-name CPUUtilization --namespace AWS/EC2 --period 86400 --statistics Average --start-time $(date -d "-7 days" +%Y-%m-%dT%H:%M:%S) --end-time $(date +%Y-%m-%dT%H:%M:%S) --dimensions Name=InstanceId,Value=i-EXAMPLE', explanation: 'Retrieves 7-day average CPU utilisation for a specific instance. Replace i-EXAMPLE with a real instance ID from the previous command.' }
        ]
      },
      {
        id: 'cco-rightsizing',
        title: 'Module 2 — Rightsizing Compute',
        content: `
# Rightsizing: Paying for What You Use

Over-provisioning is the most universal cloud cost problem. Teams request large instances "just in case" — and the instances run at 10% utilisation for years.

## The Rightsizing Process
1. **Measure** — Collect 2–4 weeks of CPU, memory, and network metrics
2. **Analyse** — Identify p95 utilisation (not average — you need headroom for spikes)
3. **Recommend** — Select the smallest instance that satisfies the p95 + 20% headroom rule
4. **Test** — Deploy the smaller instance to staging, run load tests
5. **Implement** — Replace production instances during a maintenance window

## Instance Family Guidance
| Workload | Recommended Family | Why |
|----------|-------------------|-----|
| Web servers | t3/t4g (burstable) | Low baseline, burst on demand |
| Databases | r6i (memory-optimised) | High RAM-to-CPU ratio |
| Data processing | c6i (compute-optimised) | High CPU-to-RAM ratio |
| ML inference | g4dn (GPU) | GPU throughput |

## AWS Compute Optimizer
AWS Compute Optimizer uses ML to analyse CloudWatch metrics and recommend optimal instance types. It automatically considers CPU, memory, disk, and network utilisation patterns.
        `,
        task: 'Enable AWS Compute Optimizer and retrieve rightsizing recommendations for EC2.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Rightsizing Analysis Sandbox.',
          availableCommands: ['aws', 'python3', 'jq', 'clear']
        },
        commands: [
          { text: 'aws compute-optimizer opt-in --status Active', explanation: 'Enables Compute Optimizer for the account. It begins collecting CloudWatch metrics and generates recommendations within 12–24 hours.' },
          { text: 'aws compute-optimizer get-ec2-instance-recommendations --query "instanceRecommendations[*].{Instance:instanceArn,Finding:finding,CurrentType:currentInstanceType,Recommended:recommendationOptions[0].instanceType,MonthlySavings:recommendationOptions[0].estimatedMonthlySavings.value}" --output table', explanation: 'Retrieves EC2 rightsizing recommendations showing current type, recommended type, and monthly savings estimate.' }
        ]
      },
      {
        id: 'cco-reserved-savings',
        title: 'Module 3 — Reserved Instances and Savings Plans',
        content: `
# Commitment-Based Discounts: The Biggest Lever in AWS Cost Optimisation

On-Demand pricing is the most expensive way to run stable workloads. AWS, Azure, and GCP all offer significant discounts for committing to use resources.

## AWS Discount Options Compared
| Option | Discount | Flexibility | Best For |
|--------|----------|-------------|---------|
| **Savings Plans (Compute)** | Up to 66% | Highest — any EC2 family, region, OS | Variable workloads |
| **Savings Plans (EC2)** | Up to 72% | Medium — specific family, region | Stable workloads |
| **Reserved Instances (Standard)** | Up to 72% | Low — specific instance type | Predictable databases |
| **Reserved Instances (Convertible)** | Up to 54% | Medium — can exchange type | Growing workloads |
| **Spot Instances** | Up to 90% | None — can be interrupted | Batch, stateless, CI/CD |

## The 3-Step Commitment Strategy
1. **Identify your baseline** — What is the minimum compute you will always need? (Use the bottom of your cost graph)
2. **Cover the baseline with 1-year Savings Plans** — Safe commitment with high discount
3. **Cover spikes with On-Demand or Spot** — Pay full price only for variable capacity

## Common Mistake: Over-Committing
Buying 3-year RIs for workloads that get migrated or shut down within 18 months is worse than On-Demand. Always start with 1-year commitments.
        `,
        task: 'Use the AWS CLI to check your current Savings Plans utilisation and identify unused capacity.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Savings Plans Analysis Sandbox.',
          availableCommands: ['aws', 'python3', 'jq', 'clear']
        },
        commands: [
          { text: 'aws savingsplans describe-savings-plans --query "savingsPlans[*].{ID:savingsPlanId,Type:savingsPlanType,Commitment:commitment,Status:status,End:end}" --output table', explanation: 'Lists all active Savings Plans with their type, hourly commitment, and expiry date.' },
          { text: 'aws ce get-savings-plans-utilization --time-period Start=$(date -d "-30 days" +%Y-%m-%d),End=$(date +%Y-%m-%d) --query "total.utilization"', explanation: 'Returns the utilisation percentage for all Savings Plans over the last 30 days. Below 80% means you over-committed.' }
        ]
      },
      {
        id: 'cco-tagging-strategy',
        title: 'Module 4 — Tagging Strategy for Cost Allocation',
        content: `
# Tags: The Foundation of Cost Accountability

Without tags, cloud costs are a black box. With a consistent tagging strategy, you can answer "which team, product, and environment is driving this cost?" down to the individual resource.

## The Minimum Viable Tag Set
| Tag Key | Example Values | Purpose |
|---------|---------------|---------|
| \`team\` | platform, backend, data | Owner accountability |
| \`environment\` | prod, staging, dev, sandbox | Cost isolation by env |
| \`product\` | checkout, recommendations, auth | Product-level P&L |
| \`cost-centre\` | CC-1234 | Finance chargeback |
| \`managed-by\` | terraform, helm, manual | Lifecycle management |

## Enforcing Tags with AWS Config
AWS Config Rules can detect and alert on resources missing required tags — preventing the untagged resource problem from accumulating.

## Tag Policies in AWS Organizations
AWS Organizations supports Tag Policies that define allowed values per tag key, preventing typos and inconsistencies that break cost allocation queries.

## The Untagged Resource Problem
Untagged resources appear as \`__unallocated__\` in Kubecost and as "No Tag" in AWS Cost Explorer. In most organisations, 20–40% of spend is unallocated on day one of a FinOps engagement.
        `,
        task: 'Audit your AWS environment for EC2 instances missing the "team" tag.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Tag Compliance Audit Sandbox.',
          availableCommands: ['aws', 'python3', 'jq', 'clear']
        },
        commands: [
          { text: 'aws ec2 describe-instances --query "Reservations[*].Instances[*].{ID:InstanceId,Tags:Tags}" --output json | python3 -c "import sys,json; instances=json.load(sys.stdin); untagged=[i[\'ID\'] for i in [item for sub in instances for item in sub] if not any(t[\'Key\']==\'team\' for t in (i[\'Tags\'] or []))]; print(f\'{len(untagged)} instances missing team tag:\'); [print(\' \',i) for i in untagged]"', explanation: 'Lists all EC2 instances that are missing the required "team" tag — the starting point for a tag remediation project.' }
        ]
      },
      {
        id: 'cco-budgets-alerts',
        title: 'Module 5 — AWS Budgets and Cost Alerts',
        content: `
# Budgets: Turning Spend Visibility into Spend Control

Cost dashboards are passive — you have to remember to look at them. Budgets are active — they alert you the moment you are on track to exceed a threshold.

## AWS Budgets Types
- **Cost Budget**: Alert when total spend exceeds $X
- **Usage Budget**: Alert when EC2 hours or S3 GB exceeds a limit
- **Reservation Budget**: Alert when RI utilisation drops below 80%
- **Savings Plans Budget**: Alert when SP coverage drops below a target

## Alert Thresholds Best Practice
Configure alerts at three levels:
1. **50% of budget** — Early warning. Something unexpected may be starting.
2. **80% of budget** — Action required. Review and investigate.
3. **100% of budget** — Breach. Escalate immediately.

## Forecast-Based Alerts
AWS Budgets can alert based on forecasted spend — not just actual spend. If AWS predicts you will spend $12,000 this month and your budget is $10,000, you get an alert on day 15 rather than day 31.

## Integrating with Slack
Use SNS + Lambda to forward budget breach emails to a Slack channel, putting cost alerts in the same channel as deployment alerts.
        `,
        task: 'Create an AWS Budget that alerts at 80% and 100% of a $10,000 monthly threshold.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'AWS Budgets Configuration Sandbox.',
          availableCommands: ['aws', 'cat', 'clear']
        },
        commands: [
          { text: 'aws budgets create-budget --account-id $(aws sts get-caller-identity --query Account --output text) --budget \'{"BudgetName":"monthly-total","BudgetLimit":{"Amount":"10000","Unit":"USD"},"TimeUnit":"MONTHLY","BudgetType":"COST"}\' --notifications-with-subscribers \'[{"Notification":{"NotificationType":"ACTUAL","ComparisonOperator":"GREATER_THAN","Threshold":80},"Subscribers":[{"SubscriptionType":"EMAIL","Address":"finops@company.com"}]}]\'', explanation: 'Creates a $10,000 monthly budget with an 80% alert sent to finops@company.com. Add a second notification entry for 100% threshold.' }
        ]
      }
    ]
  },
  {
    courseId: 'k8s-finops-mastery',
    lessons: [
      {
        id: 'kfm-cost-model',
        title: 'Module 1 — The Kubernetes Cost Model',
        content: `
# How Kubernetes Costs Accumulate

Kubernetes introduces a fundamentally different cost model from traditional VMs. Understanding it is the prerequisite for every other FinOps action in a Kubernetes environment.

## The Cost Stack
\`\`\`
Cloud Bill
  └── Node Pools (EC2, GKE nodes, AKS node pools)
        └── Pods (scheduled onto nodes by the scheduler)
              └── Containers (each with CPU/memory requests and limits)
\`\`\`

## The Three Cost Drivers
1. **Node capacity purchased** — You pay for every node regardless of whether pods use it
2. **Pod resource requests** — Requests determine scheduling; over-requesting wastes node capacity
3. **Actual usage** — CPU and memory actually consumed, which is often far below requests

## The Waste Gap
\`\`\`
Waste = (Requests - Actual Usage) × Node Price Per CPU-Hour
\`\`\`
In a typical cluster, requests are 3–5× actual usage. This means 60–80% of compute spend is wasted in an unoptimised cluster.

## Why Kubernetes Costs Are Hard to See
- One pod can consume resources from multiple nodes
- Shared system pods (kube-proxy, coredns) have no clear owner
- Network and storage costs attach to pods but bill at the node or account level
        `,
        task: 'Query your cluster\'s total allocatable CPU and memory, then compare to actual requests.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Kubernetes Cost Model Sandbox.',
          availableCommands: ['kubectl', 'python3', 'clear']
        },
        commands: [
          { text: 'kubectl describe nodes | grep -A 5 "Allocated resources"', explanation: 'Shows the requested vs allocatable CPU and memory for every node — the key metrics for understanding cluster utilisation efficiency.' },
          { text: 'kubectl top nodes', explanation: 'Shows actual real-time CPU and memory consumption per node, enabling comparison with the allocated (requested) values.' }
        ]
      },
      {
        id: 'kfm-namespaces',
        title: 'Module 2 — Namespaces as Cost Boundaries',
        content: `
# Namespaces: The Primary Unit of Cost Allocation

In Kubernetes, the namespace is the natural boundary for cost ownership. Every FinOps chargeback model starts by assigning costs to namespaces and then mapping namespaces to teams or products.

## Namespace Cost Isolation
- One namespace per team enables per-team cost reporting
- One namespace per product enables per-product P&L
- Combining both with labels enables multi-dimensional analysis

## Namespace-Level Controls
| Control | Purpose | FinOps Impact |
|---------|---------|---------------|
| ResourceQuota | Hard ceiling on total namespace resources | Prevents overspend |
| LimitRange | Default requests/limits per container | Prevents unguarded pods |
| NetworkPolicy | Controls egress (data transfer costs) | Reduces networking waste |

## Cost Allocation Hierarchy
\`\`\`
Organisation
  └── Business Unit (label: division)
        └── Team (namespace)
              └── Service (deployment)
                    └── Container
\`\`\`
        `,
        task: 'Create two namespaces (production, staging) with ResourceQuotas and verify they are active.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Namespace Cost Allocation Sandbox.',
          availableCommands: ['kubectl', 'cat', 'clear']
        },
        commands: [
          { text: 'kubectl create namespace production && kubectl create namespace staging', explanation: 'Creates both namespaces. In a real cluster, these would be provisioned through GitOps (ArgoCD or Flux) with quotas applied as part of the namespace manifest.' },
          { text: 'kubectl get namespaces --show-labels', explanation: 'Lists all namespaces with their labels — the metadata that drives cost allocation queries in tools like Kubecost.' }
        ]
      },
      {
        id: 'kfm-kubecost',
        title: 'Module 9 — Kubecost Deep Dive',
        content: `
# Kubecost: Real-Time Kubernetes Cost Visibility

Kubecost is the industry-standard open-source tool for Kubernetes cost monitoring. It gives you per-namespace, per-deployment, per-pod, and per-container cost data in real time.

## Architecture
\`\`\`
Kubecost Cost Analyzer
  ├── Prometheus (metrics collection)
  ├── Cloud Billing Integration (AWS Cost Explorer / Azure Billing API)
  ├── Allocation Engine (maps metrics to cost)
  └── API Server (HTTP API for querying cost data)
\`\`\`

## Key API Endpoints
| Endpoint | Purpose |
|----------|---------|
| \`/model/allocation\` | Cost by namespace, label, deployment |
| \`/model/savings/requestSizingV2\` | Rightsizing recommendations |
| \`/model/savings/abandonedWorkloads\` | Idle workload detection |
| \`/model/assets\` | Node and disk cost breakdown |

## The Three FinOps Phases in Kubecost
- **Inform**: Allocation dashboard — who spent what
- **Optimise**: Savings recommendations — rightsizing, idle workloads
- **Operate**: Budget alerts and anomaly detection
        `,
        task: 'Install Kubecost and query the allocation API to get namespace costs for the last 7 days.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Kubecost Installation Sandbox.',
          availableCommands: ['helm', 'kubectl', 'curl', 'python3', 'clear']
        },
        commands: [
          { text: 'helm repo add kubecost https://kubecost.github.io/cost-analyzer/ && helm repo update', explanation: 'Adds the official Kubecost Helm repository.' },
          { text: 'helm install kubecost kubecost/cost-analyzer --namespace kubecost --create-namespace --set prometheus.server.retention=15d', explanation: 'Installs Kubecost with 15-day metric retention for historical cost analysis.' },
          { text: 'kubectl wait --for=condition=Ready pod -l app=cost-analyzer -n kubecost --timeout=180s', explanation: 'Waits for the cost-analyzer pod to be fully ready before querying the API.' },
          { text: 'kubectl port-forward deployment/kubecost-cost-analyzer 9090 -n kubecost &', explanation: 'Opens a background port-forward so the Kubecost HTTP API is reachable at localhost:9090.' },
          { text: 'curl -s "http://localhost:9090/model/allocation?window=7d&aggregate=namespace&accumulate=true" | python3 -m json.tool | head -40', explanation: 'Queries 7 days of cost data aggregated by namespace and pretty-prints the first 40 lines of the JSON response.' }
        ]
      },
      {
        id: 'kfm-rightsizing',
        title: 'Module 17 — Rightsizing Kubernetes Workloads',
        content: `
# Rightsizing: The Highest-ROI FinOps Action in Kubernetes

The average Kubernetes cluster over-provisions CPU by 5× and memory by 2×. Rightsizing requests is the single action with the highest savings-to-effort ratio.

## Why Over-Provisioning Happens
- Developers set requests conservatively to avoid OOMKills
- Once set, requests are rarely revisited
- No feedback loop between billing and development teams
- "It's in the cloud — it's cheap" cultural assumption

## The Rightsizing Workflow
1. Install VPA in recommendation mode (\`updateMode: Off\`)
2. Wait 7+ days for usage histograms to stabilise
3. Query VPA recommendations: \`kubectl describe vpa\`
4. Or query Kubecost: \`/model/savings/requestSizingV2\`
5. Apply recommendations via GitOps PR for review
6. Monitor for 48h post-change, watching for CPU throttling or OOMKills

## Target Utilisation
Set requests targeting 65% utilisation:
- Below 65%: Pod is over-provisioned, pay for unused capacity
- Above 65%: Pod is right-sized, using most of what it requested
- Above 85%: Pod is under-provisioned, risk of throttling

## The Savings Formula
\`\`\`
Monthly Savings = (Current Requests - Target Requests) × CPU Price/hr × 730
\`\`\`
        `,
        task: 'Apply a VPA in recommendation mode to a deployment and read the suggested resource values.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'VPA Rightsizing Sandbox.',
          availableCommands: ['kubectl', 'cat', 'clear']
        },
        commands: [
          { text: 'kubectl apply -f - <<\'EOF\'\napiVersion: autoscaling.k8s.io/v1\nkind: VerticalPodAutoscaler\nmetadata:\n  name: my-app-vpa\nspec:\n  targetRef:\n    apiVersion: apps/v1\n    kind: Deployment\n    name: my-app\n  updatePolicy:\n    updateMode: "Off"\nEOF', explanation: 'Creates a VPA in Off mode. It analyses usage and emits recommendations without restarting pods.' },
          { text: 'kubectl describe vpa my-app-vpa', explanation: 'Shows the VPA status including the recommendation section with suggested CPU request, CPU limit, memory request, and memory limit values.' }
        ]
      },
      {
        id: 'kfm-chargeback',
        title: 'Module 14 — Chargeback and Showback',
        content: `
# Chargeback vs Showback: The Accountability Spectrum

## Showback
Show teams their cloud costs without financial consequences. The goal is awareness and behaviour change through visibility.
- Low friction to implement
- Does not require finance system integration
- Best starting point for organisations new to FinOps

## Chargeback
Actually charge teams for their cloud consumption, typically by adjusting internal budget allocations or inter-department billing.
- High accountability — teams feel costs directly
- Requires label/namespace compliance (untagged resources can't be charged)
- Needs finance system integration
- FinOps maturity level: Crawl → Walk → **Run**

## Building a Showback Report with Kubecost
\`\`\`bash
curl -s "http://localhost:9090/model/allocation?window=1M&aggregate=label:team&accumulate=true" \\
  | python3 -c "
import sys, json, csv
data = json.load(sys.stdin)['data'][0]
writer = csv.writer(open('showback.csv','w'))
writer.writerow(['team','totalCost','cpuCost','ramCost'])
for team, v in data.items():
    writer.writerow([team, v['totalCost'], v['cpuCost'], v['ramCost']])
print('Showback report written to showback.csv')
"
\`\`\`

## The Business Value of Chargeback
When teams receive a monthly invoice for their cloud consumption, engineering decisions change:
- Developers delete test environments after use
- Teams review idle workloads before sprints
- Architecture reviews include cost as a first-class concern
        `,
        task: 'Generate a showback CSV report from Kubecost allocation data grouped by the "team" label.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Chargeback/Showback Report Sandbox.',
          availableCommands: ['curl', 'python3', 'cat', 'clear']
        },
        commands: [
          { text: 'curl -s "http://localhost:9090/model/allocation?window=7d&aggregate=label:team&accumulate=true" -o team-costs.json', explanation: 'Pulls 7-day cost data aggregated by the team label — the input for chargeback reporting.' },
          { text: 'curl -s "http://localhost:9090/model/allocation?window=7d&aggregate=label:team&accumulate=true" -o team-costs.json && python3 -c "import json; d=json.load(open(\'team-costs.json\')); [print(f\'{t}: ${round(v[\'totalCost\'],2)}\') for t,v in d.get(\'data\',[{}])[0].items()]" 2>/dev/null || echo "Query allocation API first"', explanation: 'Prints a ranked team cost list from the saved allocation data.' }
        ]
      }
    ]
  },
  {
    courseId: 'devops-k8s',
    lessons: [
      {
        id: 'k8s-devops-foundations',
        title: 'Kubernetes Architecture for SREs',
        content: `
# Orchestration at the Edge
Kubernetes (K8s) is the de facto operating system of the cloud. For DevOps engineers, K8s is not just about running containers; it is about declarative state, automated reconciliation, and resilient distributed systems.

## The Control Plane Architecture
- **kube-apiserver**: The central nervous system. All communication flows through this REST API.
- **etcd**: The highly-available key-value store that acts as the single source of truth for cluster state.
- **kube-scheduler**: Determines which node a pod should run on based on resource availability and constraints.
- **kube-controller-manager**: Runs control loops that regulate the state of the cluster (e.g., node controller, replicaset controller).

## The Data Plane
- **kubelet**: The primary node agent that ensures containers are running in a Pod.
- **kube-proxy**: Maintains network rules on nodes, allowing network communication to your Pods from network sessions inside or outside of your cluster.
        `,
        task: 'Initialize your Kubernetes engineering context by validating the control plane health and verifying node availability.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'K8s Cluster Initialized. [Operation 1: Control Plane Verification]',
          availableCommands: ['kubectl get nodes', 'kubectl cluster-info', 'kubectl get componentstatuses', 'clear']
        },
        commands: [
          { text: 'kubectl cluster-info', explanation: 'Identifies the API server endpoint and core services.' },
          { text: 'kubectl get nodes -o wide', explanation: 'Verifies worker node readiness and IP allocations.' },
          { text: 'kubectl get componentstatuses', explanation: 'Audits the health of the etcd and scheduler subsystems.' }
        ]
      },
      ...generateFallbackLessons('devops-k8s', 'Kubernetes for DevOps Engineers', 34)
    ]
  },
  {
    courseId: 'sre-fundamentals',
    lessons: [
      {
        id: 'sre-foundations',
        title: 'SLIs, SLOs & Error Budgets',
        content: `
# Engineering Reliability as a Feature
Site Reliability Engineering (SRE) originated at Google as the practice of applying software engineering discipline to infrastructure and operations. The central insight: **reliability is a product feature**, and it must be quantified, budgeted, and traded off against velocity.

## The SRE Reliability Hierarchy

### Service Level Indicators (SLIs)
An SLI is a carefully defined quantitative measure of some aspect of the level of service provided. The most common SLIs:
- **Availability**: \`successful_requests / total_requests\`
- **Latency**: \`requests_under_300ms / total_requests\`
- **Throughput**: Requests per second served successfully
- **Error Rate**: \`5xx_responses / total_responses\`

### Service Level Objectives (SLOs)
An SLO is a target value or range of values for an SLI. Example: *"99.9% of requests must complete in under 300ms over a 28-day rolling window."*

### Error Budgets
The error budget is the inverse of your SLO. If your SLO is 99.9%, your error budget is **0.1% downtime** (~43 minutes/month). When the budget is exhausted, you halt feature releases and focus on reliability.

## The SRE Operational Toolkit
- **prometheus**: Metric collection and alerting engine
- **alertmanager**: Routes alerts to on-call channels (PagerDuty, Slack)
- **promtool**: CLI for validating Prometheus configs and rules
- **logcli**: Query Loki for distributed log aggregation
        `,
        task: 'Validate your observability stack by checking your Prometheus configuration and querying your current SLI metrics.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'SRE Observability Stack Initialized. [Operation 1: Baseline Instrumentation]',
          availableCommands: ['prometheus --version', 'promtool check config prometheus.yml', 'alertmanager --version', 'logcli version', 'clear']
        },
        commands: [
          { text: 'promtool check config prometheus.yml', explanation: 'Validates the scrape config and alerting rules for syntax errors before hot-reload.' },
          { text: 'prometheus --version', explanation: 'Verifies the monitoring engine version and confirms the binary is present.' },
          { text: 'alertmanager --version', explanation: 'Checks the alerting pipeline is configured and ready to route on-call notifications.' }
        ]
      },
      {
        id: 'sre-incident-response',
        title: 'Incident Response & Postmortems',
        content: `
# When Things Break at 3am
A mature SRE practice treats incidents as learning opportunities. The goal is not to prevent all failures (impossible), but to detect them fast, recover quickly, and prevent recurrence.

## The Incident Lifecycle

### 1. Detection
Automated alerting triggers when an SLI breaches its threshold. An alert should be **actionable** — if it wakes someone up and there is nothing they can do, it is a bug in your alerting, not a real incident.

### 2. Triage (Is this an incident?)
Use the **STAR framework**: Severity, Time-to-impact, Affected users, Response required.

### 3. Mitigation (Stop the bleeding)
The first goal is to restore service, not to find the root cause. Rollback, reroute traffic, or apply a hotfix.

### 4. Resolution & Postmortem
A **blameless postmortem** documents the timeline, root cause, and action items. The emphasis is on **systemic fixes**, not individual blame.

## Key Metrics (DORA)
- **MTTR** (Mean Time to Recover): How quickly can you restore service?
- **MTTD** (Mean Time to Detect): How fast does your alerting fire?
- **Change Failure Rate**: What percentage of deployments cause incidents?
        `,
        task: 'Inspect the active alert queue and identify any firing alerts that require immediate triage.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Incident Response Console. Check active alert status.',
          availableCommands: ['curl http://localhost:9093/api/v2/alerts', 'promtool check rules alerts.yml', 'logcli query', 'clear']
        },
        commands: [
          { text: 'curl http://localhost:9093/api/v2/alerts', explanation: 'Queries the Alertmanager API for all currently firing alerts.' },
          { text: 'promtool check rules alerts.yml', explanation: 'Validates the syntax and logic of alerting rules before applying them.' },
          { text: 'logcli query \'{level="error"}\' --limit 20', explanation: 'Streams the most recent error-level logs to assist with triage.' }
        ]
      },
      ...generateFallbackLessons('sre-fundamentals', 'Site Reliability Engineering', 23)
    ]
  },
  {
    courseId: 'devops-monitoring',
    lessons: [
      {
        id: 'observability-triad',
        title: 'The Observability Triad: Metrics, Logs & Traces',
        content: `
# Full-Stack Observability Engineering
In a distributed system, you cannot rely on a developer sitting at a terminal watching a running process. Observability is the discipline of instrumenting systems so they can be understood entirely from their external outputs.

## The Three Pillars

### 1. Metrics (Prometheus + Grafana)
Metrics are numeric measurements sampled over time. They are the most efficient way to track aggregate system health.
- **Counters**: Always increase (e.g., \`http_requests_total\`)
- **Gauges**: Can go up or down (e.g., \`memory_usage_bytes\`)
- **Histograms**: Track distribution of values (e.g., request latency buckets)

### 2. Logs (Loki / ELK Stack)
Logs provide the detailed, event-level narrative of what happened and when. In a K8s environment, logs are streamed from pod stdout/stderr and aggregated by agents like Promtail or Fluentd.

### 3. Traces (Jaeger / Tempo)
A distributed trace follows a single request as it travels through multiple microservices. Each unit of work is a **span**, and the collection of spans forms a **trace**. Traces are critical for identifying latency bottlenecks in complex systems.

## The Stack in Practice
- **Prometheus**: Scrapes metrics from exporters every 15s
- **Grafana**: Visualizes metrics with configurable dashboards and alerts
- **Loki**: Log aggregation queried via \`logcli\`
- **Jaeger**: Distributed tracing UI and query API
        `,
        task: 'Initialize the observability stack by verifying all three pillars — check Prometheus metrics, query Loki logs, and inspect the Jaeger tracing endpoint.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Observability Stack Initialized. [Operation 1: Full-Stack Instrumentation Audit]',
          availableCommands: ['prometheus --version', 'promtool check config prometheus.yml', 'logcli version', 'curl http://localhost:16686/api/services', 'clear']
        },
        commands: [
          { text: 'promtool check config prometheus.yml', explanation: 'Validates the metric scrape configuration and alerting rules before reload.' },
          { text: 'logcli version', explanation: 'Verifies the Loki query CLI is available for log streaming.' },
          { text: 'curl http://localhost:16686/api/services', explanation: 'Queries the Jaeger API to list all traced services in the environment.' }
        ]
      },
      {
        id: 'prometheus-alerting',
        title: 'Alerting Rules & PromQL Engineering',
        content: `
# Turning Metrics Into Actionable Alerts
A metric is useless without an alert. PromQL (Prometheus Query Language) is what transforms raw time-series data into SLI dashboards and on-call triggers.

## PromQL Fundamentals
- **Instant Vector**: \`up\` — Returns the current value of the \`up\` metric for all targets
- **Range Vector**: \`rate(http_requests_total[5m])\` — Computes per-second request rate over 5 minutes
- **Aggregation**: \`sum(rate(http_requests_total[5m])) by (service)\` — Groups rate by service label

## Writing High-Quality Alert Rules
A good alert rule has four properties:
1. **Accuracy**: It fires only when something is actually wrong
2. **Actionability**: The on-call engineer knows what to do
3. **Context**: Labels provide enough information to triage
4. **Deduplication**: Routing in Alertmanager prevents alert storms

\`\`\`yaml
# Example: SLO Breach Alert
- alert: HighErrorRate
  expr: rate(http_requests_total{status=~"5.."}[5m]) / rate(http_requests_total[5m]) > 0.01
  for: 5m
  labels:
    severity: page
  annotations:
    summary: "Error rate above 1% SLO threshold"
\`\`\`
        `,
        task: 'Validate your alerting rule file and check whether any rules are currently in a firing or pending state.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'PromQL & Alerting Sandbox. Validate your rules and query metrics.',
          availableCommands: ['promtool check rules alerts.yml', 'curl http://localhost:9090/api/v1/alerts', 'promtool query instant http://localhost:9090 up', 'clear']
        },
        commands: [
          { text: 'promtool check rules alerts.yml', explanation: 'Parses the alerting rule YAML and reports any syntax or logic errors.' },
          { text: 'curl http://localhost:9090/api/v1/alerts', explanation: 'Queries the Prometheus API for all currently active alerts and their state.' },
          { text: 'promtool query instant http://localhost:9090 up', explanation: 'Executes an instant PromQL query to verify target scrape health.' }
        ]
      },
      ...generateFallbackLessons('devops-monitoring', 'Monitoring & Observability', 18)
    ]
  },
  {
    courseId: 'devsecops-pipeline',
    lessons: [
      {
        id: 'devsecops-shift-left',
        title: 'Shift-Left Security: The DevSecOps Philosophy',
        content: `
# Security Is an Engineering Problem
Traditional security was a gate at the end of the delivery pipeline — a final audit before release. This model is incompatible with the velocity of modern DevOps. **DevSecOps** embeds security at every stage of the development lifecycle, treating it as code, not bureaucracy.

## The "Shift Left" Principle
"Shifting left" means moving security verification earlier in the pipeline, where fixes are **10x cheaper** and faster:
- **Pre-commit**: Git hooks running \`gitleaks\` or \`detect-secrets\` to prevent credential exposure
- **Build Stage**: SAST scanning with \`Semgrep\` or \`SonarQube\`
- **Artefact Stage**: Container image scanning with \`Trivy\` or \`Grype\`
- **Deployment Stage**: IaC scanning with \`Checkov\` and runtime threat detection with \`Falco\`

## The DevSecOps Toolchain
| Stage | Tool | Purpose |
|---|---|---|
| Code | Semgrep | Static analysis for security patterns |
| Dependencies | Snyk / OWASP | Software composition analysis (SCA) |
| Container | Trivy | CVE scanning for images and filesystems |
| IaC | Checkov | Misconfiguration detection in Terraform/K8s |
| Runtime | Falco | Kernel-level threat detection in containers |
| Secrets | Gitleaks | Prevent credential leaks before commit |
        `,
        task: 'Initialize your DevSecOps toolchain by verifying all scanning utilities are available and operational.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'DevSecOps Pipeline Initialized. [Operation 1: Security Toolchain Verification]',
          availableCommands: ['trivy --version', 'snyk --version', 'checkov --version', 'gitleaks version', 'semgrep --version', 'clear']
        },
        commands: [
          { text: 'trivy --version', explanation: 'Verifies the container and filesystem vulnerability scanner is ready.' },
          { text: 'checkov --version', explanation: 'Confirms the IaC misconfiguration scanner is installed for Terraform and K8s audits.' },
          { text: 'gitleaks version', explanation: 'Validates the secret detection tool is active to prevent credential leaks in commits.' }
        ]
      },
      {
        id: 'devsecops-scanning',
        title: 'SAST, SCA & Container Scanning in CI/CD',
        content: `
# Automating Security Gates in Your Pipeline
Security scanning must be automated, not manual. Every pull request should trigger a suite of security checks that act as mandatory quality gates — a build that fails a critical CVE check should not be promoted.

## Static Application Security Testing (SAST)
SAST analyses source code **without executing it**, identifying insecure coding patterns:
- SQL injection vulnerabilities
- Hardcoded credentials
- Insecure cryptographic functions
- Path traversal risks

\`\`\`bash
# Scan a Python codebase for security issues
semgrep --config=p/python-security ./src
\`\`\`

## Software Composition Analysis (SCA)
SCA inventories your third-party dependencies and maps them against the **National Vulnerability Database (NVD)**:
\`\`\`bash
# Check for CVEs in project dependencies
snyk test --severity-threshold=high
\`\`\`

## Container Image Scanning
Before pushing an image to a registry, scan all OS packages and application libraries:
\`\`\`bash
# Scan a container image for critical vulnerabilities
trivy image --exit-code 1 --severity CRITICAL nginx:latest
\`\`\`
The \`--exit-code 1\` flag ensures the pipeline **fails** if critical CVEs are found, making this a true security gate.
        `,
        task: 'Run a full security scan of a container image and check the IaC manifests for misconfigurations.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Security Scanning Pipeline Active. [Operation 2: Automated Vulnerability Audit]',
          availableCommands: ['trivy image nginx:latest', 'trivy fs .', 'checkov -d .', 'snyk test', 'semgrep --version', 'clear']
        },
        commands: [
          { text: 'trivy image nginx:latest', explanation: 'Scans the nginx container image for known OS and library CVEs.' },
          { text: 'checkov -d .', explanation: 'Audits all Terraform and Kubernetes YAML files in the current directory for security misconfigurations.' },
          { text: 'trivy fs .', explanation: 'Scans the local filesystem for vulnerabilities in application dependencies.' }
        ]
      },
      ...generateFallbackLessons('devsecops-pipeline', 'DevSecOps Engineering', 28)
    ]
  },
  {
    courseId: 'gitops-argo-flux',
    lessons: [
      {
        id: 'gitops-declarative-state',
        title: 'Git as the Single Source of Truth',
        content: `
# GitOps: Declarative Desired-State Management
GitOps is an operational framework where Git is the single source of truth for both application code **and** infrastructure state. Instead of running imperative commands against a cluster, you commit declarative manifests to a repository, and an automated agent ensures the live environment matches.

## Why GitOps?
- **Auditability**: Every change is a Git commit with an author, timestamp, and diff.
- **Rollback**: Reverting infrastructure is as simple as \`git revert\`.
- **Security**: No direct \`kubectl\` access needed — the reconciliation agent handles it.
- **Consistency**: Drift between desired and actual state is automatically detected and corrected.

## The Two GitOps Models

### Push-based (Traditional CI/CD)
The pipeline pushes changes to the cluster after build. Requires cluster credentials in the CI system.

### Pull-based (ArgoCD / Flux)
An in-cluster agent continuously watches the Git repo and **pulls** changes into the cluster. No external system needs cluster access.

## Core Tools
- **ArgoCD**: Declarative application delivery with a rich UI and RBAC
- **Flux**: Lightweight, composable GitOps toolkit from the CNCF
        `,
        task: 'Initialize the GitOps control plane by verifying both ArgoCD and Flux are operational and connected to the target cluster.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'GitOps Control Plane Initialized. [Operation 1: Reconciliation Engine Verification]',
          availableCommands: ['argocd version --client', 'argocd app list', 'flux version', 'flux get kustomizations', 'kubectl get ns argocd', 'clear']
        },
        commands: [
          { text: 'argocd version --client', explanation: 'Verifies the ArgoCD CLI is installed and reports the client version.' },
          { text: 'flux version', explanation: 'Confirms the Flux CLI and its in-cluster controllers are running.' },
          { text: 'kubectl get ns argocd', explanation: 'Validates that the ArgoCD namespace exists in the target cluster.' }
        ]
      },
      {
        id: 'gitops-argocd-sync',
        title: 'ArgoCD Application Synchronization',
        content: `
# Managing Applications with ArgoCD
In ArgoCD, an "Application" is a custom resource that maps a Git repository path to a Kubernetes namespace. ArgoCD continuously compares the **desired state** (Git) with the **live state** (cluster) and reports the sync status.

## Application Sync States
- **Synced**: The live state matches Git — everything is healthy.
- **OutOfSync**: Someone made a manual change, or a new commit hasn't been applied yet.
- **Unknown**: ArgoCD cannot determine the state (usually a connectivity issue).

## Sync Strategies
1. **Manual Sync**: An operator explicitly triggers reconciliation.
2. **Auto-Sync**: ArgoCD automatically applies any new Git commits.
3. **Self-Heal**: If someone makes a manual \`kubectl\` change, ArgoCD reverts it to match Git.

## Practical Workflow
\`\`\`bash
# Create an ArgoCD Application pointing to a Git repo
argocd app create web-app \\
  --repo https://github.com/org/k8s-manifests.git \\
  --path apps/web \\
  --dest-server https://kubernetes.default.svc \\
  --dest-namespace production

# Trigger a sync
argocd app sync web-app

# Check sync and health status
argocd app get web-app
\`\`\`
        `,
        task: 'List the current ArgoCD applications, identify any that are OutOfSync, and trigger a reconciliation.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'ArgoCD Application Manager. [Operation 2: Sync Reconciliation]',
          availableCommands: ['argocd app list', 'argocd app get web-app', 'argocd app sync web-app', 'argocd app diff web-app', 'clear']
        },
        commands: [
          { text: 'argocd app list', explanation: 'Lists all registered applications and their current sync/health status.' },
          { text: 'argocd app sync web-app', explanation: 'Triggers a reconciliation to bring the live cluster state in line with Git.' },
          { text: 'argocd app diff web-app', explanation: 'Shows the exact differences between the Git manifests and the live cluster resources.' }
        ]
      },
      ...generateFallbackLessons('gitops-argo-flux', 'GitOps Engineering', 20)
    ]
  },
  {
    courseId: 'pulumi-automation',
    lessons: [
      {
        id: 'pulumi-foundations',
        title: 'IaC with Real Programming Languages',
        content: `
# Beyond HCL: Infrastructure in TypeScript, Python & Go
Pulumi is a modern Infrastructure as Code platform that lets you define cloud resources using **general-purpose programming languages** instead of domain-specific configuration languages like HCL or YAML.

## Why Pulumi?
- **Full Language Power**: Use loops, conditionals, functions, classes, and package managers you already know.
- **Type Safety**: Catch misconfigurations at compile time, not at \`apply\` time.
- **Testing**: Write unit tests for your infrastructure using standard testing frameworks (Jest, pytest, Go testing).
- **Reusability**: Publish infrastructure components as npm packages, PyPI modules, or Go modules.

## Pulumi vs Terraform
| Feature | Pulumi | Terraform |
|---|---|---|
| Language | TypeScript, Python, Go, C#, Java | HCL (proprietary DSL) |
| State | Managed (Pulumi Cloud) or self-hosted | Remote backend (S3, Azure Blob) |
| Testing | Native unit/integration tests | Limited (Terratest external) |
| IDE Support | Full IntelliSense, type checking | Basic HCL syntax highlighting |

## Core Concepts
1. **Projects**: A directory with a \`Pulumi.yaml\` manifest
2. **Stacks**: Environment-specific instances (dev, staging, prod)
3. **Resources**: Cloud objects declared as code (\`new aws.s3.Bucket()\`)
4. **Outputs**: Values exported for use by other stacks or downstream systems
        `,
        task: 'Initialize a new Pulumi project and verify your cloud provider credentials are configured.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Pulumi CLI Initialized. [Operation 1: Project Bootstrapping]',
          availableCommands: ['pulumi version', 'pulumi new', 'pulumi stack ls', 'pulumi config', 'ls', 'clear']
        },
        commands: [
          { text: 'pulumi version', explanation: 'Verifies the Pulumi CLI is installed and reports the engine version.' },
          { text: 'pulumi stack ls', explanation: 'Lists all available stacks (environments) for the current project.' },
          { text: 'pulumi config', explanation: 'Displays the configuration values for the active stack, including cloud provider settings.' }
        ]
      },
      {
        id: 'pulumi-stacks-state',
        title: 'Stack Management & State Operations',
        content: `
# Managing Environments with Pulumi Stacks
Each Pulumi stack represents an isolated deployment of your infrastructure — typically mapped to environments like \`dev\`, \`staging\`, and \`prod\`. Unlike Terraform workspaces, Pulumi stacks are first-class citizens with their own configuration and secrets.

## Stack Lifecycle
\`\`\`bash
# Create a new stack
pulumi stack init staging

# Switch between stacks
pulumi stack select prod

# Preview changes before applying
pulumi preview

# Deploy the infrastructure
pulumi up

# Tear down all resources
pulumi destroy
\`\`\`

## State Management
Pulumi state can be stored in:
- **Pulumi Cloud** (default): Managed backend with encryption, history, and RBAC
- **Self-managed**: S3, Azure Blob, GCS, or local filesystem

## Secrets Encryption
Pulumi encrypts secrets in state by default. You can use:
- Pulumi Cloud encryption (default)
- AWS KMS, Azure Key Vault, GCP KMS
- Passphrase-based encryption for local development

\`\`\`bash
# Set a secret configuration value
pulumi config set --secret dbPassword SuperSecret123

# View the encrypted config
pulumi config
\`\`\`
        `,
        task: 'Create a new stack, preview the infrastructure changes, and inspect the current state.',
        demoType: 'terminal',
        demoConfig: {
          initialMessage: 'Stack Management Console. [Operation 2: Multi-Environment Orchestration]',
          availableCommands: ['pulumi stack ls', 'pulumi stack init dev', 'pulumi preview', 'pulumi up', 'pulumi stack export', 'clear']
        },
        commands: [
          { text: 'pulumi preview', explanation: 'Generates a detailed execution plan showing resources to be created, updated, or deleted.' },
          { text: 'pulumi stack export', explanation: 'Exports the current stack state for backup or migration purposes.' },
          { text: 'pulumi config set --secret dbPassword test123', explanation: 'Stores an encrypted secret in the stack configuration.' }
        ]
      },
      ...generateFallbackLessons('pulumi-automation', 'Pulumi IaC Mastery', 26)
    ]
  }
];
