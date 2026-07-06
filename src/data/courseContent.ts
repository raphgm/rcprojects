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
  },
    {
      courseId: "blockchain-fundamentals",
      lessons: [
        {
          id: "introduction-to-blockchain",
          title: "Introduction to Blockchain",
          content: "# What is Blockchain?\n\nBlockchain is a decentralized, distributed ledger technology that allows multiple parties to record and verify transactions without the need for a central authority. It is a chain of blocks, each containing a set of transactions, that are linked together through cryptographic hashes.\n\n## Key Characteristics of Blockchain\n\n* Decentralized: Blockchain operates on a peer-to-peer network, where nodes work together to validate transactions and maintain the ledger.\n* Distributed: The blockchain is stored on multiple nodes, making it resistant to censorship and tampering.\n* Immutable: The blockchain is a permanent and unalterable record of all transactions.\n* Transparent: All transactions are recorded publicly, allowing anyone to view the entire history of the blockchain.\n\n## Types of Blockchain\n\n* Public Blockchain: Open to anyone, where anyone can participate in the network and validate transactions. Examples include Bitcoin and Ethereum.\n* Private Blockchain: Restricted to a specific group of users, where only authorized parties can participate in the network and validate transactions. Examples include Hyperledger Fabric and Corda.",
          task: "Explain the key characteristics of blockchain.",
          demoType: "terminal",
          commands: [
            {
              text: "git clone https://github.com/bitcoin/bitcoin.git",
              explanation: "Clone the Bitcoin repository to explore its source code and understand how blockchain technology is implemented."
            }
          ]
        },
        {
          id: "blockchain-components",
          title: "Blockchain Components",
          content: "# Blockchain Components\n\nA blockchain consists of several key components that work together to enable the decentralized and distributed nature of the technology.\n\n## Blocks\n\n* A block is a collection of transactions that are verified and added to the blockchain.\n* Each block contains a unique identifier, known as a block hash, that links it to the previous block in the chain.\n\n## Transactions\n\n* A transaction is a transfer of value between two parties on the blockchain.\n* Transactions are verified by nodes on the network and added to a block.\n\n## Mining\n\n* Mining is the process of verifying transactions and adding them to a block.\n* Miners use powerful computers to solve complex mathematical problems, which helps to secure the blockchain and verify transactions.\n\n## Consensus Mechanisms\n\n* Consensus mechanisms are used to validate transactions and ensure that all nodes on the network agree on the state of the blockchain.\n* Examples include Proof of Work (PoW) and Proof of Stake (PoS).",
          task: "Describe the role of mining in blockchain.",
          demoType: "terminal",
          commands: [
            {
              text: "docker run -d --name miner -p 3030:3030 ethereum/client-go",
              explanation: "Run an Ethereum client in Docker to simulate mining and understand how it works."
            }
          ]
        },
        {
          id: "smart-contracts",
          title: "Smart Contracts",
          content: "# Smart Contracts\n\nSmart contracts are self-executing contracts with the terms of the agreement written directly into lines of code. They are stored and replicated on the blockchain, allowing for secure, transparent, and tamper-proof execution.\n\n## Benefits of Smart Contracts\n\n* Autonomy: Smart contracts can execute automatically when certain conditions are met.\n* Transparency: All transactions and interactions with the smart contract are recorded publicly on the blockchain.\n* Security: Smart contracts are resistant to tampering and censorship.\n\n## Types of Smart Contracts\n\n* Simple Contracts: Basic contracts that perform a single task, such as transferring value.\n* Complex Contracts: Contracts that perform multiple tasks, such as executing a series of transactions.\n\n## Smart Contract Development\n\n* Solidity: A programming language used to develop smart contracts on the Ethereum blockchain.\n* Truffle Suite: A set of tools used to develop, deploy, and manage smart contracts.",
          task: "Explain the benefits of smart contracts.",
          demoType: "terminal",
          commands: [
            {
              text: "truffle compile",
              explanation: "Compile a smart contract using Truffle Suite to understand how it works."
            }
          ]
        },
        {
          id: "blockchain-security",
          title: "Blockchain Security",
          content: "# Blockchain Security\n\nBlockchain security is a critical aspect of the technology, as it ensures the integrity and trustworthiness of the network.\n\n## Types of Attacks\n\n* 51% Attack: An attack where a group of miners control more than 50% of the network's mining power, allowing them to manipulate the blockchain.\n* Reentrancy Attack: An attack where a contract is exploited to drain funds from a smart contract.\n\n## Security Measures\n\n* Encryption: Data is encrypted to prevent unauthorized access.\n* Access Control: Only authorized parties can interact with the blockchain.\n* Regular Updates: The blockchain is regularly updated to patch vulnerabilities and improve security.\n\n## Best Practices\n\n* Use secure coding practices when developing smart contracts.\n* Regularly update and patch smart contracts.\n* Use secure wallets and storage solutions.",
          task: "Describe a 51% attack on a blockchain.",
          demoType: "terminal",
          commands: [
            {
              text: "git clone https://github.com/ethereum/solidity.git",
              explanation: "Clone the Solidity repository to explore its source code and understand how blockchain security is implemented."
            }
          ]
        }
      ]
    },
    {
      courseId: "web3-decentralized-app-dev",
      lessons: [
        {
          id: "lesson-1-smart-contracts",
          title: "Introduction to Smart Contracts and Web3 Development",
          content: "# Introduction to Smart Contracts and Web3 Development\n\nSmart contracts are self-executing contracts with the terms of the agreement written directly into lines of code. They are stored and replicated on a blockchain, a decentralized, distributed ledger technology. In this lesson, we will cover the basics of smart contracts and how to develop them using Web3 technologies.\n\n## Prerequisites\n\n* Basic understanding of blockchain technology\n* Familiarity with a programming language such as Solidity\n\n## What You Will Learn\n\n* Introduction to smart contracts and their benefits\n* How to write and deploy smart contracts using Solidity\n* Interacting with smart contracts using Web3.js\n\n## Step-by-Step Instructions\n\n1. Install Truffle Suite using npm: `npm install -g truffle`",
          task: "Install Truffle Suite using npm.",
          demoType: "terminal",
          commands: [
            {
              text: "npm install -g truffle",
              explanation: "Install Truffle Suite using npm to manage and deploy smart contracts."
            },
            {
              text: "truffle init",
              explanation: "Create a new Truffle project using the `truffle init` command."
            }
          ]
        },
        {
          id: "lesson-2-web3-js",
          title: "Using Web3.js to Interact with Smart Contracts",
          content: "# Using Web3.js to Interact with Smart Contracts\n\nWeb3.js is a JavaScript library that allows you to interact with the Ethereum blockchain and smart contracts. In this lesson, we will cover how to use Web3.js to call functions on a smart contract and retrieve data from the blockchain.\n\n## Prerequisites\n\n* Completed Lesson 1: Introduction to Smart Contracts and Web3 Development\n* Familiarity with Web3.js\n\n## What You Will Learn\n\n* How to use Web3.js to call functions on a smart contract\n* How to retrieve data from the blockchain using Web3.js\n\n## Step-by-Step Instructions\n\n1. Install Web3.js using npm: `npm install web3`",
          task: "Install Web3.js using npm.",
          demoType: "terminal",
          commands: [
            {
              text: "npm install web3",
              explanation: "Install Web3.js using npm to interact with the Ethereum blockchain."
            },
            {
              text: "const Web3 = require('web3');",
              explanation: "Import the Web3.js library in your JavaScript code."
            }
          ]
        },
        {
          id: "lesson-3-decentralized-storage",
          title: "Decentralized Storage Solutions for Web3 Applications",
          content: "# Decentralized Storage Solutions for Web3 Applications\n\nDecentralized storage solutions allow you to store and retrieve data in a decentralized manner, without relying on a centralized server. In this lesson, we will cover the basics of decentralized storage solutions and how to use them in your Web3 applications.\n\n## Prerequisites\n\n* Completed Lesson 1: Introduction to Smart Contracts and Web3 Development\n* Familiarity with decentralized storage solutions\n\n## What You Will Learn\n\n* Introduction to decentralized storage solutions\n* How to use decentralized storage solutions in your Web3 applications\n\n## Step-by-Step Instructions\n\n1. Install IPFS using npm: `npm install ipfs`",
          task: "Install IPFS using npm.",
          demoType: "terminal",
          commands: [
            {
              text: "npm install ipfs",
              explanation: "Install IPFS using npm to enable decentralized storage in your Web3 applications."
            },
            {
              text: "const ipfs = require('ipfs');",
              explanation: "Import the IPFS library in your JavaScript code."
            }
          ]
        },
        {
          id: "lesson-4-security-best-practices",
          title: "Security Best Practices for Web3 Development",
          content: "# Security Best Practices for Web3 Development\n\nSecurity is a critical aspect of Web3 development, as your application will be interacting with sensitive data and smart contracts. In this lesson, we will cover security best practices for Web3 development and how to implement them in your applications.\n\n## Prerequisites\n\n* Completed Lesson 1: Introduction to Smart Contracts and Web3 Development\n* Familiarity with security best practices\n\n## What You Will Learn\n\n* Introduction to security best practices for Web3 development\n* How to implement security best practices in your Web3 applications\n\n## Step-by-Step Instructions\n\n1. Use secure coding practices to prevent common vulnerabilities",
          task: "Use secure coding practices to prevent common vulnerabilities.",
          demoType: "terminal",
          commands: [
            {
              text: "npm install -g eslint",
              explanation: "Install ESLint using npm to enforce secure coding practices."
            },
            {
              text: "eslint --init",
              explanation: "Initialize ESLint to enforce secure coding practices in your Web3 applications."
            }
          ]
        }
      ]
    },
    {
      courseId: "prompt-engineering",
      lessons: [
        {
          id: "prompt-engineering-basics",
          title: "Introduction to Prompt Engineering",
          content: "# What is Prompt Engineering?\n\nPrompt engineering is the process of designing and optimizing text prompts to elicit specific responses from AI models. It involves understanding the capabilities and limitations of these models and crafting prompts that effectively communicate the desired output.\n\n## Key Concepts\n\n* **Prompt design**: The process of creating text prompts that are clear, concise, and effective.\n* **Model understanding**: The ability to comprehend how AI models process and respond to input.\n* **Optimization techniques**: Methods for refining prompts to achieve better results.\n\n## Best Practices\n\n* **Keep it simple**: Avoid complex language and focus on clear, concise prompts.\n* **Use specific language**: Avoid ambiguity and use precise terms to convey meaning.\n* **Test and refine**: Continuously evaluate and improve prompts based on model output.",
          task: "Explain the basics of prompt engineering to a colleague.",
          demoType: "terminal",
          commands: [
            {
              text: "pip install transformers",
              explanation: "Install the Transformers library, which provides a suite of tools for natural language processing tasks."
            },
            {
              text: "python -m transformers.example",
              explanation: "Run a sample script from the Transformers library to demonstrate its capabilities."
            }
          ]
        },
        {
          id: "prompt-engineering-techniques",
          title: "Advanced Prompt Engineering Techniques",
          content: "# Techniques for Effective Prompt Engineering\n\n## 1. **Prompt Chaining**: Combining multiple prompts to achieve a specific outcome.\n\n### Example\n\nSuppose we want to generate a product description based on a set of product features. We can use prompt chaining to first generate a list of features and then use that list to generate the description.\n\n## 2. **Prompt Refining**: Iteratively refining prompts to achieve better results.\n\n### Example\n\nSuppose we want to generate a poem based on a set of keywords. We can start with a basic prompt and then refine it based on the model's output to achieve a more desired result.\n\n## 3. **Prompt Embedding**: Incorporating external knowledge into prompts to improve model performance.\n\n### Example\n\nSuppose we want to generate a text summary based on a set of articles. We can use prompt embedding to incorporate the article titles and abstracts into the prompt to improve the model's understanding of the topic.",
          task: "Apply prompt chaining to generate a product description.",
          demoType: "terminal",
          commands: [
            {
              text: "python -m transformers.example prompt_chaining",
              explanation: "Run a sample script that demonstrates prompt chaining."
            },
            {
              text: "pip install pandas",
              explanation: "Install the Pandas library, which provides data structures and functions for efficiently handling structured data."
            }
          ]
        },
        {
          id: "prompt-engineering-tools",
          title: "Tools for Prompt Engineering",
          content: "# Tools for Effective Prompt Engineering\n\n## 1. **Transformers**: A library for natural language processing tasks, including prompt engineering.\n\n### Example\n\nSuppose we want to generate a text summary based on a set of articles. We can use the Transformers library to create a prompt that incorporates the article titles and abstracts.\n\n## 2. **NLTK**: A library for natural language processing tasks, including tokenization, stemming, and lemmatization.\n\n### Example\n\nSuppose we want to analyze the sentiment of a text based on a set of keywords. We can use the NLTK library to tokenize the text and then use a sentiment analysis tool to determine the sentiment.\n\n## 3. **spaCy**: A library for natural language processing tasks, including entity recognition, language modeling, and text classification.\n\n### Example\n\nSuppose we want to identify the entities in a text based on a set of keywords. We can use the spaCy library to create a model that recognizes the entities and then use that model to identify the entities in the text.",
          task: "Install the Transformers library and use it to generate a text summary.",
          demoType: "terminal",
          commands: [
            {
              text: "pip install transformers",
              explanation: "Install the Transformers library."
            },
            {
              text: "python -m transformers.example text_summary",
              explanation: "Run a sample script that demonstrates text summarization using the Transformers library."
            }
          ]
        },
        {
          id: "prompt-engineering-best-practices",
          title: "Best Practices for Prompt Engineering",
          content: "# Best Practices for Effective Prompt Engineering\n\n## 1. **Keep it simple**: Avoid complex language and focus on clear, concise prompts.\n\n### Example\n\nSuppose we want to generate a text summary based on a set of articles. We can use a simple prompt that incorporates the article titles and abstracts.\n\n## 2. **Use specific language**: Avoid ambiguity and use precise terms to convey meaning.\n\n### Example\n\nSuppose we want to identify the entities in a text based on a set of keywords. We can use specific language to describe the entities and then use a model to identify them.\n\n## 3. **Test and refine**: Continuously evaluate and improve prompts based on model output.\n\n### Example\n\nSuppose we want to generate a poem based on a set of keywords. We can start with a basic prompt and then refine it based on the model's output to achieve a more desired result.",
          task: "Explain the best practices for prompt engineering to a colleague.",
          demoType: "terminal",
          commands: [
            {
              text: "pip install transformers",
              explanation: "Install the Transformers library, which provides a suite of tools for natural language processing tasks."
            },
            {
              text: "python -m transformers.example best_practices",
              explanation: "Run a sample script that demonstrates best practices for prompt engineering."
            }
          ]
        }
      ]
    },
    {
      courseId: "generative-ai",
      lessons: [
        {
          id: "introduction-to-generative-ai",
          title: "Introduction to Generative AI Models",
          content: "# What are Generative AI Models?\n\nGenerative AI models are a type of machine learning model that can generate new, synthetic data that resembles existing data. They are trained on large datasets and can learn patterns and relationships within the data, allowing them to generate new data that is similar in style and structure.\n\nTypes of Generative AI Models\n\nThere are several types of generative AI models, including:\n\n* Generative Adversarial Networks (GANs)\n* Variational Autoencoders (VAEs)\n* Autoencoders\n* Recurrent Neural Networks (RNNs)\n\nEach of these models has its own strengths and weaknesses, and is suited to different types of data and applications.\n\n# Applications of Generative AI Models\n\nGenerative AI models have a wide range of applications, including:\n\n* Data augmentation\n* Image and video generation\n* Music and audio generation\n* Text generation\n\n# Challenges and Limitations\n\nWhile generative AI models have many potential applications, they also have several challenges and limitations, including:\n\n* Mode collapse\n* Lack of diversity\n* Difficulty in training\n\n# Conclusion\n\nIn this lesson, we introduced the concept of generative AI models and discussed their types, applications, and challenges. In the next lesson, we will dive deeper into the implementation of generative AI models using Python and TensorFlow.",
          task: "Explain the concept of generative AI models and their applications.",
          demoType: "terminal",
          commands: [
            {
              text: "pip install tensorflow",
              explanation: "Install the TensorFlow library, which is required for implementing generative AI models."
            },
            {
              text: "import tensorflow as tf",
              explanation: "Import the TensorFlow library and assign it the alias 'tf'."
            }
          ]
        },
        {
          id: "implementing-generative-ai-models",
          title: "Implementing Generative AI Models using Python and TensorFlow",
          content: "# Implementing a Generative Adversarial Network (GAN)\n\nIn this section, we will implement a simple GAN using Python and TensorFlow. The GAN will consist of two neural networks: a generator and a discriminator.\n\n# Generator Network\n\nThe generator network will take a random noise vector as input and produce a synthetic image. The generator network will consist of several layers, including a convolutional layer, a transposed convolutional layer, and a final convolutional layer.\n\n# Discriminator Network\n\nThe discriminator network will take an image as input and produce a probability that the image is real. The discriminator network will consist of several layers, including a convolutional layer, a pooling layer, and a final dense layer.\n\n# Training the GAN\n\nTo train the GAN, we will use the Adam optimizer and the binary cross-entropy loss function. We will also use a batch size of 32 and a learning rate of 0.001.\n\n# Conclusion\n\nIn this lesson, we implemented a simple GAN using Python and TensorFlow. We discussed the architecture of the generator and discriminator networks, as well as the training process.",
          task: "Implement a GAN using Python and TensorFlow.",
          demoType: "terminal",
          commands: [
            {
              text: "from tensorflow.keras.layers import Dense, Reshape, Flatten",
              explanation: "Import the necessary layers from the TensorFlow Keras API."
            },
            {
              text: "generator = Sequential()\n    generator.add(Dense(7 * 7 * 128, input_dim=100, activation='relu'))\n    generator.add(Reshape((7, 7, 128)))\n    generator.add(BatchNormalization())\n    generator.add(UpSampling2D())\n    generator.add(Conv2D(64, kernel_size=3, padding='same'))\n    generator.add(Activation('relu'))\n    generator.add(BatchNormalization())\n    generator.add(Conv2D(1, kernel_size=3, padding='same'))\n    generator.add(Activation('tanh'))",
              explanation: "Define the generator network using the Sequential API."
            }
          ]
        },
        {
          id: "working-with-generative-ai-models",
          title: "Working with Generative AI Models",
          content: "# Data Augmentation\n\nGenerative AI models can be used for data augmentation, which involves generating new data that is similar to existing data. This can be useful for training machine learning models, as it can increase the size and diversity of the training dataset.\n\n# Image and Video Generation\n\nGenerative AI models can also be used for image and video generation, which involves generating new images or videos that are similar to existing images or videos. This can be useful for applications such as video editing and special effects.\n\n# Music and Audio Generation\n\nGenerative AI models can also be used for music and audio generation, which involves generating new music or audio that is similar to existing music or audio. This can be useful for applications such as music composition and audio editing.\n\n# Text Generation\n\nGenerative AI models can also be used for text generation, which involves generating new text that is similar to existing text. This can be useful for applications such as chatbots and language translation.\n\n# Conclusion\n\nIn this lesson, we discussed how to work with generative AI models, including data augmentation, image and video generation, music and audio generation, and text generation.",
          task: "Explain how to work with generative AI models.",
          demoType: "terminal",
          commands: [
            {
              text: "import numpy as np",
              explanation: "Import the NumPy library, which is required for working with generative AI models."
            },
            {
              text: "np.random.seed(0)",
              explanation: "Set the random seed for reproducibility."
            }
          ]
        },
        {
          id: "advanced-topics-in-generative-ai",
          title: "Advanced Topics in Generative AI",
          content: "# Mode Collapse\n\nMode collapse is a common issue in generative AI models, where the model generates a limited number of modes or patterns. This can be caused by a variety of factors, including the architecture of the model, the quality of the training data, and the optimization algorithm used.\n\n# Lack of Diversity\n\nLack of diversity is another common issue in generative AI models, where the model generates a limited number of diverse samples. This can be caused by a variety of factors, including the architecture of the model, the quality of the training data, and the optimization algorithm used.\n\n# Difficulty in Training\n\nDifficulty in training is a common issue in generative AI models, where the model is difficult to train due to a variety of factors, including the architecture of the model, the quality of the training data, and the optimization algorithm used.\n\n# Conclusion\n\nIn this lesson, we discussed advanced topics in generative AI, including mode collapse, lack of diversity, and difficulty in training.",
          task: "Explain the advanced topics in generative AI.",
          demoType: "terminal",
          commands: [
            {
              text: "import matplotlib.pyplot as plt",
              explanation: "Import the Matplotlib library, which is required for visualizing the results of the generative AI model."
            },
            {
              text: "plt.imshow(image, cmap='gray')",
              explanation: "Visualize the generated image using Matplotlib."
            }
          ]
        }
      ]
    },
    {
      courseId: "ai-agents",
      lessons: [
        {
          id: "introduction-to-ai-agents",
          title: "Introduction to AI-Powered Agents",
          content: "# What are AI-Powered Agents?\n\nAI-powered agents are software programs that use artificial intelligence (AI) and machine learning (ML) to interact with users, perform tasks, and make decisions. They are designed to simulate human-like behavior and can be used in a variety of applications, including customer service, chatbots, and robotics.\n\n## Key Characteristics of AI-Powered Agents\n\n* **Autonomy**: AI-powered agents can operate independently and make decisions without human intervention.\n* **Reactivity**: They can respond to user input and adapt to changing situations.\n* **Proactivity**: They can take the initiative to perform tasks and make decisions.\n\n## Benefits of AI-Powered Agents\n\n* **Improved Efficiency**: AI-powered agents can automate repetitive tasks and free up human resources for more complex tasks.\n* **Enhanced User Experience**: They can provide personalized support and improve user engagement.\n* **Increased Accuracy**: They can reduce errors and improve decision-making.\n\n## Task\n\nResearch and identify potential applications of AI-powered agents in your industry.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* { \text\: \"pip install rasa\", \explanation\: \"Install the Rasa library, a popular open-source framework for building conversational AI agents.\" }",
          task: "Research and identify potential applications of AI-powered agents in your industry.",
          demoType: "terminal",
          commands: [
            {
              text: "pip install rasa",
              explanation: "Install the Rasa library, a popular open-source framework for building conversational AI agents."
            }
          ]
        },
        {
          id: "building-conversational-ai-agents",
          title: "Building Conversational AI Agents",
          content: "# Building Conversational AI Agents\n\nConversational AI agents are a type of AI-powered agent that can engage in natural-sounding conversations with users. They are designed to understand user intent and respond accordingly.\n\n## Key Components of Conversational AI Agents\n\n* **Natural Language Processing (NLP)**: NLP is used to understand user input and extract intent.\n* **Dialogue Management**: Dialogue management is used to manage the conversation flow and respond to user input.\n* **Intent Recognition**: Intent recognition is used to identify user intent and trigger the correct response.\n\n## Building a Conversational AI Agent with Rasa\n\nRasa is a popular open-source framework for building conversational AI agents. Here's an example of how to build a simple conversational AI agent with Rasa:\n\n```python\nfrom rasa.nlu.model import Trainer\nfrom rasa.nlu import config\n\n# Load the data\ndata = pd.read_csv('data.csv')\n\n# Create a trainer\ntrainer = Trainer(config.load('config.yml'))\n\n# Train the model\ntrainer.train(data)\n\n# Save the model\ntrainer.save('model')\n```\n\n## Task\n\nBuild a simple conversational AI agent with Rasa using the code above.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* { \text\: \"pip install rasa\", \explanation\: \"Install the Rasa library, a popular open-source framework for building conversational AI agents.\" }",
          task: "Build a simple conversational AI agent with Rasa using the code above.",
          demoType: "terminal",
          commands: [
            {
              text: "pip install rasa",
              explanation: "Install the Rasa library, a popular open-source framework for building conversational AI agents."
            }
          ]
        },
        {
          id: "deploying-ai-agents",
          title: "Deploying AI-Powered Agents",
          content: "# Deploying AI-Powered Agents\n\nOnce you have built an AI-powered agent, you need to deploy it to a production environment. This involves integrating the agent with other systems and ensuring that it can handle a large volume of user requests.\n\n## Key Considerations for Deploying AI-Powered Agents\n\n* **Scalability**: The agent must be able to handle a large volume of user requests.\n* **Reliability**: The agent must be able to operate reliably and minimize downtime.\n* **Security**: The agent must be secure and protect user data.\n\n## Deploying an AI-Powered Agent with Docker\n\nDocker is a popular containerization platform that can be used to deploy AI-powered agents. Here's an example of how to deploy an AI-powered agent with Docker:\n\n```bash\ndocker build -t my-agent .\ndocker run -p 5000:5000 my-agent\n```\n\n## Task\n\nDeploy an AI-powered agent with Docker using the code above.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* { \text\: \"docker build -t my-agent .\", \explanation\: \"Build a Docker image for the AI-powered agent.\" }",
          task: "Deploy an AI-powered agent with Docker using the code above.",
          demoType: "terminal",
          commands: [
            {
              text: "docker build -t my-agent .",
              explanation: "Build a Docker image for the AI-powered agent."
            }
          ]
        },
        {
          id: "advanced-topics-in-ai-agents",
          title: "Advanced Topics in AI-Powered Agents",
          content: "# Advanced Topics in AI-Powered Agents\n\nThis lesson covers advanced topics in AI-powered agents, including reinforcement learning, transfer learning, and explainability.\n\n## Reinforcement Learning\n\nReinforcement learning is a type of machine learning that involves training an agent to take actions in an environment to maximize a reward signal.\n\n## Transfer Learning\n\nTransfer learning is a technique that involves transferring knowledge from one task to another. This can be useful when you have a large dataset for one task and a small dataset for another task.\n\n## Explainability\n\nExplainability is the ability to understand how an AI-powered agent makes decisions. This is important for building trust in AI-powered agents.\n\n## Task\n\nResearch and implement a reinforcement learning algorithm using a popular library such as TensorFlow or PyTorch.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* { \text\: \"pip install tensorflow\", \explanation\: \"Install the TensorFlow library, a popular open-source library for machine learning.\" }",
          task: "Research and implement a reinforcement learning algorithm using a popular library such as TensorFlow or PyTorch.",
          demoType: "terminal",
          commands: [
            {
              text: "pip install tensorflow",
              explanation: "Install the TensorFlow library, a popular open-source library for machine learning."
            }
          ]
        }
      ]
    },
    {
      courseId: "ai-ethics",
      lessons: [
        {
          id: "ai-ethics-101",
          title: "Foundations of AI Ethics",
          content: "# Introduction to AI Ethics\n\nArtificial intelligence (AI) has become an integral part of our daily lives, from virtual assistants to self-driving cars. However, the increasing reliance on AI has also raised concerns about its potential impact on society. AI ethics is a multidisciplinary field that focuses on the development of AI systems that are fair, transparent, and accountable.\n\n## Key Principles of AI Ethics\n\n1. **Fairness**: AI systems should not discriminate against individuals or groups based on their characteristics, such as race, gender, or age.\n2. **Transparency**: AI systems should be transparent in their decision-making processes, allowing users to understand how they arrive at their conclusions.\n3. **Accountability**: AI systems should be accountable for their actions, and developers should be responsible for ensuring that their systems do not cause harm.\n4. **Responsibility**: AI developers should take responsibility for the impact of their systems on society.\n\n## Case Study: Bias in AI Systems\n\nAI systems can perpetuate and amplify existing biases in society, leading to unfair outcomes. For example, facial recognition systems have been shown to be less accurate for people with darker skin tones. This highlights the need for developers to carefully consider the potential biases in their systems and take steps to mitigate them.\n\n## Task\n\nConsider a scenario where you are developing an AI system that recommends job candidates to employers. How would you ensure that the system is fair and does not discriminate against certain groups?",
          task: "Consider a scenario where you are developing an AI system that recommends job candidates to employers. How would you ensure that the system is fair and does not discriminate against certain groups?",
          demoType: "terminal",
          commands: [
            {
              text: "pip install fairnessai",
              explanation: "Install the fairnessai library, which provides tools for detecting and mitigating bias in AI systems."
            },
            {
              text: "import fairnessai as fa; fa.detect_bias(your_model)",
              explanation: "Use the detect_bias function from the fairnessai library to identify potential biases in your AI model."
            }
          ]
        },
        {
          id: "ai-ethics-102",
          title: "AI Safety Principles",
          content: "# Introduction to AI Safety\n\nAs AI systems become increasingly complex and autonomous, there is a growing concern about their potential to cause harm. AI safety is a critical aspect of AI development, and it involves ensuring that AI systems are designed and deployed in a way that minimizes the risk of harm to humans and the environment.\n\n## Key Principles of AI Safety\n\n1. **Value Alignment**: AI systems should be designed to align with human values and goals.\n2. **Robustness**: AI systems should be robust and resilient in the face of uncertainty and adversity.\n3. **Security**: AI systems should be secure and protected against potential threats.\n4. **Transparency**: AI systems should be transparent in their decision-making processes.\n\n## Case Study: The Risks of Superintelligence\n\nThe concept of superintelligence refers to an AI system that is significantly more intelligent than humans. While the idea of superintelligence may seem exciting, it also raises concerns about the potential risks it poses to humanity. For example, a superintelligent AI system may be able to outmaneuver humans and cause harm to society.\n\n## Task\n\nConsider a scenario where you are developing an AI system that is designed to optimize a complex process. How would you ensure that the system is robust and secure?",
          task: "Consider a scenario where you are developing an AI system that is designed to optimize a complex process. How would you ensure that the system is robust and secure?",
          demoType: "terminal",
          commands: [
            {
              text: "pip install robustnessai",
              explanation: "Install the robustnessai library, which provides tools for evaluating the robustness of AI systems."
            },
            {
              text: "import robustnessai as ra; ra.evaluate_robustness(your_model)",
              explanation: "Use the evaluate_robustness function from the robustnessai library to assess the robustness of your AI model."
            }
          ]
        },
        {
          id: "ai-ethics-103",
          title: "Human-Centered AI Design",
          content: "# Introduction to Human-Centered AI Design\n\nHuman-centered AI design is an approach to AI development that prioritizes the needs and values of humans. This approach involves designing AI systems that are intuitive, transparent, and accountable.\n\n## Key Principles of Human-Centered AI Design\n\n1. **User-Centered Design**: AI systems should be designed with the needs and values of users in mind.\n2. **Transparency**: AI systems should be transparent in their decision-making processes.\n3. **Accountability**: AI systems should be accountable for their actions.\n4. **Responsibility**: AI developers should take responsibility for the impact of their systems on society.\n\n## Case Study: Designing an AI System for Healthcare\n\nConsider a scenario where you are developing an AI system for healthcare. How would you design the system to prioritize the needs and values of patients and healthcare professionals?",
          task: "Consider a scenario where you are developing an AI system for healthcare. How would you design the system to prioritize the needs and values of patients and healthcare professionals?",
          demoType: "terminal",
          commands: [
            {
              text: "pip install human-centered-ai",
              explanation: "Install the human-centered-ai library, which provides tools for designing human-centered AI systems."
            },
            {
              text: "import human_centered_ai as hcai; hcai.design_system(your_model)",
              explanation: "Use the design_system function from the human-centered-ai library to design a human-centered AI system."
            }
          ]
        }
      ]
    },
    {
      courseId: "finops-foundations",
      lessons: [
        {
          id: "finops-basics",
          title: "FinOps Fundamentals: Introduction and Concepts",
          content: "# FinOps Fundamentals: Introduction and Concepts\n\nFinOps is a cloud-native financial operations discipline that combines financial management and DevOps practices to improve financial visibility, agility, and efficiency. It aims to bridge the gap between finance and engineering teams by providing a shared understanding of financial data and processes.\n\nKey concepts in FinOps include cost allocation, cost optimization, and cost governance. Cost allocation involves assigning costs to specific business units, projects, or departments, while cost optimization focuses on reducing waste and improving resource utilization. Cost governance ensures that financial decisions are made in accordance with organizational policies and procedures.\n\nFinOps also emphasizes the importance of data-driven decision-making, using metrics such as cost per unit, return on investment (ROI), and payback period to inform financial decisions.",
          task: "Define the key concepts of FinOps and explain their importance in financial operations.",
          demoType: "terminal",
          commands: [
            {
              text: "aws cost explorer get-cost-and-usage --time-period 'P1M' --granularity DAILY",
              explanation: "This command retrieves cost and usage data for the past month, with daily granularity."
            },
            {
              text: "aws financials get-financials --time-period 'P1M' --granularity DAILY",
              explanation: "This command retrieves financial data for the past month, with daily granularity."
            }
          ]
        },
        {
          id: "finops-cost-allocation",
          title: "FinOps Cost Allocation: Strategies and Best Practices",
          content: "# FinOps Cost Allocation: Strategies and Best Practices\n\nCost allocation is a critical aspect of FinOps, as it enables organizations to assign costs to specific business units, projects, or departments. This allows for more accurate financial reporting, better decision-making, and improved resource allocation.\n\nThere are several cost allocation strategies, including:\n\n* **Direct allocation**: Assigning costs directly to specific business units, projects, or departments based on their usage.\n* **Indirect allocation**: Assigning costs to a central pool and then allocating them to business units, projects, or departments based on their usage.\n* **Hybrid allocation**: Combining direct and indirect allocation strategies to achieve a balance between accuracy and simplicity.\n\nBest practices for cost allocation include:\n\n* **Using a consistent methodology**: Establishing a consistent cost allocation methodology across the organization to ensure accuracy and fairness.\n* **Regularly reviewing and updating**: Regularly reviewing and updating the cost allocation methodology to reflect changes in business needs and financial data.",
          task: "Explain the different cost allocation strategies and best practices in FinOps.",
          demoType: "terminal",
          commands: [
            {
              text: "aws cost explorer get-cost-and-usage --time-period 'P1M' --granularity DAILY --group-by 'SERVICE'",
              explanation: "This command retrieves cost and usage data for the past month, with daily granularity, grouped by service."
            },
            {
              text: "aws financials get-financials --time-period 'P1M' --granularity DAILY --group-by 'PROJECT'",
              explanation: "This command retrieves financial data for the past month, with daily granularity, grouped by project."
            }
          ]
        },
        {
          id: "finops-cost-optimization",
          title: "FinOps Cost Optimization: Strategies and Tools",
          content: "# FinOps Cost Optimization: Strategies and Tools\n\nCost optimization is a critical aspect of FinOps, as it enables organizations to reduce waste and improve resource utilization. This can be achieved through various strategies, including:\n\n* **Right-sizing resources**: Ensuring that resources are properly sized to meet business needs, without over-provisioning or under-provisioning.\n* **Optimizing resource utilization**: Using tools and techniques to optimize resource utilization, such as auto-scaling and rightsizing.\n* **Implementing cost-saving initiatives**: Identifying and implementing cost-saving initiatives, such as using spot instances or reserved instances.\n\nTools used for cost optimization include:\n\n* **AWS Cost Explorer**: Provides detailed cost and usage data to help organizations optimize their costs.\n* **AWS Financials**: Provides financial data and insights to help organizations make informed financial decisions.\n* **AWS Cost Calculator**: Helps organizations estimate costs and optimize their resource utilization.",
          task: "Explain the different cost optimization strategies and tools in FinOps.",
          demoType: "terminal",
          commands: [
            {
              text: "aws cost explorer get-cost-and-usage --time-period 'P1M' --granularity DAILY --group-by 'SERVICE'",
              explanation: "This command retrieves cost and usage data for the past month, with daily granularity, grouped by service."
            },
            {
              text: "aws financials get-financials --time-period 'P1M' --granularity DAILY --group-by 'PROJECT'",
              explanation: "This command retrieves financial data for the past month, with daily granularity, grouped by project."
            }
          ]
        },
        {
          id: "finops-cost-governance",
          title: "FinOps Cost Governance: Policies and Procedures",
          content: "# FinOps Cost Governance: Policies and Procedures\n\nCost governance is a critical aspect of FinOps, as it ensures that financial decisions are made in accordance with organizational policies and procedures. This includes establishing policies and procedures for cost allocation, cost optimization, and financial reporting.\n\nKey aspects of cost governance include:\n\n* **Establishing cost allocation policies**: Defining policies for cost allocation, including the methodology and frequency of allocation.\n* **Implementing cost optimization policies**: Defining policies for cost optimization, including the use of tools and techniques to optimize resource utilization.\n* **Establishing financial reporting policies**: Defining policies for financial reporting, including the frequency and content of reports.\n\nBest practices for cost governance include:\n\n* **Regularly reviewing and updating policies**: Regularly reviewing and updating policies to reflect changes in business needs and financial data.\n* **Providing training and education**: Providing training and education to employees on cost governance policies and procedures.",
          task: "Explain the importance of cost governance in FinOps and describe best practices for implementing cost governance policies and procedures.",
          demoType: "terminal",
          commands: [
            {
              text: "aws cost explorer get-cost-and-usage --time-period 'P1M' --granularity DAILY --group-by 'SERVICE'",
              explanation: "This command retrieves cost and usage data for the past month, with daily granularity, grouped by service."
            },
            {
              text: "aws financials get-financials --time-period 'P1M' --granularity DAILY --group-by 'PROJECT'",
              explanation: "This command retrieves financial data for the past month, with daily granularity, grouped by project."
            }
          ]
        }
      ]
    },
    {
      courseId: "cluster-architecture",
      lessons: [
        {
          id: "cluster-components",
          title: "Cluster Components and Architecture",
          content: "# Cluster Components and Architecture\n\nA Kubernetes cluster consists of multiple components, each playing a crucial role in the overall functionality. The primary components include:\n\n* **Control Plane**: The control plane is responsible for managing the cluster. It consists of the following components:\n\n  * **etcd**: A distributed key-value store that stores cluster data.\n  * **API Server**: The API server is the entry point for all cluster operations.\n  * **Controller Manager**: The controller manager is responsible for maintaining the cluster's desired state.\n  * **Scheduler**: The scheduler is responsible for scheduling pods onto nodes.\n  * **Cloud Controller Manager**: The cloud controller manager is responsible for interacting with cloud providers.\n\n* **Worker Nodes**: Worker nodes are the compute resources that run pods.\n\n* **Pods**: Pods are the basic execution unit in Kubernetes. They consist of one or more containers.\n\n* **Services**: Services provide a network identity and load balancing for accessing pods.\n\n* **Persistent Volumes**: Persistent volumes provide persistent storage for data.\n\n* **Persistent Volume Claims**: Persistent volume claims define the resources required by a pod.\n\nUnderstanding the cluster components and architecture is crucial for designing and deploying scalable and efficient Kubernetes clusters.",
          task: "Explain the role of each control plane component.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get componentstatuses",
              explanation: "This command displays the status of the control plane components."
            },
            {
              text: "kubectl get nodes",
              explanation: "This command displays the list of worker nodes in the cluster."
            }
          ]
        },
        {
          id: "cluster-installation",
          title: "Cluster Installation and Configuration",
          content: "# Cluster Installation and Configuration\n\nThere are several ways to install a Kubernetes cluster, including:\n\n* **kubeadm**: kubeadm is a tool for installing and configuring Kubernetes clusters.\n* **kubespray**: kubespray is a tool for automating the deployment of Kubernetes clusters.\n* **k3s**: k3s is a lightweight, certified Kubernetes distribution.\n\nWhen installing a cluster, it's essential to consider factors such as:\n\n* **Network Configuration**: The network configuration of the cluster, including the IP address range and DNS settings.\n* **Storage Configuration**: The storage configuration of the cluster, including the type and size of persistent volumes.\n* **Security Configuration**: The security configuration of the cluster, including authentication and authorization settings.\n\nAfter installing the cluster, it's essential to configure it properly, including setting up the control plane components, worker nodes, and networking.",
          task: "Install a Kubernetes cluster using kubeadm.",
          demoType: "terminal",
          commands: [
            {
              text: "sudo kubeadm init",
              explanation: "This command initializes the Kubernetes cluster using kubeadm."
            },
            {
              text: "kubectl get nodes",
              explanation: "This command displays the list of worker nodes in the cluster."
            }
          ]
        },
        {
          id: "cluster-scalability",
          title: "Cluster Scalability and High Availability",
          content: "# Cluster Scalability and High Availability\n\nKubernetes provides several features for scaling and ensuring high availability of clusters, including:\n\n* **Horizontal Pod Autoscaling**: Horizontal pod autoscaling automatically scales the number of replicas of a pod based on CPU utilization.\n* **Vertical Pod Autoscaling**: Vertical pod autoscaling automatically scales the resources (CPU and memory) of a pod based on CPU utilization.\n* **DaemonSets**: DaemonSets ensure that a specified number of replicas of a pod are running at all times.\n* **StatefulSets**: StatefulSets ensure that a specified number of replicas of a pod are running at all times, and that the pods are deployed in a specific order.\n\nWhen designing a scalable and highly available cluster, it's essential to consider factors such as:\n\n* **Cluster Size**: The size of the cluster, including the number of worker nodes and control plane components.\n* **Resource Allocation**: The allocation of resources (CPU and memory) to pods and services.\n* **Network Configuration**: The network configuration of the cluster, including the IP address range and DNS settings.\n\nBy using these features and considering these factors, you can design and deploy a scalable and highly available Kubernetes cluster.",
          task: "Configure horizontal pod autoscaling for a pod.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl autoscale deployment <deployment-name> --min=1 --max=10 --cpu-percent=50",
              explanation: "This command configures horizontal pod autoscaling for a deployment."
            },
            {
              text: "kubectl get hpa",
              explanation: "This command displays the list of horizontal pod autoscalers in the cluster."
            }
          ]
        },
        {
          id: "cluster-security",
          title: "Cluster Security and Authentication",
          content: "# Cluster Security and Authentication\n\nKubernetes provides several features for securing and authenticating clusters, including:\n\n* **Role-Based Access Control (RBAC)**: RBAC allows you to define roles and permissions for users and groups.\n* **Service Accounts**: Service accounts provide a way to authenticate pods and services.\n* **Secrets**: Secrets provide a way to store sensitive information, such as passwords and API keys.\n* **Network Policies**: Network policies provide a way to control network traffic between pods and services.\n\nWhen securing and authenticating a cluster, it's essential to consider factors such as:\n\n* **Authentication**: The method of authentication used by the cluster, including username/password, token-based, or certificate-based.\n* **Authorization**: The method of authorization used by the cluster, including role-based access control or attribute-based access control.\n* **Encryption**: The method of encryption used by the cluster, including SSL/TLS or encryption at rest.\n\nBy using these features and considering these factors, you can secure and authenticate your Kubernetes cluster.",
          task: "Create a service account and secret.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create serviceaccount <service-account-name>",
              explanation: "This command creates a service account."
            },
            {
              text: "kubectl create secret generic <secret-name> --from-literal=<key>=<value>",
              explanation: "This command creates a secret."
            }
          ]
        }
      ]
    },
    {
      courseId: "workloads-and-scheduling",
      lessons: [
        {
          id: "workload-types",
          title: "Workload Types",
          content: "# Workload Types\n\nIn Kubernetes, a workload is an application or service that is deployed and managed by the cluster. There are several types of workloads, including:\n\n* Deployments: A deployment is a replica set that manages a set of identical pods.\n* ReplicaSets: A replica set is a controller that ensures a specified number of replicas of a pod are running at any given time.\n* DaemonSets: A daemon set is a controller that ensures a specified number of replicas of a pod are running on each node in the cluster.\n* StatefulSets: A stateful set is a controller that ensures a specified number of replicas of a pod are running, and that each replica has a unique identity.\n\nEach workload type has its own strengths and weaknesses, and is suited to different use cases.\n\n## Choosing a Workload Type\n\nWhen choosing a workload type, consider the following factors:\n\n* The number of replicas required\n* The need for stateful or stateless applications\n* The need for rolling updates or zero-downtime deployments\n* The need for high availability or fault tolerance\n\n## Example\n\nHere is an example of a deployment YAML file:\n\n```yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: my-deployment\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: my-app\n  template:\n    metadata:\n      labels:\n        app: my-app\n    spec:\n      containers:\n      - name: my-container\n        image: my-image\n```\n\n\n## Task\n\nCreate a deployment YAML file for a stateless web application with 3 replicas.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  { \text\: \"kubectl create deployment my-deployment --image=my-image --replicas=3\", \explanation\: \"Create a deployment YAML file for a stateless web application with 3 replicas.\" },\n  { \text\: \"kubectl get deployments\", \explanation\: \"Verify that the deployment was created successfully.\" }\n]",
          task: "Create a deployment YAML file for a stateless web application with 3 replicas.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create deployment my-deployment --image=my-image --replicas=3",
              explanation: "Create a deployment YAML file for a stateless web application with 3 replicas."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify that the deployment was created successfully."
            }
          ]
        },
        {
          id: "scheduling",
          title: "Scheduling",
          content: "# Scheduling\n\nIn Kubernetes, scheduling refers to the process of assigning a pod to a node in the cluster. The scheduler is responsible for selecting a node that meets the requirements of the pod.\n\n## Node Selection\n\nWhen selecting a node, the scheduler considers the following factors:\n\n* Resource availability (CPU, memory, etc.)\n* Affinity and anti-affinity rules\n* Taints and tolerations\n\n## Scheduling Policies\n\nKubernetes provides several scheduling policies that can be used to control the placement of pods. These policies include:\n\n* Node affinity: specifies that a pod should be scheduled on a node with a specific label.\n* Node anti-affinity: specifies that a pod should not be scheduled on a node with a specific label.\n* Taints and tolerations: specifies that a pod should be scheduled on a node with a specific taint.\n\n## Example\n\nHere is an example of a pod YAML file with node affinity:\n\n```yaml\napiVersion: v1\nkind: Pod\nmetadata:\n  name: my-pod\nspec:\n  containers:\n  - name: my-container\n    image: my-image\n  affinity:\n    nodeAffinity:\n      requiredDuringSchedulingIgnoredDuringExecution:\n      - key: node-type\n        operator: In\n        values:\n        - worker\n```\n\n\n## Task\n\nCreate a pod YAML file with node affinity that specifies that the pod should be scheduled on a node with the label \"node-type=worker\".\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  { \text\: \"kubectl create pod my-pod --image=my-image --node-selector=node-type=worker\", \explanation\: \"Create a pod YAML file with node affinity that specifies that the pod should be scheduled on a node with the label \"node-type=worker\".\" },\n  { \text\: \"kubectl get pods\", \explanation\: \"Verify that the pod was scheduled successfully.\" }\n]",
          task: "Create a pod YAML file with node affinity that specifies that the pod should be scheduled on a node with the label \"node-type=worker\".",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create pod my-pod --image=my-image --node-selector=node-type=worker",
              explanation: "Create a pod YAML file with node affinity that specifies that the pod should be scheduled on a node with the label \"node-type=worker\"."
            },
            {
              text: "kubectl get pods",
              explanation: "Verify that the pod was scheduled successfully."
            }
          ]
        },
        {
          id: "horizontal-pod-autoscaling",
          title: "Horizontal Pod Autoscaling",
          content: "# Horizontal Pod Autoscaling\n\nHorizontal pod autoscaling (HPA) is a feature of Kubernetes that automatically scales the number of replicas of a deployment based on CPU utilization.\n\n## HPA Configuration\n\nTo configure HPA, you need to create a HorizontalPodAutoscaler object that specifies the deployment and the target CPU utilization.\n\n## Example\n\nHere is an example of an HPA YAML file:\n\n```yaml\napiVersion: autoscaling/v2beta2\nkind: HorizontalPodAutoscaler\nmetadata:\n  name: my-hpa\nspec:\n  selector:\n    matchLabels:\n      app: my-app\n  minReplicas: 1\n  maxReplicas: 10\n  metrics:\n  - type: Resource\n    resource:\n      name: cpu\n      target:\n        type: Utilization\n        averageUtilization: 50\n```\n\n\n## Task\n\nCreate an HPA YAML file for a deployment with the label \"app=my-app\" that targets 50% CPU utilization.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  { \text\: \"kubectl create hpa my-hpa --min-replicas=1 --max-replicas=10 --cpu-target-utilization-percentage=50 --selector=app=my-app\", \explanation\: \"Create an HPA YAML file for a deployment with the label \"app=my-app\" that targets 50% CPU utilization.\" },\n  { \text\: \"kubectl get hpa\", \explanation\: \"Verify that the HPA was created successfully.\" }\n]",
          task: "Create an HPA YAML file for a deployment with the label \"app=my-app\" that targets 50% CPU utilization.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create hpa my-hpa --min-replicas=1 --max-replicas=10 --cpu-target-utilization-percentage=50 --selector=app=my-app",
              explanation: "Create an HPA YAML file for a deployment with the label \"app=my-app\" that targets 50% CPU utilization."
            },
            {
              text: "kubectl get hpa",
              explanation: "Verify that the HPA was created successfully."
            }
          ]
        }
      ]
    },
    {
      courseId: "services-and-networking",
      lessons: [
        {
          id: "services-basics",
          title: "Services Basics",
          content: "# Services Basics\n\nA Service is an abstract way to expose an application running within a Container, such as a web server. It decouples the application from the underlying infrastructure and allows for more flexibility and scalability.\n\nServices can be thought of as a network endpoint that can be accessed by other services or external clients. They provide a way to access an application without exposing the underlying container or pod.\n\n## Types of Services\n\nThere are several types of services in Kubernetes, including:\n\n* ClusterIP: Exposes the service on a cluster-internal IP.\n* NodePort: Exposes the service on a specific port on each node in the cluster.\n* LoadBalancer: Exposes the service through a cloud provider's load balancer.\n* ExternalName: Maps the service to a DNS name.\n\n## Creating a Service\n\nTo create a service, you can use the `kubectl expose` command, which creates a new service resource based on the existing pod or deployment.\n\n```bash\nkubectl expose pod <pod-name> --type=<service-type> --port=<port-number>\n```\n\n```bash\nkubectl expose deployment <deployment-name> --type=<service-type> --port=<port-number>\n```\n\n## Example Use Case\n\nSuppose we have a deployment named `web-server` that exposes port 80. We can create a service named `http` that exposes port 80 on a cluster-internal IP.\n\n```bash\nkubectl expose deployment web-server --type=ClusterIP --port=80\n```\n\nThis will create a service named `http` that exposes port 80 on a cluster-internal IP. We can then access the service by using the service name and port number.\n\n```bash\nkubectl get svc http -o yaml\n```\n\n## Task\n\nCreate a service named `mysql` that exposes port 3306 on a cluster-internal IP.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  { \text\: \"kubectl expose deployment mysql --type=ClusterIP --port=3306\", \explanation\: \"Create a service named mysql that exposes port 3306 on a cluster-internal IP.\" }\n]",
          task: "Create a service named mysql that exposes port 3306 on a cluster-internal IP.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl expose deployment mysql --type=ClusterIP --port=3306",
              explanation: "Create a service named mysql that exposes port 3306 on a cluster-internal IP."
            }
          ]
        },
        {
          id: "service-discovery",
          title: "Service Discovery",
          content: "# Service Discovery\n\nService discovery is the process of finding and accessing services within a cluster. Kubernetes provides several mechanisms for service discovery, including DNS, environment variables, and command-line arguments.\n\n## DNS\n\nKubernetes uses a DNS service to provide a way to access services within a cluster. The DNS service is based on the CoreDNS project and provides a way to resolve service names to IP addresses.\n\n## Environment Variables\n\nKubernetes sets environment variables for services, including the service name, namespace, and IP address. These variables can be used to access services within a container.\n\n## Command-Line Arguments\n\nKubernetes provides a way to pass command-line arguments to containers, including the service name and IP address. These arguments can be used to access services within a container.\n\n## Example Use Case\n\nSuppose we have a deployment named `web-server` that exposes port 80. We can access the service by using the service name and port number.\n\n```bash\nkubectl get svc web-server -o yaml\n```\n\nThis will display the service configuration, including the service name, namespace, and IP address.\n\n## Task\n\nAccess the `web-server` service using the service name and port number.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  { \text\: \"kubectl get svc web-server -o yaml\", \explanation\: \"Display the service configuration, including the service name, namespace, and IP address.\" }\n]",
          task: "Access the web-server service using the service name and port number.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get svc web-server -o yaml",
              explanation: "Display the service configuration, including the service name, namespace, and IP address."
            }
          ]
        },
        {
          id: "ingress",
          title: "Ingress",
          content: "# Ingress\n\nIngress is a resource in Kubernetes that provides a way to expose services to the outside world. It acts as a reverse proxy and routes incoming traffic to the correct service.\n\n## Types of Ingress\n\nThere are several types of ingress in Kubernetes, including:\n\n* Ingress: The default type of ingress, which exposes services to the outside world.\n* IngressClass: A custom ingress class that provides additional features and functionality.\n\n## Creating an Ingress\n\nTo create an ingress, you can use the `kubectl apply` command, which creates a new ingress resource based on the existing service and deployment.\n\n```bash\nkubectl apply -f ingress.yaml\n```\n\n## Example Use Case\n\nSuppose we have a deployment named `web-server` that exposes port 80. We can create an ingress named `http` that exposes port 80 to the outside world.\n\n```bash\nkubectl apply -f ingress.yaml\n```\n\nThis will create an ingress named `http` that exposes port 80 to the outside world. We can then access the service by using the ingress name and port number.\n\n```bash\nkubectl get ingress http -o yaml\n```\n\n## Task\n\nCreate an ingress named `mysql` that exposes port 3306 to the outside world.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  { \text\: \"kubectl apply -f ingress.yaml\", \explanation\: \"Create an ingress named mysql that exposes port 3306 to the outside world.\" }\n]",
          task: "Create an ingress named mysql that exposes port 3306 to the outside world.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f ingress.yaml",
              explanation: "Create an ingress named mysql that exposes port 3306 to the outside world."
            }
          ]
        },
        {
          id: "load-balancing",
          title: "Load Balancing",
          content: "# Load Balancing\n\nLoad balancing is the process of distributing incoming traffic across multiple services or nodes to improve responsiveness, reliability, and scalability.\n\n## Types of Load Balancing\n\nThere are several types of load balancing in Kubernetes, including:\n\n* Round-Robin: Distributes incoming traffic across multiple services or nodes in a round-robin fashion.\n* Least Connection: Distributes incoming traffic across multiple services or nodes based on the number of active connections.\n* IP Hash: Distributes incoming traffic across multiple services or nodes based on the client's IP address.\n\n## Creating a Load Balancer\n\nTo create a load balancer, you can use the `kubectl apply` command, which creates a new load balancer resource based on the existing service and deployment.\n\n```bash\nkubectl apply -f loadbalancer.yaml\n```\n\n## Example Use Case\n\nSuppose we have a deployment named `web-server` that exposes port 80. We can create a load balancer named `http` that distributes incoming traffic across multiple services or nodes.\n\n```bash\nkubectl apply -f loadbalancer.yaml\n```\n\nThis will create a load balancer named `http` that distributes incoming traffic across multiple services or nodes. We can then access the service by using the load balancer name and port number.\n\n```bash\nkubectl get loadbalancer http -o yaml\n```\n\n## Task\n\nCreate a load balancer named `mysql` that distributes incoming traffic across multiple services or nodes.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  { \text\: \"kubectl apply -f loadbalancer.yaml\", \explanation\: \"Create a load balancer named mysql that distributes incoming traffic across multiple services or nodes.\" }\n]",
          task: "Create a load balancer named mysql that distributes incoming traffic across multiple services or nodes.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f loadbalancer.yaml",
              explanation: "Create a load balancer named mysql that distributes incoming traffic across multiple services or nodes."
            }
          ]
        }
      ]
    },
    {
      courseId: "storage-management",
      lessons: [
        {
          id: "persistent-volumes",
          title: "Persistent Volumes",
          content: "# Persistent Volumes\n\nPersistent Volumes (PVs) are network-accessible storage that can be dynamically provisioned and managed by Kubernetes. They provide a way to persist data even after a pod is deleted.\n\n## Types of Persistent Volumes\n\nThere are several types of PVs, including:\n\n* **Local PVs**: These are PVs that are stored on the same node as the pod. They are suitable for small-scale applications and are not recommended for production use.\n* **Network File System (NFS) PVs**: These are PVs that are stored on a network file system. They are suitable for applications that require shared storage.\n* **Cloud Provider PVs**: These are PVs that are stored on a cloud provider's storage service. They are suitable for applications that require scalable and durable storage.\n\n## Creating Persistent Volumes\n\nTo create a PV, you need to create a `PersistentVolume` object and a `PersistentVolumeClaim` object. The `PersistentVolume` object defines the PV, while the `PersistentVolumeClaim` object defines the claim on the PV.\n\nHere is an example of a `PersistentVolume` object:\n\n```yaml\napiVersion: v1\nkind: PersistentVolume\nmetadata:\n  name: example-pv\nspec:\n  capacity:\n    storage: 5Gi\n  accessModes:\n    - ReadWriteOnce\n  persistentVolumeReclaimPolicy: Retain\n  local:\n    path: /mnt/data\n  nodeAffinity:\n    required:\n      nodeSelectorTerms:\n      - matchExpressions:\n        - key: kubernetes.io/hostname\n          operator: In\n          values:\n          - example-node\n```\n\n\n\nAnd here is an example of a `PersistentVolumeClaim` object:\n\n```yaml\napiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: example-pvc\nspec:\n  accessModes:\n    - ReadWriteOnce\n  resources:\n    requests:\n      storage: 5Gi\n```\n\n\n\n## Task\n\nCreate a PV and a PVC using the above examples.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl apply -f pv.yaml` - Apply the PV object\n* `kubectl apply -f pvc.yaml` - Apply the PVC object\n* `kubectl get pv` - Get the list of PVs\n* `kubectl get pvc` - Get the list of PVCs",
          task: "Create a PV and a PVC using the above examples.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f pv.yaml",
              explanation: "Apply the PV object"
            },
            {
              text: "kubectl apply -f pvc.yaml",
              explanation: "Apply the PVC object"
            },
            {
              text: "kubectl get pv",
              explanation: "Get the list of PVs"
            },
            {
              text: "kubectl get pvc",
              explanation: "Get the list of PVCs"
            }
          ]
        },
        {
          id: "persistent-volume-claims",
          title: "Persistent Volume Claims",
          content: "# Persistent Volume Claims\n\nPersistent Volume Claims (PVCs) are objects that define a request for storage resources. They are used to claim a PV and ensure that the requested storage resources are available.\n\n## Types of Persistent Volume Claims\n\nThere are several types of PVCs, including:\n\n* **ReadWriteOnce PVCs**: These PVCs allow a single node to read and write to the PV.\n* **ReadOnlyMany PVCs**: These PVCs allow multiple nodes to read from the PV.\n* **ReadWriteMany PVCs**: These PVCs allow multiple nodes to read and write to the PV.\n\n## Creating Persistent Volume Claims\n\nTo create a PVC, you need to create a `PersistentVolumeClaim` object. The `PersistentVolumeClaim` object defines the claim on the PV.\n\nHere is an example of a `PersistentVolumeClaim` object:\n\n```yaml\napiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: example-pvc\nspec:\n  accessModes:\n    - ReadWriteOnce\n  resources:\n    requests:\n      storage: 5Gi\n```\n\n\n\n## Task\n\nCreate a PVC using the above example.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl apply -f pvc.yaml` - Apply the PVC object\n* `kubectl get pvc` - Get the list of PVCs",
          task: "Create a PVC using the above example.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f pvc.yaml",
              explanation: "Apply the PVC object"
            },
            {
              text: "kubectl get pvc",
              explanation: "Get the list of PVCs"
            }
          ]
        },
        {
          id: "storage-classes",
          title: "Storage Classes",
          content: "# Storage Classes\n\nStorage Classes are used to define the storage resources that are available to a cluster. They are used to provision PVs and ensure that the requested storage resources are available.\n\n## Types of Storage Classes\n\nThere are several types of Storage Classes, including:\n\n* **Standard Storage Class**: This Storage Class provides standard storage resources.\n* **Premium Storage Class**: This Storage Class provides premium storage resources.\n\n## Creating Storage Classes\n\nTo create a Storage Class, you need to create a `StorageClass` object. The `StorageClass` object defines the storage resources that are available.\n\nHere is an example of a `StorageClass` object:\n\n```yaml\napiVersion: storage.k8s.io/v1\nkind: StorageClass\nmetadata:\n  name: standard\nprovisioner: kubernetes.io/aws-ebs\nparameters:\n  type: gp2\n  zones: us-west-2a,us-west-2b\n```\n\n\n\n## Task\n\nCreate a Storage Class using the above example.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl apply -f storageclass.yaml` - Apply the Storage Class object\n* `kubectl get storageclass` - Get the list of Storage Classes",
          task: "Create a Storage Class using the above example.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f storageclass.yaml",
              explanation: "Apply the Storage Class object"
            },
            {
              text: "kubectl get storageclass",
              explanation: "Get the list of Storage Classes"
            }
          ]
        }
      ]
    },
    {
      courseId: "troubleshooting-and-maintenance",
      lessons: [
        {
          id: "lesson-1-troubleshooting-overview",
          title: "Troubleshooting Overview",
          content: "# Troubleshooting Overview\n\nTroubleshooting is a critical skill for Kubernetes administrators. It involves identifying and resolving issues that affect the stability and performance of a Kubernetes cluster.\n\nWhen troubleshooting a Kubernetes cluster, it's essential to follow a structured approach. This includes:\n\n* Gathering information about the issue\n* Analyzing the data\n* Identifying the root cause\n* Implementing a solution\n\nIn this lesson, we'll cover the basics of troubleshooting and provide an overview of the tools and techniques used in the process.\n\n## Tools and Techniques\n\nKubernetes provides several tools and techniques for troubleshooting, including:\n\n* `kubectl` commands\n* Kubernetes logs\n* Monitoring tools\n* Debugging tools\n\n## Best Practices\n\nWhen troubleshooting a Kubernetes cluster, it's essential to follow best practices, including:\n\n* Isolating the issue\n* Avoiding unnecessary changes\n* Testing solutions\n\n## Conclusion\n\nIn this lesson, we've covered the basics of troubleshooting and provided an overview of the tools and techniques used in the process. In the next lesson, we'll dive deeper into the tools and techniques used for troubleshooting.",
          task: "Explain the importance of troubleshooting in Kubernetes.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get nodes",
              explanation: "This command displays a list of nodes in the cluster, which can help identify issues related to node availability."
            },
            {
              text: "kubectl logs pod <pod-name>",
              explanation: "This command displays the logs for a specific pod, which can help identify issues related to pod behavior."
            }
          ]
        },
        {
          id: "lesson-2-troubleshooting-networking",
          title: "Troubleshooting Networking",
          content: "# Troubleshooting Networking\n\nNetworking issues are common in Kubernetes clusters. In this lesson, we'll cover the tools and techniques used for troubleshooting networking issues.\n\n## Network Policies\n\nNetwork policies are used to control traffic between pods. When troubleshooting networking issues, it's essential to check the network policies in place.\n\n* `kubectl get networkpolicies` displays a list of network policies in the cluster.\n* `kubectl describe networkpolicy <network-policy-name>` displays detailed information about a specific network policy.\n\n## Service Discovery\n\nService discovery is the process of finding the IP address and port number of a service. When troubleshooting networking issues, it's essential to check service discovery.\n\n* `kubectl get svc` displays a list of services in the cluster.\n* `kubectl describe svc <service-name>` displays detailed information about a specific service.\n\n## Conclusion\n\nIn this lesson, we've covered the tools and techniques used for troubleshooting networking issues. In the next lesson, we'll cover troubleshooting storage issues.",
          task: "Explain how to troubleshoot network policies in Kubernetes.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get networkpolicies",
              explanation: "This command displays a list of network policies in the cluster."
            },
            {
              text: "kubectl describe networkpolicy <network-policy-name>",
              explanation: "This command displays detailed information about a specific network policy."
            }
          ]
        },
        {
          id: "lesson-3-troubleshooting-storage",
          title: "Troubleshooting Storage",
          content: "# Troubleshooting Storage\n\nStorage issues are common in Kubernetes clusters. In this lesson, we'll cover the tools and techniques used for troubleshooting storage issues.\n\n## Persistent Volumes\n\nPersistent volumes are used to provide persistent storage to pods. When troubleshooting storage issues, it's essential to check the persistent volumes in use.\n\n* `kubectl get pv` displays a list of persistent volumes in the cluster.\n* `kubectl describe pv <persistent-volume-name>` displays detailed information about a specific persistent volume.\n\n## Persistent Volume Claims\n\nPersistent volume claims are used to request storage resources from a persistent volume. When troubleshooting storage issues, it's essential to check the persistent volume claims in use.\n\n* `kubectl get pvc` displays a list of persistent volume claims in the cluster.\n* `kubectl describe pvc <persistent-volume-claim-name>` displays detailed information about a specific persistent volume claim.\n\n## Conclusion\n\nIn this lesson, we've covered the tools and techniques used for troubleshooting storage issues.",
          task: "Explain how to troubleshoot persistent volumes in Kubernetes.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get pv",
              explanation: "This command displays a list of persistent volumes in the cluster."
            },
            {
              text: "kubectl describe pv <persistent-volume-name>",
              explanation: "This command displays detailed information about a specific persistent volume."
            }
          ]
        },
        {
          id: "lesson-4-troubleshooting-deployments",
          title: "Troubleshooting Deployments",
          content: "# Troubleshooting Deployments\n\nDeployments are used to manage the rollout of new versions of an application. When troubleshooting deployment issues, it's essential to check the deployment configuration and the rollout process.\n\n## Deployment Configuration\n\nThe deployment configuration includes the replica count, image, and other settings. When troubleshooting deployment issues, it's essential to check the deployment configuration.\n\n* `kubectl get deployments` displays a list of deployments in the cluster.\n* `kubectl describe deployment <deployment-name>` displays detailed information about a specific deployment.\n\n## Rollout Process\n\nThe rollout process involves updating the deployment configuration and verifying the rollout. When troubleshooting deployment issues, it's essential to check the rollout process.\n\n* `kubectl rollout status deployment <deployment-name>` displays the status of the rollout.\n* `kubectl rollout history deployment <deployment-name>` displays the history of the rollout.\n\n## Conclusion\n\nIn this lesson, we've covered the tools and techniques used for troubleshooting deployment issues.",
          task: "Explain how to troubleshoot deployment configuration in Kubernetes.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "This command displays a list of deployments in the cluster."
            },
            {
              text: "kubectl describe deployment <deployment-name>",
              explanation: "This command displays detailed information about a specific deployment."
            }
          ]
        }
      ]
    },
    {
    "courseId": "docker-fundamentals",
    "lessons": [
        {
            "id": "intro-containerization",
            "title": "Introduction to Containerization",
            "content": "# Introduction to Containerization\n\nContainerization packages application code and all its dependencies (runtime, system tools, libraries) into a single unit called a container. Unlike virtual machines, containers share the host OS kernel, making them lightweight and fast.\n\n## Tasks\nRun the hello-world container to verify the runtime is operational.",
            "task": "Run the hello-world container.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run hello-world",
                    "explanation": "Pulls and executes the minimal test container from Docker Hub."
                }
            ]
        },
        {
            "id": "installing-docker",
            "title": "Installing Docker Engine",
            "content": "# Installing Docker Engine\n\nDocker Engine runs as a background service (dockerd) that listens for API requests and manages container lifecycles on the host machine.\n\n## Tasks\nCheck the Docker engine status and active configurations.",
            "task": "Check Docker system status.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "sudo systemctl status docker",
                    "explanation": "Check if the dockerd system daemon is actively running."
                }
            ]
        },
        {
            "id": "docker-cli-arch",
            "title": "The Docker CLI & Architecture",
            "content": "# The Docker CLI & Architecture\n\nDocker utilizes a client-server architecture. The Docker CLI client communicates with the daemon (dockerd) via UNIX sockets or a REST API.\n\n## Tasks\nDisplay detailed system-wide information about your Docker host.",
            "task": "Print Docker system details.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker info",
                    "explanation": "Lists active containers, storage drivers, kernel versions, and hardware stats."
                }
            ]
        },
        {
            "id": "images-layers",
            "title": "Docker Images & Layers",
            "content": "# Docker Images & Layers\n\nDocker images are read-only templates composed of stacked filesystem layers. Each layer represents an instruction in the Dockerfile. Layer caching speeds up builds and saves storage.\n\n## Tasks\nInspect the build layers of the official Alpine image.",
            "task": "Inspect image history.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker history alpine:latest",
                    "explanation": "Displays the layer stacks, commands, and size footprint of the Alpine image."
                }
            ]
        },
        {
            "id": "first-dockerfile",
            "title": "Writing Your First Dockerfile",
            "content": "# Writing Your First Dockerfile\n\nA Dockerfile is a text document containing instructions to assemble a container image. Key directives include `FROM`, `WORKDIR`, `COPY`, and `CMD`.\n\n## Tasks\nCreate a basic Dockerfile for a Python static server.",
            "task": "Write and build a basic Dockerfile.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > Dockerfile\nFROM alpine:latest\nRUN apk add --no-cache python3\nCMD [\"python3\", \"-m\", \"http.server\", \"8000\"]\nEOF",
                    "explanation": "Creates a Dockerfile utilizing Alpine Linux with python3 installed, routing to web server daemon."
                },
                {
                    "text": "docker build -t my-first-app .",
                    "explanation": "Compiles the Dockerfile into a localized container image."
                }
            ]
        },
        {
            "id": "managing-containers",
            "title": "Managing Container Lifecycles",
            "content": "# Managing Container Lifecycles\n\nContainers run isolated processes. Use lifecycle commands to spin up, suspend, list, and clean up active containers.\n\n## Tasks\nRun, inspect, and prune active container processes.",
            "task": "Manage active containers.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run -d --name test-run alpine sleep 1000",
                    "explanation": "Runs container in background (detached mode)."
                },
                {
                    "text": "docker ps",
                    "explanation": "Lists currently running containers on the host."
                },
                {
                    "text": "docker stop test-run && docker rm test-run",
                    "explanation": "Stops container execution and removes its runtime record."
                }
            ]
        },
        {
            "id": "logging-troubleshooting",
            "title": "Container Logging & Troubleshooting",
            "content": "# Container Logging & Troubleshooting\n\nDocker redirects container standard output (stdout) and standard error (stderr) streams to JSON log files on the host system.\n\n## Tasks\nInspect logs of a background container.",
            "task": "Verify container logs.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run -d --name logger alpine sh -c \"while true; do echo 'HEARTBEAT'; sleep 1; done\"",
                    "explanation": "Starts background log emitter."
                },
                {
                    "text": "docker logs --tail 10 logger",
                    "explanation": "Inspects the last 10 log line outputs."
                },
                {
                    "text": "docker rm -f logger",
                    "explanation": "Force removes the log container."
                }
            ]
        },
        {
            "id": "port-redirection",
            "title": "Port Redirection & Networking",
            "content": "# Port Redirection & Networking\n\nBy default, containers are isolated. Mapping ports links host networking interfaces to specific container ports.\n\n## Tasks\nMap host port 8080 to NGINX container port 80.",
            "task": "Verify mapped port routing.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run -d --name web-server -p 8080:80 nginx:alpine",
                    "explanation": "Maps host port 8080 to container port 80."
                },
                {
                    "text": "curl -I http://localhost:8080",
                    "explanation": "Queries the local web server port to check response header status."
                }
            ]
        },
        {
            "id": "bind-mounts",
            "title": "Data Persistence with Bind Mounts",
            "content": "# Data Persistence with Bind Mounts\n\nBind mounts map an absolute host directory to a container path, providing convenient real-time file sharing between development systems and containers.\n\n## Tasks\nMount host folder paths inside a container.",
            "task": "Test file bindings.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "echo \"Shared Data\" > shared.txt",
                    "explanation": "Creates local file."
                },
                {
                    "text": "docker run --rm -v $(pwd)/shared.txt:/app/shared.txt alpine cat /app/shared.txt",
                    "explanation": "Mounts the host shared.txt directly into the container and outputs it."
                }
            ]
        },
        {
            "id": "named-volumes",
            "title": "Named Volumes for Databases",
            "content": "# Named Volumes for Databases\n\nNamed volumes are managed storage directories in the host disk namespace managed directly by the Docker service daemon.\n\n## Tasks\nCreate a named storage volume.",
            "task": "Configure named storage volume.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker volume create app-db-vol",
                    "explanation": "Provisions a named volume managed by Docker."
                }
            ]
        },
        {
            "id": "resource-limits",
            "title": "Restricting Container CPU & RAM",
            "content": "# Restricting Container CPU & RAM\n\nDocker integrates cgroups to restrict CPU cycles and memory allocations for runtime container stability.\n\n## Tasks\nLaunch container with constrained memory configurations.",
            "task": "Run memory limited container.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run -d --name limited-mem --memory=\"256m\" alpine sleep 100",
                    "explanation": "Configures maximum memory allocations to 256MB."
                }
            ]
        },
        {
            "id": "tagging-pushing",
            "title": "Image Tagging & Docker Hub",
            "content": "# Image Tagging & Docker Hub\n\nTags assign human-readable names and versions to immutable image layer hash IDs for simple organization and distribution.\n\n## Tasks\nAssign namespace tags and version names to local images.",
            "task": "Create local alias tag.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker tag my-first-app:latest myusername/first-app:1.0",
                    "explanation": "Creates a versioned registry tag pointing to the build target image."
                }
            ]
        }
    ]
},
    {
    "courseId": "docker-compose",
    "lessons": [
        {
            "id": "why-compose",
            "title": "Why Docker Compose?",
            "content": "# Why Docker Compose?\n\nDocker Compose abstracts Docker run commands by defining multi-container configurations declaratively inside a single `docker-compose.yml` file.\n\n## Tasks\nCheck your docker-compose command availability.",
            "task": "Verify docker-compose system version.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker compose version",
                    "explanation": "Checks if the docker-compose CLI plugin is active."
                }
            ]
        },
        {
            "id": "compose-anatomy",
            "title": "Anatomy of docker-compose.yml",
            "content": "# Anatomy of docker-compose.yml\n\nCompose files utilize YAML structure declaring `services`, `networks`, and `volumes` configuration scopes.\n\n## Tasks\nWrite a basic multi-service compose layout template.",
            "task": "Write simple docker-compose file.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"\nEOF",
                    "explanation": "Writes standard compose YAML declaring one NGINX web service."
                }
            ]
        },
        {
            "id": "orchestrating-services",
            "title": "Orchestrating Web & DB Services",
            "content": "# Orchestrating Web & DB Services\n\nReal-world applications require multiple linked container services, like web frontends, API servers, and datastore databases.\n\n## Tasks\nExpand your compose file to add database service parameters.",
            "task": "Configure multi-service compose file.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"\n  db:\n    image: redis:alpine\nEOF",
                    "explanation": "Declares web proxy service running alongside a redis db backend service."
                }
            ]
        },
        {
            "id": "service-dependencies",
            "title": "Managing Service Dependencies",
            "content": "# Managing Service Dependencies\n\nService start order can be controlled using the `depends_on` directive, preventing app crashes if databases boot slowly.\n\n## Tasks\nConfigure startup dependencies inside compose.",
            "task": "Add depends_on directive.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"\n    depends_on:\n      - db\n  db:\n    image: redis:alpine\nEOF",
                    "explanation": "Ensures the redis db service boots completely before NGINX service daemon is initialized."
                }
            ]
        },
        {
            "id": "compose-port-bindings",
            "title": "Port Bindings in Docker Compose",
            "content": "# Port Bindings in Docker Compose\n\nPort mappings bind host interfaces to specific container network ports, allowing public access routes to frontends.\n\n## Tasks\nModify mapped port variables inside compose file.",
            "task": "Map host port 9000 to web service.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "sed -i 's/8080:80/9000:80/g' docker-compose.yml",
                    "explanation": "Modifies ports binding in docker-compose.yml to expose port 9000."
                }
            ]
        },
        {
            "id": "compose-data-volumes",
            "title": "Data Volumes in Docker Compose",
            "content": "# Data Volumes in Docker Compose\n\nCompose volume directives manage persistent storage drives across service restarts and scale tasks.\n\n## Tasks\nConfigure named volume bindings inside compose file.",
            "task": "Add named volume configuration.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  db:\n    image: redis:alpine\n    volumes:\n      - db-data:/data\nvolumes:\n  db-data:\nEOF",
                    "explanation": "Registers persistent db-data named storage volume mapping it to /data internal storage paths."
                }
            ]
        },
        {
            "id": "compose-bridge-networks",
            "title": "Custom Bridge Networks in Compose",
            "content": "# Custom Bridge Networks in Compose\n\nBy default, Compose links services under one default network interface. Declaring custom networks restricts access boundaries.\n\n## Tasks\nIsolate services inside separate custom network scopes.",
            "task": "Configure custom compose networks.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    networks:\n      - frontend-net\n  db:\n    image: redis:alpine\n    networks:\n      - backend-net\nnetworks:\n  frontend-net:\n  backend-net:\nEOF",
                    "explanation": "Isolates NGINX and Redis containers inside isolated networks, blocking direct routes."
                }
            ]
        },
        {
            "id": "env-vars-compose",
            "title": "Injecting Environment Variables",
            "content": "# Injecting Environment Variables\n\nInject configurations and parameters into container spaces dynamically using the `environment` directive or external env files.\n\n## Tasks\nInject env parameters inside a compose service.",
            "task": "Declare environment configurations.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    environment:\n      - APP_ENV=production\n      - DEBUG=false\nEOF",
                    "explanation": "Passes production configuration variables to the web process environment."
                }
            ]
        },
        {
            "id": "build-vs-image",
            "title": "Build vs Image Directives",
            "content": "# Build vs Image Directives\n\nCompose can load pre-built registry images directly, or compile local source directories dynamically using a `build` context parameter.\n\n## Tasks\nInstruct compose to build local Dockerfiles.",
            "task": "Add build directive context.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    build: .\n    ports:\n      - \"8080:80\"\nEOF",
                    "explanation": "Commands compose to build custom docker images using Dockerfile in current directory path."
                }
            ]
        },
        {
            "id": "scaling-replicas",
            "title": "Scaling Replicas with Compose",
            "content": "# Scaling Replicas with Compose\n\nHorizontally scale active microservices instances using scale commands to handle heavy processing requests.\n\n## Tasks\nScale database client services replicas.",
            "task": "Scale service to 3 instances.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker compose up -d --scale web=3",
                    "explanation": "Spins up 3 parallel container instances load balanced under compose mesh interfaces."
                }
            ]
        },
        {
            "id": "healthchecks-compose",
            "title": "Healthchecks in Docker Compose",
            "content": "# Healthchecks in Docker Compose\n\nCustom healthchecks instruct service schedulers to continuously audit application daemon health, automating recovery tasks.\n\n## Tasks\nDeclare web server daemon health checks.",
            "task": "Configure custom service healthcheck.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    healthcheck:\n      test: [\"CMD\", \"curl\", \"-f\", \"http://localhost\"]\n      interval: 10s\n      timeout: 5s\n      retries: 3\nEOF",
                    "explanation": "Adds automated health audits executing curl requests to localhost every 10 seconds."
                }
            ]
        },
        {
            "id": "restart-policies-compose",
            "title": "Restart Policies for Services",
            "content": "# Restart Policies for Services\n\nRestart rules guide container engine behaviors when containers exit due to host crashes, out-of-memory errors, or daemon restarts.\n\n## Tasks\nImplement automatic reboot recovery rules.",
            "task": "Configure unless-stopped policies.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    restart: unless-stopped\nEOF",
                    "explanation": "Configures container automatic reboot schedules unless manually halted by system admins."
                }
            ]
        },
        {
            "id": "multi-compose-files",
            "title": "Using Multiple Compose Files",
            "content": "# Using Multiple Compose Files\n\nSplit staging and production environment parameters using compose config overrides to maintain configuration clean sheets.\n\n## Tasks\nExamine docker-compose file configurations merging.",
            "task": "Check configuration layout.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker compose config",
                    "explanation": "Compiles and merges current workspace YAML config elements to display the final parsed blueprint."
                }
            ]
        },
        {
            "id": "secrets-compose",
            "title": "Secret Management in Compose",
            "content": "# Secret Management in Compose\n\nAvoid committing credentials to code. Docker Compose maps system files into containers secure mount spaces `/run/secrets` dynamically.\n\n## Tasks\nMount a mock secure database key file dynamically.",
            "task": "Mount secure local secrets.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "echo \"prod-db-key-123\" > db_password.txt",
                    "explanation": "Creates a secure password source file."
                },
                {
                    "text": "cat <<'EOF' > docker-compose.yml\nversion: '3.8'\nservices:\n  db:\n    image: redis:alpine\n    secrets:\n      - db_password\nsecrets:\n  db_password:\n    file: db_password.txt\nEOF",
                    "explanation": "Maps local password file dynamically to container process paths /run/secrets/db_password."
                }
            ]
        },
        {
            "id": "down-volumes",
            "title": "Compiling and Pruning Compose Stacks",
            "content": "# Compiling and Pruning Compose Stacks\n\nStop stacks, clean up networks, and prune orphaned storage drives to maintain system cleanliness.\n\n## Tasks\nShutdown stack and delete all allocated volumes.",
            "task": "Shutdown compose stacks.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker compose down --volumes",
                    "explanation": "Stops containers, removes custom network configurations, and deletes named volumes database storage spaces."
                }
            ]
        }
    ]
},
    {
    "courseId": "docker-security",
    "lessons": [
        {
            "id": "sec-attack-surface",
            "title": "The Container Attack Surface",
            "content": "# The Container Attack Surface\n\nContainers share the host kernel. Securing containers requires minimizing kernel vulnerability surfaces, hardening configuration daemons, and protecting core socket permissions.\n\n## Tasks\nCheck local UNIX socket interface path configurations.",
            "task": "Audit docker socket file permissions.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "ls -l /var/run/docker.sock",
                    "explanation": "Inspects group permissions of the socket daemon socket, verifying restricted write access parameters."
                }
            ]
        },
        {
            "id": "sec-privilege-reduction",
            "title": "Stripping Root Execution Privileges",
            "content": "# Stripping Root Execution Privileges\n\nBy default, container processes run as the privileged root user. Restrict container runtime context by configuring non-root user execution paths.\n\n## Tasks\nAudit a Dockerfile running a application under a restricted custom USER profile.",
            "task": "Write secure non-root Dockerfile.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat <<'EOF' > Dockerfile.nonroot\nFROM alpine:latest\nRUN addgroup -S appgroup && adduser -S appuser -G appgroup\nUSER appuser\nCMD [\"whoami\"]\nEOF",
                    "explanation": "Creates user appuser and uses USER directive to drop privileges before launching processes."
                }
            ]
        },
        {
            "id": "sec-readonly-fs",
            "title": "Read-Only Root Filesystems",
            "content": "# Read-Only Root Filesystems\n\nAttackers who exploit web servers try writing malicious payload scripts to filesystem locations. Enforcing read-only root filesystems prevents modifications.\n\n## Tasks\nRun container with disabled write capabilities.",
            "task": "Enforce read-only container volumes.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run -d --name secure-fs --read-only alpine sleep 100",
                    "explanation": "Restricts all filesystem writes on container root directory."
                }
            ]
        },
        {
            "id": "sec-linux-capabilities",
            "title": "Disabling Default Linux Capabilities",
            "content": "# Disabling Default Linux Capabilities\n\nRoot processes in containers possess subset system permissions. Strip unnecessary capabilities like net_raw or sys_admin to restrict attacker actions.\n\n## Tasks\nStrip all capabilities from active container processes.",
            "task": "Drop system capabilities.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run -d --name cap-drop --cap-drop=ALL alpine sleep 100",
                    "explanation": "Starts container stripped of all privileges and kernel interactions."
                }
            ]
        },
        {
            "id": "sec-seccomp-limits",
            "title": "Limiting System Calls with Seccomp",
            "content": "# Limiting System Calls with Seccomp\n\nSeccomp (Secure Computing Mode) filters container systems calls to the host kernel, preventing execution of restricted calls.\n\n## Tasks\nCheck active host Docker seccomp capability.",
            "task": "Verify seccomp support.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker info --format '{{.SecurityOptions}}'",
                    "explanation": "Verifies that seccomp support is active on the Docker host daemon."
                }
            ]
        },
        {
            "id": "sec-apparmor-profiles",
            "title": "Enforcing AppArmor Security Profiles",
            "content": "# Enforcing AppArmor Security Profiles\n\nAppArmor enforces program capability boundaries by mapping custom security policies to specific executables.\n\n## Tasks\nInspect container profile telemetry details.",
            "task": "Inspect container security profile status.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker inspect --format '{{.AppArmorProfile}}' secure-fs",
                    "explanation": "Verifies if the default docker AppArmor profile is actively protecting the container."
                }
            ]
        },
        {
            "id": "sec-tls-sockets",
            "title": "Securing the Docker Daemon Socket",
            "content": "# Securing the Docker Daemon Socket\n\nExposing the dockerd socket remotely without TLS allows anyone to gain full root control over the host. Implement mutual TLS authentication.\n\n## Tasks\nCheck configuration files for remote socket declarations.",
            "task": "Review daemon configurations.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat /etc/docker/daemon.json 2>/dev/null || echo 'No daemon configuration file found.'",
                    "explanation": "Inspects daemon configuration keys for custom bindings or encryption options."
                }
            ]
        },
        {
            "id": "sec-cgroup-limits",
            "title": "Hardening Host cgroups (PIDs Limits)",
            "content": "# Hardening Host cgroups (PIDs Limits)\n\nAttackers can crash hosts by executing fork bombs that consume all process IDs (PIDs). Use cgroup PID limits to mitigate this threat.\n\n## Tasks\nSet process IDs maximum limit parameters.",
            "task": "Limit container processes count.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run -d --name pid-limit --pids-limit=20 alpine sleep 100",
                    "explanation": "Ensures that the container cannot execute more than 20 concurrent threads or subprocesses."
                }
            ]
        },
        {
            "id": "sec-static-scan",
            "title": "Static Vulnerability Scanning with Trivy",
            "content": "# Static Vulnerability Scanning with Trivy\n\nAuditing images statically locates vulnerable libraries and packages before they are deployed to staging environments.\n\n## Tasks\nAuditing NGINX image security layers.",
            "task": "Scan image for CVEs.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run --rm aquasec/trivy:latest image alpine:latest",
                    "explanation": "Downloads and executes Trivy scanner to check Alpine image layers for vulnerabilities."
                }
            ]
        },
        {
            "id": "sec-linting-hadolint",
            "title": "Linting Dockerfiles with Hadolint",
            "content": "# Linting Dockerfiles with Hadolint\n\nHadolint lints Dockerfile configuration syntax to ensure compliance with best practices (e.g. pinning package versions, cleaning caches).\n\n## Tasks\nValidate Dockerfile structure conventions.",
            "task": "Lint Dockerfiles.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run --rm -i hadolint/hadolint < Dockerfile.nonroot",
                    "explanation": "Pipes Dockerfile to Hadolint compiler to return configuration warnings."
                }
            ]
        },
        {
            "id": "sec-multistage-builds",
            "title": "Multi-Stage Build Compilations",
            "content": "# Multi-Stage Build Compilations\n\nEnsure production images contain zero compiler tools or dev dependencies, reducing the overall attack footprint.\n\n## Tasks\nBuild optimized minimal images.",
            "task": "Build multi-stage secure image.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker build -t secure-build -f Dockerfile.nonroot .",
                    "explanation": "Compiles only required components into lightweight secure runtimes."
                }
            ]
        },
        {
            "id": "sec-env-secrets",
            "title": "Securing Secrets in Environment Variables",
            "content": "# Securing Secrets in Environment Variables\n\nStoring passwords directly in environment variables is unsafe. Passwords can be leaked in logs, process traces, or child tasks. Use environment files with restricted permissions.\n\n## Tasks\nLoad env files securely at runtime.",
            "task": "Run container passing environment credentials.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "echo \"DB_KEY=sec_key\" > secrets.env && chmod 600 secrets.env",
                    "explanation": "Creates env file and restricts file read permissions to owner only."
                },
                {
                    "text": "docker run -d --name secure-env --env-file secrets.env alpine sleep 100",
                    "explanation": "Passes credentials to container runtime dynamically."
                }
            ]
        },
        {
            "id": "sec-registry-credentials",
            "title": "Managing Registry Pull Credentials",
            "content": "# Managing Registry Pull Credentials\n\nRegistry configurations map pull authentication tokens to client domains. Store credential tokens securely using OS credential helpers.\n\n## Tasks\nVerify docker login storage files.",
            "task": "Inspect config login credentials file.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "cat ~/.docker/config.json",
                    "explanation": "Queries client configuration credentials mapping locations."
                }
            ]
        },
        {
            "id": "sec-content-trust",
            "title": "Content Trust and Image Signatures",
            "content": "# Content Trust and Image Signatures\n\nDocker Content Trust (DCT) utilizes digital signatures to verify the integrity and publisher identity of container images.\n\n## Tasks\nEnable local content trust signature checks.",
            "task": "Enable content trust enforcement.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "export DOCKER_CONTENT_TRUST=1",
                    "explanation": "Sets local shell parameters to reject unsigned container images."
                }
            ]
        },
        {
            "id": "sec-overlay-encryption",
            "title": "Network Traffic Encryption",
            "content": "# Network Traffic Encryption\n\nSwarm overlay networks pass raw packet data. Encrypting overlay networks wraps communication in IPsec tunnels to prevent snooping.\n\n## Tasks\nCreate encrypted swarm network layouts.",
            "task": "Configure encrypted overlay network.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker network create --opt encrypted --driver overlay secure-swarm-net",
                    "explanation": "Provisions encrypted multi-host routing network interfaces."
                }
            ]
        },
        {
            "id": "sec-icc-disable",
            "title": "Disabling Inter-Container Communication",
            "content": "# Disabling Inter-Container Communication\n\nBy default, all containers on the default bridge network can communicate. Disabling ICC isolates container traffic for zero-trust security.\n\n## Tasks\nDisable default bridge routing capability.",
            "task": "Configure bridge network configurations.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker network create --driver bridge --opt com.docker.network.bridge.enable_icc=false isolated-bridge",
                    "explanation": "Provisions bridge network with blocked inter-container communication routing."
                }
            ]
        },
        {
            "id": "sec-logging-events",
            "title": "Logging and Auditing Daemon Events",
            "content": "# Logging and Auditing Daemon Events\n\nDocker records daemon events like container creations, deletions, and failures. Auditing these events creates audit trails for forensic analysis.\n\n## Tasks\nQuery live engine telemetry logs.",
            "task": "Inspect docker daemon events.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker events --since 5m --until 0s",
                    "explanation": "Lists all engine actions, states, and operations executed in the last 5 minutes."
                }
            ]
        },
        {
            "id": "sec-log-size-limits",
            "title": "Limiting Container Log Size",
            "content": "# Limiting Container Log Size\n\nUnrestricted logs can fill host disk space, causing service outages. Limit log size using logging drivers configs.\n\n## Tasks\nLaunch container with maximum log size restrictions.",
            "task": "Configure log file restrictions.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run -d --name restricted-log --log-opt max-size=10m --log-opt max-file=3 alpine sleep 100",
                    "explanation": "Limits container output logs size to 10MB across maximum 3 rotated files."
                }
            ]
        },
        {
            "id": "sec-dos-mitigation",
            "title": "Mitigating Denial of Service Attacks",
            "content": "# Mitigating Denial of Service Attacks\n\nRestricting container memory and CPU bounds prevents rogue processes from starvation of host resources.\n\n## Tasks\nRun cpu restricted workload container.",
            "task": "Set maximum container CPU limits.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run -d --name cpu-restricted --cpus=\"1.5\" alpine sleep 100",
                    "explanation": "Ensures the container cannot consume more than 1.5 system core allocations."
                }
            ]
        },
        {
            "id": "sec-docker-bench",
            "title": "Secure Container Deployment Audits",
            "content": "# Secure Container Deployment Audits\n\nDocker Bench for Security audits production hosts against CIS Docker benchmarks, returning security checklists.\n\n## Tasks\nExecute Docker Bench tool audits.",
            "task": "Run Docker Bench host scans.",
            "demoType": "terminal",
            "commands": [
                {
                    "text": "docker run --rm -v /var/run/docker.sock:/var/run/docker.sock -v /usr/lib/systemd:/usr/lib/systemd:ro -v /etc:/etc:ro --label docker_bench_security docker/docker-bench-security:latest",
                    "explanation": "Runs containerized bench audit tool verifying configurations of engine settings."
                }
            ]
        }
    ]
},
{
      courseId: "ckad-design-build",
      lessons: [
        {
          id: "designing-ckad-applications",
          title: "Designing CKAD Applications",
          content: "# Designing CKAD Applications\n\nCKAD applications are designed to be scalable, efficient, and maintainable. When designing a CKAD application, consider the following key factors:\n\n* **Modularity**: Break down the application into smaller, independent modules that can be developed, tested, and deployed separately.\n* **Reusability**: Design the application to be reusable, with a focus on common functionality that can be shared across multiple components.\n* **Extensibility**: Ensure the application is extensible, allowing for easy addition of new features and functionality.\n\nTo design a CKAD application, you can use the following tools and techniques:\n\n* **Containerization**: Use containerization tools like Docker to package and deploy the application.\n* **Orchestration**: Use orchestration tools like Kubernetes to manage and scale the application.\n* **Service discovery**: Use service discovery tools like etcd or Consul to manage service registration and discovery.\n\nBy considering these factors and using these tools and techniques, you can design a scalable, efficient, and maintainable CKAD application.",
          task: "Design a simple CKAD application using Docker and Kubernetes.",
          demoType: "terminal",
          commands: [
            {
              text: "docker build -t my-ckad-app .",
              explanation: "Build a Docker image for the CKAD application."
            },
            {
              text: "docker run -p 8080:8080 my-ckad-app",
              explanation: "Run the Docker container and map port 8080."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the Kubernetes deployment configuration."
            },
            {
              text: "kubectl get pods",
              explanation: "Get a list of running pods."
            }
          ]
        },
        {
          id: "building-ckad-applications",
          title: "Building CKAD Applications",
          content: "# Building CKAD Applications\n\nBuilding a CKAD application involves several steps, including:\n\n* **Writing the application code**: Write the application code in a programming language like Java, Python, or Go.\n* **Packaging the application**: Package the application into a Docker image using Dockerfile.\n* **Deploying the application**: Deploy the application to a Kubernetes cluster using kubectl.\n\nTo build a CKAD application, you can use the following tools and techniques:\n\n* **Build tools**: Use build tools like Maven or Gradle to manage the build process.\n* **CI/CD tools**: Use CI/CD tools like Jenkins or GitLab CI/CD to automate the build and deployment process.\n\nBy following these steps and using these tools and techniques, you can build a scalable and efficient CKAD application.",
          task: "Build a simple CKAD application using Docker and Kubernetes.",
          demoType: "terminal",
          commands: [
            {
              text: "mvn clean package",
              explanation: "Build the application using Maven."
            },
            {
              text: "docker build -t my-ckad-app .",
              explanation: "Build a Docker image for the CKAD application."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the Kubernetes deployment configuration."
            },
            {
              text: "kubectl get pods",
              explanation: "Get a list of running pods."
            }
          ]
        },
        {
          id: "testing-ckad-applications",
          title: "Testing CKAD Applications",
          content: "# Testing CKAD Applications\n\nTesting a CKAD application involves several steps, including:\n\n* **Unit testing**: Write unit tests to verify the functionality of individual components.\n* **Integration testing**: Write integration tests to verify the interaction between components.\n* **End-to-end testing**: Write end-to-end tests to verify the overall functionality of the application.\n\nTo test a CKAD application, you can use the following tools and techniques:\n\n* **Testing frameworks**: Use testing frameworks like JUnit or Pytest to write and run tests.\n* **Mocking libraries**: Use mocking libraries like Mockito or Unittest.mock to isolate dependencies and improve test efficiency.\n\nBy following these steps and using these tools and techniques, you can ensure that your CKAD application is reliable and efficient.",
          task: "Write unit tests for a simple CKAD application using JUnit.",
          demoType: "terminal",
          commands: [
            {
              text: "mvn test",
              explanation: "Run the unit tests using Maven."
            },
            {
              text: "python -m unittest test.py",
              explanation: "Run the unit tests using Python."
            },
            {
              text: "kubectl get pods",
              explanation: "Get a list of running pods."
            }
          ]
        }
      ]
    },
    {
      courseId: "ckad-deployment",
      lessons: [
        {
          id: "deployment-strategies",
          title: "Deployment Strategies",
          content: "# Deployment Strategies\n\nIn this lesson, we will discuss various deployment strategies used in modern software development.\n\n## Rolling Update\n\nA rolling update is a deployment strategy where new versions of an application are deployed incrementally, one at a time, while the old version remains available to handle incoming requests. This approach ensures minimal downtime and allows for a smooth transition between versions.\n\n## Blue-Green Deployment\n\nA blue-green deployment is a deployment strategy where two identical environments, blue and green, are maintained. One environment is live, and the other is idle. When a new version is ready to be deployed, traffic is routed to the idle environment, and the live environment is updated. This approach allows for quick rollbacks in case of issues.\n\n## Canary Release\n\nA canary release is a deployment strategy where a new version of an application is deployed to a small subset of users or servers before being rolled out to the entire production environment. This approach allows for testing and validation of the new version before it is made available to all users.\n\n## Task\n\nChoose a deployment strategy and explain its benefits and drawbacks.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl rollout history deployment <deployment-name>`: Displays the rollout history of a deployment.\n* `kubectl rollout status deployment <deployment-name>`: Displays the rollout status of a deployment.\n* `kubectl rollout undo deployment <deployment-name>`: Rolls back a deployment to a previous version.",
          task: "Choose a deployment strategy and explain its benefits and drawbacks.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl rollout history deployment <deployment-name>",
              explanation: "Displays the rollout history of a deployment."
            },
            {
              text: "kubectl rollout status deployment <deployment-name>",
              explanation: "Displays the rollout status of a deployment."
            },
            {
              text: "kubectl rollout undo deployment <deployment-name>",
              explanation: "Rolls back a deployment to a previous version."
            }
          ]
        },
        {
          id: "kubernetes-deployment",
          title: "Kubernetes Deployment",
          content: "# Kubernetes Deployment\n\nIn this lesson, we will discuss how to create and manage deployments in Kubernetes.\n\n## Creating a Deployment\n\nTo create a deployment, you can use the following command:\n\n```bash\nkubectl create deployment <deployment-name> --image=<image-name>\n```\n\nThis command creates a new deployment with the specified name and image.\n\n## Scaling a Deployment\n\nTo scale a deployment, you can use the following command:\n\n```bash\nkubectl scale deployment <deployment-name> --replicas=<replica-count>\n```\n\nThis command scales the deployment to the specified replica count.\n\n## Task\n\nCreate a deployment and scale it to 3 replicas.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl create deployment <deployment-name> --image=<image-name>`: Creates a new deployment with the specified name and image.\n* `kubectl scale deployment <deployment-name> --replicas=<replica-count>`: Scales the deployment to the specified replica count.\n* `kubectl get deployments`: Displays a list of all deployments in the current namespace.",
          task: "Create a deployment and scale it to 3 replicas.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create deployment <deployment-name> --image=<image-name>",
              explanation: "Creates a new deployment with the specified name and image."
            },
            {
              text: "kubectl scale deployment <deployment-name> --replicas=<replica-count>",
              explanation: "Scales the deployment to the specified replica count."
            },
            {
              text: "kubectl get deployments",
              explanation: "Displays a list of all deployments in the current namespace."
            }
          ]
        },
        {
          id: "deployment-rolling-update",
          title: "Deployment Rolling Update",
          content: "# Deployment Rolling Update\n\nIn this lesson, we will discuss how to perform a rolling update of a deployment in Kubernetes.\n\n## Performing a Rolling Update\n\nTo perform a rolling update, you can use the following command:\n\n```bash\nkubectl rollout status deployment <deployment-name>\n```\n\nThis command displays the rollout status of the deployment.\n\n## Task\n\nPerform a rolling update of a deployment.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl rollout status deployment <deployment-name>`: Displays the rollout status of the deployment.\n* `kubectl rollout pause deployment <deployment-name>`: Pauses the rollout of the deployment.\n* `kubectl rollout resume deployment <deployment-name>`: Resumes the rollout of the deployment.",
          task: "Perform a rolling update of a deployment.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl rollout status deployment <deployment-name>",
              explanation: "Displays the rollout status of the deployment."
            },
            {
              text: "kubectl rollout pause deployment <deployment-name>",
              explanation: "Pauses the rollout of the deployment."
            },
            {
              text: "kubectl rollout resume deployment <deployment-name>",
              explanation: "Resumes the rollout of the deployment."
            }
          ]
        },
        {
          id: "deployment-blue-green",
          title: "Deployment Blue-Green",
          content: "# Deployment Blue-Green\n\nIn this lesson, we will discuss how to perform a blue-green deployment in Kubernetes.\n\n## Creating a Blue-Green Deployment\n\nTo create a blue-green deployment, you can use the following command:\n\n```bash\nkubectl create deployment <deployment-name> --image=<image-name> --dry-run -o yaml > deployment.yaml\n```\n\nThis command creates a new deployment with the specified name and image, and outputs the YAML configuration to a file.\n\n## Task\n\nCreate a blue-green deployment.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl create deployment <deployment-name> --image=<image-name> --dry-run -o yaml > deployment.yaml`: Creates a new deployment with the specified name and image, and outputs the YAML configuration to a file.\n* `kubectl apply -f deployment.yaml`: Applies the YAML configuration to the cluster.\n* `kubectl get deployments`: Displays a list of all deployments in the current namespace.",
          task: "Create a blue-green deployment.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create deployment <deployment-name> --image=<image-name> --dry-run -o yaml > deployment.yaml",
              explanation: "Creates a new deployment with the specified name and image, and outputs the YAML configuration to a file."
            },
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Applies the YAML configuration to the cluster."
            },
            {
              text: "kubectl get deployments",
              explanation: "Displays a list of all deployments in the current namespace."
            }
          ]
        }
      ]
    },
    {
      courseId: "ckad-observability",
      lessons: [
        {
          id: "introduction-to-observability",
          title: "Introduction to Application Observability",
          content: "# What is Observability?\n\nObservability is the ability of a system to generate insights into its internal state and behavior. It is a measure of how well a system can be understood and monitored. Observability is critical in modern software development, as it enables developers to identify and resolve issues quickly and efficiently.\n\nTypes of Observability:\n\n* Logging: The process of recording events and errors that occur within a system.\n* Metrics: The collection and analysis of numerical data that describes the behavior of a system.\n* Tracing: The process of tracking the flow of requests through a system.\n\nBenefits of Observability:\n\n* Faster issue resolution\n* Improved system reliability\n* Enhanced developer productivity\n\n",
          task: "Explain the importance of observability in modern software development.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get pods",
              explanation: "This command retrieves a list of running pods in a Kubernetes cluster."
            }
          ]
        },
        {
          id: "logging-and-metrics",
          title: "Logging and Metrics for Observability",
          content: "# Logging and Metrics\n\nLogging and metrics are two essential components of observability. Logging provides a record of events and errors, while metrics provide numerical data that describes system behavior.\n\nLogging Tools:\n\n* Logstash\n* Fluentd\n* ELK Stack\n\nMetrics Tools:\n\n* Prometheus\n* Grafana\n* New Relic\n\n",
          task: "Choose a logging and metrics tool for your application.",
          demoType: "terminal",
          commands: [
            {
              text: "docker run -d -p 5601:5601 -e \"ELASTIC_PASSWORD=changeme\" -e \"xpack.security.enabled=false\" docker.elastic.co/kibana/kibana:7.10.2",
              explanation: "This command starts a Kibana instance with a default password."
            },
            {
              text: "kubectl create deployment prometheus --image=k8s.gcr.io/prometheus:v2.23.2",
              explanation: "This command creates a Prometheus deployment in a Kubernetes cluster."
            }
          ]
        },
        {
          id: "tracing-and-distributed-tracing",
          title: "Tracing and Distributed Tracing for Observability",
          content: "# Tracing and Distributed Tracing\n\nTracing and distributed tracing are essential components of observability. Tracing provides a record of the flow of requests through a system, while distributed tracing provides insights into the behavior of distributed systems.\n\nTracing Tools:\n\n* OpenTracing\n* Jaeger\n* Zipkin\n\nDistributed Tracing Tools:\n\n* Dapper\n* HTrace\n* OpenTracing\n\n",
          task: "Implement tracing and distributed tracing in your application.",
          demoType: "terminal",
          commands: [
            {
              text: "go get github.com/opentracing/opentracing-go",
              explanation: "This command installs the OpenTracing Go library."
            },
            {
              text: "java -jar jaeger-all-in-one-1.22.0.jar",
              explanation: "This command starts a Jaeger instance."
            }
          ]
        },
        {
          id: "observability-in-cloud-native-applications",
          title: "Observability in Cloud-Native Applications",
          content: "# Observability in Cloud-Native Applications\n\nCloud-native applications are designed to take advantage of cloud computing and containerization. Observability is critical in these applications, as it enables developers to understand and monitor complex systems.\n\nCloud-Native Observability Tools:\n\n* Kubernetes\n* Prometheus\n* Grafana\n\n",
          task: "Implement observability in a cloud-native application.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create deployment my-app --image=my-app-image",
              explanation: "This command creates a deployment for a cloud-native application."
            },
            {
              text: "kubectl expose deployment my-app --type=LoadBalancer --port=80",
              explanation: "This command exposes the deployment as a load balancer."
            }
          ]
        }
      ]
    },
    {
      courseId: "ckad-env-config-security",
      lessons: [
        {
          id: "env-config-basics",
          title: "Environment Configuration Basics",
          content: "# Environment Configuration Basics\n\nIn this lesson, we will cover the fundamentals of environment configuration in a Kubernetes cluster. Environment configuration refers to the process of setting up and managing the environment variables and settings for a containerized application.\n\n## Environment Variables\n\nEnvironment variables are used to store and manage configuration settings for an application. They can be used to store sensitive information such as database credentials or API keys.\n\n## ConfigMaps and Secrets\n\nConfigMaps and Secrets are two types of Kubernetes resources that can be used to store and manage environment variables. ConfigMaps are used to store non-sensitive configuration data, while Secrets are used to store sensitive data such as passwords or API keys.\n\n## Example Use Case\n\nSuppose we have an application that requires a database connection string. We can store this connection string as an environment variable using a ConfigMap or Secret.",
          task: "Create a ConfigMap to store environment variables for a sample application.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create configmap db-credentials --from-literal=DB_HOST=localhost --from-literal=DB_PORT=5432",
              explanation: "Create a ConfigMap named db-credentials with environment variables DB_HOST and DB_PORT."
            },
            {
              text: "kubectl get configmap db-credentials -o yaml",
              explanation: "Retrieve the ConfigMap db-credentials in YAML format."
            }
          ]
        },
        {
          id: "container-security",
          title: "Container Security",
          content: "# Container Security\n\nIn this lesson, we will cover the security aspects of containerized applications. Container security refers to the process of ensuring that containers are secure and do not pose a risk to the underlying host system or other containers.\n\n## Best Practices\n\nHere are some best practices for container security:\n\n* Use a non-root user to run the container\n* Use a read-only root file system\n* Use a secure networking configuration\n* Use a secure volume configuration\n\n## Example Use Case\n\nSuppose we have an application that requires access to a sensitive database. We can use a read-only root file system to ensure that the container does not have write access to the host system.",
          task: "Configure a container to use a non-root user and a read-only root file system.",
          demoType: "terminal",
          commands: [
            {
              text: "docker run -u 1000:1000 -v /host:/container:ro myapp",
              explanation: "Run a container with a non-root user (UID 1000) and a read-only root file system."
            },
            {
              text: "docker inspect -f '{{.Config.User}}' myapp",
              explanation: "Retrieve the user ID of the container."
            }
          ]
        },
        {
          id: "pod-security",
          title: "Pod Security",
          content: "# Pod Security\n\nIn this lesson, we will cover the security aspects of pods in a Kubernetes cluster. Pod security refers to the process of ensuring that pods are secure and do not pose a risk to the underlying host system or other pods.\n\n## Best Practices\n\nHere are some best practices for pod security:\n\n* Use a secure networking configuration\n* Use a secure volume configuration\n* Use a secure pod configuration\n\n## Example Use Case\n\nSuppose we have a pod that requires access to a sensitive database. We can use a secure networking configuration to ensure that the pod does not have access to the host system.",
          task: "Configure a pod to use a secure networking configuration.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create pod mypod --net=host",
              explanation: "Create a pod with a host networking configuration."
            },
            {
              text: "kubectl get pod mypod -o yaml",
              explanation: "Retrieve the pod configuration in YAML format."
            }
          ]
        },
        {
          id: "kubernetes-security-best-practices",
          title: "Kubernetes Security Best Practices",
          content: "# Kubernetes Security Best Practices\n\nIn this lesson, we will cover the best practices for securing a Kubernetes cluster. Here are some best practices to follow:\n\n* Use a secure networking configuration\n* Use a secure volume configuration\n* Use a secure pod configuration\n* Use a secure node configuration\n* Use a secure cluster configuration\n\n## Example Use Case\n\nSuppose we have a Kubernetes cluster that requires access to a sensitive database. We can use a secure networking configuration to ensure that the cluster does not have access to the host system.",
          task: "Configure a Kubernetes cluster to use a secure networking configuration.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create clusterrolebinding cluster-admin --clusterrole=cluster-admin --user=myuser",
              explanation: "Create a cluster role binding with cluster-admin privileges."
            },
            {
              text: "kubectl get clusterrolebinding cluster-admin -o yaml",
              explanation: "Retrieve the cluster role binding configuration in YAML format."
            }
          ]
        }
      ]
    },
    {
      courseId: "ckad-networking",
      lessons: [
        {
          id: "services-and-networking-basics",
          title: "Services and Networking Basics",
          content: "# Understanding Services and Networking\n\nIn Kubernetes, a service is an abstraction which defines a logical set of pods and a policy by which to access them. Services allow your applications to communicate with each other and with the outside world. In this lesson, we will cover the basics of services and networking in Kubernetes.\n\n## Creating a Service\n\nTo create a service, you can use the following command:\n\n```bash\nkubectl expose deployment <deployment-name> --type=<service-type> --port=<port-number>\n```\n\n\nReplace `<deployment-name>` with the name of your deployment, `<service-type>` with the type of service you want to create (e.g. `ClusterIP`, `NodePort`, `LoadBalancer`), and `<port-number>` with the port number you want to expose.\n\n## Understanding Service Types\n\nThere are several types of services you can create in Kubernetes:\n\n*   **ClusterIP**: This is the default service type. It exposes the service on a cluster-internal IP address.\n*   **NodePort**: This type of service exposes the service on a specific port on each node in the cluster.\n*   **LoadBalancer**: This type of service exposes the service on a load balancer.\n\n## Understanding Service Ports\n\nA service can have multiple ports. Each port can be used to expose a different service or application.\n\n## Understanding Service Selectors\n\nA service can use selectors to identify the pods it should be exposed to. Selectors are key-value pairs that are used to match the labels on pods.\n\n## Understanding Service Annotations\n\nAnnotations are key-value pairs that are used to provide additional information about a service. Annotations are not used to select pods, but can be used to provide additional metadata about the service.\n\n## Understanding Service Labels\n\nLabels are key-value pairs that are used to identify a service. Labels are used to select pods and can be used to provide additional metadata about the service.\n\n## Task\n\nCreate a service that exposes a deployment on port 80.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n*   { \text\: \"kubectl expose deployment my-deployment --type=ClusterIP --port=80\", \explanation\: \"Exposes the deployment on port 80 using a ClusterIP service type.\" }",
          task: "Create a service that exposes a deployment on port 80.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl expose deployment my-deployment --type=ClusterIP --port=80",
              explanation: "Exposes the deployment on port 80 using a ClusterIP service type."
            }
          ]
        },
        {
          id: "service-annotations-and-labels",
          title: "Service Annotations and Labels",
          content: "# Understanding Service Annotations and Labels\n\nIn this lesson, we will cover service annotations and labels in Kubernetes.\n\n## Understanding Service Annotations\n\nAnnotations are key-value pairs that are used to provide additional information about a service. Annotations are not used to select pods, but can be used to provide additional metadata about the service.\n\n## Understanding Service Labels\n\nLabels are key-value pairs that are used to identify a service. Labels are used to select pods and can be used to provide additional metadata about the service.\n\n## Task\n\nCreate a service with an annotation and a label.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n*   { \text\: \"kubectl expose deployment my-deployment --type=ClusterIP --port=80 --annotations=description=my-service\", \explanation\: \"Exposes the deployment on port 80 using a ClusterIP service type and adds an annotation to the service.\" }",
          task: "Create a service with an annotation and a label.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl expose deployment my-deployment --type=ClusterIP --port=80 --annotations=description=my-service",
              explanation: "Exposes the deployment on port 80 using a ClusterIP service type and adds an annotation to the service."
            }
          ]
        },
        {
          id: "service-selectors",
          title: "Service Selectors",
          content: "# Understanding Service Selectors\n\nIn this lesson, we will cover service selectors in Kubernetes.\n\n## Understanding Service Selectors\n\nA service can use selectors to identify the pods it should be exposed to. Selectors are key-value pairs that are used to match the labels on pods.\n\n## Task\n\nCreate a service that uses a selector to identify the pods it should be exposed to.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n*   { \text\: \"kubectl expose deployment my-deployment --type=ClusterIP --port=80 --selector=env=dev\", \explanation\: \"Exposes the deployment on port 80 using a ClusterIP service type and adds a selector to the service.\" }",
          task: "Create a service that uses a selector to identify the pods it should be exposed to.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl expose deployment my-deployment --type=ClusterIP --port=80 --selector=env=dev",
              explanation: "Exposes the deployment on port 80 using a ClusterIP service type and adds a selector to the service."
            }
          ]
        },
        {
          id: "service-types",
          title: "Service Types",
          content: "# Understanding Service Types\n\nIn this lesson, we will cover service types in Kubernetes.\n\n## Understanding Service Types\n\nThere are several types of services you can create in Kubernetes:\n\n*   **ClusterIP**: This is the default service type. It exposes the service on a cluster-internal IP address.\n*   **NodePort**: This type of service exposes the service on a specific port on each node in the cluster.\n*   **LoadBalancer**: This type of service exposes the service on a load balancer.\n\n## Task\n\nCreate a service of each type.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n*   { \text\: \"kubectl expose deployment my-deployment --type=ClusterIP --port=80\", \explanation\: \"Exposes the deployment on port 80 using a ClusterIP service type.\" }",
          task: "Create a service of each type.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl expose deployment my-deployment --type=ClusterIP --port=80",
              explanation: "Exposes the deployment on port 80 using a ClusterIP service type."
            },
            {
              text: "kubectl expose deployment my-deployment --type=NodePort --port=80",
              explanation: "Exposes the deployment on port 80 using a NodePort service type."
            },
            {
              text: "kubectl expose deployment my-deployment --type=LoadBalancer --port=80",
              explanation: "Exposes the deployment on port 80 using a LoadBalancer service type."
            }
          ]
        }
      ]
    },
    {
      courseId: "helm-fundamentals",
      lessons: [
        {
          id: "introduction-to-helm",
          title: "Introduction to Helm",
          content: "# What is Helm?\n\nHelm is a package manager for Kubernetes that simplifies the process of installing, upgrading, and managing applications on a Kubernetes cluster.\n\n## Key Features of Helm\n\n* **Declarative configuration**: Helm uses a declarative configuration format to define the desired state of the application.\n* **Package management**: Helm allows you to package your application and its dependencies into a single unit, making it easy to manage and upgrade.\n* **Rollbacks**: Helm provides a simple way to roll back to a previous version of your application if something goes wrong.\n\n## Installing Helm\n\nYou can install Helm on your local machine using the following command:\n\n```bash\n# Install Helm using the official repository\nhelm repo add stable https://kubernetes-charts.storage.googleapis.com\nhelm repo update\nhelm version\n```\n\n## Verifying Helm Installation\n\nTo verify that Helm is installed correctly, run the following command:\n\n```bash\n# Verify Helm installation\nhelm version\n```\n",
          task: "Install Helm on your local machine.",
          demoType: "terminal",
          commands: [
            {
              text: "helm repo add stable https://kubernetes-charts.storage.googleapis.com",
              explanation: "Add the stable repository to Helm."
            },
            {
              text: "helm repo update",
              explanation: "Update the Helm repository cache."
            },
            {
              text: "helm version",
              explanation: "Verify the Helm version."
            }
          ]
        },
        {
          id: "helm-charts",
          title: "Understanding Helm Charts",
          content: "# What is a Helm Chart?\n\nA Helm Chart is a collection of files that define a Kubernetes application. It includes the application's configuration, dependencies, and other metadata.\n\n## Chart Structure\n\nA Helm Chart typically consists of the following files:\n\n* **Chart.yaml**: The main configuration file for the chart.\n* **values.yaml**: The file that contains the default values for the chart.\n* **requirements.yaml**: The file that lists the dependencies required by the chart.\n\n## Creating a Helm Chart\n\nTo create a new Helm Chart, run the following command:\n\n```bash\n# Create a new Helm Chart\nhelm create my-chart\n```\n\n## Understanding Chart Dependencies\n\nChart dependencies are the packages that your chart relies on to function correctly. You can list the dependencies for a chart using the following command:\n\n```bash\n# List chart dependencies\nhelm dependency list my-chart\n```\n",
          task: "Create a new Helm Chart.",
          demoType: "terminal",
          commands: [
            {
              text: "helm create my-chart",
              explanation: "Create a new Helm Chart."
            },
            {
              text: "helm dependency list my-chart",
              explanation: "List the dependencies for the chart."
            }
          ]
        },
        {
          id: "helm-values",
          title: "Working with Helm Values",
          content: "# What are Helm Values?\n\nHelm values are the variables that you can use to customize the behavior of your chart. They are defined in the `values.yaml` file.\n\n## Understanding Value Types\n\nHelm values can be of the following types:\n\n* **String**: A string value.\n* **Integer**: An integer value.\n* **Boolean**: A boolean value.\n* **List**: A list of values.\n\n## Using Values in Your Chart\n\nYou can use values in your chart by referencing them in the `values.yaml` file. For example:\n\n```yaml\n# values.yaml\nreplicaCount: 1\nimage:\n  repository: my-repo\n  tag: latest\n```\n\n## Overriding Values\n\nYou can override values when installing a chart using the `--set` flag. For example:\n\n```bash\n# Override values when installing a chart\nhelm install my-chart --set replicaCount=3\n```\n",
          task: "Override values when installing a chart.",
          demoType: "terminal",
          commands: [
            {
              text: "helm install my-chart --set replicaCount=3",
              explanation: "Override values when installing a chart."
            }
          ]
        },
        {
          id: "helm-templates",
          title: "Working with Helm Templates",
          content: "# What are Helm Templates?\n\nHelm templates are the files that define the structure of your chart. They are written in Go Template syntax.\n\n## Understanding Template Syntax\n\nHelm templates use the Go Template syntax to define the structure of your chart. You can use variables, loops, and conditional statements to customize the behavior of your chart.\n\n## Creating a Template\n\nTo create a new template, run the following command:\n\n```bash\n# Create a new template\nhelm template my-chart\n```\n\n## Understanding Template Functions\n\nHelm templates provide a set of built-in functions that you can use to customize the behavior of your chart. You can use functions to perform tasks such as string manipulation and arithmetic operations.\n\n## Using Template Functions\n\nYou can use template functions in your templates by referencing them in the `values.yaml` file. For example:\n\n```yaml\n# values.yaml\nname: my-app\n```\n\n## Rendering a Template\n\nYou can render a template using the `helm template` command. For example:\n\n```bash\n# Render a template\nhelm template my-chart\n```\n",
          task: "Render a template.",
          demoType: "terminal",
          commands: [
            {
              text: "helm template my-chart",
              explanation: "Render a template."
            }
          ]
        }
      ]
    },
    {
      courseId: "tf-k8s-provisioning",
      lessons: [
        {
          id: "lesson-1",
          title: "Introduction to Terraform and Kubernetes Provisioning",
          content: "# Introduction to Terraform and Kubernetes Provisioning\n\nTerraform is an infrastructure as code (IaC) tool used for provisioning and managing cloud and on-premises infrastructure. Kubernetes (k8s) is an open-source container orchestration system for automating the deployment, scaling, and management of containerized applications. In this course, we will learn how to use Terraform to provision Kubernetes clusters.\n\n## Prerequisites\n\n* Terraform installed on your machine\n* Basic understanding of Kubernetes\n\n## Objectives\n\n* Understand the basics of Terraform and Kubernetes\n* Learn how to provision a Kubernetes cluster using Terraform\n\n## Task\n\nVerify that Terraform is installed on your machine by running the following command:\n\n",
          task: "Verify Terraform installation",
          demoType: "terminal",
          commands: [
            {
              text: "terraform -v",
              explanation: "This command will display the version of Terraform installed on your machine."
            }
          ]
        },
        {
          id: "lesson-2",
          title: "Creating a Kubernetes Cluster with Terraform",
          content: "# Creating a Kubernetes Cluster with Terraform\n\nTo create a Kubernetes cluster with Terraform, we need to create a Terraform configuration file (`.tf` file) that defines the infrastructure resources required for the cluster. The following is an example of a basic Terraform configuration file for creating a Kubernetes cluster:\n\n```hcl\n\n# Define the provider\nprovider \"kubernetes\" {\n  host                   = \"https://your-kubernetes-cluster-url.com\"\n  client_certificate     = file(\"${path.module}/client.crt\")\n  client_key             = file(\"${path.module}/client.key\")\n  cluster_ca_certificate = file(\"${path.module}/ca.crt\")\n}\n\n# Define the Kubernetes cluster\nresource \"kubernetes_cluster\" \"my_cluster\" {\n  provider = kubernetes\n  name     = \"my-cluster\"\n}\n\n```\n\n## Task\n\nCreate a new Terraform configuration file (`.tf` file) and add the above code to it.\n\n",
          task: "Create a Terraform configuration file",
          demoType: "terminal",
          commands: [
            {
              text: "touch main.tf",
              explanation: "This command will create a new file called `main.tf` in the current directory."
            },
            {
              text: "nano main.tf",
              explanation: "This command will open the `main.tf` file in the nano editor."
            }
          ]
        },
        {
          id: "lesson-3",
          title: "Provisioning a Kubernetes Cluster with Terraform",
          content: "# Provisioning a Kubernetes Cluster with Terraform\n\nTo provision a Kubernetes cluster with Terraform, we need to initialize the Terraform working directory and then apply the configuration file. The following is an example of how to do this:\n\n```bash\n\n# Initialize the Terraform working directory\nterraform init\n\n# Apply the configuration file\nterraform apply\n\n```\n\n## Task\n\nInitialize the Terraform working directory and apply the configuration file.\n\n",
          task: "Provision a Kubernetes cluster",
          demoType: "terminal",
          commands: [
            {
              text: "terraform init",
              explanation: "This command will initialize the Terraform working directory."
            },
            {
              text: "terraform apply",
              explanation: "This command will apply the configuration file and provision the Kubernetes cluster."
            }
          ]
        },
        {
          id: "lesson-4",
          title: "Destroying a Kubernetes Cluster with Terraform",
          content: "# Destroying a Kubernetes Cluster with Terraform\n\nTo destroy a Kubernetes cluster with Terraform, we need to use the `terraform destroy` command. The following is an example of how to do this:\n\n```bash\n\n# Destroy the Kubernetes cluster\nterraform destroy\n\n```\n\n## Task\n\nDestroy the Kubernetes cluster.\n\n",
          task: "Destroy a Kubernetes cluster",
          demoType: "terminal",
          commands: [
            {
              text: "terraform destroy",
              explanation: "This command will destroy the Kubernetes cluster."
            }
          ]
        }
      ]
    },
    {
      courseId: "tf-k8s-workloads",
      lessons: [
        {
          id: "k8s-workload-basics",
          title: "Kubernetes Workload Basics",
          content: "# Kubernetes Workload Basics\n\nIn this lesson, we will cover the basics of Kubernetes workloads. Kubernetes workloads are the applications or services that are deployed and managed by the Kubernetes platform.\n\n## Types of Kubernetes Workloads\n\nKubernetes supports several types of workloads, including:\n\n* Deployments: Deployments are the most common type of workload in Kubernetes. They are used to deploy and manage applications that are composed of multiple containers.\n* StatefulSets: StatefulSets are used to deploy and manage stateful applications, such as databases.\n* DaemonSets: DaemonSets are used to deploy and manage applications that need to run on every node in the cluster.\n* Jobs: Jobs are used to deploy and manage batch applications, such as data processing and machine learning workloads.\n\n## Kubernetes Workload Components\n\nA Kubernetes workload typically consists of several components, including:\n\n* Pods: Pods are the basic execution unit in Kubernetes. They are a collection of one or more containers that are deployed and managed together.\n* ReplicaSets: ReplicaSets are used to ensure that a specified number of replicas of a pod are running at any given time.\n* Services: Services provide a network identity and load balancing for accessing a pod or a group of pods.\n\n## Kubernetes Workload Best Practices\n\nWhen deploying and managing Kubernetes workloads, there are several best practices to keep in mind, including:\n\n* Use a declarative configuration model to define your workloads.\n* Use a consistent naming convention for your workloads and their components.\n* Use labels and selectors to organize and manage your workloads.\n* Use rolling updates to deploy and manage your workloads.\n\n## Kubernetes Workload Tools and Resources\n\nThere are several tools and resources available for deploying and managing Kubernetes workloads, including:\n\n* kubectl: kubectl is the command-line tool for interacting with the Kubernetes API.\n* Kubernetes Dashboard: The Kubernetes Dashboard is a web-based user interface for managing Kubernetes workloads.\n* Kubernetes CLI: The Kubernetes CLI is a command-line tool for interacting with the Kubernetes API.\n\n## Kubernetes Workload Troubleshooting\n\nWhen troubleshooting Kubernetes workloads, there are several steps to follow, including:\n\n* Check the pod logs for errors.\n* Check the pod status and events.\n* Check the service status and events.\n* Check the replica set status and events.\n\n## Kubernetes Workload Security\n\nWhen deploying and managing Kubernetes workloads, security is a top priority. There are several security best practices to keep in mind, including:\n\n* Use secure communication protocols, such as TLS.\n* Use secure authentication and authorization mechanisms, such as RBAC.\n* Use secure storage mechanisms, such as encrypted volumes.\n\n## Kubernetes Workload Monitoring\n\nWhen deploying and managing Kubernetes workloads, monitoring is critical. There are several monitoring tools and resources available, including:\n\n* Prometheus: Prometheus is a popular monitoring tool for Kubernetes.\n* Grafana: Grafana is a popular visualization tool for monitoring data.\n* Kubernetes Dashboard: The Kubernetes Dashboard provides a web-based interface for monitoring Kubernetes workloads.\n\n## Kubernetes Workload Scaling\n\nWhen deploying and managing Kubernetes workloads, scaling is critical. There are several scaling tools and resources available, including:\n\n* Horizontal Pod Autoscaling: Horizontal Pod Autoscaling is a feature of Kubernetes that automatically scales the number of replicas of a pod based on CPU utilization.\n* Vertical Pod Autoscaling: Vertical Pod Autoscaling is a feature of Kubernetes that automatically scales the resources allocated to a pod based on CPU utilization.\n\n## Kubernetes Workload Upgrades\n\nWhen deploying and managing Kubernetes workloads, upgrades are critical. There are several upgrade tools and resources available, including:\n\n* Rolling updates: Rolling updates are a feature of Kubernetes that allows you to upgrade a workload without downtime.\n* Canary releases: Canary releases are a feature of Kubernetes that allows you to test a new version of a workload before rolling it out to production.\n\n## Kubernetes Workload Backup and Restore\n\nWhen deploying and managing Kubernetes workloads, backup and restore are critical. There are several backup and restore tools and resources available, including:\n\n* etcd: etcd is a distributed key-value store that provides a persistent storage layer for Kubernetes.\n* Velero: Velero is a tool for backing up and restoring Kubernetes workloads.\n\n## Kubernetes Workload Disaster Recovery\n\nWhen deploying and managing Kubernetes workloads, disaster recovery is critical. There are several disaster recovery tools and resources available, including:\n\n* etcd: etcd is a distributed key-value store that provides a persistent storage layer for Kubernetes.\n* Velero: Velero is a tool for backing up and restoring Kubernetes workloads.\n\n## Kubernetes Workload Security Best Practices\n\nWhen deploying and managing Kubernetes workloads, security best practices are critical. There are several security best practices to keep in mind, including:\n\n* Use secure communication protocols, such as TLS.\n* Use secure authentication and authorization mechanisms, such as RBAC.\n* Use secure storage mechanisms, such as encrypted volumes.\n\n## Kubernetes Workload Monitoring Best Practices\n\nWhen deploying and managing Kubernetes workloads, monitoring best practices are critical. There are several monitoring best practices to keep in mind, including:\n\n* Use a monitoring tool, such as Prometheus.\n* Use a visualization tool, such as Grafana.\n* Use a web-based interface, such as the Kubernetes Dashboard.\n\n## Kubernetes Workload Scaling Best Practices\n\nWhen deploying and managing Kubernetes workloads, scaling best practices are critical. There are several scaling best practices to keep in mind, including:\n\n* Use horizontal pod autoscaling.\n* Use vertical pod autoscaling.\n\n## Kubernetes Workload Upgrades Best Practices\n\nWhen deploying and managing Kubernetes workloads, upgrades best practices are critical. There are several upgrade best practices to keep in mind, including:\n\n* Use rolling updates.\n* Use canary releases.\n\n## Kubernetes Workload Backup and Restore Best Practices\n\nWhen deploying and managing Kubernetes workloads, backup and restore best practices are critical. There are several backup and restore best practices to keep in mind, including:\n\n* Use etcd.\n* Use Velero.\n\n## Kubernetes Workload Disaster Recovery Best Practices\n\nWhen deploying and managing Kubernetes workloads, disaster recovery best practices are critical. There are several disaster recovery best practices to keep in mind, including:\n\n* Use etcd.\n* Use Velero.\n",
          task: "Explain the different types of Kubernetes workloads and their components.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get deployments",
              explanation: "Get a list of all deployments in the current namespace."
            },
            {
              text: "kubectl get statefulsets",
              explanation: "Get a list of all statefulsets in the current namespace."
            },
            {
              text: "kubectl get daemonsets",
              explanation: "Get a list of all daemonsets in the current namespace."
            },
            {
              text: "kubectl get jobs",
              explanation: "Get a list of all jobs in the current namespace."
            }
          ]
        }
      ]
    },
    {
      courseId: "argocd-fundamentals",
      lessons: [
        {
          id: "lesson-1-intro-to-argocd",
          title: "Introduction to ArgoCD",
          content: "# What is ArgoCD?\n\nArgoCD is a GitOps continuous delivery tool for Kubernetes. It automates the deployment of applications to Kubernetes clusters by synchronizing application definitions in a Git repository with the actual application state in the cluster.\n\n## Key Features of ArgoCD\n\n* GitOps workflow: ArgoCD uses a Git repository as the single source of truth for application definitions.\n* Continuous deployment: ArgoCD automates the deployment of applications to Kubernetes clusters.\n* Rollbacks: ArgoCD allows for easy rollbacks to previous versions of an application.\n\n## Benefits of Using ArgoCD\n\n* Simplified application deployment: ArgoCD automates the deployment process, reducing the risk of human error.\n* Improved version control: ArgoCD uses a Git repository to manage application definitions, making it easy to track changes and roll back to previous versions.\n* Increased efficiency: ArgoCD automates the deployment process, freeing up developers to focus on other tasks.\n\n## Installing ArgoCD\n\nTo install ArgoCD, run the following command:\n\n```bash\nkubectl apply -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml\n```\n\n## Verifying the Installation\n\nTo verify that ArgoCD is installed correctly, run the following command:\n\n```bash\nkubectl get deployments -n argocd\n```\n\n## Task\n\nVerify that ArgoCD is installed correctly by checking the deployments in the argocd namespace.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  {\n    \text\: \"kubectl apply -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml\",\n    \explanation\: \"Install ArgoCD using the provided manifest file.\"\n  },\n  {\n    \text\: \"kubectl get deployments -n argocd\",\n    \explanation\: \"Verify that ArgoCD is installed correctly by checking the deployments in the argocd namespace.\"\n  }\n]\n"
        },
        {
          id: "lesson-2-argocd-workflow",
          title: "ArgoCD Workflow",
          content: "# ArgoCD Workflow\n\nArgoCD uses a GitOps workflow to automate the deployment of applications to Kubernetes clusters. The workflow consists of the following steps:\n\n## Step 1: Git Repository\n\nThe first step in the ArgoCD workflow is to create a Git repository that contains the application definitions. The repository should be configured to use a GitOps workflow, which means that any changes to the application definitions in the repository will be automatically deployed to the Kubernetes cluster.\n\n## Step 2: Application Definition\n\nThe next step is to create an application definition in the Git repository. The application definition should include the necessary information to deploy the application to the Kubernetes cluster, such as the container images and any dependencies.\n\n## Step 3: Synchronization\n\nOnce the application definition is created, ArgoCD will synchronize the application state in the Git repository with the actual application state in the Kubernetes cluster. This ensures that the application is always deployed to the latest version.\n\n## Step 4: Deployment\n\nFinally, ArgoCD will deploy the application to the Kubernetes cluster based on the application definition in the Git repository.\n\n## Task\n\nCreate a new Git repository and add an application definition to it.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  {\n    \text\: \"git add . && git commit -m 'Initial commit' && git push origin main\",\n    \explanation\: \"Create a new Git repository and add an application definition to it.\"\n  },\n  {\n    \text\: \"argocd app create <app-name> --repo <repo-url> --project <project-name> --path <path-to-app-definition>\",\n    \explanation\: \"Create a new application in ArgoCD using the application definition in the Git repository.\"\n  }\n]\n"
        },
        {
          id: "lesson-3-argocd-configuration",
          title: "ArgoCD Configuration",
          content: "# ArgoCD Configuration\n\nArgoCD can be configured to meet the specific needs of your organization. This lesson covers the different configuration options available in ArgoCD.\n\n## Configuring ArgoCD\n\nTo configure ArgoCD, you can use the `argocd` command-line tool or the ArgoCD web interface. The following are some of the configuration options available in ArgoCD:\n\n### Authentication\n\nArgoCD supports multiple authentication methods, including username/password, OAuth, and OpenID Connect.\n\n### Authorization\n\nArgoCD supports multiple authorization methods, including role-based access control (RBAC) and attribute-based access control (ABAC).\n\n### Application Configuration\n\nArgoCD allows you to configure applications to use different deployment strategies, such as rolling updates or blue-green deployments.\n\n## Task\n\nConfigure ArgoCD to use a different authentication method.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  {\n    \text\: \"argocd auth login --username <username> --password <password>\",\n    \explanation\: \"Log in to ArgoCD using a username and password.\"\n  },\n  {\n    \text\: \"argocd auth login --oauth-token <oauth-token>\",\n    \explanation\: \"Log in to ArgoCD using an OAuth token.\"\n  }\n]\n"
        },
        {
          id: "lesson-4-argocd-security",
          title: "ArgoCD Security",
          content: "# ArgoCD Security\n\nArgoCD provides several security features to protect your applications and data. This lesson covers the different security features available in ArgoCD.\n\n## Security Features\n\nThe following are some of the security features available in ArgoCD:\n\n### Encryption\n\nArgoCD supports encryption at rest and in transit. This ensures that your data is protected from unauthorized access.\n\n### Access Control\n\nArgoCD supports role-based access control (RBAC) and attribute-based access control (ABAC). This ensures that only authorized users have access to your applications and data.\n\n### Network Policies\n\nArgoCD supports network policies to restrict access to your applications and data.\n\n## Task\n\nConfigure ArgoCD to use encryption at rest and in transit.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n[\n  {\n    \text\: \"argocd config set --encrypt-at-rest true\",\n    \explanation\: \"Enable encryption at rest in ArgoCD.\"\n  },\n  {\n    \text\: \"argocd config set --encrypt-in-transit true\",\n    \explanation\: \"Enable encryption in transit in ArgoCD.\"\n  }\n]\n"
        }
      ]
    },
    {
      courseId: "argocd-advanced",
      lessons: [
        {
          id: "argocd-advanced-lesson1",
          title: "Configuring ArgoCD for Multi-Cluster Delivery",
          content: "# Configuring ArgoCD for Multi-Cluster Delivery\\n\\nIn this lesson, we will cover the configuration of ArgoCD for multi-cluster delivery. This involves setting up a central GitOps server and multiple clusters that will be managed by the server.",
          task: "Configure ArgoCD",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get deployments -n argocd",
              explanation: "Verify ArgoCD is running."
            }
          ]
        }
      ]
    },
    {
      courseId: "prom-fundamentals",
      lessons: [
        {
          id: "prometheus-installation",
          title: "Installing Prometheus on Kubernetes",
          content: "# Installing Prometheus on Kubernetes\n\nPrometheus is a popular monitoring and alerting toolkit that can be easily installed on a Kubernetes cluster using a Helm chart. To install Prometheus, you need to add the Prometheus Helm repository to your Helm installation and then install the Prometheus chart.\n\n## Step 1: Add the Prometheus Helm repository\n\nYou can add the Prometheus Helm repository to your Helm installation by running the following command:\n\n```bash\nhelm repo add prometheus-community https://prometheus-community.github.io/helm-charts\n```\n\n## Step 2: Install the Prometheus chart\n\nOnce the Prometheus Helm repository is added, you can install the Prometheus chart by running the following command:\n\n```bash\nhelm install prometheus prometheus-community/prometheus\n```\n\n## Step 3: Verify the installation\n\nAfter installing Prometheus, you can verify that it is running by checking the Prometheus pods in your Kubernetes cluster. You can do this by running the following command:\n\n```bash\nkubectl get pods -n monitoring\n```\n\n## Step 4: Configure Prometheus to scrape metrics\n\nOnce Prometheus is installed and running, you need to configure it to scrape metrics from your Kubernetes cluster. You can do this by creating a Prometheus configuration file that specifies the targets that Prometheus should scrape.\n\n```yml\nscrape_configs:\n  - job_name: 'kubernetes-service-endpoints'\n    kubernetes_sd_configs:\n    - role: endpoints\n    metrics_path: /metrics\n    static_configs:\n    - targets: ['<your-kubernetes-cluster-name>:9090']\n```\n\n\n## Step 5: Verify the metrics\n\nAfter configuring Prometheus to scrape metrics, you can verify that it is working by checking the metrics in the Prometheus web interface. You can do this by accessing the Prometheus web interface at <http://<your-kubernetes-cluster-name>:9090>\n\n",
          task: "Install Prometheus on a Kubernetes cluster using a Helm chart.",
          demoType: "terminal",
          commands: [
            {
              text: "helm repo add prometheus-community https://prometheus-community.github.io/helm-charts",
              explanation: "Add the Prometheus Helm repository to your Helm installation."
            },
            {
              text: "helm install prometheus prometheus-community/prometheus",
              explanation: "Install the Prometheus chart."
            },
            {
              text: "kubectl get pods -n monitoring",
              explanation: "Verify that Prometheus is running."
            },
            {
              text: "echo \"> scrape_configs:\n  - job_name: 'kubernetes-service-endpoints'\n    kubernetes_sd_configs:\n    - role: endpoints\n    metrics_path: /metrics\n    static_configs:\n    - targets: ['<your-kubernetes-cluster-name>:9090']\" > /etc/prometheus/prometheus.yml",
              explanation: "Configure Prometheus to scrape metrics from your Kubernetes cluster."
            }
          ]
        },
        {
          id: "prometheus-configuration",
          title: "Configuring Prometheus",
          content: "# Configuring Prometheus\n\nPrometheus is a highly customizable monitoring and alerting toolkit that can be configured to scrape metrics from a variety of sources. In this lesson, we will cover the basics of configuring Prometheus.\n\n## Step 1: Configure the scrape interval\n\nYou can configure the scrape interval by editing the `scrape_interval` parameter in the Prometheus configuration file. For example:\n\n```yml\nscrape_interval: 15s\n```\n\n\n## Step 2: Configure the scrape targets\n\nYou can configure the scrape targets by editing the `scrape_configs` parameter in the Prometheus configuration file. For example:\n\n```yml\nscrape_configs:\n  - job_name: 'kubernetes-service-endpoints'\n    kubernetes_sd_configs:\n    - role: endpoints\n    metrics_path: /metrics\n    static_configs:\n    - targets: ['<your-kubernetes-cluster-name>:9090']\n```\n\n\n## Step 3: Configure the alerting rules\n\nYou can configure the alerting rules by editing the `alerting` parameter in the Prometheus configuration file. For example:\n\n```yml\nalerting:\n  alertmanagers:\n  - static_configs:\n    - targets:\n      - <your-alertmanager-host>:9093\n```\n\n\n## Step 4: Verify the configuration\n\nAfter configuring Prometheus, you can verify that it is working by checking the metrics in the Prometheus web interface. You can do this by accessing the Prometheus web interface at <http://<your-kubernetes-cluster-name>:9090>\n\n",
          task: "Configure Prometheus to scrape metrics from a Kubernetes cluster.",
          demoType: "terminal",
          commands: [
            {
              text: "echo \\\"> scrape_interval: 15s\\\" >> /etc/prometheus/prometheus.yml",
              explanation: "Configure the scrape interval."
            },
            {
              text: "echo \"> scrape_configs:\n  - job_name: 'kubernetes-service-endpoints'\n    kubernetes_sd_configs:\n    - role: endpoints\n    metrics_path: /metrics\n    static_configs:\n    - targets: ['<your-kubernetes-cluster-name>:9090']\" >> /etc/prometheus/prometheus.yml",
              explanation: "Configure the scrape targets."
            },
            {
              text: "echo \"> alerting:\n  alertmanagers:\n  - static_configs:\n    - targets:\n      - <your-alertmanager-host>:9093\" >> /etc/prometheus/prometheus.yml",
              explanation: "Configure the alerting rules."
            },
            {
              text: "systemctl restart prometheus",
              explanation: "Restart the Prometheus service to apply the configuration changes."
            }
          ]
        },
        {
          id: "promql-basics",
          title: "PromQL Basics",
          content: "# PromQL Basics\n\nPromQL (Prometheus Query Language) is a powerful query language used to extract metrics from Prometheus. In this lesson, we will cover the basics of PromQL.\n\n## Step 1: Basic queries\n\nYou can use PromQL to extract metrics from Prometheus using basic queries. For example:\n\n```bash\nprometheus> metric_name\n```\n\n\n## Step 2: Filtering\n\nYou can filter metrics using PromQL by adding a `where` clause. For example:\n\n```bash\nprometheus> metric_name where condition\n```\n\n\n## Step 3: Aggregation\n\nYou can aggregate metrics using PromQL by adding an `avg` or `sum` function. For example:\n\n```bash\nprometheus> avg(metric_name)\n```\n\n\n## Step 4: Grouping\n\nYou can group metrics using PromQL by adding a `group` function. For example:\n\n```bash\nprometheus> group(metric_name) by label\n```\n\n\n## Step 5: Verify the query\n\nAfter writing a PromQL query, you can verify that it is working by running it in the Prometheus web interface. You can do this by accessing the Prometheus web interface at <http://<your-kubernetes-cluster-name>:9090>\n\n",
          task: "Write a basic PromQL query to extract metrics from Prometheus.",
          demoType: "terminal",
          commands: [
            {
              text: "prometheus> metric_name",
              explanation: "Run a basic PromQL query to extract metrics from Prometheus."
            },
            {
              text: "prometheus> metric_name where condition",
              explanation: "Filter metrics using PromQL."
            },
            {
              text: "prometheus> avg(metric_name)",
              explanation: "Aggregate metrics using PromQL."
            },
            {
              text: "prometheus> group(metric_name) by label",
              explanation: "Group metrics using PromQL."
            }
          ]
        }
      ]
    },
    {
      courseId: "prom-alerting",
      lessons: [
        {
          id: "alerting-basics",
          title: "Alerting Basics",
          content: "# Alerting Basics\n\nAlerting in Prometheus is a powerful feature that allows you to define rules to trigger alerts when certain conditions are met. Alerts can be used to notify operators of potential issues or to automate responses to those issues.\n\nTo define an alert, you need to create a `rules` file in the `prometheus` configuration directory. This file should contain a list of alert definitions, each defined using the `alert` keyword.\n\nHere is an example of a simple alert definition:\n\n```yaml\nalert: HighCPU\n  expr: (container_cpu_usage_seconds_total{job=\"node-exporter\"} offset 5m) / (node_cpu_seconds_total offset 5m)\n  for: 5m\n  labels:    severity: critical\n  annotations:    summary: 'High CPU usage on {{ $labels.instance }}'\n```\n\nIn this example, the alert is triggered when the CPU usage of the `node-exporter` job is above 50% for 5 minutes. The alert has a severity of `critical` and a summary message that includes the instance name.\n\nTo enable alerting, you need to configure the `alertmanager` service to use the `rules` file. You can do this by creating a `prometheus.yml` file with the following content:\n\n```yaml\nalerting:  alertmanagers:  - static_configs:      - targets: ['alertmanager:9093']\n```\n\nThis configuration tells Prometheus to use the `alertmanager` service to handle alerts.",
          task: "Create a simple alert definition in a `rules` file.",
          demoType: "terminal",
          commands: [
            {
              text: "echo 'alert: HighCPU\n  expr: (container_cpu_usage_seconds_total{job=\"node-exporter\"} offset 5m) / (node_cpu_seconds_total offset 5m)\n  for: 5m\n  labels:    severity: critical\n  annotations:    summary: 'High CPU usage on {{ $labels.instance }}'' > rules.yaml",
              explanation: "Create a simple alert definition in a `rules` file."
            },
            {
              text: "kubectl apply -f prometheus.yml",
              explanation: "Apply the Prometheus configuration to the cluster."
            }
          ]
        },
        {
          id: "recording-rules",
          title: "Recording Rules",
          content: "# Recording Rules\n\nRecording rules are used to transform and aggregate data in Prometheus. They allow you to create new time series data by applying mathematical operations to existing data.\n\nTo define a recording rule, you need to create a `rules_recording_rule_files` file in the `prometheus` configuration directory. This file should contain a list of recording rule definitions, each defined using the `record` keyword.\n\nHere is an example of a simple recording rule definition:\n\n```yaml\nrecord: cpu_usage\n  expr: (container_cpu_usage_seconds_total offset 5m) / (node_cpu_seconds_total offset 5m)\n```\n\nIn this example, the recording rule creates a new time series data point called `cpu_usage` that represents the CPU usage of the `node-exporter` job over the past 5 minutes.\n\nTo enable recording rules, you need to configure the `prometheus` service to use the `rules_recording_rule_files` file. You can do this by creating a `prometheus.yml` file with the following content:\n\n```yaml\nrule_files:  - rules_recording_rule_files\n```\n\nThis configuration tells Prometheus to use the `rules_recording_rule_files` file to define recording rules.",
          task: "Create a simple recording rule definition in a `rules_recording_rule_files` file.",
          demoType: "terminal",
          commands: [
            {
              text: "echo 'record: cpu_usage\n  expr: (container_cpu_usage_seconds_total offset 5m) / (node_cpu_seconds_total offset 5m)' > rules_recording_rule_files.yaml",
              explanation: "Create a simple recording rule definition in a `rules_recording_rule_files` file."
            },
            {
              text: "kubectl apply -f prometheus.yml",
              explanation: "Apply the Prometheus configuration to the cluster."
            }
          ]
        },
        {
          id: "federation",
          title: "Federation",
          content: "# Federation\n\nFederation is a feature of Prometheus that allows you to collect metrics from multiple Prometheus servers and present them as a single, unified view.\n\nTo enable federation, you need to configure the `prometheus` service to use the `federate` keyword in the `prometheus.yml` file.\n\nHere is an example of a simple federation configuration:\n\n```yaml\nscrape_configs:  - job_name: node-exporter\n    scrape_interval: 10s\n    metrics_path: /metrics\n    static_configs:      - targets: ['node-exporter:9100']\n  - job_name: kube-state-metrics\n    scrape_interval: 10s\n    metrics_path: /metrics\n    static_configs:      - targets: ['kube-state-metrics:9091']\n```\n\nIn this example, the federation configuration collects metrics from two Prometheus servers: `node-exporter` and `kube-state-metrics`. The metrics are collected every 10 seconds and are presented as a single, unified view.\n\nTo enable federation, you need to apply the `prometheus.yml` file to the cluster using the `kubectl apply` command.",
          task: "Configure federation in the `prometheus.yml` file.",
          demoType: "terminal",
          commands: [
            {
              text: "echo 'scrape_configs:  - job_name: node-exporter\n    scrape_interval: 10s\n    metrics_path: /metrics\n    static_configs:      - targets: ['node-exporter:9100']\n  - job_name: kube-state-metrics\n    scrape_interval: 10s\n    metrics_path: /metrics\n    static_configs:      - targets: ['kube-state-metrics:9091']' > prometheus.yml",
              explanation: "Configure federation in the `prometheus.yml` file."
            },
            {
              text: "kubectl apply -f prometheus.yml",
              explanation: "Apply the Prometheus configuration to the cluster."
            }
          ]
        }
      ]
    },
    {
      courseId: "grafana-dashboards",
      lessons: [
        {
          id: "lesson-1-getting-started",
          title: "Getting Started with Grafana Dashboards",
          content: "# Introduction to Grafana Dashboards\n\nGrafana is an open-source platform for building and deploying dashboards, visualizing data from various sources. In this lesson, we will cover the basics of creating a new dashboard in Grafana.\n\n## Prerequisites\n\n* Familiarity with Grafana and its interface\n* Access to a Grafana instance\n\n## Step 1: Log in to Grafana\n\nLog in to your Grafana instance using your credentials.\n\n## Step 2: Create a New Dashboard\n\nClick on the \"New Dashboard\" button to create a new dashboard.\n\n## Step 3: Configure Dashboard Settings\n\nConfigure the dashboard settings, such as the title, description, and time range.\n\n## Step 4: Add Panels to the Dashboard\n\nAdd panels to the dashboard to visualize your data.\n\n## Conclusion\n\nIn this lesson, we covered the basics of creating a new dashboard in Grafana.",
          task: "Create a new dashboard in Grafana.",
          demoType: "terminal",
          commands: [
            {
              text: "grafana-cli dashboard create --title 'My Dashboard'",
              explanation: "Create a new dashboard with the title 'My Dashboard'."
            },
            {
              text: "grafana-cli dashboard edit --id <dashboard-id>",
              explanation: "Edit the dashboard with the specified ID."
            }
          ]
        },
        {
          id: "lesson-2-data-sources",
          title: "Working with Data Sources in Grafana",
          content: "# Introduction to Data Sources\n\nData sources are the backbone of Grafana, providing the data that is visualized in dashboards. In this lesson, we will cover the basics of working with data sources in Grafana.\n\n## Prerequisites\n\n* Familiarity with Grafana and its interface\n* Access to a Grafana instance\n\n## Step 1: Add a Data Source\n\nAdd a data source to your Grafana instance.\n\n## Step 2: Configure Data Source Settings\n\nConfigure the data source settings, such as the URL, username, and password.\n\n## Step 3: Test the Data Source\n\nTest the data source to ensure it is working correctly.\n\n## Conclusion\n\nIn this lesson, we covered the basics of working with data sources in Grafana.",
          task: "Add a data source to your Grafana instance.",
          demoType: "terminal",
          commands: [
            {
              text: "grafana-cli datasource add --type 'influxdb' --url 'http://localhost:8086'",
              explanation: "Add a new data source of type 'influxdb' with the specified URL."
            },
            {
              text: "grafana-cli datasource test --id <datasource-id>",
              explanation: "Test the data source with the specified ID."
            }
          ]
        },
        {
          id: "lesson-3-panels-and-metrics",
          title: "Working with Panels and Metrics in Grafana",
          content: "# Introduction to Panels and Metrics\n\nPanels and metrics are the building blocks of Grafana dashboards, providing a way to visualize data. In this lesson, we will cover the basics of working with panels and metrics in Grafana.\n\n## Prerequisites\n\n* Familiarity with Grafana and its interface\n* Access to a Grafana instance\n\n## Step 1: Add a Panel\n\nAdd a panel to your dashboard to visualize your data.\n\n## Step 2: Configure Panel Settings\n\nConfigure the panel settings, such as the title, description, and metrics.\n\n## Step 3: Add Metrics to the Panel\n\nAdd metrics to the panel to visualize your data.\n\n## Conclusion\n\nIn this lesson, we covered the basics of working with panels and metrics in Grafana.",
          task: "Add a panel to your dashboard to visualize your data.",
          demoType: "terminal",
          commands: [
            {
              text: "grafana-cli panel add --title 'My Panel' --type 'graph'",
              explanation: "Add a new panel with the title 'My Panel' and type 'graph'."
            },
            {
              text: "grafana-cli panel edit --id <panel-id>",
              explanation: "Edit the panel with the specified ID."
            }
          ]
        },
        {
          id: "lesson-4-advanced-topics",
          title: "Advanced Topics in Grafana Dashboards",
          content: "# Introduction to Advanced Topics\n\nGrafana offers a range of advanced features that can be used to create complex and customized dashboards. In this lesson, we will cover some of these advanced topics.\n\n## Prerequisites\n\n* Familiarity with Grafana and its interface\n* Access to a Grafana instance\n\n## Step 1: Use Templating\n\nUse templating to dynamically generate panel titles and descriptions.\n\n## Step 2: Use Variables\n\nUse variables to dynamically filter data in panels.\n\n## Step 3: Use Annotations\n\nUse annotations to add notes and comments to panels.\n\n## Conclusion\n\nIn this lesson, we covered some of the advanced topics in Grafana dashboards.",
          task: "Use templating to dynamically generate panel titles and descriptions.",
          demoType: "terminal",
          commands: [
            {
              text: "grafana-cli templating add --title 'My Template' --description 'This is my template.'",
              explanation: "Add a new template with the title 'My Template' and description 'This is my template.'"
            },
            {
              text: "grafana-cli templating edit --id <template-id>",
              explanation: "Edit the template with the specified ID."
            }
          ]
        }
      ]
    },
    {
      courseId: "grafana-advanced",
      lessons: [
        {
          id: "alerting-basics",
          title: "Alerting Basics in Grafana",
          content: "# Alerting Basics in Grafana\n\nAlerting in Grafana allows you to set up notifications for specific conditions in your data. To get started, navigate to the Alerting tab in the Grafana sidebar.\n\n## Creating an Alert\n\nTo create an alert, click the \"New Alert\" button and select the data source you want to monitor. Choose a query to evaluate and set up the alert conditions.\n\n## Alert Conditions\n\nAlert conditions are the rules that determine when an alert is triggered. You can set up conditions based on data values, rates, and other metrics.\n\n## Notification Channels\n\nOnce an alert is triggered, you can set up notification channels to send alerts to your team. Supported notification channels include email, Slack, and PagerDuty.\n\n## Alerting Best Practices\n\nWhen setting up alerts, consider the following best practices:\n\n* Keep alert conditions specific and focused on critical issues.\n* Use notification channels that are most effective for your team.\n* Regularly review and update alert conditions to prevent noise and false positives.\n\n## Additional Resources\n\nFor more information on alerting in Grafana, refer to the official Grafana documentation: https://grafana.com/docs/grafana/latest/alerting/",
          task: "Create a new alert in Grafana and set up notification channels.",
          demoType: "terminal",
          commands: [
            {
              text: "grafana-cli --home-path=/path/to/grafana/home alerting create --name=my-alert --query=my-query",
              explanation: "Create a new alert using the Grafana CLI."
            },
            {
              text: "grafana-cli --home-path=/path/to/grafana/home alerting notification-channel add --name=my-channel --type=email",
              explanation: "Add a new notification channel using the Grafana CLI."
            }
          ]
        },
        {
          id: "loki-introduction",
          title: "Introduction to Loki",
          content: "# Introduction to Loki\n\nLoki is a logging and monitoring system designed for Kubernetes. It provides a scalable and efficient way to collect, store, and query log data.\n\n## Loki Architecture\n\nLoki consists of two main components: the Loki server and the Loki agent. The Loki server is responsible for storing and querying log data, while the Loki agent collects log data from your applications and sends it to the Loki server.\n\n## Loki Query Language\n\nLoki uses a query language called PromQL to query log data. PromQL is similar to SQL and allows you to filter and aggregate log data.\n\n## Loki Use Cases\n\nLoki is suitable for a variety of use cases, including:\n\n* Log aggregation and analysis\n* Monitoring and alerting\n* Security and compliance\n\n## Additional Resources\n\nFor more information on Loki, refer to the official Loki documentation: https://grafana.com/docs/loki/latest/",
          task: "Install and configure Loki on your Kubernetes cluster.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/grafana/loki/master/docs/examples/kubernetes/daemonset.yaml",
              explanation: "Deploy the Loki daemonset to your Kubernetes cluster."
            },
            {
              text: "kubectl get pods -l app=kubernetes-loki",
              explanation: "Verify that the Loki pods are running."
            }
          ]
        },
        {
          id: "unified-observability",
          title: "Unified Observability with Grafana",
          content: "# Unified Observability with Grafana\n\nUnified observability is the practice of collecting and analyzing data from multiple sources to gain a comprehensive understanding of your system. Grafana provides a unified observability platform that allows you to collect, store, and query data from various sources.\n\n## Unified Observability Use Cases\n\nUnified observability is suitable for a variety of use cases, including:\n\n* Monitoring and alerting\n* Log aggregation and analysis\n* Security and compliance\n\n## Grafana Components\n\nGrafana consists of several components, including:\n\n* Grafana UI: The web interface for creating and managing dashboards.\n* Grafana API: The API for interacting with Grafana programmatically.\n* Grafana CLI: The command-line interface for interacting with Grafana.\n\n## Additional Resources\n\nFor more information on unified observability with Grafana, refer to the official Grafana documentation: https://grafana.com/docs/grafana/latest/",
          task: "Create a new dashboard in Grafana and add a panel to display log data from Loki.",
          demoType: "terminal",
          commands: [
            {
              text: "grafana-cli --home-path=/path/to/grafana/home dashboard create --name=my-dashboard",
              explanation: "Create a new dashboard using the Grafana CLI."
            },
            {
              text: "grafana-cli --home-path=/path/to/grafana/home dashboard panel add --name=my-panel --type=log",
              explanation: "Add a new panel to display log data from Loki."
            }
          ]
        },
        {
          id: "advanced-loki-queries",
          title: "Advanced Loki Queries",
          content: "# Advanced Loki Queries\n\nLoki provides a powerful query language that allows you to filter and aggregate log data. In this lesson, we will cover advanced Loki queries.\n\n## Filtering Log Data\n\nYou can filter log data using the `label` and `regex` functions. The `label` function allows you to filter log data based on specific labels, while the `regex` function allows you to filter log data based on regular expressions.\n\n## Aggregating Log Data\n\nYou can aggregate log data using the `sum`, `avg`, and `count` functions. These functions allow you to calculate the sum, average, and count of log data.\n\n## Additional Resources\n\nFor more information on advanced Loki queries, refer to the official Loki documentation: https://grafana.com/docs/loki/latest/promql/",
          task: "Write an advanced Loki query to filter and aggregate log data.",
          demoType: "terminal",
          commands: [
            {
              text: "loki query '{__name__=\"my_log\"} | label my_label=\"my_value\"'",
              explanation: "Write a Loki query to filter log data based on a specific label."
            },
            {
              text: "loki query '{__name__=\"my_log\"} | regex my_regex=\"my_value\"'",
              explanation: "Write a Loki query to filter log data based on a regular expression."
            }
          ]
        }
      ]
    },
    {
      courseId: "fluentd-pipelines",
      lessons: [
        {
          id: "configuring-fluentd",
          title: "Configuring Fluentd",
          content: "# Configuring Fluentd\n\nFluentd is a data collector that can collect data from various sources and send it to various destinations. To configure Fluentd, you need to create a configuration file that specifies the input, output, and other settings.\n\nHere is an example of a basic Fluentd configuration file:\n\n```\n<source>\n  @type tail\n  path /var/log/syslog\n  pos_file /var/log/syslog.pos\n  tag syslog\n</source>\n\n<match **>\n  @type stdout\n</match>\n```\n\nIn this example, the `tail` input plugin is used to read log messages from the `/var/log/syslog` file. The `pos_file` option is used to specify the position file that keeps track of the last read position. The `tag` option is used to specify the tag for the log messages. The `match` section specifies the output plugin to use for all log messages. In this case, the `stdout` output plugin is used to print the log messages to the console.\n\nTo configure Fluentd, you need to create a configuration file and specify the input, output, and other settings.",
          task: "Create a basic Fluentd configuration file.",
          demoType: "terminal",
          commands: [
            {
              text: "fluentd -c /path/to/config/file.conf",
              explanation: "Run Fluentd with the specified configuration file."
            }
          ]
        },
        {
          id: "logging-to-kubernetes",
          title: "Logging to Kubernetes",
          content: "# Logging to Kubernetes\n\nTo log to Kubernetes, you need to configure Fluentd to send log messages to the Kubernetes cluster. You can do this by using the `kubernetes` output plugin.\n\nHere is an example of how to configure Fluentd to log to Kubernetes:\n\n```\n<source>\n  @type tail\n  path /var/log/syslog\n  pos_file /var/log/syslog.pos\n  tag syslog\n</source>\n\n<match **>\n  @type kubernetes\n  host <kubernetes_host>\n  port <kubernetes_port>\n  namespace <kubernetes_namespace>\n  container <kubernetes_container>\n</match>\n```\n\nIn this example, the `kubernetes` output plugin is used to send log messages to the Kubernetes cluster. The `host` option specifies the hostname or IP address of the Kubernetes cluster. The `port` option specifies the port number to use for the connection. The `namespace` option specifies the namespace to use for the log messages. The `container` option specifies the container to use for the log messages.\n\nTo log to Kubernetes, you need to configure Fluentd to send log messages to the Kubernetes cluster.",
          task: "Configure Fluentd to log to Kubernetes.",
          demoType: "terminal",
          commands: [
            {
              text: "fluentd -c /path/to/config/file.conf",
              explanation: "Run Fluentd with the specified configuration file."
            }
          ]
        },
        {
          id: "using-fluentd-plugins",
          title: "Using Fluentd Plugins",
          content: "# Using Fluentd Plugins\n\nFluentd has a wide range of plugins that can be used to collect and process log messages. To use a plugin, you need to add it to the Fluentd configuration file.\n\nHere is an example of how to use the `grok` plugin to parse log messages:\n\n```\n<source>\n  @type tail\n  path /var/log/syslog\n  pos_file /var/log/syslog.pos\n  tag syslog\n</source>\n\n<match **>\n  @type grok\n  pattern %{WORD:facility} %{WORD:severity} %{GREEDYDATA:message}\n</match>\n```\n\nIn this example, the `grok` plugin is used to parse log messages. The `pattern` option specifies the regular expression to use for parsing the log messages. The `facility` and `severity` variables are used to extract the facility and severity from the log message. The `message` variable is used to extract the rest of the log message.\n\nTo use a plugin, you need to add it to the Fluentd configuration file.",
          task: "Use the `grok` plugin to parse log messages.",
          demoType: "terminal",
          commands: [
            {
              text: "fluentd -c /path/to/config/file.conf",
              explanation: "Run Fluentd with the specified configuration file."
            }
          ]
        },
        {
          id: "troubleshooting-fluentd",
          title: "Troubleshooting Fluentd",
          content: "# Troubleshooting Fluentd\n\nFluentd can be a complex system to troubleshoot, but there are several tools and techniques that can help. Here are some common issues and how to troubleshoot them:\n\n* **Fluentd not running**: Check the Fluentd logs for errors. Use the `fluentd -c /path/to/config/file.conf` command to run Fluentd with the specified configuration file.\n* **Fluentd not collecting logs**: Check the Fluentd configuration file for errors. Use the `fluentd -c /path/to/config/file.conf` command to run Fluentd with the specified configuration file.\n* **Fluentd not sending logs**: Check the Fluentd configuration file for errors. Use the `fluentd -c /path/to/config/file.conf` command to run Fluentd with the specified configuration file.\n\nTo troubleshoot Fluentd, you need to check the Fluentd logs for errors and use the `fluentd -c /path/to/config/file.conf` command to run Fluentd with the specified configuration file.",
          task: "Troubleshoot Fluentd.",
          demoType: "terminal",
          commands: [
            {
              text: "fluentd -c /path/to/config/file.conf",
              explanation: "Run Fluentd with the specified configuration file."
            }
          ]
        }
      ]
    },
    {
      courseId: "istio-fundamentals",
      lessons: [
        {
          id: "lesson-1-introduction",
          title: "Introduction to Service Mesh with Istio",
          content: "# What is a Service Mesh?\n\nA service mesh is a configurable infrastructure layer for microservices applications. It provides features such as service discovery, load balancing, traffic management, and security.\n\nIstio is an open-source service mesh that can be used to manage and secure microservices applications running on Kubernetes.\n\n## Benefits of Using Istio\n\n* Simplifies service communication and discovery\n* Provides traffic management and load balancing\n* Offers security features such as authentication and authorization\n* Enables A/B testing and canary releases\n\n## Prerequisites\n\n* Basic knowledge of Kubernetes\n* Familiarity with microservices architecture\n\n## Task\n\nUnderstand the benefits of using Istio as a service mesh.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl get pods` - List all pods in the cluster\n* `kubectl get deployments` - List all deployments in the cluster",
          task: "Understand the benefits of using Istio as a service mesh.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get pods",
              explanation: "List all pods in the cluster to verify that the Istio sidecar injector is working correctly."
            },
            {
              text: "kubectl get deployments",
              explanation: "List all deployments in the cluster to verify that the Istio sidecar injector is working correctly."
            }
          ]
        },
        {
          id: "lesson-2-istio-components",
          title: "Istio Components and Architecture",
          content: "# Istio Components\n\nIstio consists of several components that work together to provide a service mesh. The main components are:\n\n* **Pilot**: Responsible for service discovery and configuration.\n* **Mixer**: Responsible for policy enforcement and telemetry.\n* **Citadel**: Responsible for service identity and authentication.\n* **Sidecar**: A proxy that runs alongside each application instance.\n\n## Architecture\n\nIstio uses a peer-to-peer architecture, where each sidecar communicates directly with its peer sidecars.\n\n## Task\n\nUnderstand the different components of Istio and their roles.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl get pods -l istio=sidecar-injector` - List pods with the sidecar injector label\n* `kubectl get deployments -l istio=sidecar-injector` - List deployments with the sidecar injector label",
          task: "Understand the different components of Istio and their roles.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get pods -l istio=sidecar-injector",
              explanation: "List pods with the sidecar injector label to verify that the sidecar injector is working correctly."
            },
            {
              text: "kubectl get deployments -l istio=sidecar-injector",
              explanation: "List deployments with the sidecar injector label to verify that the sidecar injector is working correctly."
            }
          ]
        },
        {
          id: "lesson-3-traffic-management",
          title: "Traffic Management with Istio",
          content: "# Traffic Management\n\nIstio provides several features for traffic management, including:\n\n* **Virtual Services**: Define traffic routing rules.\n* **Destination Rules**: Define traffic routing rules based on attributes.\n* **Service Entries**: Define external services.\n\n## Task\n\nCreate a virtual service to route traffic to a specific service.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl apply -f virtual-service.yaml` - Apply the virtual service configuration\n* `kubectl get virtualservices` - List all virtual services",
          task: "Create a virtual service to route traffic to a specific service.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f virtual-service.yaml",
              explanation: "Apply the virtual service configuration to create a new virtual service."
            },
            {
              text: "kubectl get virtualservices",
              explanation: "List all virtual services to verify that the new virtual service was created."
            }
          ]
        },
        {
          id: "lesson-4-security",
          title: "Security with Istio",
          content: "# Security\n\nIstio provides several features for security, including:\n\n* **Authentication**: Use mutual TLS to authenticate services.\n* **Authorization**: Use policies to control access to services.\n* **Encryption**: Use mutual TLS to encrypt traffic.\n\n## Task\n\nConfigure mutual TLS authentication for a service.\n\n## Demo Type\n\nterminal\n\n## Commands\n\n* `kubectl apply -f mutual-tls.yaml` - Apply the mutual TLS configuration\n* `kubectl get secret` - List all secrets",
          task: "Configure mutual TLS authentication for a service.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f mutual-tls.yaml",
              explanation: "Apply the mutual TLS configuration to enable mutual TLS authentication for a service."
            },
            {
              text: "kubectl get secret",
              explanation: "List all secrets to verify that the mutual TLS secret was created."
            }
          ]
        }
      ]
    },
    {
      courseId: "istio-traffic",
      lessons: [
        {
          id: "traffic-management-basics",
          title: "Traffic Management Basics with Istio",
          content: "# Introduction to Traffic Management with Istio\n\nIstio provides a robust set of features for traffic management, including routing, circuit breaking, and load balancing. In this lesson, we will cover the basics of traffic management with Istio.\n\n## Key Concepts\n\n* **Virtual Services**: Define a set of routes for incoming traffic.\n* **Destination Rules**: Define how traffic is routed to a service.\n* **Service Entries**: Define a service that can be accessed by Istio.\n\n## Example Use Case\n\nSuppose we have a microservice architecture with multiple services, and we want to route traffic from service A to service B. We can create a virtual service to define the route and a destination rule to specify the service B as the destination.\n\n## Code Snippet\n\n```yml\napiVersion: networking.istio.io/v1beta1\nkind: VirtualService\nmetadata:\n  name: service-a\nspec:\n  hosts:\n  - service-a\n  http:\n  - match:\n    - uri:\n        prefix: /api\n    route:\n    - destination:\n        host: service-b\n        port:\n          number: 80\n```\n\n\n\n## Task\n\nCreate a virtual service to route traffic from service A to service B.",
          task: "Create a virtual service to route traffic from service A to service B.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f virtual-service.yaml",
              explanation: "Apply the virtual service configuration to the cluster."
            }
          ]
        },
        {
          id: "traffic-security-policies",
          title: "Traffic Security Policies with Istio",
          content: "# Introduction to Traffic Security Policies with Istio\n\nIstio provides a robust set of features for traffic security, including authentication, authorization, and encryption. In this lesson, we will cover the basics of traffic security policies with Istio.\n\n## Key Concepts\n\n* **Authorization Policies**: Define access control rules for services.\n* **Authentication Policies**: Define authentication rules for services.\n* **Peer Authentication**: Authenticate peers in a mesh.\n\n## Example Use Case\n\nSuppose we have a microservice architecture with multiple services, and we want to enforce authentication and authorization for incoming traffic. We can create an authorization policy to define access control rules and an authentication policy to specify authentication rules.\n\n## Code Snippet\n\n```yml\napiVersion: security.istio.io/v1beta1\nkind: AuthorizationPolicy\nmetadata:\n  name: service-a\nspec:\n  selector:\n    matchLabels:\n      app: service-a\n  rules:\n  - from:\n    - source:\n        principals:\n        - '*'\n    to:\n    - operation:\n        methods: ['GET', 'POST']\n```\n\n\n\n## Task\n\nCreate an authorization policy to enforce access control for service A.",
          task: "Create an authorization policy to enforce access control for service A.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f authorization-policy.yaml",
              explanation: "Apply the authorization policy configuration to the cluster."
            }
          ]
        },
        {
          id: "traffic-routing-and-load-balancing",
          title: "Traffic Routing and Load Balancing with Istio",
          content: "# Introduction to Traffic Routing and Load Balancing with Istio\n\nIstio provides a robust set of features for traffic routing and load balancing, including HTTP routing, TCP routing, and load balancing. In this lesson, we will cover the basics of traffic routing and load balancing with Istio.\n\n## Key Concepts\n\n* **Virtual Services**: Define a set of routes for incoming traffic.\n* **Destination Rules**: Define how traffic is routed to a service.\n* **Service Entries**: Define a service that can be accessed by Istio.\n\n## Example Use Case\n\nSuppose we have a microservice architecture with multiple services, and we want to route traffic from service A to service B using HTTP routing. We can create a virtual service to define the route and a destination rule to specify the service B as the destination.\n\n## Code Snippet\n\n```yml\napiVersion: networking.istio.io/v1beta1\nkind: VirtualService\nmetadata:\n  name: service-a\nspec:\n  hosts:\n  - service-a\n  http:\n  - match:\n    - uri:\n        prefix: /api\n    route:\n    - destination:\n        host: service-b\n        port:\n          number: 80\n```\n\n\n\n## Task\n\nCreate a virtual service to route traffic from service A to service B using HTTP routing.",
          task: "Create a virtual service to route traffic from service A to service B using HTTP routing.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f virtual-service.yaml",
              explanation: "Apply the virtual service configuration to the cluster."
            }
          ]
        },
        {
          id: "traffic-monitoring-and-analysis",
          title: "Traffic Monitoring and Analysis with Istio",
          content: "# Introduction to Traffic Monitoring and Analysis with Istio\n\nIstio provides a robust set of features for traffic monitoring and analysis, including metrics, logs, and tracing. In this lesson, we will cover the basics of traffic monitoring and analysis with Istio.\n\n## Key Concepts\n\n* **Metrics**: Collect metrics for services.\n* **Logs**: Collect logs for services.\n* **Tracing**: Collect tracing data for services.\n\n## Example Use Case\n\nSuppose we have a microservice architecture with multiple services, and we want to monitor traffic for service A. We can use Istio's metrics and logs features to collect data and analyze traffic.\n\n## Code Snippet\n\n```yml\napiVersion: monitoring.istio.io/v1alpha1\nkind: Prometheus\nmetadata:\n  name: service-a\nspec:\n  selector:\n    matchLabels:\n      app: service-a\n```\n\n\n\n## Task\n\nCreate a Prometheus configuration to collect metrics for service A.",
          task: "Create a Prometheus configuration to collect metrics for service A.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f prometheus.yaml",
              explanation: "Apply the Prometheus configuration to the cluster."
            }
          ]
        }
      ]
    },
    {
      courseId: "nginx-ingress-basics",
      lessons: [
        {
          id: "nginx-ingress-overview",
          title: "NGINX Ingress Controller Overview",
          content: "# Introduction to NGINX Ingress Controller\n\nThe NGINX Ingress Controller is a popular open-source solution for managing incoming HTTP requests in a Kubernetes cluster. It acts as an entry point for external traffic and routes it to the appropriate services within the cluster.\n\n## Key Features\n\n* Supports multiple protocols, including HTTP/1.1, HTTP/2, and WebSockets\n* Provides load balancing, SSL termination, and caching\n* Integrates with Kubernetes for service discovery and scaling\n\n## Benefits\n\n* Simplifies the deployment and management of ingress resources\n* Enhances the security and performance of Kubernetes applications\n\n## Prerequisites\n\n* Basic understanding of Kubernetes and containerization\n* Familiarity with NGINX and its configuration files",
          task: "Explain the key features and benefits of the NGINX Ingress Controller.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get deployments -n ingress-nginx",
              explanation: "Verify the NGINX Ingress Controller deployment in the ingress-nginx namespace"
            },
            {
              text: "kubectl get pods -n ingress-nginx",
              explanation: "Check the status of NGINX Ingress Controller pods in the ingress-nginx namespace"
            }
          ]
        },
        {
          id: "configuring-ingress-resources",
          title: "Configuring Ingress Resources",
          content: "# Creating Ingress Resources\n\nIngress resources define the rules for routing incoming traffic to services within a Kubernetes cluster. To create an Ingress resource, you can use the following YAML configuration:\n\n```yaml\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: example-ingress\nspec:\n  rules:\n  - host: example.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: example-service\n            port:\n              number: 80\n```\n\n## Ingress Annotations\n\nIngress annotations provide additional metadata for Ingress resources. Some common annotations include:\n\n* `nginx.ingress.kubernetes.io/rewrite-target`: specifies the target URL for URL rewriting\n* `nginx.ingress.kubernetes.io/proxy-body-size`: sets the maximum body size for proxied requests\n\n## Example Use Case\n\nSuppose you have a web application running on port 80 and you want to expose it to the outside world using an Ingress resource. You can create an Ingress resource with the following configuration:\n\n```yaml\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: example-ingress\nspec:\n  rules:\n  - host: example.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: example-service\n            port:\n              number: 80\n```\n\n## Task\n\nCreate an Ingress resource with the above configuration and verify that it is applied correctly.",
          task: "Create an Ingress resource with the provided configuration and verify its application.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f example-ingress.yaml",
              explanation: "Apply the Ingress resource configuration to the Kubernetes cluster"
            },
            {
              text: "kubectl get ingress -n default",
              explanation: "Verify the Ingress resource in the default namespace"
            }
          ]
        },
        {
          id: "nginx-ingress-configuration",
          title: "NGINX Ingress Controller Configuration",
          content: "# NGINX Ingress Controller Configuration\n\nThe NGINX Ingress Controller can be configured using various methods, including environment variables, configuration files, and annotations.\n\n## Environment Variables\n\nEnvironment variables can be used to configure the NGINX Ingress Controller. Some common environment variables include:\n\n* `NGINX_SERVICE_PORT`: specifies the port number for the NGINX service\n* `NGINX_SERVICE_HOST`: specifies the hostname for the NGINX service\n\n## Configuration Files\n\nConfiguration files can be used to customize the NGINX Ingress Controller configuration. Some common configuration files include:\n\n* `nginx.conf`: the main NGINX configuration file\n* `nginx.ingress-controller.conf`: the NGINX Ingress Controller configuration file\n\n## Annotations\n\nAnnotations can be used to provide additional metadata for the NGINX Ingress Controller. Some common annotations include:\n\n* `nginx.ingress.kubernetes.io/rewrite-target`: specifies the target URL for URL rewriting\n* `nginx.ingress.kubernetes.io/proxy-body-size`: sets the maximum body size for proxied requests\n\n## Example Use Case\n\nSuppose you want to configure the NGINX Ingress Controller to use a custom configuration file. You can create a configuration file with the following content:\n\n```bash\nhttp {\n    server {\n        listen 80;\n        server_name example.com;\n        location / {\n            proxy_pass http://example-service:80;\n            proxy_set_header Host $host;\n            proxy_set_header X-Real-IP $remote_addr;\n        }\n    }\n}\n```\n\n## Task\n\nCreate a custom configuration file with the above content and apply it to the NGINX Ingress Controller.",
          task: "Create a custom configuration file with the provided content and apply it to the NGINX Ingress Controller.",
          demoType: "terminal",
          commands: [
            {
              text: "echo 'http {\n    server {\n        listen 80;\n        server_name example.com;\n        location / {\n            proxy_pass http://example-service:80;\n            proxy_set_header Host $host;\n            proxy_set_header X-Real-IP $remote_addr;\n        }\n    }\n}' > /etc/nginx/nginx.conf.d/custom.conf",
              explanation: "Create a custom configuration file with the provided content"
            },
            {
              text: "kubectl exec -it nginx-ingress-controller-<pod-name> -- nginx -t",
              explanation: "Verify the NGINX configuration syntax"
            }
          ]
        }
      ]
    },
    {
      courseId: "nginx-ingress-advanced",
      lessons: [
        {
          id: "traffic-routing-basics",
          title: "Traffic Routing Basics with Nginx Ingress",
          content: "# Traffic Routing Basics with Nginx Ingress\n\nNginx Ingress is a popular open-source ingress controller for Kubernetes. It provides advanced traffic routing capabilities, including load balancing, SSL termination, and URL rewriting. In this lesson, we will cover the basics of traffic routing with Nginx Ingress.\n\n## Creating an Nginx Ingress Controller\n\nTo create an Nginx Ingress controller, you can use the following command:\n\n```bash\nkubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/nginx-0.32.0/deploy/static/mandatory.yaml\n```\n\n## Configuring Ingress Resources\n\nIngress resources are used to define the routing rules for your application. You can create an Ingress resource using the following YAML file:\n\n```yml\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: example-ingress\nspec:\n  rules:\n  - host: example.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: example-service\n            port:\n              number: 80\n```\n\n## Verifying Ingress Resources\n\nTo verify that the Ingress resource has been created, you can use the following command:\n\n```bash\nkubectl get ingress\n```\n\n## Task\n\nCreate an Nginx Ingress controller and an Ingress resource using the commands above.",
          task: "Create an Nginx Ingress controller and an Ingress resource.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/nginx-0.32.0/deploy/static/mandatory.yaml",
              explanation: "Apply the Nginx Ingress controller configuration."
            },
            {
              text: "kubectl create -f ingress.yaml",
              explanation: "Create the Ingress resource using the YAML file."
            },
            {
              text: "kubectl get ingress",
              explanation: "Verify that the Ingress resource has been created."
            }
          ]
        },
        {
          id: "ssl-termination",
          title: "SSL Termination with Nginx Ingress",
          content: "# SSL Termination with Nginx Ingress\n\nSSL termination is the process of decrypting incoming HTTPS traffic before it reaches the application server. Nginx Ingress provides SSL termination capabilities using the `tls` field in the Ingress resource.\n\n## Configuring SSL Termination\n\nTo configure SSL termination, you can add the `tls` field to the Ingress resource YAML file:\n\n```yml\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: example-ingress\nspec:\n  tls:\n  - hosts:\n      - example.com\n    secretName: example-tls-secret\n  rules:\n  - host: example.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: example-service\n            port:\n              number: 80\n```\n\n## Creating a TLS Secret\n\nTo create a TLS secret, you can use the following command:\n\n```bash\nkubectl create secret tls example-tls-secret --key example.key --cert example.crt\n```\n\n## Verifying SSL Termination\n\nTo verify that SSL termination is working, you can use the following command:\n\n```bash\nkubectl get ingress\n```\n\n## Task\n\nConfigure SSL termination and create a TLS secret.",
          task: "Configure SSL termination and create a TLS secret.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create secret tls example-tls-secret --key example.key --cert example.crt",
              explanation: "Create a TLS secret using the `kubectl create secret` command."
            },
            {
              text: "kubectl apply -f ingress.yaml",
              explanation: "Apply the updated Ingress resource YAML file with SSL termination configuration."
            },
            {
              text: "kubectl get ingress",
              explanation: "Verify that SSL termination is working."
            }
          ]
        },
        {
          id: "url-rewriting",
          title: "URL Rewriting with Nginx Ingress",
          content: "# URL Rewriting with Nginx Ingress\n\nURL rewriting is the process of modifying the URL of incoming requests before they reach the application server. Nginx Ingress provides URL rewriting capabilities using the `rewrite` field in the Ingress resource.\n\n## Configuring URL Rewriting\n\nTo configure URL rewriting, you can add the `rewrite` field to the Ingress resource YAML file:\n\n```yml\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: example-ingress\nspec:\n  rules:\n  - host: example.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: example-service\n            port:\n              number: 80\n        rewrite:\n          path: /new-path\n```\n\n## Verifying URL Rewriting\n\nTo verify that URL rewriting is working, you can use the following command:\n\n```bash\nkubectl get ingress\n```\n\n## Task\n\nConfigure URL rewriting.",
          task: "Configure URL rewriting.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f ingress.yaml",
              explanation: "Apply the updated Ingress resource YAML file with URL rewriting configuration."
            },
            {
              text: "kubectl get ingress",
              explanation: "Verify that URL rewriting is working."
            }
          ]
        },
        {
          id: "security-policies",
          title: "Security Policies with Nginx Ingress",
          content: "# Security Policies with Nginx Ingress\n\nSecurity policies are used to define the security rules for your application. Nginx Ingress provides security policy capabilities using the `security` field in the Ingress resource.\n\n## Configuring Security Policies\n\nTo configure security policies, you can add the `security` field to the Ingress resource YAML file:\n\n```yml\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: example-ingress\nspec:\n  security:\n  - name: example-security-policy\n    policy: example-policy\n  rules:\n  - host: example.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: example-service\n            port:\n              number: 80\n```\n\n## Creating a Security Policy\n\nTo create a security policy, you can use the following command:\n\n```bash\nkubectl create securitypolicy example-security-policy --policy example-policy\n```\n\n## Verifying Security Policies\n\nTo verify that security policies are working, you can use the following command:\n\n```bash\nkubectl get ingress\n```\n\n## Task\n\nConfigure security policies and create a security policy.",
          task: "Configure security policies and create a security policy.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create securitypolicy example-security-policy --policy example-policy",
              explanation: "Create a security policy using the `kubectl create securitypolicy` command."
            },
            {
              text: "kubectl apply -f ingress.yaml",
              explanation: "Apply the updated Ingress resource YAML file with security policy configuration."
            },
            {
              text: "kubectl get ingress",
              explanation: "Verify that security policies are working."
            }
          ]
        }
      ]
    },
    {
      courseId: "keda-fundamentals",
      lessons: [
        {
          id: "keda-introduction",
          title: "Introduction to KEDA",
          content: "# What is KEDA?\n\nKEDA (Kubernetes Event-Driven Autoscaling) is an open-source, event-driven autoscaling component for Kubernetes. It allows you to scale your applications based on events from various sources, such as message queues, databases, and APIs.\n\n## Benefits of KEDA\n\nKEDA provides several benefits, including:\n\n* Event-driven autoscaling: Scale your applications based on events from various sources.\n* Flexibility: Supports various event sources, including message queues, databases, and APIs.\n* Scalability: Easily scale your applications to meet changing workloads.\n\n## Prerequisites\n\n* Basic knowledge of Kubernetes.\n* Familiarity with event-driven architectures.\n\n## Task\n\nRead the KEDA documentation to understand its features and benefits.",
          task: "Read the KEDA documentation.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get deployments -n keda-system",
              explanation: "Verify that the KEDA system deployment is running."
            }
          ]
        },
        {
          id: "keda-event-sources",
          title: "KEDA Event Sources",
          content: "# Event Sources in KEDA\n\nKEDA supports various event sources, including:\n\n* Azure Storage Queues\n* Azure Service Bus\n* Azure Event Grid\n* RabbitMQ\n* Apache Kafka\n\n## Configuring Event Sources\n\nTo configure an event source, you need to create a `keda.helmrelease` resource with the desired event source configuration.\n\n## Task\n\nCreate a `keda.helmrelease` resource with an Azure Storage Queue event source.",
          task: "Create a `keda.helmrelease` resource with an Azure Storage Queue event source.",
          demoType: "terminal",
          commands: [
            {
              text: "helm install keda/keda --set eventSource.serviceBus.enabled=true",
              explanation: "Install KEDA with an Azure Service Bus event source."
            },
            {
              text: "kubectl get keda.helmrelease -n keda-system",
              explanation: "Verify that the KEDA Helm release is running."
            }
          ]
        },
        {
          id: "keda-scaling",
          title: "Scaling with KEDA",
          content: "# Scaling with KEDA\n\nKEDA allows you to scale your applications based on events from various sources. To scale an application, you need to create a `kedaScaledObject` resource with the desired scaling configuration.\n\n## Configuring Scaling\n\nTo configure scaling, you need to specify the event source, scaling metrics, and scaling rules.\n\n## Task\n\nCreate a `kedaScaledObject` resource with an Azure Storage Queue event source and scaling metrics.",
          task: "Create a `kedaScaledObject` resource with an Azure Storage Queue event source and scaling metrics.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create -f keda-scaled-object.yaml",
              explanation: "Create a `kedaScaledObject` resource with an Azure Storage Queue event source and scaling metrics."
            },
            {
              text: "kubectl get kedaScaledObject -n keda-system",
              explanation: "Verify that the KEDA scaled object is running."
            }
          ]
        },
        {
          id: "keda-troubleshooting",
          title: "Troubleshooting KEDA",
          content: "# Troubleshooting KEDA\n\nKEDA provides several tools and resources to help you troubleshoot issues. To troubleshoot KEDA, you can use the following tools and resources:\n\n* KEDA logs: View KEDA logs to diagnose issues.\n* KEDA metrics: View KEDA metrics to monitor performance.\n\n## Task\n\nView KEDA logs to diagnose issues.",
          task: "View KEDA logs to diagnose issues.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl logs -f keda-controller-manager -n keda-system",
              explanation: "View KEDA controller manager logs."
            },
            {
              text: "kubectl get pods -n keda-system",
              explanation: "Verify that the KEDA pods are running."
            }
          ]
        }
      ]
    },
    {
      courseId: "keda-advanced",
      lessons: [
        {
          id: "scale-trigger-patterns",
          title: "Scale Trigger Patterns",
          content: "# Scale Trigger Patterns\n\nKEDA (Kubernetes Event-Driven Autoscaling) allows you to scale your applications based on various triggers such as Azure Storage Queues, Azure Service Bus, Azure Cosmos DB Change Feed, and more. In this lesson, we will explore the different scale trigger patterns available in KEDA.\n\n## Trigger Patterns\n\nKEDA supports the following trigger patterns:\n\n*   **Azure Storage Queue Trigger**: This trigger pattern allows you to scale your application based on the number of messages in an Azure Storage Queue.\n*   **Azure Service Bus Trigger**: This trigger pattern allows you to scale your application based on the number of messages in an Azure Service Bus.\n*   **Azure Cosmos DB Change Feed Trigger**: This trigger pattern allows you to scale your application based on the number of changes in an Azure Cosmos DB.\n\n## Example Use Case\n\nSuppose you have an application that processes messages from an Azure Storage Queue. You want to scale your application based on the number of messages in the queue. In this case, you can use the Azure Storage Queue Trigger pattern in KEDA to scale your application.\n\n## Task\n\nCreate a new KEDA scale trigger pattern using the Azure Storage Queue Trigger.",
          task: "Create a new KEDA scale trigger pattern using the Azure Storage Queue Trigger.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create trigger <trigger-name> --type azurestoragequeue --namespace <namespace> --queue-name <queue-name>",
              explanation: "Create a new KEDA scale trigger pattern using the Azure Storage Queue Trigger."
            }
          ]
        },
        {
          id: "scale-to-zero-patterns",
          title: "Scale to Zero Patterns",
          content: "# Scale to Zero Patterns\n\nIn this lesson, we will explore the different scale to zero patterns available in KEDA. Scale to zero patterns allow you to scale your application to zero replicas when there are no events to process.\n\n## Scale to Zero Patterns\n\nKEDA supports the following scale to zero patterns:\n\n*   **Azure Storage Queue Scale to Zero**: This scale to zero pattern allows you to scale your application to zero replicas when there are no messages in an Azure Storage Queue.\n*   **Azure Service Bus Scale to Zero**: This scale to zero pattern allows you to scale your application to zero replicas when there are no messages in an Azure Service Bus.\n\n## Example Use Case\n\nSuppose you have an application that processes messages from an Azure Storage Queue. You want to scale your application to zero replicas when there are no messages in the queue. In this case, you can use the Azure Storage Queue Scale to Zero pattern in KEDA to scale your application.\n\n## Task\n\nCreate a new KEDA scale to zero pattern using the Azure Storage Queue Scale to Zero.",
          task: "Create a new KEDA scale to zero pattern using the Azure Storage Queue Scale to Zero.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create trigger <trigger-name> --type azureservicebus --namespace <namespace> --queue-name <queue-name> --scale-to-zero",
              explanation: "Create a new KEDA scale to zero pattern using the Azure Storage Queue Scale to Zero."
            }
          ]
        },
        {
          id: "keda-configuration",
          title: "KEDA Configuration",
          content: "# KEDA Configuration\n\nIn this lesson, we will explore the different configuration options available in KEDA. KEDA allows you to configure various settings such as the trigger type, queue name, and namespace.\n\n## Configuration Options\n\nKEDA supports the following configuration options:\n\n*   **Trigger Type**: This configuration option allows you to specify the type of trigger to use. For example, you can use the Azure Storage Queue Trigger or the Azure Service Bus Trigger.\n*   **Queue Name**: This configuration option allows you to specify the name of the queue to use.\n*   **Namespace**: This configuration option allows you to specify the namespace to use.\n\n## Example Use Case\n\nSuppose you have an application that processes messages from an Azure Storage Queue. You want to configure KEDA to use the Azure Storage Queue Trigger and specify the queue name and namespace. In this case, you can use the KEDA configuration options to configure KEDA.\n\n## Task\n\nConfigure KEDA to use the Azure Storage Queue Trigger and specify the queue name and namespace.",
          task: "Configure KEDA to use the Azure Storage Queue Trigger and specify the queue name and namespace.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create trigger <trigger-name> --type azurestoragequeue --namespace <namespace> --queue-name <queue-name>",
              explanation: "Configure KEDA to use the Azure Storage Queue Trigger and specify the queue name and namespace."
            }
          ]
        },
        {
          id: "troubleshooting-keda",
          title: "Troubleshooting KEDA",
          content: "# Troubleshooting KEDA\n\nIn this lesson, we will explore the different troubleshooting options available in KEDA. KEDA allows you to troubleshoot various issues such as trigger failures and scale to zero failures.\n\n## Troubleshooting Options\n\nKEDA supports the following troubleshooting options:\n\n*   **Trigger Failures**: This troubleshooting option allows you to troubleshoot trigger failures. For example, you can check the trigger logs to see if there are any errors.\n*   **Scale to Zero Failures**: This troubleshooting option allows you to troubleshoot scale to zero failures. For example, you can check the scale to zero logs to see if there are any errors.\n\n## Example Use Case\n\nSuppose you have an application that processes messages from an Azure Storage Queue. You want to troubleshoot trigger failures and scale to zero failures. In this case, you can use the KEDA troubleshooting options to troubleshoot KEDA.\n\n## Task\n\nTroubleshoot trigger failures and scale to zero failures.",
          task: "Troubleshoot trigger failures and scale to zero failures.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl logs <trigger-name> -n <namespace>",
              explanation: "Troubleshoot trigger failures and scale to zero failures."
            }
          ]
        }
      ]
    },
    {
      courseId: "vault-k8s-basics",
      lessons: [
        {
          id: "auth-engine-basics",
          title: "Auth Engine Basics",
          content: "# Auth Engine Basics\n\nThe Auth Engine is a core component of HashiCorp's Vault, responsible for authenticating and authorizing users and services. In this lesson, we will cover the basics of the Auth Engine, including its architecture, configuration, and usage.\n\n## Architecture\n\nThe Auth Engine consists of several components, including the Auth Backend, the Auth Handler, and the Auth Method. The Auth Backend is responsible for storing and managing authentication data, while the Auth Handler is responsible for processing authentication requests. The Auth Method is responsible for determining the authentication protocol to use.\n\n## Configuration\n\nTo configure the Auth Engine, you will need to create an Auth Backend and define the authentication protocol to use. This can be done using the `vault auth enable` command, followed by the `vault auth configure` command.\n\n## Usage\n\nOnce the Auth Engine is configured, you can use it to authenticate users and services. This can be done using the `vault login` command, which will prompt the user to enter their credentials. The credentials will then be verified against the Auth Backend, and if successful, the user will be authenticated.\n\n## Task\n\nCreate an Auth Backend using the `vault auth enable` command, and configure it to use the `userpass` authentication protocol.",
          task: "Create an Auth Backend using the `vault auth enable` command, and configure it to use the `userpass` authentication protocol.",
          demoType: "terminal",
          commands: [
            {
              text: "vault auth enable userpass",
              explanation: "Enable the userpass Auth Backend."
            },
            {
              text: "vault auth configure userpass",
              explanation: "Configure the userpass Auth Backend to use the `userpass` authentication protocol."
            }
          ]
        },
        {
          id: "secret-engine-basics",
          title: "Secret Engine Basics",
          content: "# Secret Engine Basics\n\nThe Secret Engine is a core component of HashiCorp's Vault, responsible for storing and managing sensitive data, such as passwords, API keys, and certificates. In this lesson, we will cover the basics of the Secret Engine, including its architecture, configuration, and usage.\n\n## Architecture\n\nThe Secret Engine consists of several components, including the Secret Backend, the Secret Handler, and the Secret Store. The Secret Backend is responsible for storing and managing sensitive data, while the Secret Handler is responsible for processing requests to access the data. The Secret Store is responsible for storing the sensitive data.\n\n## Configuration\n\nTo configure the Secret Engine, you will need to create a Secret Backend and define the storage backend to use. This can be done using the `vault secrets enable` command, followed by the `vault secrets configure` command.\n\n## Usage\n\nOnce the Secret Engine is configured, you can use it to store and manage sensitive data. This can be done using the `vault write` command, which will allow you to store data in the Secret Store. The data can then be accessed using the `vault read` command.\n\n## Task\n\nCreate a Secret Backend using the `vault secrets enable` command, and configure it to use the `kv` storage backend.",
          task: "Create a Secret Backend using the `vault secrets enable` command, and configure it to use the `kv` storage backend.",
          demoType: "terminal",
          commands: [
            {
              text: "vault secrets enable kv",
              explanation: "Enable the kv Secret Backend."
            },
            {
              text: "vault secrets configure kv",
              explanation: "Configure the kv Secret Backend to use the `kv` storage backend."
            }
          ]
        },
        {
          id: "auth-engine-configuration",
          title: "Auth Engine Configuration",
          content: "# Auth Engine Configuration\n\nIn this lesson, we will cover advanced configuration options for the Auth Engine, including the use of policies, roles, and authentication protocols.\n\n## Policies\n\nPolicies are used to define the permissions and access control for users and services. To create a policy, you will need to use the `vault policy write` command, followed by the `vault policy read` command.\n\n## Roles\n\nRoles are used to define the permissions and access control for users and services. To create a role, you will need to use the `vault role create` command, followed by the `vault role read` command.\n\n## Authentication Protocols\n\nAuthentication protocols are used to determine the authentication method to use. To configure an authentication protocol, you will need to use the `vault auth configure` command, followed by the `vault auth read` command.\n\n## Task\n\nCreate a policy using the `vault policy write` command, and assign it to a role using the `vault role create` command.",
          task: "Create a policy using the `vault policy write` command, and assign it to a role using the `vault role create` command.",
          demoType: "terminal",
          commands: [
            {
              text: "vault policy write my-policy policy.hcl",
              explanation: "Create a policy using the `vault policy write` command."
            },
            {
              text: "vault role create my-role -policy=my-policy",
              explanation: "Assign the policy to a role using the `vault role create` command."
            }
          ]
        },
        {
          id: "secret-engine-configuration",
          title: "Secret Engine Configuration",
          content: "# Secret Engine Configuration\n\nIn this lesson, we will cover advanced configuration options for the Secret Engine, including the use of storage backends, encryption, and access control.\n\n## Storage Backends\n\nStorage backends are used to store and manage sensitive data. To configure a storage backend, you will need to use the `vault secrets configure` command, followed by the `vault secrets read` command.\n\n## Encryption\n\nEncryption is used to protect sensitive data from unauthorized access. To configure encryption, you will need to use the `vault secrets configure` command, followed by the `vault secrets read` command.\n\n## Access Control\n\nAccess control is used to define the permissions and access control for users and services. To configure access control, you will need to use the `vault secrets configure` command, followed by the `vault secrets read` command.\n\n## Task\n\nConfigure a storage backend using the `vault secrets configure` command, and enable encryption using the `vault secrets configure` command.",
          task: "Configure a storage backend using the `vault secrets configure` command, and enable encryption using the `vault secrets configure` command.",
          demoType: "terminal",
          commands: [
            {
              text: "vault secrets configure kv -backend=kv",
              explanation: "Configure a storage backend using the `vault secrets configure` command."
            },
            {
              text: "vault secrets configure kv -encryption=aws-kms",
              explanation: "Enable encryption using the `vault secrets configure` command."
            }
          ]
        }
      ]
    },
    {
      courseId: "vault-k8s-dynamic",
      lessons: [
        {
          id: "lesson-1-intro",
          title: "Introduction to Vault and the Vault Secrets Operator",
          content: "# Introduction to Vault and the Vault Secrets Operator\n\nVault is a tool for securely accessing sensitive data (secrets) in a reliable, automated way. The Vault Secrets Operator is a Kubernetes operator that integrates Vault with Kubernetes to provide dynamic secrets management.\n\n## Key Concepts\n\n* Vault: a secure secrets management tool\n* Vault Secrets Operator: a Kubernetes operator for integrating Vault with Kubernetes\n* Dynamic secrets: secrets that are generated and rotated automatically by Vault\n\n## Benefits of Using Vault and the Vault Secrets Operator\n\n* Securely store and manage sensitive data (secrets)\n* Automate secret rotation and renewal\n* Integrate with Kubernetes for seamless secret management\n\n## Prerequisites\n\n* Familiarity with Kubernetes and containerization\n* Basic understanding of secrets management and security best practices\n\n## Task\n\nFamiliarize yourself with the Vault and Vault Secrets Operator concepts and benefits.",
          task: "Familiarize yourself with the Vault and Vault Secrets Operator concepts and benefits.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get pods -n vault",
              explanation: "Verify that the Vault pod is running in the vault namespace."
            }
          ]
        },
        {
          id: "lesson-2-pki",
          title: "Using Vault's PKI Secret Engine",
          content: "# Using Vault's PKI Secret Engine\n\nVault's PKI secret engine provides a secure way to manage public key infrastructure (PKI) secrets. This includes generating and managing certificates, private keys, and CRLs.\n\n## Key Concepts\n\n* PKI secret engine: a Vault secret engine for managing public key infrastructure secrets\n* Certificates: digital documents that verify the identity of a system or user\n* Private keys: used to decrypt encrypted data\n* CRLs: certificate revocation lists\n\n## Benefits of Using Vault's PKI Secret Engine\n\n* Securely generate and manage certificates and private keys\n* Automate certificate rotation and renewal\n* Integrate with Kubernetes for seamless secret management\n\n## Prerequisites\n\n* Familiarity with Vault and the Vault Secrets Operator\n* Basic understanding of PKI and certificate management\n\n## Task\n\nGenerate a certificate using Vault's PKI secret engine.",
          task: "Generate a certificate using Vault's PKI secret engine.",
          demoType: "terminal",
          commands: [
            {
              text: "vault write pki/root/generate internal common_name=\"example.com\" ttl=8760h",
              explanation: "Generate a root certificate using Vault's PKI secret engine."
            },
            {
              text: "vault write pki/intermediate/generate internal common_name=\"example.com\" ttl=43800h",
              explanation: "Generate an intermediate certificate using Vault's PKI secret engine."
            }
          ]
        },
        {
          id: "lesson-3-dynamic-secrets",
          title: "Using the Vault Secrets Operator for Dynamic Secrets",
          content: "# Using the Vault Secrets Operator for Dynamic Secrets\n\nThe Vault Secrets Operator provides a way to use Vault's dynamic secrets feature with Kubernetes. This allows you to generate and manage secrets automatically, without manual intervention.\n\n## Key Concepts\n\n* Dynamic secrets: secrets that are generated and rotated automatically by Vault\n* Vault Secrets Operator: a Kubernetes operator for integrating Vault with Kubernetes\n* Secret generators: tools that generate secrets automatically\n\n## Benefits of Using the Vault Secrets Operator for Dynamic Secrets\n\n* Automate secret generation and rotation\n* Reduce manual intervention and errors\n* Integrate with Kubernetes for seamless secret management\n\n## Prerequisites\n\n* Familiarity with Vault and the Vault Secrets Operator\n* Basic understanding of dynamic secrets and secret management\n\n## Task\n\nCreate a dynamic secret using the Vault Secrets Operator.",
          task: "Create a dynamic secret using the Vault Secrets Operator.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create secret generic my-secret -n vault --from-literal=foo=bar",
              explanation: "Create a secret using the kubectl command."
            },
            {
              text: "vault write /v1/secret/my-secret foo=bar",
              explanation: "Write the secret to Vault using the Vault CLI."
            }
          ]
        },
        {
          id: "lesson-4-advanced-topics",
          title: "Advanced Topics in Vault and the Vault Secrets Operator",
          content: "# Advanced Topics in Vault and the Vault Secrets Operator\n\nThis lesson covers advanced topics in Vault and the Vault Secrets Operator, including authentication, authorization, and secret engines.\n\n## Key Concepts\n\n* Authentication: the process of verifying a user's identity\n* Authorization: the process of granting or denying access to resources\n* Secret engines: tools that manage secrets in Vault\n\n## Benefits of Understanding Advanced Topics\n\n* Improve security and compliance\n* Optimize secret management and rotation\n* Integrate with other tools and services\n\n## Prerequisites\n\n* Familiarity with Vault and the Vault Secrets Operator\n* Basic understanding of authentication, authorization, and secret management\n\n## Task\n\nConfigure authentication and authorization for Vault and the Vault Secrets Operator.",
          task: "Configure authentication and authorization for Vault and the Vault Secrets Operator.",
          demoType: "terminal",
          commands: [
            {
              text: "vault auth enable userpass",
              explanation: "Enable the userpass authentication method in Vault."
            },
            {
              text: "vault write auth/userpass/users/myuser password=mysecret",
              explanation: "Create a user in Vault using the userpass authentication method."
            }
          ]
        }
      ]
    },
    {
      courseId: "opa-rego",
      lessons: [
        {
          id: "introduction-to-opa",
          title: "Introduction to Open Policy Agent (OPA) and Rego",
          content: "# Introduction to Open Policy Agent (OPA) and Rego\n\nOPA is an open-source, general-purpose policy engine that allows you to define and enforce policies across your infrastructure. Rego is the policy language used by OPA to define policies. In this course, we will focus on writing policies in Rego.\n\n## Key Concepts\n\n* Policy Engine: A system that enforces policies across your infrastructure.\n* Policy Language: The language used to define policies. In this case, we will use Rego.\n* Policy: A set of rules that define what is allowed or not allowed in your infrastructure.\n\n## Why Use OPA and Rego?\n\n* Decentralized Policy Management: OPA allows you to define policies at the edge of your infrastructure, making it easier to manage and enforce policies.\n* Scalability: OPA is designed to scale with your infrastructure, making it a great choice for large-scale deployments.\n* Flexibility: Rego is a general-purpose policy language that can be used to define policies for a wide range of use cases.\n\n## Course Objectives\n\n* Understand the basics of OPA and Rego.\n* Learn how to write policies in Rego.\n* Understand how to use OPA to enforce policies in your infrastructure.",
          task: "Understand the basics of OPA and Rego.",
          demoType: "terminal",
          commands: [
            {
              text: "opa init",
              explanation: "Initialize a new OPA project."
            },
            {
              text: "opa run",
              explanation: "Run the OPA policy engine."
            }
          ]
        },
        {
          id: "rego-basics",
          title: "Rego Basics",
          content: "# Rego Basics\n\n## Variables and Functions\n\nIn Rego, variables are used to store values that can be used throughout the policy. Functions are used to perform calculations and operations.\n\n### Variables\n\n* Variables are declared using the `var` keyword.\n* Variables can be assigned a value using the `=` operator.\n\n### Functions\n\n* Functions are declared using the `func` keyword.\n* Functions can take arguments and return values.\n\n## Data Types\n\nRego supports several data types, including strings, numbers, booleans, and objects.\n\n### Strings\n\n* Strings are enclosed in double quotes.\n* Strings can be concatenated using the `+` operator.\n\n### Numbers\n\n* Numbers are used to represent numerical values.\n* Numbers can be used in arithmetic operations.\n\n### Booleans\n\n* Booleans are used to represent true or false values.\n* Booleans can be used in conditional statements.\n\n### Objects\n\n* Objects are used to represent key-value pairs.\n* Objects can be used to store data.\n\n## Conditional Statements\n\nRego supports several conditional statements, including `if` and `else`.\n\n### If Statement\n\n* The `if` statement is used to evaluate a condition.\n* If the condition is true, the code inside the `if` block is executed.\n\n### Else Statement\n\n* The `else` statement is used to execute code when the condition is false.\n\n## Loops\n\nRego supports several loop constructs, including `for` and `range`.\n\n### For Loop\n\n* The `for` loop is used to iterate over a collection.\n* The `range` function is used to generate a sequence of numbers.\n\n### Range Loop\n\n* The `range` loop is used to iterate over a sequence of numbers.\n\n## Example Policy\n\nHere is an example policy that demonstrates the use of variables, functions, data types, conditional statements, and loops:\n\n```rego\nimport data.k8s.io\n\n# Variables\nvar namespace = \"default\"\nvar label = \"app.kubernetes.io/name\"\n\n# Functions\nfunc is_valid_label(label) {\n  label != null\n}\n\n# Data Types\ndata.k8s.io.pod.metadata.labels[label] != null\n\n# Conditional Statements\nif is_valid_label(label) {\n  result := true\n} else {\n  result := false\n}\n\n# Loops\nfor label in data.k8s.io.pod.metadata.labels {\n  if is_valid_label(label) {\n    result := true\n  }\n}\n\nresult\n\n```\n\n## Task\n\nWrite a policy that checks if a pod has a valid label.",
          task: "Write a policy that checks if a pod has a valid label.",
          demoType: "terminal",
          commands: [
            {
              text: "opa run policy.rego",
              explanation: "Run the policy engine with the policy file."
            },
            {
              text: "opa eval policy.rego",
              explanation: "Evaluate the policy using the policy engine."
            }
          ]
        },
        {
          id: "rego-advanced",
          title: "Rego Advanced Topics",
          content: "# Rego Advanced Topics\n\n## Error Handling\n\nRego provides several ways to handle errors, including the `error` function and the `try`/`catch` block.\n\n### Error Function\n\n* The `error` function is used to raise an error.\n* The `error` function takes a string argument that describes the error.\n\n### Try/Catch Block\n\n* The `try` block is used to execute code that may raise an error.\n* The `catch` block is used to handle errors raised in the `try` block.\n\n## Custom Functions\n\nRego allows you to define custom functions using the `func` keyword.\n\n### Custom Function\n\n* Custom functions can take arguments and return values.\n* Custom functions can be used to perform complex calculations and operations.\n\n## Example Policy\n\nHere is an example policy that demonstrates the use of error handling and custom functions:\n\n```rego\nimport data.k8s.io\n\n# Error Handling\nfunc raise_error(message) {\n  error(message)\n}\n\n# Custom Function\nfunc calculate_score(label) {\n  # Calculate the score based on the label\n  score := 10\n  return score\n}\n\n# Policy\ndata.k8s.io.pod.metadata.labels[label] != null\nif calculate_score(label) > 5 {\n  result := true\n} else {\n  raise_error(\"Invalid label\")\n}\n\nresult\n\n```\n\n## Task\n\nWrite a policy that uses error handling and custom functions.",
          task: "Write a policy that uses error handling and custom functions.",
          demoType: "terminal",
          commands: [
            {
              text: "opa run policy.rego",
              explanation: "Run the policy engine with the policy file."
            },
            {
              text: "opa eval policy.rego",
              explanation: "Evaluate the policy using the policy engine."
            }
          ]
        }
      ]
    },
    {
      courseId: "kubecost-visibility",
      lessons: [
        {
          id: "kubecost-overview",
          title: "Kubecost Overview and Installation",
          content: "# Kubecost Overview and Installation\n\nKubecost is a Kubernetes cost management platform that provides visibility into cloud costs and resource utilization. It integrates with your Kubernetes cluster to provide real-time cost data and recommendations for cost optimization.\n\nTo install Kubecost, you can use the following command:\n\n```bash\nhelm install kubecost/kubecost --set external-service.enabled=true\n```\n\nThis command will install Kubecost in your Kubernetes cluster and enable the external service. You can then access the Kubecost dashboard by navigating to `http://kubecost.kubecost.svc.cluster.local:9090`.\n\nTask: Install Kubecost in your Kubernetes cluster using the Helm package manager.\n\nDemo Type: terminal\n\nCommands:\n\n- { \text\: \"helm install kubecost/kubecost --set external-service.enabled=true\", \explanation\: \"Install Kubecost using Helm.\" }",
          task: "Install Kubecost in your Kubernetes cluster using Helm.",
          demoType: "terminal",
          commands: [
            {
              text: "helm install kubecost/kubecost --set external-service.enabled=true",
              explanation: "Install Kubecost using Helm."
            }
          ]
        },
        {
          id: "kubecost-dashboards",
          title: "Kubecost Dashboards and Cost Analysis",
          content: "# Kubecost Dashboards and Cost Analysis\n\nKubecost provides several dashboards that provide insights into your Kubernetes cluster's cost and resource utilization. The dashboards include:\n\n- Cost Analysis: This dashboard provides a breakdown of your cluster's costs by namespace, pod, and resource.\n- Resource Utilization: This dashboard provides a visualization of your cluster's resource utilization over time.\n\nTo access the Kubecost dashboards, navigate to `http://kubecost.kubecost.svc.cluster.local:9090` and select the desired dashboard.\n\nTask: Explore the Kubecost dashboards and analyze your cluster's cost and resource utilization.\n\nDemo Type: terminal\n\nCommands:\n\n- { \text\: \"kubectl get pods -n kubecost\", \explanation\: \"Get the Kubecost pods in the kubecost namespace.\" }",
          task: "Explore the Kubecost dashboards and analyze your cluster's cost and resource utilization.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get pods -n kubecost",
              explanation: "Get the Kubecost pods in the kubecost namespace."
            }
          ]
        },
        {
          id: "kubecost-alerts",
          title: "Kubecost Alerts and Notifications",
          content: "# Kubecost Alerts and Notifications\n\nKubecost provides a feature to set up alerts and notifications based on your cluster's cost and resource utilization. You can set up alerts to notify you when your cluster's costs exceed a certain threshold or when resource utilization reaches a certain level.\n\nTo set up alerts, navigate to `http://kubecost.kubecost.svc.cluster.local:9090` and select the Alerts tab. Then, click on the \"Create Alert\" button and follow the prompts to set up your alert.\n\nTask: Set up an alert to notify you when your cluster's costs exceed $100.\n\nDemo Type: terminal\n\nCommands:\n\n- { \text\: \"kubectl get alerts -n kubecost\", \explanation\: \"Get the Kubecost alerts in the kubecost namespace.\" }",
          task: "Set up an alert to notify you when your cluster's costs exceed $100.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get alerts -n kubecost",
              explanation: "Get the Kubecost alerts in the kubecost namespace."
            }
          ]
        },
        {
          id: "kubecost-optimization",
          title: "Kubecost Optimization and Cost Reduction",
          content: "# Kubecost Optimization and Cost Reduction\n\nKubecost provides several features to help you optimize your Kubernetes cluster's cost and reduce waste. These features include:\n\n- Right-Size: This feature helps you identify and right-size underutilized resources.\n- Cost Allocation: This feature helps you allocate costs to specific teams or departments.\n\nTo access the Kubecost optimization features, navigate to `http://kubecost.kubecost.svc.cluster.local:9090` and select the Optimization tab.\n\nTask: Use the Right-Size feature to identify and right-size underutilized resources in your cluster.\n\nDemo Type: terminal\n\nCommands:\n\n- { \text\: \"kubectl get right-size -n kubecost\", \explanation\: \"Get the Kubecost right-size recommendations in the kubecost namespace.\" }",
          task: "Use the Right-Size feature to identify and right-size underutilized resources in your cluster.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get right-size -n kubecost",
              explanation: "Get the Kubecost right-size recommendations in the kubecost namespace."
            }
          ]
        }
      ]
    },
    {
      courseId: "kubecost-finops",
      lessons: [
        {
          id: "finops-intro",
          title: "Introduction to FinOps Practices",
          content: "# Introduction to FinOps Practices\n\nFinOps is a practice that combines financial and operational aspects to optimize cloud costs. It involves monitoring, analyzing, and optimizing cloud resource usage to reduce costs. FinOps practices include cost allocation, chargeback, and showback models.\n\n## Benefits of FinOps\n\n* Improved cost transparency\n* Enhanced decision-making\n* Reduced costs\n\n## Key Components of FinOps\n\n* Cost allocation\n* Chargeback models\n* Showback models\n\n## Implementing FinOps in Kubernetes\n\n* Use Kubernetes cost management tools\n* Configure cost allocation policies\n* Implement chargeback and showback models\n\nTask: Understand the benefits and key components of FinOps practices.",
          task: "Understand the benefits and key components of FinOps practices.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get nodes -o wide",
              explanation: "Get a list of nodes in the cluster with their resource utilization."
            },
            {
              text: "kubectl describe node <node-name>",
              explanation: "Get detailed information about a specific node in the cluster."
            }
          ]
        },
        {
          id: "chargeback-models",
          title: "Chargeback Models for Kubernetes",
          content: "# Chargeback Models for Kubernetes\n\nChargeback models are used to allocate costs to teams or departments based on their resource usage. In Kubernetes, chargeback models can be implemented using cost allocation policies and Kubernetes APIs.\n\n## Types of Chargeback Models\n\n* Resource-based chargeback\n* Usage-based chargeback\n* Hybrid chargeback\n\n## Implementing Chargeback Models in Kubernetes\n\n* Use Kubernetes cost management tools\n* Configure cost allocation policies\n* Implement chargeback models using Kubernetes APIs\n\nTask: Understand the different types of chargeback models and how to implement them in Kubernetes.",
          task: "Understand the different types of chargeback models and how to implement them in Kubernetes.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get costallocationpolicies",
              explanation: "Get a list of cost allocation policies in the cluster."
            },
            {
              text: "kubectl describe costallocationpolicy <policy-name>",
              explanation: "Get detailed information about a specific cost allocation policy in the cluster."
            }
          ]
        },
        {
          id: "showback-models",
          title: "Showback Models for Kubernetes",
          content: "# Showback Models for Kubernetes\n\nShowback models are used to provide visibility into resource usage and costs to teams or departments. In Kubernetes, showback models can be implemented using Kubernetes APIs and cost management tools.\n\n## Types of Showback Models\n\n* Resource-based showback\n* Usage-based showback\n* Hybrid showback\n\n## Implementing Showback Models in Kubernetes\n\n* Use Kubernetes cost management tools\n* Implement showback models using Kubernetes APIs\n\nTask: Understand the different types of showback models and how to implement them in Kubernetes.",
          task: "Understand the different types of showback models and how to implement them in Kubernetes.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get namespace",
              explanation: "Get a list of namespaces in the cluster."
            },
            {
              text: "kubectl describe namespace <namespace-name>",
              explanation: "Get detailed information about a specific namespace in the cluster."
            }
          ]
        },
        {
          id: "kubecost-integration",
          title: "Integrating Kubecost with FinOps Practices",
          content: "# Integrating Kubecost with FinOps Practices\n\nKubecost is a cost management tool for Kubernetes that can be integrated with FinOps practices to provide cost visibility and optimization. In this lesson, we will cover how to integrate Kubecost with FinOps practices.\n\n## Benefits of Integrating Kubecost with FinOps\n\n* Improved cost visibility\n* Enhanced decision-making\n* Reduced costs\n\n## Integrating Kubecost with FinOps\n\n* Configure Kubecost with FinOps practices\n* Implement cost allocation policies\n* Use Kubecost APIs for cost optimization\n\nTask: Understand the benefits and steps to integrate Kubecost with FinOps practices.",
          task: "Understand the benefits and steps to integrate Kubecost with FinOps practices.",
          demoType: "terminal",
          commands: [
            {
              text: "kubecost init",
              explanation: "Initialize Kubecost in the cluster."
            },
            {
              text: "kubecost configure",
              explanation: "Configure Kubecost with FinOps practices."
            }
          ]
        }
      ]
    },
    {
      courseId: "crossplane-basics",
      lessons: [
        {
          id: "crossplane-intro",
          title: "Introduction to Crossplane",
          content: "# Introduction to Crossplane\n\nCrossplane is an open-source, extensible, and cloud-agnostic control plane that allows you to manage and govern multiple cloud and Kubernetes resources from a single interface. It provides a unified API and a set of built-in providers for popular cloud and Kubernetes services.\n\n## Key Features\n\n* Multi-cloud support: Crossplane supports multiple cloud providers, including AWS, GCP, Azure, and more.\n* Extensibility: Crossplane has a modular architecture that allows you to extend its functionality with custom providers and components.\n* Unified API: Crossplane provides a unified API for managing cloud and Kubernetes resources.\n\n## Benefits\n\n* Simplified resource management: Crossplane simplifies the management of cloud and Kubernetes resources by providing a single interface for all your resources.\n* Improved governance: Crossplane provides a unified API and a set of built-in providers that make it easier to govern your cloud and Kubernetes resources.\n* Increased flexibility: Crossplane's extensibility features make it easier to adapt to changing business needs.",
          task: "Understand the key features and benefits of Crossplane.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get providers",
              explanation: "List all available providers in your Crossplane installation."
            }
          ]
        },
        {
          id: "crossplane-cloud-providers",
          title: "Working with Cloud Providers in Crossplane",
          content: "# Working with Cloud Providers in Crossplane\n\nCrossplane supports multiple cloud providers, including AWS, GCP, Azure, and more. In this lesson, we will cover how to work with cloud providers in Crossplane.\n\n## Installing Cloud Providers\n\nTo use a cloud provider in Crossplane, you need to install the corresponding provider package. You can install provider packages using the `kubectl crossplane` command.\n\n## Configuring Cloud Providers\n\nAfter installing a cloud provider, you need to configure it by providing the necessary credentials and configuration settings. You can configure cloud providers using the `kubectl crossplane` command.\n\n## Using Cloud Providers\n\nOnce you have installed and configured a cloud provider, you can use it to manage cloud resources. You can use the `kubectl` command to manage cloud resources.",
          task: "Install and configure a cloud provider in Crossplane.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl crossplane install provider aws",
              explanation: "Install the AWS provider package."
            },
            {
              text: "kubectl crossplane configure provider aws",
              explanation: "Configure the AWS provider with the necessary credentials and configuration settings."
            }
          ]
        },
        {
          id: "crossplane-kubernetes-providers",
          title: "Working with Kubernetes Providers in Crossplane",
          content: "# Working with Kubernetes Providers in Crossplane\n\nCrossplane supports multiple Kubernetes providers, including GKE, AKS, and EKS. In this lesson, we will cover how to work with Kubernetes providers in Crossplane.\n\n## Installing Kubernetes Providers\n\nTo use a Kubernetes provider in Crossplane, you need to install the corresponding provider package. You can install provider packages using the `kubectl crossplane` command.\n\n## Configuring Kubernetes Providers\n\nAfter installing a Kubernetes provider, you need to configure it by providing the necessary credentials and configuration settings. You can configure Kubernetes providers using the `kubectl crossplane` command.\n\n## Using Kubernetes Providers\n\nOnce you have installed and configured a Kubernetes provider, you can use it to manage Kubernetes resources. You can use the `kubectl` command to manage Kubernetes resources.",
          task: "Install and configure a Kubernetes provider in Crossplane.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl crossplane install provider gke",
              explanation: "Install the GKE provider package."
            },
            {
              text: "kubectl crossplane configure provider gke",
              explanation: "Configure the GKE provider with the necessary credentials and configuration settings."
            }
          ]
        },
        {
          id: "crossplane-advanced-topics",
          title: "Advanced Topics in Crossplane",
          content: "# Advanced Topics in Crossplane\n\nIn this lesson, we will cover some advanced topics in Crossplane, including custom providers, components, and workloads.\n\n## Custom Providers\n\nCrossplane allows you to create custom providers using the `crossplane` CLI. You can create custom providers by defining a provider package and installing it using the `kubectl crossplane` command.\n\n## Components\n\nComponents are reusable pieces of code that can be used to create custom providers. You can create components using the `crossplane` CLI and use them to create custom providers.\n\n## Workloads\n\nWorkloads are a way to manage and govern cloud and Kubernetes resources in Crossplane. You can create workloads using the `crossplane` CLI and use them to manage and govern resources.",
          task: "Create a custom provider and component in Crossplane.",
          demoType: "terminal",
          commands: [
            {
              text: "crossplane create provider my-provider",
              explanation: "Create a custom provider package."
            },
            {
              text: "crossplane create component my-component",
              explanation: "Create a custom component."
            }
          ]
        }
      ]
    },
    {
      courseId: "crossplane-compositions",
      lessons: [
        {
          id: "compositions-overview",
          title: "Compositions Overview",
          content: "# Compositions Overview\n\nA Composition in Crossplane is a reusable, customizable, and extensible abstraction of a cloud or on-premises resource. It allows you to define a resource in a declarative way, making it easier to manage and maintain complex infrastructure configurations.\n\nCompositions are built using a combination of Crossplane's built-in providers and custom providers, which can be created using the Crossplane SDK. This allows you to leverage existing infrastructure resources and extend them with custom logic and integrations.\n\nIn this lesson, we will cover the basics of Compositions, including their structure, components, and how to create and manage them.",
          task: "Understand the basics of Crossplane Compositions.",
          demoType: "terminal",
          commands: [
            {
              text: "crossplane composition create --help",
              explanation: "Display the help message for the `crossplane composition create` command."
            },
            {
              text: "crossplane composition get <composition-name>",
              explanation: "Retrieve the details of a specific Composition."
            }
          ]
        },
        {
          id: "compositions-structure",
          title: "Compositions Structure",
          content: "# Compositions Structure\n\nA Composition consists of several key components, including the `spec`, `metadata`, and `status`. The `spec` section defines the desired state of the Composition, while the `metadata` section provides additional information about the Composition, such as its name and namespace. The `status` section reflects the current state of the Composition.\n\nIn this lesson, we will delve into the structure of Compositions and explore how to define and manage their components.",
          task: "Understand the structure of Crossplane Compositions.",
          demoType: "terminal",
          commands: [
            {
              text: "crossplane composition create --spec=<spec-definition>",
              explanation: "Create a new Composition with a custom specification."
            },
            {
              text: "crossplane composition update <composition-name> --spec=<spec-definition>",
              explanation: "Update an existing Composition with a new specification."
            }
          ]
        },
        {
          id: "xrd-overview",
          title: "XRD Overview",
          content: "# XRD Overview\n\nXRD (eXtended Resource Definition) is a Crossplane feature that allows you to define and manage custom resources. XRDs provide a flexible and extensible way to create and manage resources that are not natively supported by Crossplane.\n\nIn this lesson, we will cover the basics of XRDs, including their structure, components, and how to create and manage them.",
          task: "Understand the basics of Crossplane XRDs.",
          demoType: "terminal",
          commands: [
            {
              text: "crossplane xrd create --help",
              explanation: "Display the help message for the `crossplane xrd create` command."
            },
            {
              text: "crossplane xrd get <xrd-name>",
              explanation: "Retrieve the details of a specific XRD."
            }
          ]
        },
        {
          id: "platform-apis",
          title: "Platform APIs",
          content: "# Platform APIs\n\nPlatform APIs are a set of APIs provided by Crossplane that allow you to interact with infrastructure resources. These APIs provide a programmatic way to create, update, and delete resources, making it easier to automate and manage complex infrastructure configurations.\n\nIn this lesson, we will cover the basics of Platform APIs, including their structure, components, and how to use them.",
          task: "Understand the basics of Crossplane Platform APIs.",
          demoType: "terminal",
          commands: [
            {
              text: "crossplane api list",
              explanation: "Display a list of available Platform APIs."
            },
            {
              text: "crossplane api call <api-name> --help",
              explanation: "Display the help message for a specific Platform API."
            }
          ]
        }
      ]
    },
    {
      courseId: "cilium-networking",
      lessons: [
        {
          id: "cilium-introduction",
          title: "Introduction to eBPF and Cilium",
          content: "# Introduction to eBPF and Cilium\n\neBPF (Extended Berkeley Packet Filter) is a sandboxed execution environment for the Linux kernel. Cilium is an open-source networking library that leverages eBPF to provide a secure, efficient, and scalable networking solution for containerized applications.\n\nCilium provides a number of key features, including network policy enforcement, service discovery, and traffic monitoring. It is designed to work seamlessly with Kubernetes and other container orchestration platforms.\n\nIn this course, we will explore the basics of eBPF and Cilium, and learn how to use them to build secure and efficient networking solutions for containerized applications.",
          task: "Understand the basics of eBPF and Cilium.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get nodes",
              explanation: "Verify that your Kubernetes cluster is up and running."
            },
            {
              text: "cilium status",
              explanation: "Verify that Cilium is installed and running on your cluster."
            }
          ]
        },
        {
          id: "cilium-network-policy",
          title: "Implementing Network Policy with Cilium",
          content: "# Implementing Network Policy with Cilium\n\nNetwork policy is a critical component of a secure containerized application. Cilium provides a number of features to help you implement network policy, including label-based policy, port-based policy, and service-based policy.\n\nIn this lesson, we will learn how to implement network policy with Cilium using label-based policy, port-based policy, and service-based policy.",
          task: "Implement network policy using label-based policy, port-based policy, and service-based policy.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f policy-label.yaml",
              explanation: "Apply a label-based policy to a pod."
            },
            {
              text: "kubectl apply -f policy-port.yaml",
              explanation: "Apply a port-based policy to a pod."
            },
            {
              text: "kubectl apply -f policy-service.yaml",
              explanation: "Apply a service-based policy to a pod."
            }
          ]
        },
        {
          id: "cilium-traffic-monitoring",
          title: "Traffic Monitoring with Cilium",
          content: "# Traffic Monitoring with Cilium\n\nTraffic monitoring is a critical component of a secure containerized application. Cilium provides a number of features to help you monitor traffic, including flow logs, connection tracking, and packet capture.\n\nIn this lesson, we will learn how to monitor traffic with Cilium using flow logs, connection tracking, and packet capture.",
          task: "Monitor traffic using flow logs, connection tracking, and packet capture.",
          demoType: "terminal",
          commands: [
            {
              text: "cilium flow log --help",
              explanation: "Display the help message for the flow log command."
            },
            {
              text: "cilium flow log --duration 1m",
              explanation: "Display flow logs for the last 1 minute."
            },
            {
              text: "cilium connection track --help",
              explanation: "Display the help message for the connection track command."
            }
          ]
        },
        {
          id: "cilium-advanced-topics",
          title: "Advanced Topics in Cilium Networking",
          content: "# Advanced Topics in Cilium Networking\n\nIn this final lesson, we will cover some advanced topics in Cilium networking, including Cilium's integration with Kubernetes, Cilium's support for multiple network interfaces, and Cilium's support for network policies in multiple namespaces.\n\nWe will also cover some best practices for deploying Cilium in production environments.",
          task: "Understand Cilium's integration with Kubernetes, Cilium's support for multiple network interfaces, and Cilium's support for network policies in multiple namespaces.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get deployments -n kube-system",
              explanation: "Verify that the Cilium deployment is running in the kube-system namespace."
            },
            {
              text: "cilium node --help",
              explanation: "Display the help message for the node command."
            },
            {
              text: "cilium policy --help",
              explanation: "Display the help message for the policy command."
            }
          ]
        }
      ]
    },
    {
      courseId: "kubeflow-pipelines",
      lessons: [
        {
          id: "kfp-overview",
          title: "Kubeflow Pipelines Overview",
          content: "# Introduction to Kubeflow Pipelines\n\nKubeflow Pipelines is a platform for building, deploying, and managing machine learning (ML) workflows. It provides a simple and intuitive way to create, manage, and monitor ML pipelines, making it easier to collaborate and reproduce results.\n\n## Key Features\n\n* **Pipeline as Code**: Kubeflow Pipelines allows you to define your ML workflow as code, making it easier to version control, collaborate, and reproduce results.\n* **ML Framework Support**: Kubeflow Pipelines supports popular ML frameworks such as TensorFlow, PyTorch, and Scikit-learn.\n* **Scalability**: Kubeflow Pipelines can scale to handle large datasets and complex workflows.\n* **Integration**: Kubeflow Pipelines integrates with popular CI/CD tools such as Jenkins and GitLab CI/CD.\n\n## Benefits\n\n* **Improved Collaboration**: Kubeflow Pipelines enables teams to collaborate more effectively by providing a shared understanding of the ML workflow.\n* **Faster Deployment**: Kubeflow Pipelines automates the deployment of ML models, reducing the time and effort required to get models into production.\n* **Better Reproducibility**: Kubeflow Pipelines provides a clear and reproducible record of the ML workflow, making it easier to reproduce results and debug issues.\n\n## Getting Started\n\nTo get started with Kubeflow Pipelines, you will need to have a basic understanding of ML and programming concepts. You will also need to have a Kubernetes cluster set up and running.\n\nTask: Create a new Kubeflow Pipelines project using the Kubeflow Pipelines CLI.\n\nDemo Type: terminal\n\nCommands:\n\n* { \text\: \"kfctl init\", \explanation\: \"Initialize a new Kubeflow Pipelines project using the Kubeflow Pipelines CLI.\" }",
          task: "Create a new Kubeflow Pipelines project using the Kubeflow Pipelines CLI.",
          demoType: "terminal",
          commands: [
            {
              text: "kfctl init",
              explanation: "Initialize a new Kubeflow Pipelines project using the Kubeflow Pipelines CLI."
            }
          ]
        },
        {
          id: "kfp-components",
          title: "Kubeflow Pipelines Components",
          content: "# Kubeflow Pipelines Components\n\nKubeflow Pipelines is composed of several key components, each playing a critical role in the ML workflow.\n\n## Pipeline\n\n* **Definition**: A pipeline is a sequence of tasks that are executed in a specific order.\n* **Components**: A pipeline consists of one or more components, which are the individual tasks that make up the pipeline.\n\n## Components\n\n* **Task**: A task is a single unit of work that is executed as part of a pipeline.\n* **Operator**: An operator is a task that is executed on a specific node in the pipeline.\n\n## Datasets\n\n* **Definition**: A dataset is a collection of data that is used as input to a pipeline.\n* **Types**: There are several types of datasets, including CSV, JSON, and Parquet.\n\n## Tasks\n\n* **Definition**: A task is a single unit of work that is executed as part of a pipeline.\n* **Types**: There are several types of tasks, including data ingestion, data processing, and model training.\n\n## Operators\n\n* **Definition**: An operator is a task that is executed on a specific node in the pipeline.\n* **Types**: There are several types of operators, including data ingestion, data processing, and model training.\n\n## Benefits\n\n* **Improved Flexibility**: Kubeflow Pipelines provides a flexible way to define and execute ML workflows.\n* **Better Scalability**: Kubeflow Pipelines can scale to handle large datasets and complex workflows.\n* **Improved Collaboration**: Kubeflow Pipelines enables teams to collaborate more effectively by providing a shared understanding of the ML workflow.\n\n## Getting Started\n\nTo get started with Kubeflow Pipelines components, you will need to have a basic understanding of ML and programming concepts. You will also need to have a Kubernetes cluster set up and running.\n\nTask: Create a new pipeline using the Kubeflow Pipelines CLI.\n\nDemo Type: terminal\n\nCommands:\n\n* { \text\: \"kfctl create pipeline\", \explanation\: \"Create a new pipeline using the Kubeflow Pipelines CLI.\" }",
          task: "Create a new pipeline using the Kubeflow Pipelines CLI.",
          demoType: "terminal",
          commands: [
            {
              text: "kfctl create pipeline",
              explanation: "Create a new pipeline using the Kubeflow Pipelines CLI."
            }
          ]
        },
        {
          id: "kfp-workflow-management",
          title: "Kubeflow Pipelines Workflow Management",
          content: "# Kubeflow Pipelines Workflow Management\n\nKubeflow Pipelines provides a robust workflow management system that enables teams to manage and monitor their ML workflows.\n\n## Pipeline Management\n\n* **Definition**: Pipeline management refers to the process of creating, managing, and monitoring pipelines.\n* **Tools**: Kubeflow Pipelines provides several tools for pipeline management, including the Kubeflow Pipelines CLI and the Kubeflow Pipelines web interface.\n\n## Workflow Management\n\n* **Definition**: Workflow management refers to the process of managing and monitoring the execution of pipelines.\n* **Tools**: Kubeflow Pipelines provides several tools for workflow management, including the Kubeflow Pipelines CLI and the Kubeflow Pipelines web interface.\n\n## Benefits\n\n* **Improved Collaboration**: Kubeflow Pipelines enables teams to collaborate more effectively by providing a shared understanding of the ML workflow.\n* **Better Reproducibility**: Kubeflow Pipelines provides a clear and reproducible record of the ML workflow, making it easier to reproduce results and debug issues.\n* **Faster Deployment**: Kubeflow Pipelines automates the deployment of ML models, reducing the time and effort required to get models into production.\n\n## Getting Started\n\nTo get started with Kubeflow Pipelines workflow management, you will need to have a basic understanding of ML and programming concepts. You will also need to have a Kubernetes cluster set up and running.\n\nTask: Create a new pipeline run using the Kubeflow Pipelines CLI.\n\nDemo Type: terminal\n\nCommands:\n\n* { \text\: \"kfctl run pipeline\", \explanation\: \"Create a new pipeline run using the Kubeflow Pipelines CLI.\" }",
          task: "Create a new pipeline run using the Kubeflow Pipelines CLI.",
          demoType: "terminal",
          commands: [
            {
              text: "kfctl run pipeline",
              explanation: "Create a new pipeline run using the Kubeflow Pipelines CLI."
            }
          ]
        }
      ]
    },
    {
      courseId: "mlflow-tracking",
      lessons: [
        {
          id: "mlflow-basics",
          title: "Introduction to MLflow Tracking",
          content: "# MLflow Tracking Overview\n\nMLflow is an open-source platform for managing the end-to-end machine learning lifecycle. MLflow Tracking is a feature that allows you to track experiments, parameters, and metrics in a centralized repository. This lesson covers the basics of MLflow Tracking and its components.\n\n## Key Concepts\n\n* MLflow Tracking\n* Experiments\n* Runs\n* Parameters\n* Metrics\n\n## Benefits of MLflow Tracking\n\n* Centralized experiment management\n* Easy tracking of parameters and metrics\n* Reproducibility of experiments\n\n## Setting up MLflow Tracking\n\nTo set up MLflow Tracking, you need to install the MLflow library and configure it to store data in a database. You can use a local database or a cloud-based database like AWS S3 or Google Cloud Storage.",
          task: "Install the MLflow library and configure it to store data in a database.",
          demoType: "terminal",
          commands: [
            {
              text: "pip install mlflow",
              explanation: "Install the MLflow library using pip."
            },
            {
              text: "mlflow ui",
              explanation: "Start the MLflow UI to configure the database."
            }
          ]
        },
        {
          id: "mlflow-tracking-api",
          title: "MLflow Tracking API",
          content: "# MLflow Tracking API\n\nThe MLflow Tracking API provides a programmatic interface to interact with MLflow Tracking. This lesson covers the API and its methods for creating experiments, runs, parameters, and metrics.\n\n## Key Methods\n\n* `mlflow.create_experiment()`: Create a new experiment.\n* `mlflow.create_run()`: Create a new run within an experiment.\n* `mlflow.log_param()`: Log a parameter for a run.\n* `mlflow.log_metric()`: Log a metric for a run.\n\n## Example Code\n\n```python\nimport mlflow\n\n# Create a new experiment\nexperiment = mlflow.create_experiment('my_experiment')\n\n# Create a new run within the experiment\nrun = mlflow.create_run(experiment)\n\n# Log a parameter for the run\nmlflow.log_param(run, 'param1', 'value1')\n\n# Log a metric for the run\nmlflow.log_metric(run, 'metric1', 1.0)\n```\n\n## Benefits of the MLflow Tracking API\n\n* Programmatic interface to MLflow Tracking\n* Easy creation of experiments, runs, parameters, and metrics\n* Reproducibility of experiments",
          task: "Use the MLflow Tracking API to create experiments, runs, parameters, and metrics.",
          demoType: "terminal",
          commands: [
            {
              text: "pip install mlflow",
              explanation: "Install the MLflow library using pip."
            },
            {
              text: "python -c 'import mlflow; mlflow.create_experiment(\"my_experiment\")'",
              explanation: "Create a new experiment using the MLflow Tracking API."
            }
          ]
        },
        {
          id: "mlflow-tracking-ui",
          title: "MLflow Tracking UI",
          content: "# MLflow Tracking UI\n\nThe MLflow Tracking UI provides a graphical interface to view and manage experiments, runs, parameters, and metrics. This lesson covers the UI and its features.\n\n## Key Features\n\n* Experiment browser\n* Run browser\n* Parameter and metric viewers\n* Search and filtering\n\n## Benefits of the MLflow Tracking UI\n\n* Graphical interface to MLflow Tracking\n* Easy viewing and management of experiments, runs, parameters, and metrics\n* Reproducibility of experiments\n\n## Using the MLflow Tracking UI\n\nTo use the MLflow Tracking UI, start the MLflow UI and navigate to the experiment browser. From there, you can view and manage experiments, runs, parameters, and metrics.",
          task: "Use the MLflow Tracking UI to view and manage experiments, runs, parameters, and metrics.",
          demoType: "terminal",
          commands: [
            {
              text: "mlflow ui",
              explanation: "Start the MLflow UI to view and manage experiments, runs, parameters, and metrics."
            }
          ]
        }
      ]
    },
    {
      courseId: "mlflow-deployment",
      lessons: [
        {
          id: "lesson-1-model-registry",
          title: "Model Registry Fundamentals",
          content: "# Model Registry Fundamentals\n\nIn this lesson, we will cover the basics of Model Registry in MLflow. Model Registry is a centralized repository for storing, managing, and deploying machine learning models. It provides a single source of truth for all models, making it easier to track model versions, configurations, and performance metrics.\n\n## Key Features of Model Registry\n\n* Model versioning: Model Registry allows you to store multiple versions of a model, making it easy to track changes and roll back to previous versions if needed.\n* Model metadata: You can store metadata about each model, such as its configuration, performance metrics, and tags.\n* Model validation: Model Registry provides a validation framework to ensure that models meet certain criteria before they are deployed.\n\n## Creating a Model Registry in MLflow\n\nTo create a Model Registry in MLflow, you need to run the following command:\n\n```bash\n{ \text\: \"mlflow models create-registry\", \explanation\: \"Create a new Model Registry in MLflow.\" }\n```\n\n\nThis command will create a new Model Registry in MLflow, which you can then use to store and manage your machine learning models.\n\n## Task\n\nTask: Create a new Model Registry in MLflow using the `mlflow models create-registry` command.",
          task: "Create a new Model Registry in MLflow using the `mlflow models create-registry` command.",
          demoType: "terminal",
          commands: [
            {
              text: "mlflow models create-registry",
              explanation: "Create a new Model Registry in MLflow."
            }
          ]
        },
        {
          id: "lesson-2-model-serving",
          title: "Model Serving with MLflow",
          content: "# Model Serving with MLflow\n\nIn this lesson, we will cover how to serve machine learning models using MLflow. Model serving is the process of deploying a trained model to a production environment where it can be used to make predictions.\n\n## Key Features of Model Serving\n\n* Model deployment: MLflow provides a simple way to deploy trained models to a production environment.\n* Model serving: MLflow provides a model serving framework that allows you to serve models in a variety of formats, including REST, gRPC, and Kafka.\n* Model monitoring: MLflow provides a monitoring framework that allows you to track model performance and detect issues.\n\n## Creating a Model Server in MLflow\n\nTo create a model server in MLflow, you need to run the following command:\n\n```bash\n{ \text\: \"mlflow models create-server\", \explanation\: \"Create a new model server in MLflow.\" }\n```\n\n\nThis command will create a new model server in MLflow, which you can then use to serve your machine learning models.\n\n## Task\n\nTask: Create a new model server in MLflow using the `mlflow models create-server` command.",
          task: "Create a new model server in MLflow using the `mlflow models create-server` command.",
          demoType: "terminal",
          commands: [
            {
              text: "mlflow models create-server",
              explanation: "Create a new model server in MLflow."
            }
          ]
        },
        {
          id: "lesson-3-k8s-deployment",
          title: "Deploying MLflow Models to Kubernetes",
          content: "# Deploying MLflow Models to Kubernetes\n\nIn this lesson, we will cover how to deploy MLflow models to a Kubernetes cluster. Kubernetes is a container orchestration system that provides a scalable and reliable way to deploy and manage containerized applications.\n\n## Key Features of Kubernetes Deployment\n\n* Container orchestration: Kubernetes provides a simple way to deploy and manage containerized applications.\n* Scalability: Kubernetes provides a scalable way to deploy and manage containerized applications.\n* High availability: Kubernetes provides a highly available way to deploy and manage containerized applications.\n\n## Creating a Kubernetes Deployment for MLflow\n\nTo create a Kubernetes deployment for MLflow, you need to run the following command:\n\n```bash\n{ \text\: \"kubectl create deployment mlflow-model --image=mlflow/mlflow-model\", \explanation\: \"Create a new Kubernetes deployment for MLflow.\" }\n```\n\n\nThis command will create a new Kubernetes deployment for MLflow, which you can then use to deploy your machine learning models.\n\n## Task\n\nTask: Create a new Kubernetes deployment for MLflow using the `kubectl create deployment` command.",
          task: "Create a new Kubernetes deployment for MLflow using the `kubectl create deployment` command.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create deployment mlflow-model --image=mlflow/mlflow-model",
              explanation: "Create a new Kubernetes deployment for MLflow."
            }
          ]
        },
        {
          id: "lesson-4-model-monitoring",
          title: "Model Monitoring with MLflow",
          content: "# Model Monitoring with MLflow\n\nIn this lesson, we will cover how to monitor machine learning models using MLflow. Model monitoring is the process of tracking model performance and detecting issues.\n\n## Key Features of Model Monitoring\n\n* Model performance tracking: MLflow provides a simple way to track model performance and detect issues.\n* Model drift detection: MLflow provides a framework for detecting model drift, which occurs when a model's performance degrades over time.\n* Model explainability: MLflow provides a framework for explaining model predictions and decisions.\n\n## Creating a Model Monitoring Dashboard in MLflow\n\nTo create a model monitoring dashboard in MLflow, you need to run the following command:\n\n```bash\n{ \text\: \"mlflow ui\", \explanation\: \"Start the MLflow UI.\" }\n```\n\n\nThis command will start the MLflow UI, which you can then use to create a model monitoring dashboard.\n\n## Task\n\nTask: Start the MLflow UI using the `mlflow ui` command.",
          task: "Start the MLflow UI using the `mlflow ui` command.",
          demoType: "terminal",
          commands: [
            {
              text: "mlflow ui",
              explanation: "Start the MLflow UI."
            }
          ]
        }
      ]
    },
    {
      courseId: "kserve-basics",
      lessons: [
        {
          id: "installing-kserve",
          title: "Installing KServe",
          content: "# Installing KServe\n\nKServe is a Kubernetes-based model serving framework that allows you to deploy and manage machine learning models at scale. To install KServe, you can use the following command:\n\n```bash\nkubectl kustomize kserve.io/cluster-kserve-installer | kubectl apply -f -\n```\n\nThis command applies the KServe cluster installer to your Kubernetes cluster. You can verify the installation by running the following command:\n\n```bash\nkubectl get deployments -n kserve\n```\n\nThis command lists all the deployments in the kserve namespace. You should see the KServe deployment listed.",
          task: "Install KServe on your Kubernetes cluster.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl kustomize kserve.io/cluster-kserve-installer | kubectl apply -f -",
              explanation: "Apply the KServe cluster installer to your Kubernetes cluster."
            },
            {
              text: "kubectl get deployments -n kserve",
              explanation: "Verify the KServe installation by listing all deployments in the kserve namespace."
            }
          ]
        },
        {
          id: "creating-models",
          title: "Creating Models with KServe",
          content: "# Creating Models with KServe\n\nKServe provides a simple way to create and deploy machine learning models. To create a model, you can use the following command:\n\n```bash\nkserve create model --name my-model --image my-model-image:latest\n```\n\nThis command creates a new model named my-model with the specified image. You can verify the model creation by running the following command:\n\n```bash\nkserve get models\n```\n\nThis command lists all the models in your KServe deployment.",
          task: "Create a new model with KServe.",
          demoType: "terminal",
          commands: [
            {
              text: "kserve create model --name my-model --image my-model-image:latest",
              explanation: "Create a new model named my-model with the specified image."
            },
            {
              text: "kserve get models",
              explanation: "Verify the model creation by listing all models in your KServe deployment."
            }
          ]
        },
        {
          id: "deploying-models",
          title: "Deploying Models with KServe",
          content: "# Deploying Models with KServe\n\nKServe provides a simple way to deploy machine learning models. To deploy a model, you can use the following command:\n\n```bash\nkserve deploy model --name my-model --image my-model-image:latest\n```\n\nThis command deploys the my-model model with the specified image. You can verify the model deployment by running the following command:\n\n```bash\nkserve get deployments\n```\n\nThis command lists all the deployments in your KServe deployment.",
          task: "Deploy a new model with KServe.",
          demoType: "terminal",
          commands: [
            {
              text: "kserve deploy model --name my-model --image my-model-image:latest",
              explanation: "Deploy the my-model model with the specified image."
            },
            {
              text: "kserve get deployments",
              explanation: "Verify the model deployment by listing all deployments in your KServe deployment."
            }
          ]
        },
        {
          id: "monitoring-models",
          title: "Monitoring Models with KServe",
          content: "# Monitoring Models with KServe\n\nKServe provides a simple way to monitor machine learning models. To monitor a model, you can use the following command:\n\n```bash\nkserve get model --name my-model --metrics\n```\n\nThis command displays the metrics for the my-model model. You can also use the following command to monitor the model's performance:\n\n```bash\nkserve get model --name my-model --performance\n```\n\nThis command displays the performance metrics for the my-model model.",
          task: "Monitor a model with KServe.",
          demoType: "terminal",
          commands: [
            {
              text: "kserve get model --name my-model --metrics",
              explanation: "Display the metrics for the my-model model."
            },
            {
              text: "kserve get model --name my-model --performance",
              explanation: "Display the performance metrics for the my-model model."
            }
          ]
        }
      ]
    },
    {
      courseId: "kserve-advanced",
      lessons: [
        {
          id: "canary-rollouts-overview",
          title: "Canary Rollouts Overview",
          content: "# Canary Rollouts Overview\n\nCanary rollouts are a deployment strategy that allows you to gradually roll out new versions of your application to a subset of users, while still serving the old version to the rest of the users. This approach helps to identify and mitigate potential issues with the new version before rolling it out to the entire user base.\n\nIn the context of kserve, canary rollouts can be used to deploy and test new machine learning models without disrupting the existing workflow.\n\n## Benefits of Canary Rollouts\n\n* Reduced risk of deployment failures\n* Improved user experience\n* Enhanced model testing and validation\n\n## How to Implement Canary Rollouts in kserve\n\nTo implement canary rollouts in kserve, you can use the following steps:\n\n1. Create a new kserve deployment with the canary rollout strategy\n2. Configure the rollout to target a specific percentage of users\n3. Monitor the rollout and adjust as needed\n\n## Example Use Case\n\nSuppose you have a kserve deployment that serves a machine learning model for image classification. You want to deploy a new version of the model that improves accuracy but may introduce some performance issues. You can use canary rollouts to roll out the new model to 10% of users and monitor the performance metrics. If everything looks good, you can gradually increase the rollout percentage to 100%.",
          task: "Explain the benefits of canary rollouts in kserve.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get deployments -n kserve",
              explanation: "Get a list of deployments in the kserve namespace."
            },
            {
              text: "kubectl describe deployment <deployment-name> -n kserve",
              explanation: "Get detailed information about a specific deployment in the kserve namespace."
            }
          ]
        },
        {
          id: "transformers-in-kserve",
          title: "Transformers in kserve",
          content: "# Transformers in kserve\n\nTransformers are a type of neural network architecture that is particularly well-suited for natural language processing (NLP) tasks. In kserve, transformers can be used to build and deploy NLP models for tasks such as text classification, sentiment analysis, and language translation.\n\n## How to Use Transformers in kserve\n\nTo use transformers in kserve, you can follow these steps:\n\n1. Choose a transformer architecture (e.g. BERT, RoBERTa, etc.)\n2. Pretrain the model on a large dataset\n3. Fine-tune the model on your specific task and dataset\n4. Deploy the model in kserve\n\n## Example Use Case\n\nSuppose you want to build a text classification model that can classify customer reviews as positive or negative. You can use a transformer architecture like BERT and fine-tune it on your dataset. Once you have the model, you can deploy it in kserve and use it to classify new customer reviews.",
          task: "Explain how to use transformers in kserve.",
          demoType: "terminal",
          commands: [
            {
              text: "pip install transformers",
              explanation: "Install the transformers library."
            },
            {
              text: "import transformers; model = transformers.BertModel.from_pretrained('bert-base-uncased')",
              explanation: "Load a pre-trained BERT model."
            }
          ]
        },
        {
          id: "llm-serving-in-kserve",
          title: "LLM Serving in kserve",
          content: "# LLM Serving in kserve\n\nLLMs (Large Language Models) are a type of AI model that can be used for a wide range of NLP tasks. In kserve, LLMs can be served and deployed using the kserve LLM serving feature.\n\n## How to Serve LLMs in kserve\n\nTo serve LLMs in kserve, you can follow these steps:\n\n1. Create a new kserve deployment with the LLM serving strategy\n2. Configure the deployment to use the LLM model\n3. Deploy the model in kserve\n\n## Example Use Case\n\nSuppose you want to build a chatbot that can answer customer questions. You can use a pre-trained LLM model and serve it in kserve. Once you have the model deployed, you can use it to answer customer questions.",
          task: "Explain how to serve LLMs in kserve.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create deployment llm-serving --image=your-image-name",
              explanation: "Create a new kserve deployment with the LLM serving strategy."
            },
            {
              text: "kubectl expose deployment llm-serving --type=LoadBalancer --port=80",
              explanation: "Expose the deployment as a load balancer."
            }
          ]
        }
      ]
    },
    {
      courseId: "ollama-deploy",
      lessons: [
        {
          id: "ollama-deploy-intro",
          title: "Introduction to Deploying LLMs on Kubernetes with Ollama",
          content: "# Introduction to Deploying LLMs on Kubernetes with Ollama\n\nIn this course, you will learn how to deploy Large Language Models (LLMs) on Kubernetes using Ollama. Ollama is a platform that enables the deployment of LLMs on Kubernetes clusters, allowing for scalable and efficient language processing.\n\n## Prerequisites\n\n* Basic knowledge of Kubernetes and containerization\n* Familiarity with Ollama platform\n\n## Course Objectives\n\n* Understand the architecture of Ollama and its components\n* Learn how to deploy LLMs on Kubernetes using Ollama\n* Configure and optimize LLMs for production environments\n\n## Course Outline\n\nThis course will cover the following topics:\n\n* Introduction to Ollama and its architecture\n* Deploying LLMs on Kubernetes using Ollama\n* Configuring and optimizing LLMs for production environments\n* Troubleshooting common issues with LLM deployments\n",
          task: "Review the course prerequisites and objectives.",
          demoType: "terminal",
          commands: []
        },
        {
          id: "ollama-deploy-architecture",
          title: "Understanding Ollama Architecture",
          content: "# Understanding Ollama Architecture\n\nOllama is a platform that enables the deployment of LLMs on Kubernetes clusters. The architecture of Ollama consists of the following components:\n\n## Ollama Controller\n\nThe Ollama controller is responsible for managing the deployment of LLMs on Kubernetes clusters. It provides a RESTful API for interacting with the platform.\n\n## Ollama Agent\n\nThe Ollama agent is a containerized application that runs on each node in the Kubernetes cluster. It is responsible for communicating with the Ollama controller and managing the deployment of LLMs.\n\n## Ollama Model\n\nThe Ollama model is the LLM that is deployed on the Kubernetes cluster. It can be a pre-trained model or a custom model trained on a specific dataset.\n\n## Ollama Storage\n\nThe Ollama storage component is responsible for storing the LLM models and their associated metadata.\n\n## Ollama UI\n\nThe Ollama UI is a web-based interface for interacting with the platform. It provides a user-friendly interface for deploying and managing LLMs.\n\n## Deploying Ollama on Kubernetes\n\nTo deploy Ollama on a Kubernetes cluster, you need to create a Kubernetes deployment YAML file that defines the Ollama controller and agent components. You can use the following command to create a sample deployment YAML file:\n\n```bash\nkubectl create deployment ollama-controller --image=ollama/ollama-controller --dry-run -o yaml > ollama-deployment.yaml\nkubectl create deployment ollama-agent --image=ollama/ollama-agent --dry-run -o yaml >> ollama-deployment.yaml\n```\n\n## Configuring Ollama\n\nTo configure Ollama, you need to create a configuration file that defines the Ollama model and its associated metadata. You can use the following command to create a sample configuration file:\n\n```bash\ncat > ollama-config.yaml <<EOF\nmodel:\n  name: ollama-model\n  type: transformer\n  size: large\nstorage:\n  type: s3\n  bucket: ollama-bucket\nEOF\n```\n",
          task: "Create a sample deployment YAML file and a sample configuration file.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create deployment ollama-controller --image=ollama/ollama-controller --dry-run -o yaml > ollama-deployment.yaml",
              explanation: "Create a sample deployment YAML file for the Ollama controller."
            },
            {
              text: "kubectl create deployment ollama-agent --image=ollama/ollama-agent --dry-run -o yaml >> ollama-deployment.yaml",
              explanation: "Create a sample deployment YAML file for the Ollama agent."
            },
            {
              text: "cat > ollama-config.yaml <<EOF\nmodel:\n  name: ollama-model\n  type: transformer\n  size: large\nstorage:\n  type: s3\n  bucket: ollama-bucket\nEOF\n",
              explanation: "Create a sample configuration file for Ollama."
            }
          ]
        },
        {
          id: "ollama-deploy-model",
          title: "Deploying LLMs on Kubernetes with Ollama",
          content: "# Deploying LLMs on Kubernetes with Ollama\n\nTo deploy an LLM on a Kubernetes cluster using Ollama, you need to create a Kubernetes deployment YAML file that defines the Ollama controller and agent components, as well as the LLM model and its associated metadata. You can use the following command to create a sample deployment YAML file:\n\n```bash\ncat > ollama-deployment.yaml <<EOF\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: ollama-deployment\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: ollama\n  template:\n    metadata:\n      labels:\n        app: ollama\n    spec:\n      containers:\n      - name: ollama-controller\n        image: ollama/ollama-controller\n        ports:\n        - containerPort: 8080\n      - name: ollama-agent\n        image: ollama/ollama-agent\n        ports:\n        - containerPort: 8081\nEOF\n```\n\n## Creating a Kubernetes Deployment\n\nTo create a Kubernetes deployment, you can use the following command:\n\n```bash\nkubectl apply -f ollama-deployment.yaml\n```\n\n## Verifying the Deployment\n\nTo verify the deployment, you can use the following command:\n\n```bash\nkubectl get deployments\n```\n",
          task: "Create a sample deployment YAML file and apply it to a Kubernetes cluster.",
          demoType: "terminal",
          commands: [
            {
              text: "cat > ollama-deployment.yaml <<EOF\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: ollama-deployment\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: ollama\n  template:\n    metadata:\n      labels:\n        app: ollama\n    spec:\n      containers:\n      - name: ollama-controller\n        image: ollama/ollama-controller\n        ports:\n        - containerPort: 8080\n      - name: ollama-agent\n        image: ollama/ollama-agent\n        ports:\n        - containerPort: 8081\nEOF\n",
              explanation: "Create a sample deployment YAML file for the Ollama deployment."
            },
            {
              text: "kubectl apply -f ollama-deployment.yaml",
              explanation: "Apply the deployment YAML file to a Kubernetes cluster."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment using the `kubectl get deployments` command."
            }
          ]
        }
      ]
    },
    {
      courseId: "ollama-scale",
      lessons: [
        {
          id: "lesson-1-k8s-deployment",
          title: "Deploying Ollama on Kubernetes",
          content: "# Deploying Ollama on Kubernetes\n\nTo deploy Ollama on Kubernetes, you will need to create a deployment YAML file. This file will define the container image, ports, and other configuration settings for your Ollama instance.\n\nHere is an example deployment YAML file:\n\n```yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: ollama-deployment\nspec:\n  replicas: 1\n  selector:\n    matchLabels:\n      app: ollama\n  template:\n    metadata:\n      labels:\n        app: ollama\n    spec:\n      containers:\n      - name: ollama\n        image: ollama/ollama:latest\n        ports:\n        - containerPort: 5000\n```\n\nTo create the deployment, run the following command:\n\n```bash\nkubectl apply -f deployment.yaml\n```\n\nThis will create a deployment named `ollama-deployment` with one replica. You can verify the deployment by running the following command:\n\n```bash\nkubectl get deployments\n```\n\nTask: Create a deployment YAML file and apply it to your Kubernetes cluster.\n\nDemo Type: terminal\n\nCommands:\n\n- { \text\: \"kubectl apply -f deployment.yaml\", \explanation\: \"Apply the deployment YAML file to your Kubernetes cluster.\" }\n- { \text\: \"kubectl get deployments\", \explanation\: \"Verify the deployment by listing all deployments in your cluster.\" }",
          task: "Create a deployment YAML file and apply it to your Kubernetes cluster.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f deployment.yaml",
              explanation: "Apply the deployment YAML file to your Kubernetes cluster."
            },
            {
              text: "kubectl get deployments",
              explanation: "Verify the deployment by listing all deployments in your cluster."
            }
          ]
        },
        {
          id: "lesson-2-ollama-config",
          title: "Configuring Ollama",
          content: "# Configuring Ollama\n\nTo configure Ollama, you will need to create a configuration file. This file will define the settings for your Ollama instance, such as the model name, model version, and other configuration settings.\n\nHere is an example configuration file:\n\n```yaml\nmodel_name: ollama\nmodel_version: 1.0\nmax_length: 2048\n```\n\nTo configure Ollama, run the following command:\n\n```bash\nollama config --model-name ollama --model-version 1.0 --max-length 2048\n```\n\nThis will configure Ollama with the specified settings. You can verify the configuration by running the following command:\n\n```bash\nollama config get\n```\n\nTask: Configure Ollama with a configuration file.\n\nDemo Type: terminal\n\nCommands:\n\n- { \text\: \"ollama config --model-name ollama --model-version 1.0 --max-length 2048\", \explanation\: \"Configure Ollama with the specified settings.\" }\n- { \text\: \"ollama config get\", \explanation\: \"Verify the configuration by listing all configuration settings.\" }",
          task: "Configure Ollama with a configuration file.",
          demoType: "terminal",
          commands: [
            {
              text: "ollama config --model-name ollama --model-version 1.0 --max-length 2048",
              explanation: "Configure Ollama with the specified settings."
            },
            {
              text: "ollama config get",
              explanation: "Verify the configuration by listing all configuration settings."
            }
          ]
        },
        {
          id: "lesson-3-ollama-scaling",
          title: "Scaling Ollama",
          content: "# Scaling Ollama\n\nTo scale Ollama, you will need to use a Kubernetes Horizontal Pod Autoscaler (HPA). This will automatically scale the number of Ollama pods based on CPU utilization.\n\nHere is an example HPA YAML file:\n\n```yaml\napiVersion: autoscaling/v2beta2\nkind: HorizontalPodAutoscaler\nmetadata:\n  name: ollama-hpa\nspec:\n  selector:\n    matchLabels:\n      app: ollama\n  minReplicas: 1\n  maxReplicas: 5\n  scaleTargetRef:\n    apiVersion: apps/v1\n    kind: Deployment\n    name: ollama-deployment\n  metrics:\n  - type: Resource\n    resource:\n      name: cpu\n      target:\n        type: Utilization\n        averageUtilization: 50\n```\n\nTo create the HPA, run the following command:\n\n```bash\nkubectl apply -f hpa.yaml\n```\n\nThis will create an HPA named `ollama-hpa` that will scale the `ollama-deployment` based on CPU utilization. You can verify the HPA by running the following command:\n\n```bash\nkubectl get hpa\n```\n\nTask: Create an HPA YAML file and apply it to your Kubernetes cluster.\n\nDemo Type: terminal\n\nCommands:\n\n- { \text\: \"kubectl apply -f hpa.yaml\", \explanation\: \"Apply the HPA YAML file to your Kubernetes cluster.\" }\n- { \text\: \"kubectl get hpa\", \explanation\: \"Verify the HPA by listing all HPAs in your cluster.\" }",
          task: "Create an HPA YAML file and apply it to your Kubernetes cluster.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl apply -f hpa.yaml",
              explanation: "Apply the HPA YAML file to your Kubernetes cluster."
            },
            {
              text: "kubectl get hpa",
              explanation: "Verify the HPA by listing all HPAs in your cluster."
            }
          ]
        }
      ]
    },
    {
      courseId: "envoy-xds",
      lessons: [
        {
          id: "intro-to-xds",
          title: "Introduction to xDS and Envoy",
          content: "# Introduction to xDS and Envoy\n\nxDS (eXtensible Discovery and Configuration) is a protocol developed by the Cloud Native Computing Foundation (CNCF) for dynamic service discovery and configuration. Envoy, a popular service proxy, utilizes xDS to manage its configuration and traffic management. In this lesson, we will introduce the basics of xDS and Envoy.\n\n## Key Concepts\n\n* xDS protocol\n* Envoy service proxy\n* Dynamic service discovery\n\n## Why xDS and Envoy?\n\nxDS and Envoy are designed to address the challenges of managing complex service networks in modern cloud-native applications. By leveraging xDS, Envoy can dynamically discover and configure services, enabling efficient traffic management and improved application resilience.",
          task: "Understand the basics of xDS and Envoy.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get deployments -n envoy-system",
              explanation: "Verify the Envoy deployment in the envoy-system namespace."
            }
          ]
        },
        {
          id: "xds-protocol",
          title: "xDS Protocol Overview",
          content: "# xDS Protocol Overview\n\nThe xDS protocol is a gRPC-based API that enables dynamic service discovery and configuration. It consists of several components, including the Cluster API, Endpoint API, and Route API. In this lesson, we will delve into the details of the xDS protocol and its components.\n\n## xDS Components\n\n* Cluster API: manages clusters of services\n* Endpoint API: manages endpoints within clusters\n* Route API: manages routes for traffic management\n\n## xDS Workflow\n\nThe xDS workflow involves the following steps:\n\n1. Cluster discovery\n2. Endpoint discovery\n3. Route configuration\n\n## Example Use Case\n\nSuppose we have a microservices application with multiple services, each running in its own container. We can use xDS to dynamically discover and configure the services, enabling efficient traffic management and improved application resilience.",
          task: "Understand the xDS protocol components and workflow.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get clusters -n envoy-system",
              explanation: "Verify the clusters in the envoy-system namespace."
            }
          ]
        },
        {
          id: "envoy-configuration",
          title: "Envoy Configuration and Traffic Management",
          content: "# Envoy Configuration and Traffic Management\n\nEnvoy uses the xDS protocol to manage its configuration and traffic management. In this lesson, we will explore the Envoy configuration and traffic management features.\n\n## Envoy Configuration\n\n* Cluster configuration\n* Endpoint configuration\n* Route configuration\n\n## Envoy Traffic Management\n\n* Traffic splitting\n* Traffic mirroring\n* Circuit breaking\n\n## Example Use Case\n\nSuppose we have a microservices application with multiple services, each running in its own container. We can use Envoy to dynamically configure the services and manage traffic, enabling efficient traffic management and improved application resilience.",
          task: "Understand Envoy configuration and traffic management features.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get envoy -n envoy-system",
              explanation: "Verify the Envoy configuration in the envoy-system namespace."
            }
          ]
        },
        {
          id: "advanced-topics",
          title: "Advanced xDS and Envoy Topics",
          content: "# Advanced xDS and Envoy Topics\n\nIn this lesson, we will cover advanced topics related to xDS and Envoy, including security, monitoring, and troubleshooting.\n\n## xDS Security\n\n* Authentication\n* Authorization\n* Encryption\n\n## Envoy Monitoring\n\n* Metrics\n* Logging\n* Tracing\n\n## Envoy Troubleshooting\n\n* Debugging\n* Logging\n* Tracing\n\n## Example Use Case\n\nSuppose we have a microservices application with multiple services, each running in its own container. We can use xDS and Envoy to dynamically discover and configure the services, enabling efficient traffic management and improved application resilience.",
          task: "Understand advanced xDS and Envoy topics.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get pods -n envoy-system",
              explanation: "Verify the Envoy pods in the envoy-system namespace."
            }
          ]
        }
      ]
    },
    {
      courseId: "kig-fundamentals",
      lessons: [
        {
          id: "kig-introduction",
          title: "Introduction to Kubernetes Inference Gateway",
          content: "# What is Kubernetes Inference Gateway?\n\nKubernetes Inference Gateway (KIG) is a component of the Kubernetes platform that enables the deployment and management of machine learning (ML) models as cloud-native applications. It provides a scalable and secure way to serve ML models in production environments.\n\n## Key Features of KIG\n\n*   **Model Serving**: KIG allows you to serve ML models as APIs, making it easy to integrate them with other applications.\n*   **Scalability**: KIG provides automatic scaling of ML models based on traffic, ensuring that your models can handle high loads.\n*   **Security**: KIG provides features like authentication, authorization, and encryption to ensure the security of your ML models.\n*   **Monitoring and Logging**: KIG provides tools for monitoring and logging ML model performance, making it easy to identify issues and optimize your models.\n\n## Benefits of Using KIG\n\n*   **Faster Time-to-Market**: KIG enables you to deploy ML models quickly and easily, reducing the time it takes to get them into production.\n*   **Improved Model Performance**: KIG provides features like automatic scaling and monitoring, which can improve the performance of your ML models.\n*   **Enhanced Security**: KIG provides robust security features, which can help protect your ML models from unauthorized access.\n\n## Conclusion\n\nIn this lesson, we introduced the concept of Kubernetes Inference Gateway and its key features. We also discussed the benefits of using KIG for deploying and managing ML models. In the next lesson, we will dive deeper into the architecture of KIG and how it works.",
          task: "Understand the key features and benefits of Kubernetes Inference Gateway.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get deployments -n kig-system",
              explanation: "This command retrieves a list of deployments in the kig-system namespace, which is where KIG is typically deployed."
            },
            {
              text: "kubectl get pods -n kig-system",
              explanation: "This command retrieves a list of pods in the kig-system namespace, which can help you verify that KIG is running correctly."
            }
          ]
        },
        {
          id: "kig-architecture",
          title: "Kubernetes Inference Gateway Architecture",
          content: "# Overview of KIG Architecture\n\nKubernetes Inference Gateway (KIG) is a distributed system that consists of several components, each playing a critical role in serving ML models. The architecture of KIG is designed to provide scalability, security, and high availability.\n\n## Components of KIG Architecture\n\n*   **Inference Service**: The Inference Service is the core component of KIG that serves ML models. It receives requests from clients, processes them, and returns responses.\n*   **Model Manager**: The Model Manager is responsible for managing the lifecycle of ML models, including deployment, scaling, and monitoring.\n*   **API Gateway**: The API Gateway is the entry point for clients to access ML models. It provides features like authentication, authorization, and rate limiting.\n*   **Monitoring and Logging**: The Monitoring and Logging component provides tools for monitoring and logging ML model performance, making it easy to identify issues and optimize your models.\n\n## How KIG Works\n\n1.  **Client Request**: A client sends a request to the API Gateway, which forwards it to the Inference Service.\n2.  **Model Selection**: The Inference Service selects the appropriate ML model based on the request.\n3.  **Model Execution**: The selected ML model is executed, and the response is returned to the client.\n4.  **Monitoring and Logging**: The Monitoring and Logging component tracks the performance of the ML model and logs any issues that may occur.\n\n## Conclusion\n\nIn this lesson, we explored the architecture of Kubernetes Inference Gateway and how its components work together to serve ML models. In the next lesson, we will discuss how to deploy and manage ML models using KIG.",
          task: "Understand the components and workflow of Kubernetes Inference Gateway architecture.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get deployments -n kig-system",
              explanation: "This command retrieves a list of deployments in the kig-system namespace, which is where KIG is typically deployed."
            },
            {
              text: "kubectl get pods -n kig-system",
              explanation: "This command retrieves a list of pods in the kig-system namespace, which can help you verify that KIG is running correctly."
            }
          ]
        },
        {
          id: "kig-deployment",
          title: "Deploying Machine Learning Models with Kubernetes Inference Gateway",
          content: "# Deploying ML Models with KIG\n\nDeploying machine learning (ML) models with Kubernetes Inference Gateway (KIG) involves several steps, including creating a deployment configuration, building and pushing the ML model image, and creating a KIG configuration.\n\n## Step 1: Create a Deployment Configuration\n\n*   **Create a YAML file**: Create a YAML file that defines the deployment configuration for your ML model. This file should include the ML model image, the number of replicas, and any other relevant settings.\n*   **Apply the configuration**: Apply the deployment configuration to your KIG cluster using the `kubectl apply` command.\n\n## Step 2: Build and Push the ML Model Image\n\n*   **Build the image**: Build the ML model image using a Dockerfile or a similar tool.\n*   **Push the image**: Push the ML model image to a container registry like Docker Hub or Google Container Registry.\n\n## Step 3: Create a KIG Configuration\n\n*   **Create a YAML file**: Create a YAML file that defines the KIG configuration for your ML model. This file should include the ML model image, the deployment configuration, and any other relevant settings.\n*   **Apply the configuration**: Apply the KIG configuration to your KIG cluster using the `kubectl apply` command.\n\n## Conclusion\n\nIn this lesson, we walked through the process of deploying machine learning models with Kubernetes Inference Gateway. We covered the steps involved in creating a deployment configuration, building and pushing the ML model image, and creating a KIG configuration.",
          task: "Deploy a machine learning model using Kubernetes Inference Gateway.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create deployment my-model --image=my-model-image",
              explanation: "This command creates a deployment named `my-model` with the specified image."
            },
            {
              text: "kubectl expose deployment my-model --type=LoadBalancer --port=80",
              explanation: "This command exposes the `my-model` deployment as a LoadBalancer service on port 80."
            }
          ]
        },
        {
          id: "kig-monitoring",
          title: "Monitoring and Logging with Kubernetes Inference Gateway",
          content: "# Monitoring and Logging with KIG\n\nMonitoring and logging are critical components of any distributed system, including Kubernetes Inference Gateway (KIG). In this lesson, we will explore the monitoring and logging features of KIG and how to use them to optimize your ML models.\n\n## Monitoring with KIG\n\n*   **Metrics**: KIG provides a set of metrics that can be used to monitor the performance of your ML models. These metrics include request latency, error rates, and throughput.\n*   **Alerting**: KIG provides an alerting system that can be used to notify you of issues with your ML models. You can configure alerts based on specific conditions, such as high error rates or slow request latency.\n\n## Logging with KIG\n\n*   **Logging**: KIG provides a logging system that can be used to track the performance of your ML models. You can configure logging to include specific fields, such as request IDs and response times.\n*   **Storage**: KIG provides a storage system for logs, which can be used to store and retrieve logs for analysis.\n\n## Conclusion\n\nIn this lesson, we explored the monitoring and logging features of Kubernetes Inference Gateway. We covered the metrics and alerting features, as well as the logging and storage features.",
          task: "Understand the monitoring and logging features of Kubernetes Inference Gateway.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl get metrics --namespace=kig-system",
              explanation: "This command retrieves a list of metrics for the KIG system."
            },
            {
              text: "kubectl logs -f my-model --namespace=kig-system",
              explanation: "This command retrieves the logs for the `my-model` deployment in the KIG system."
            }
          ]
        }
      ]
    },
    {
      courseId: "kig-advanced",
      lessons: [
        {
          id: "lesson-1",
          title: "Introduction to Multi-model Routing in K8s Inference Gateway",
          content: "# Multi-model Routing Overview\n\nIn this lesson, we will cover the basics of multi-model routing in K8s Inference Gateway. Multi-model routing allows you to route traffic to different models based on various criteria such as model name, version, or namespace.\n\n## Why Multi-model Routing?\n\nMulti-model routing is useful when you have multiple models with different characteristics and you want to route traffic to the most suitable model based on specific conditions.\n\n## Setting up Multi-model Routing\n\nTo set up multi-model routing, you need to create a routing configuration file that defines the routing rules. The routing configuration file is typically a YAML file that contains the routing rules in JSON format.\n\n## Example Routing Configuration\n\nHere is an example routing configuration file that defines two routing rules:\n\n```yml\napiVersion: serving.k8s.io/v1\nkind: Route\nmetadata:\n  name: my-route\nspec:\n  rules:\n  - apiVersion: serving.k8s.io/v1\n    kind: Model\n    name: model1\n    namespace: default\n  - apiVersion: serving.k8s.io/v1\n    kind: Model\n    name: model2\n    namespace: default\n```\n\n\n\n## Task\n\nCreate a routing configuration file that defines two routing rules for two different models.",
          task: "Create a routing configuration file that defines two routing rules for two different models.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create -f routing-config.yaml",
              explanation: "Create a routing configuration file named routing-config.yaml"
            },
            {
              text: "kubectl apply -f routing-config.yaml",
              explanation: "Apply the routing configuration file to the cluster"
            }
          ]
        },
        {
          id: "lesson-2",
          title: "Implementing Rate Limiting in K8s Inference Gateway",
          content: "# Rate Limiting Overview\n\nIn this lesson, we will cover the basics of rate limiting in K8s Inference Gateway. Rate limiting is a feature that allows you to limit the number of requests that can be made to a model within a certain time period.\n\n## Why Rate Limiting?\n\nRate limiting is useful when you want to prevent abuse or denial-of-service (DoS) attacks on your models.\n\n## Setting up Rate Limiting\n\nTo set up rate limiting, you need to create a rate limiting configuration file that defines the rate limiting rules. The rate limiting configuration file is typically a YAML file that contains the rate limiting rules in JSON format.\n\n## Example Rate Limiting Configuration\n\nHere is an example rate limiting configuration file that defines a rate limiting rule:\n\n```yml\napiVersion: serving.k8s.io/v1\nkind: RateLimit\nmetadata:\n  name: my-rate-limit\nspec:\n  rules:\n  - apiVersion: serving.k8s.io/v1\n    kind: Model\n    name: model1\n    namespace: default\n    rate: 100\n    period: 1m\n```\n\n\n\n## Task\n\nCreate a rate limiting configuration file that defines a rate limiting rule for a model.",
          task: "Create a rate limiting configuration file that defines a rate limiting rule for a model.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create -f rate-limit-config.yaml",
              explanation: "Create a rate limiting configuration file named rate-limit-config.yaml"
            },
            {
              text: "kubectl apply -f rate-limit-config.yaml",
              explanation: "Apply the rate limiting configuration file to the cluster"
            }
          ]
        },
        {
          id: "lesson-3",
          title: "Implementing Observability in K8s Inference Gateway",
          content: "# Observability Overview\n\nIn this lesson, we will cover the basics of observability in K8s Inference Gateway. Observability is a feature that allows you to monitor and troubleshoot your models in real-time.\n\n## Why Observability?\n\nObservability is useful when you want to monitor the performance and health of your models.\n\n## Setting up Observability\n\nTo set up observability, you need to create an observability configuration file that defines the observability rules. The observability configuration file is typically a YAML file that contains the observability rules in JSON format.\n\n## Example Observability Configuration\n\nHere is an example observability configuration file that defines an observability rule:\n\n```yml\napiVersion: serving.k8s.io/v1\nkind: Observability\nmetadata:\n  name: my-observability\nspec:\n  rules:\n  - apiVersion: serving.k8s.io/v1\n    kind: Model\n    name: model1\n    namespace: default\n    metrics:\n    - name: latency\n      type: gauge\n    - name: error_rate\n      type: counter\n```\n\n\n\n## Task\n\nCreate an observability configuration file that defines an observability rule for a model.",
          task: "Create an observability configuration file that defines an observability rule for a model.",
          demoType: "terminal",
          commands: [
            {
              text: "kubectl create -f observability-config.yaml",
              explanation: "Create an observability configuration file named observability-config.yaml"
            },
            {
              text: "kubectl apply -f observability-config.yaml",
              explanation: "Apply the observability configuration file to the cluster"
            }
          ]
        }
      ]
    }
];
