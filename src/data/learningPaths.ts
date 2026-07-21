export interface Course {
  id: string;
  title: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  lessons: number;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Project {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
}

export interface LearningPath {
  id: string;
  title: string;
  icon: string;
  skills: number;
  coursesCount: number;
  projectsCount?: number;
  description: string;
  color: string;
  courses: Course[];
  projects: Project[];
}

export const learningPaths: LearningPath[] = [
  {
    id: "linux",
    title: "Linux Administration",
    icon: "Terminal",
    color: "bg-orange-500",
    skills: 118,
    coursesCount: 7,
    projectsCount: 24,
    description: "Master Linux fundamentals, system administration, security, and performance optimization to become a proficient cloud and DevOps engineer.",
    courses: [
      {
        id: "linux-fundamentals",
        title: "Introduction to Linux",
        duration: "4 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 20
      },
      {
        id: "linux-system-administration",
        title: "Linux System Administration",
        duration: "12 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 30
      },
      {
        id: "linux-security-hardening",
        title: "Linux Security and Hardening",
        duration: "10 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 25
      },
      {
        id: "linux-networking-troubleshooting",
        title: "Linux Networking and Troubleshooting",
        duration: "10 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 25
      },
      {
        id: "linux-storage-management",
        title: "Managing Storage and File Systems",
        duration: "8 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 20
      },
      {
        id: "linux-performance-optimization",
        title: "Performance Tuning and Monitoring",
        duration: "12 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 30
      },
      {
        id: "linux-kernel-internals",
        title: "Linux Kernel Internals",
        duration: "15 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 35
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Deploy a LAMP Stack",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "shell-script-automation",
        title: "Backup Automation Script",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "user-management-system",
        title: "Automated User Onboarding",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      },
      {
        id: "log-rotation-configuration",
        title: "Custom Log Rotation Policy",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "firewall-configuration",
        title: "Securing Servers with Iptables",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "nfs-share-configuration",
        title: "Configure Network File System",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "dns-server-configuration",
        title: "Setup BIND DNS Server",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "mail-server-configuration",
        title: "Configure Postfix Mail Server",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "ssh-hardening-configuration",
        title: "Advanced SSH Hardening",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "process-monitoring",
        title: "Real-time Process Monitor",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "linux-audit-configuration",
        title: "System Auditing with Auditd",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "raid-configuration",
        title: "Software RAID Configuration",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "lvm-management-configuration",
        title: "LVM Partition Management",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "systemd-service-creation",
        title: "Creating Custom Systemd Services",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "kernel-module-development",
        title: "Simple Kernel Module Development",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "linux-performance-tuning",
        title: "Performance Tuning and Optimization",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "linux-security-audit",
        title: "Linux Security Audit and Compliance",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "linux-network-performance",
        title: "Linux Network Performance Optimization",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "linux-storage-performance",
        title: "Linux Storage Performance Optimization",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      }
    ]
  },
  {
    id: "devops",
    title: "DevOps",
    icon: "Infinity",
    skills: 360,
    coursesCount: 10,
    projectsCount: 30,
    description: "Master the automation of software development and operations, from architecting CI/CD pipelines to implementing observability across distributed systems.",
    color: "bg-brand-blue",
    courses: [
      {
        id: "devops-intro",
        title: "Introduction to DevOps",
        duration: "3 hours",
        level: "Beginner",
        lessons: 10
      },
      {
        id: "cicd-pipelines",
        title: "Building CI/CD Pipelines",
        duration: "10 hours",
        level: "Intermediate",
        lessons: 30
      },
      {
        id: "iac-terraform",
        title: "Infrastructure as Code with Terraform",
        duration: "12 hours",
        level: "Advanced",
        lessons: 25
      },
      {
        id: "ansible-config",
        title: "Configuration Management with Ansible",
        duration: "8 hours",
        level: "Intermediate",
        lessons: 20
      },
      {
        id: "jenkins-mastery",
        title: "Jenkins CI/CD Mastery",
        duration: "15 hours",
        level: "Advanced",
        lessons: 45
      },
      {
        id: "devops-k8s",
        title: "Kubernetes for DevOps Engineers",
        duration: "10 hours",
        level: "Advanced",
        lessons: 35
      },
      {
        id: "sre-fundamentals",
        title: "Site Reliability Engineering (SRE)",
        duration: "8 hours",
        level: "Intermediate",
        lessons: 25
      },
      {
        id: "devops-monitoring",
        title: "Full-stack Monitoring & Observability",
        duration: "7 hours",
        level: "Intermediate",
        lessons: 20
      },
      {
        id: "devsecops-pipeline",
        title: "DevSecOps: Integrating Security",
        duration: "9 hours",
        level: "Advanced",
        lessons: 30
      },
      {
        id: "gitops-argo-flux",
        title: "GitOps with ArgoCD & Flux",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Linux Server Setup & Security",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "shell-scripting-automation",
        title: "Shell Scripting Automation",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "jenkins-pipeline",
        title: "Automated Deployment Pipeline",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      },
      {
        id: "ansible-webserver",
        title: "Configuring Nginx with Ansible",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "docker-swarm-cluster",
        title: "Deploying a Docker Swarm Cluster",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "gitlab-ci-node",
        title: "GitLab CI for Node.js Apps",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "sonarqube-quality",
        title: "Code Quality with SonarQube",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "packer-images",
        title: "Golden Images with Packer",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "github-actions-cicd",
        title: "CI/CD Pipeline with GitHub Actions",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "vault-secrets",
        title: "Secret Management with Vault",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      },
      {
        id: "graylog-logs",
        title: "Log Management with Graylog",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "spinnaker-cd",
        title: "Continuous Delivery with Spinnaker",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "consul-discovery",
        title: "Service Discovery with Consul",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "newrelic-apm",
        title: "APM with New Relic",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "travis-ci-ruby",
        title: "Travis CI for Ruby Apps",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "chef-infra",
        title: "Infrastructure with Chef",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "puppet-config",
        title: "Config Management with Puppet",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "azure-devops-net",
        title: "Azure DevOps for .NET",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "splunk-analysis",
        title: "Data Analysis with Splunk",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      },
      {
        id: "datadog-monitoring",
        title: "Full-stack Monitoring with Datadog",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "bitbucket-pipelines",
        title: "Bitbucket Pipelines Setup",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "vagrant-local",
        title: "Local Dev with Vagrant",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "rancher-k8s",
        title: "K8s Management with Rancher",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "tekton-ci",
        title: "Cloud-native CI/CD with Tekton",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "pulumi-iac",
        title: "Modern IaC with Pulumi",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "grafana-dashboards",
        title: "Custom Grafana Dashboards",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "chaos-gremlin",
        title: "Chaos Engineering with Gremlin",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "sentry-errors",
        title: "Error Tracking with Sentry",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "circleci-python",
        title: "CircleCI for Python Apps",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "artifactory-repo",
        title: "Repository Management with Artifactory",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "nagios-monitor",
        title: "Infrastructure Monitoring with Nagios",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "terraform-k8s",
        title: "Kubernetes Provisioning with Terraform",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      }
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    icon: "Shield",
    skills: 229,
    coursesCount: 13,
    projectsCount: 30,
    description: "Cybersecurity involves understanding attacker tactics to defend systems effectively, covering network security, incident response, cloud security, and more.",
    color: "bg-rose-600",
    courses: [
      {
        id: "security-fundamentals",
        title: "Cybersecurity Fundamentals",
        duration: "5 hours",
        level: "Beginner",
        lessons: 15
      },
      {
        id: "network-security",
        title: "Network Security Essentials",
        duration: "9 hours",
        level: "Intermediate",
        lessons: 22
      },
      {
        id: "ethical-hacking",
        title: "Ethical Hacking Principles",
        duration: "15 hours",
        level: "Advanced",
        lessons: 40
      },
      {
        id: "incident-response",
        title: "Incident Response and Handling",
        duration: "10 hours",
        level: "Advanced",
        lessons: 25
      },
      {
        id: "cloud-security",
        title: "Cloud Security Foundations",
        duration: "8 hours",
        level: "Intermediate",
        lessons: 20
      },
      {
        id: "web-security",
        title: "Web Application Security",
        duration: "12 hours",
        level: "Intermediate",
        lessons: 35
      },
      {
        id: "digital-forensics",
        title: "Digital Forensics and Investigation",
        duration: "15 hours",
        level: "Advanced",
        lessons: 45
      },
      {
        id: "malware-analysis",
        title: "Malware Analysis and Reverse Engineering",
        duration: "18 hours",
        level: "Advanced",
        lessons: 50
      },
      {
        id: "identity-access-management",
        title: "Identity and Access Management",
        duration: "8 hours",
        level: "Intermediate",
        lessons: 24
      },
      {
        id: "governance-risk-compliance",
        title: "Governance, Risk, and Compliance",
        duration: "10 hours",
        level: "Intermediate",
        lessons: 30
      },
      {
        id: "network-penetration-testing",
        title: "Network Penetration Testing",
        duration: "20 hours",
        level: "Advanced",
        lessons: 55
      },
      {
        id: "security-operations",
        title: "Security Operations Center Fundamentals",
        duration: "12 hours",
        level: "Intermediate",
        lessons: 32
      },
      {
        id: "devsecops",
        title: "DevSecOps: Security Automation",
        duration: "10 hours",
        level: "Advanced",
        lessons: 28
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Linux Server Setup and Configuration",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "firewall-configuration",
        title: "Enterprise Firewall Configuration",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "intrusion-detection",
        title: "Intrusion Detection with Snort",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "ssl-tls-implementation",
        title: "Implementing SSL/TLS",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "honeypot-deployment",
        title: "Deploying a Cowrie Honeypot",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "penetration-testing",
        title: "Penetration Testing with Metasploit",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "web-application-firewall",
        title: "Web Application Firewall Configuration",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "multi-factor-auth",
        title: "Implementing Multi-Factor Authentication",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "siem-setup",
        title: "SIEM Setup with ELK Stack",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "malware-analysis-sandbox",
        title: "Malware Analysis in a Sandbox Environment",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "ipsec-vpn",
        title: "IPsec VPN for Remote Access",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "data-encryption-at-rest",
        title: "Data Encryption at Rest",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "pki-setup",
        title: "PKI Setup with OpenSSL",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "social-engineering-simulation",
        title: "Social Engineering Simulation",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "edr-configuration-monitoring",
        title: "EDR Configuration and Monitoring",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      },
      {
        id: "zero-trust-architecture",
        title: "Zero Trust Architecture Design",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "password-management",
        title: "Enterprise Password Management",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "wireless-security-audit",
        title: "Wireless Security Auditing",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "cloud-security-audit",
        title: "Cloud Security Auditing with Prowler",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "secure-boot-implementation",
        title: "Implementing Secure Boot and TPM",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "bug-bounty-program",
        title: "Setting up a Bug Bounty Program",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      },
      {
        id: "forensic-analysis-disk-image",
        title: "Forensic Analysis of a Disk Image",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      },
      {
        id: "data-loss-prevention",
        title: "Data Loss Prevention Setup",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "oauth2-oidc-implementation",
        title: "Implementing OAuth2 and OIDC",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "vulnerability-management-program",
        title: "Vulnerability Management Program",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "api-security-testing",
        title: "API Security Testing",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "network-access-control",
        title: "Network Access Control Configuration",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "secure-sdlc-practices",
        title: "Secure SDLC Practices",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "threat-intelligence-platform",
        title: "Threat Intelligence Platform",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "incident-response-simulation",
        title: "Incident Response Simulation",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      }
    ]
  },
  {
    id: "kali-linux",
    title: "Kali Linux",
    icon: "Skull",
    skills: 22,
    coursesCount: 2,
    projectsCount: 15,
    description: "Master Kali Linux and perform real penetration tests using its 600+ pre-installed security tools.",
    color: "bg-brand-blue",
    courses: [
      {
        id: "kali-linux-fundamentals",
        title: "Kali Linux Fundamentals",
        duration: "4 hours",
        level: "Beginner",
        lessons: 12
      },
      {
        id: "advanced-penetration-testing",
        title: "Advanced Penetration Testing Techniques",
        duration: "20 hours",
        level: "Advanced",
        lessons: 50
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Auditing Wireless Networks",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "network-reconnaissance",
        title: "Network Reconnaissance with Nmap",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "web-application-testing",
        title: "Web Application Testing with Burp Suite",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "password-cracking",
        title: "Password Cracking with John the Ripper",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "social-engineering-toolkit",
        title: "Social Engineering Toolkit",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "metasploit-framework-mastery",
        title: "Metasploit Framework Mastery",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "network-traffic-analysis",
        title: "Network Traffic Analysis",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "sql-injection-attacks",
        title: "SQL Injection Attacks with Sqlmap",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "web-scanning",
        title: "Web Scanning with Nikto",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "password-recovery",
        title: "Password Recovery with Hashcat",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      },
      {
        id: "privilege-escalation-techniques",
        title: "Privilege Escalation Techniques",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "vulnerability-scanning",
        title: "Vulnerability Scanning",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "forensic-investigation",
        title: "Forensic Investigation",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      },
      {
        id: "web-exploitation",
        title: "Web Exploitation in DVWA",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "kali-linux-security-hardening",
        title: "Kali Linux Security Hardening",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      }
    ]
  },
  {
    id: "database",
    title: "Database Administration",
    icon: "Database",
    skills: 126,
    coursesCount: 5,
    projectsCount: 20,
    description: "Master relational databases with SQL and PostgreSQL, explore NoSQL solutions, and learn database design, optimization, and management.",
    color: "bg-brand-blue",
    courses: [
      {
        id: "sql-fundamentals",
        title: "SQL Fundamentals",
        duration: "6 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 20
      },
      {
        id: "nosql-databases",
        title: "NoSQL Databases with MongoDB",
        duration: "8 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 18
      },
      {
        id: "database-design",
        title: "Advanced Database Design",
        duration: "10 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 25
      },
      {
        id: "postgresql-administration",
        title: "PostgreSQL Administration",
        duration: "12 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 30
      },
      {
        id: "redis-caching",
        title: "Redis for High-Performance Caching",
        duration: "6 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 15
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "E-commerce Schema Design",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "mongodb-blog-platform",
        title: "MongoDB Blog Platform",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "zero-downtime-migration",
        title: "Zero-Downtime Migration",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "database-sharding",
        title: "Database Sharding",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "query-optimization",
        title: "Advanced Query Optimization",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "automated-backup-recovery",
        title: "Automated Backup & Recovery",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "social-graph",
        title: "Social Graph with Neo4j",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "time-series",
        title: "Time-series with InfluxDB",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "distributed-sql",
        title: "Distributed SQL Mastery",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "elasticsearch-search",
        title: "Search with Elasticsearch",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "clickhouse-analytics",
        title: "Analytics with ClickHouse",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      },
      {
        id: "key-value-store",
        title: "Key-Value Store with Redis",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      },
      {
        id: "geospatial",
        title: "Geospatial with PostGIS",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "cdc-debezium",
        title: "CDC with Debezium",
        difficulty: "Advanced",
        estimatedTime: "9 hours"
      },
      {
        id: "vector-db",
        title: "Vector DB for AI",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "multi-model",
        title: "Multi-model with ArangoDB",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "real-time-analytics",
        title: "Real-time Analytics with Druid",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "database-monitoring",
        title: "Database Monitoring with PMM",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "postgresql-hardening",
        title: "PostgreSQL Hardening",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "serverless-database",
        title: "Serverless with PlanetScale",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      }
    ]
  },
  {
    id: "data-science",
    title: "Data Science",
    icon: "BarChart",
    skills: 192,
    coursesCount: 7,
    projectsCount: 91,
    description: "Learn to extract insights from data with Python, Pandas, and statistical thinking. Build predictive models and communicate findings through data visualization.",
    color: "bg-purple-600",
    courses: [
      {
        id: "data-analysis",
        title: "Data Analysis with Python",
        duration: "12 hours",
        level: "Beginner",
        lessons: 35
      },
      {
        id: "statistics",
        title: "Statistics for Data Science",
        duration: "10 hours",
        level: "Intermediate",
        lessons: 25
      },
      {
        id: "ml-intro",
        title: "Introduction to Machine Learning",
        duration: "15 hours",
        level: "Advanced",
        lessons: 40
      },
      {
        id: "data-viz",
        title: "Data Visualization with Tableau",
        duration: "8 hours",
        level: "Intermediate",
        lessons: 20
      },
      {
        id: "big-data-spark",
        title: "Big Data with Apache Spark",
        duration: "18 hours",
        level: "Advanced",
        lessons: 45
      },
      {
        id: "deep-learning-pro",
        title: "Deep Learning & Neural Networks",
        duration: "20 hours",
        level: "Advanced",
        lessons: 50
      },
      {
        id: "nlp-mastery",
        title: "Natural Language Processing",
        duration: "15 hours",
        level: "Advanced",
        lessons: 40
      }
    ],
    projects: [
      {
        id: "titanic-survivor-prediction",
        title: "Titanic Survivor Prediction",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "stock-market-trend-analysis",
        title: "Stock Market Trend Analysis",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "customer-segmentation-analysis",
        title: "Customer Segmentation Analysis",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "twitter-sentiment-analysis",
        title: "Twitter Sentiment Analysis",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      },
      {
        id: "real-estate-price-prediction",
        title: "Real Estate Price Prediction",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "credit-card-fraud-detection",
        title: "Credit Card Fraud Detection",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "image-classification-with-cnn",
        title: "Image Classification with CNNs",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      },
      {
        id: "product-recommendation-engine",
        title: "Product Recommendation Engine",
        difficulty: "Intermediate",
        estimatedTime: "10 hours"
      },
      {
        id: "movie-genre-classifier",
        title: "Movie Genre Classifier",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "air-quality-forecasting",
        title: "Air Quality Forecasting",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "email-spam-detection",
        title: "Email Spam Detection",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      },
      {
        id: "credit-scoring-model",
        title: "Credit Scoring Model",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      },
      {
        id: "fake-news-detector",
        title: "Fake News Detector",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "customer-churn-prediction",
        title: "Customer Churn Prediction",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "diabetes-prediction-model",
        title: "Diabetes Prediction Model",
        difficulty: "Beginner",
        estimatedTime: "4 hours"
      },
      {
        id: "object-detection-with-yolo",
        title: "Object Detection with YOLO",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "music-recommendation-system",
        title: "Music Recommendation System",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      },
      {
        id: "traffic-sign-recognition",
        title: "Traffic Sign Recognition",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "loan-approval-prediction",
        title: "Loan Approval Prediction",
        difficulty: "Beginner",
        estimatedTime: "4 hours"
      },
      {
        id: "face-mask-detection",
        title: "Face Mask Detection",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "wine-quality-analysis",
        title: "Wine Quality Analysis",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      },
      {
        id: "handwritten-digit-recognition",
        title: "Handwritten Digit Recognition",
        difficulty: "Beginner",
        estimatedTime: "4 hours"
      },
      {
        id: "customer-lifetime-value",
        title: "Customer Lifetime Value",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "dog-breed-classifier",
        title: "Dog Breed Classifier",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "retail-sales-forecasting",
        title: "Retail Sales Forecasting",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "nlp-based-chatbot",
        title: "NLP-based Chatbot",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      },
      {
        id: "credit-card-user-segmentation",
        title: "Credit Card User Segmentation",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "it-anomaly-detection",
        title: "IT Anomaly Detection",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "daily-weather-prediction",
        title: "Daily Weather Prediction",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "movie-recommendations-als",
        title: "Movie Recommendations (ALS)",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "heart-disease-prediction",
        title: "Heart Disease Prediction",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "nlp-resume-parser",
        title: "NLP Resume Parser",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "taxi-fare-prediction",
        title: "Taxi Fare Prediction",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "machine-language-translation",
        title: "Machine Language Translation",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      },
      {
        id: "airline-passenger-forecast",
        title: "Airline Passenger Forecast",
        difficulty: "Beginner",
        estimatedTime: "4 hours"
      },
      {
        id: "breast-cancer-classifier",
        title: "Breast Cancer Classifier",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      },
      {
        id: "toxic-comment-classifier",
        title: "Toxic Comment Classifier",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "energy-consumption-prediction",
        title: "Energy Consumption Prediction",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "bird-species-classifier",
        title: "Bird Species Classifier",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      }
    ]
  },
  {
    id: "docker",
    title: "Docker",
    icon: "Box",
    skills: 32,
    coursesCount: 3,
    projectsCount: 10,
    description: "Master containerization with Docker, learning to package applications, compose multi-service environments, and adopt container-first thinking.",
    color: "bg-sky-500",
    courses: [
      {
        id: "docker-fundamentals",
        title: "Docker Fundamentals",
        duration: "4 hours",
        level: "Beginner",
        lessons: 12
      },
      {
        id: "docker-compose",
        title: "Multi-Container Apps with Docker Compose",
        duration: "6 hours",
        level: "Intermediate",
        lessons: 15
      },
      {
        id: "docker-security",
        title: "Securing Docker Containers",
        duration: "8 hours",
        level: "Advanced",
        lessons: 20
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Dockerizing a Linux Server",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "private-docker-registry",
        title: "Private Docker Registry Setup",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "load-balancing-with-swarm",
        title: "Load Balancing with Docker Swarm",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "multi-stage-build-optimization",
        title: "Multi-Stage Build Optimization with Docker",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "persistent-storage",
        title: "Persistent Storage with Docker",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "custom-bridge-networking",
        title: "Custom Bridge Networking with Docker",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "docker-cicd-pipelines",
        title: "Docker CI/CD Pipelines",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "container-monitoring",
        title: "Container Monitoring with Docker",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "image-security-hardening",
        title: "Image Security Hardening with Docker",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "dockerizing-legacy-apps",
        title: "Dockerizing Legacy Applications",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      }
    ]
  },
  {
    id: "kubernetes",
    title: "Kubernetes Fundamentals and Advanced Topics",
    icon: "Ship",
    color: "bg-brand-blue",
    skills: 27,
    coursesCount: 2,
    projectsCount: 30,
    description: "Kubernetes is an open-source container orchestration system for automating deployment, scaling, and management of containerized applications.",
    courses: [
      {
        id: "k8s-intro",
        title: "Kubernetes Essentials",
        duration: "8 hours",
        level: "Intermediate",
        lessons: 100
      },
      {
        id: "k8s-ops",
        title: "Kubernetes in Production",
        duration: "12 hours",
        level: "Advanced",
        lessons: 100
      }
    ],
    projects: [
      {
        id: "cka-linux-server-setup",
        title: "Setting up a Highly Available Kubernetes Cluster",
        difficulty: "Intermediate",
        estimatedTime: "90 minutes"
      },
      {
        id: "multi-tier-app",
        title: "Deploying a Multi-tier Application on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "nginx-ingress-controllers",
        title: "Implementing NGINX Ingress Controllers on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "horizontal-pod-autoscaling",
        title: "Implementing Horizontal Pod Autoscaling on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "prometheus-grafana-monitoring",
        title: "Implementing Prometheus and Grafana Monitoring on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "manage-secrets-with-external-secrets",
        title: "Managing Secrets with External Secrets on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      },
      {
        id: "statefulset-mongo",
        title: "Deploying a StatefulSet MongoDB on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "network-policies-for-microservices",
        title: "Implementing Network Policies for Microservices on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "rbac-isolation",
        title: "Configuring RBAC for Isolation on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "ci-cd-pipeline-with-argocd",
        title: "Implementing a CI/CD Pipeline with ArgoCD on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      },
      {
        id: "canary-deployments-with-istio",
        title: "Implementing Canary Deployments with Istio on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "persistent-storage-with-csi",
        title: "Implementing Persistent Storage with CSI on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "helm-redis",
        title: "Deploying a Helm Chart for Redis on Kubernetes",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "pod-disruption-budgets",
        title: "Implementing Pod Disruption Budgets on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "elk-logging",
        title: "Implementing Logging with ELK Stack on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "node-affinity-taints",
        title: "Configuring Node Affinity and Taints on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "blue-green-deployments",
        title: "Implementing Blue-Green Deployments on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "private-container-registry",
        title: "Implementing a Private Container Registry on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "serverless-app-with-knative",
        title: "Implementing a Serverless App with Knative on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      },
      {
        id: "service-mesh-with-linkerd",
        title: "Implementing a Service Mesh with Linkerd on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "resource-quotas",
        title: "Configuring Resource Quotas on Kubernetes",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "automated-backups-with-velero",
        title: "Implementing Automated Backups with Velero on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "distributed-cockroachdb",
        title: "Deploying Distributed CockroachDB on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "gitops-with-flux",
        title: "Implementing GitOps with Flux on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "custom-resource-definitions",
        title: "Configuring Custom Resource Definitions on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "model-serving-with-kserve",
        title: "Implementing Model Serving with KServe on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      },
      {
        id: "self-hosted-llms-with-ollama",
        title: "Implementing Self-hosted LLMs with Ollama on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "llm-traffic-routing-with-inference-gateway",
        title: "Implementing LLM Traffic Routing with Inference Gateway on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "platform-engineering-with-crossplane",
        title: "Implementing Platform Engineering with Crossplane on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "advanced-networking-with-cilium",
        title: "Implementing Advanced Networking with Cilium on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      }
    ]
  },
  {
    id: "python",
    title: "Python",
    icon: "Code",
    skills: 60,
    coursesCount: 4,
    projectsCount: 92,
    description: "Master Python, from core syntax and data structures to web development with Flask and Django, automation, and scripting.",
    color: "bg-yellow-500",
    courses: [
      {
        id: "python-fundamentals",
        title: "Python Fundamentals",
        duration: "10h",
        level: "Beginner",
        lessons: 100
      },
      {
        id: "python-advanced-concepts",
        title: "Advanced Python Concepts",
        duration: "12h",
        level: "Advanced",
        lessons: 100
      },
      {
        id: "python-web-development",
        title: "Web Development with Flask",
        duration: "8h",
        level: "Intermediate",
        lessons: 100
      },
      {
        id: "python-django-development",
        title: "Enterprise Web Development with Django",
        duration: "15h",
        level: "Advanced",
        lessons: 100
      }
    ],
    projects: [
      {
        id: "web-scraper",
        title: "Real-time Web Scraper",
        difficulty: "Intermediate",
        estimatedTime: "3h"
      },
      {
        id: "discord-automation-bot",
        title: "Discord Automation Bot",
        difficulty: "Intermediate",
        estimatedTime: "5h"
      },
      {
        id: "django-ecommerce",
        title: "E-commerce with Django",
        difficulty: "Advanced",
        estimatedTime: "15h"
      },
      {
        id: "flask-rest-api",
        title: "REST API with Flask",
        difficulty: "Intermediate",
        estimatedTime: "4h"
      },
      {
        id: "data-visualization",
        title: "Interactive Data Dashboard",
        difficulty: "Intermediate",
        estimatedTime: "6h"
      },
      {
        id: "pygame-game",
        title: "2D Game with Pygame",
        difficulty: "Intermediate",
        estimatedTime: "8h"
      },
      {
        id: "machine-learning-model",
        title: "Simple Linear Regression Model",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "desktop-gui-app",
        title: "Desktop App with Tkinter",
        difficulty: "Beginner",
        estimatedTime: "4h"
      },
      {
        id: "network-scanner",
        title: "Custom Network Scanner",
        difficulty: "Advanced",
        estimatedTime: "7h"
      },
      {
        id: "crypto-price-tracker",
        title: "Crypto Price Tracker",
        difficulty: "Intermediate",
        estimatedTime: "5h"
      },
      {
        id: "log-analytics-tool",
        title: "Cloud Log Analytics Tool",
        difficulty: "Intermediate",
        estimatedTime: "6h"
      },
      {
        id: "asyncio-performance",
        title: "AsyncIO Performance Optimization",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "metaclass-engineering",
        title: "Metaclass Engineering",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "custom-decorators",
        title: "Custom Decorators",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "pytest-suite-design",
        title: "Pytest Suite Design",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "dockerizing-flask",
        title: "Dockerizing Flask Applications",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "redis-caching",
        title: "Redis Caching",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "postgres-integration",
        title: "Postgres Integration",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "jwt-authentication",
        title: "JWT Authentication",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "pandas-eda",
        title: "Pandas EDA",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "numpy-matrix-ops",
        title: "Numpy Matrix Operations",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "boto3-cloud-scripts",
        title: "Boto3 Cloud Scripts",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "fabric-ssh-automation",
        title: "Fabric SSH Automation",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "jinja2-templating",
        title: "Jinja2 Templating",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "pydantic-validation",
        title: "Pydantic Validation",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "fastapi-webhooks",
        title: "FastAPI Webhooks",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-1",
        title: "Advanced Python Lab 1: AsyncIO Performance",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-2",
        title: "Advanced Python Lab 2: Metaclass Engineering",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-3",
        title: "Advanced Python Lab 3: Custom Decorators",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-4",
        title: "Advanced Python Lab 4: Pytest Suite Design",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-5",
        title: "Advanced Python Lab 5: Dockerizing Flask",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-6",
        title: "Advanced Python Lab 6: Redis Caching",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-7",
        title: "Advanced Python Lab 7: Postgres Integration",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-8",
        title: "Advanced Python Lab 8: JWT Authentication",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-9",
        title: "Advanced Python Lab 9: Pandas EDA",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-10",
        title: "Advanced Python Lab 10: Numpy Matrix Operations",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-11",
        title: "Advanced Python Lab 11: Boto3 Cloud Scripts",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-12",
        title: "Advanced Python Lab 12: Fabric SSH Automation",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-13",
        title: "Advanced Python Lab 13: Jinja2 Templating",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-14",
        title: "Advanced Python Lab 14: Pydantic Validation",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-15",
        title: "Advanced Python Lab 15: FastAPI Webhooks",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-16",
        title: "Advanced Python Lab 16: AsyncIO Performance",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-17",
        title: "Advanced Python Lab 17: Metaclass Engineering",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-18",
        title: "Advanced Python Lab 18: Custom Decorators",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-19",
        title: "Advanced Python Lab 19: Pytest Suite Design",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-20",
        title: "Advanced Python Lab 20: Dockerizing Flask",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-21",
        title: "Advanced Python Lab 21: Redis Caching",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-22",
        title: "Advanced Python Lab 22: Postgres Integration",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-23",
        title: "Advanced Python Lab 23: JWT Authentication",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-24",
        title: "Advanced Python Lab 24: Pandas EDA",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-25",
        title: "Advanced Python Lab 25: Numpy Matrix Operations",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-26",
        title: "Advanced Python Lab 26: Boto3 Cloud Scripts",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-27",
        title: "Advanced Python Lab 27: Fabric SSH Automation",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-28",
        title: "Advanced Python Lab 28: Jinja2 Templating",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-29",
        title: "Advanced Python Lab 29: Pydantic Validation",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-30",
        title: "Advanced Python Lab 30: FastAPI Webhooks",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-31",
        title: "Advanced Python Lab 31: AsyncIO Performance",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-32",
        title: "Advanced Python Lab 32: Metaclass Engineering",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-33",
        title: "Advanced Python Lab 33: Custom Decorators",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-34",
        title: "Advanced Python Lab 34: Pytest Suite Design",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-35",
        title: "Advanced Python Lab 35: Dockerizing Flask",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-36",
        title: "Advanced Python Lab 36: Redis Caching",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-37",
        title: "Advanced Python Lab 37: Postgres Integration",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-38",
        title: "Advanced Python Lab 38: JWT Authentication",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-39",
        title: "Advanced Python Lab 39: Pandas EDA",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-40",
        title: "Advanced Python Lab 40: Numpy Matrix Operations",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-41",
        title: "Advanced Python Lab 41: Boto3 Cloud Scripts",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-42",
        title: "Advanced Python Lab 42: Fabric SSH Automation",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-43",
        title: "Advanced Python Lab 43: Jinja2 Templating",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-44",
        title: "Advanced Python Lab 44: Pydantic Validation",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-45",
        title: "Advanced Python Lab 45: FastAPI Webhooks",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-46",
        title: "Advanced Python Lab 46: AsyncIO Performance",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-47",
        title: "Advanced Python Lab 47: Metaclass Engineering",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-48",
        title: "Advanced Python Lab 48: Custom Decorators",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-49",
        title: "Advanced Python Lab 49: Pytest Suite Design",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-50",
        title: "Advanced Python Lab 50: Dockerizing Flask",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-51",
        title: "Advanced Python Lab 51: Redis Caching",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-52",
        title: "Advanced Python Lab 52: Postgres Integration",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-53",
        title: "Advanced Python Lab 53: JWT Authentication",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-54",
        title: "Advanced Python Lab 54: Pandas EDA",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-55",
        title: "Advanced Python Lab 55: Numpy Matrix Operations",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-56",
        title: "Advanced Python Lab 56: Boto3 Cloud Scripts",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-57",
        title: "Advanced Python Lab 57: Fabric SSH Automation",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-58",
        title: "Advanced Python Lab 58: Jinja2 Templating",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-59",
        title: "Advanced Python Lab 59: Pydantic Validation",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-60",
        title: "Advanced Python Lab 60: FastAPI Webhooks",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-61",
        title: "Advanced Python Lab 61: AsyncIO Performance",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-62",
        title: "Advanced Python Lab 62: Metaclass Engineering",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-63",
        title: "Advanced Python Lab 63: Custom Decorators",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-64",
        title: "Advanced Python Lab 64: Pytest Suite Design",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-65",
        title: "Advanced Python Lab 65: Dockerizing Flask",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-66",
        title: "Advanced Python Lab 66: Redis Caching",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-67",
        title: "Advanced Python Lab 67: Postgres Integration",
        difficulty: "Advanced",
        estimatedTime: "10h"
      },
      {
        id: "python-lab-68",
        title: "Advanced Python Lab 68: JWT Authentication",
        difficulty: "Advanced",
        estimatedTime: "10h"
      }
    ]
  },
  {
    id: "git",
    title: "Git",
    icon: "GitBranch",
    skills: 200,
    coursesCount: 6,
    projectsCount: 150,
    description: "Master Git to track changes, collaborate, and resolve conflicts. Learn branching strategies, repository hygiene, and automation techniques.",
    color: "bg-orange-600",
    courses: [
      {
        id: "git-fundamentals",
        title: "Git Fundamentals",
        duration: "4 hours",
        level: "Beginner",
        lessons: 30
      },
      {
        id: "git-branching",
        title: "Branching, Merging & Rebasing",
        duration: "6 hours",
        level: "Intermediate",
        lessons: 38
      },
      {
        id: "git-collaboration",
        title: "Collaboration & Pull Request Workflows",
        duration: "5 hours",
        level: "Intermediate",
        lessons: 34
      },
      {
        id: "git-history",
        title: "Rewriting History & Repository Hygiene",
        duration: "5 hours",
        level: "Advanced",
        lessons: 32
      },
      {
        id: "git-automation",
        title: "Hooks, Aliases & Automation",
        duration: "4 hours",
        level: "Intermediate",
        lessons: 26
      },
      {
        id: "git-internals",
        title: "Git Internals & Plumbing",
        duration: "6 hours",
        level: "Advanced",
        lessons: 40
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install Git and Configure Your Identity",
        difficulty: "Beginner",
        estimatedTime: "15 minutes"
      },
      {
        id: "initialize-repo",
        title: "Initialize a Repository with git init",
        difficulty: "Beginner",
        estimatedTime: "15 minutes"
      },
      {
        id: "stage-files",
        title: "Stage Files with git add and Inspect the Index",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "create-commit",
        title: "Create Your First Commit",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "commit-message",
        title: "Write a Meaningful Commit Message",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "inspect-history",
        title: "Inspect History with git log",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "view-pretty-log",
        title: "View a Pretty One-line Log Graph",
        difficulty: "Beginner",
        estimatedTime: "15 minutes"
      },
      {
        id: "understand-states",
        title: "Understand the Three States: Working Tree, Index, HEAD",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "discard-changes",
        title: "Discard Working Tree Changes with git restore",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "unstage-file",
        title: "Unstage a File with git restore --staged",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "view-changes",
        title: "View Changes with git diff and git diff --staged",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "rename-delete-files",
        title: "Rename and Delete Files with git mv / git rm",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "ignore-files",
        title: "Ignore Files with .gitignore",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "global-gitignore",
        title: "Use a Global .gitignore for Editor Cruft",
        difficulty: "Beginner",
        estimatedTime: "15 minutes"
      },
      {
        id: "clone-repo",
        title: "Clone a Remote Repository",
        difficulty: "Beginner",
        estimatedTime: "15 minutes"
      },
      {
        id: "inspect-remote",
        title: "Inspect a Remote with git remote -v",
        difficulty: "Beginner",
        estimatedTime: "15 minutes"
      },
      {
        id: "fetch-vs-pull",
        title: "Fetch vs Pull — Understand the Difference",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "push-branch",
        title: "Push a Branch to a Remote",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "amend-commit",
        title: "Amend the Last Commit Message",
        difficulty: "Beginner",
        estimatedTime: "15 minutes"
      },
      {
        id: "tag-release",
        title: "Tag a Release with an Annotated Tag",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "push-tags",
        title: "Push Tags to a Remote",
        difficulty: "Beginner",
        estimatedTime: "15 minutes"
      },
      {
        id: "stash-work",
        title: "Stash Work in Progress with git stash",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "list-apply-stashes",
        title: "List, Apply and Drop Stashes",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "configure-git",
        title: "Configure git config (alias, editor, pager)",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "shortlog",
        title: "Use git shortlog to Summarise Contributions",
        difficulty: "Beginner",
        estimatedTime: "15 minutes"
      },
      {
        id: "create-branch",
        title: "Create and Switch Branches with git switch",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "understand-branches",
        title: "Understand How Branches Are Pointers to Commits",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "merge-branch",
        title: "Merge a Feature Branch with a Fast-forward Merge",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "resolve-conflict",
        title: "Resolve a Text Merge Conflict Manually",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "rebase-branch",
        title: "Rebase a Feature Branch onto Main",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "squash-commits",
        title: "Squash Commits with git rebase -i",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "cherry-pick",
        title: "Use git cherry-pick to Apply a Specific Commit",
        difficulty: "Intermediate",
        estimatedTime: "45 minutes"
      },
      {
        id: "gitflow",
        title: "Implement GitFlow — feature, release, hotfix Branches",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "trunk-based-dev",
        title: "Implement Trunk-based Development with Short-lived Branches",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "fork-repo",
        title: "Fork a Repository and Clone Your Fork",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "add-upstream-remote",
        title: "Add the Upstream Remote and Sync Your Fork",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "open-pull-request",
        title: "Open a Pull Request on GitHub",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "request-code-review",
        title: "Request and Address a Code Review",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      }
    ]
  },
  {
    id: "web-dev",
    title: "Web Development",
    icon: "Globe",
    color: "bg-pink-600",
    skills: 99,
    coursesCount: 5,
    projectsCount: 10,
    description: "Build web applications from scratch, covering HTML, CSS, JavaScript, responsive design, and modern frameworks.",
    courses: [
      {
        id: "html-css-fundamentals",
        title: "HTML and CSS Fundamentals",
        duration: "15 hours",
        level: "Beginner",
        lessons: 100
      },
      {
        id: "javascript-basics",
        title: "JavaScript Basics",
        duration: "20 hours",
        level: "Beginner",
        lessons: 100
      },
      {
        id: "responsive-web-design",
        title: "Responsive Web Design",
        duration: "10 hours",
        level: "Intermediate",
        lessons: 100
      },
      {
        id: "frontend-frameworks-intro",
        title: "Introduction to Frontend Frameworks",
        duration: "12 hours",
        level: "Intermediate",
        lessons: 100
      },
      {
        id: "full-stack-development",
        title: "Full Stack Development",
        duration: "25 hours",
        level: "Advanced",
        lessons: 150
      }
    ],
    projects: [
      {
        id: "personal-portfolio-website",
        title: "Personal Portfolio Website",
        difficulty: "Beginner",
        estimatedTime: "6 hours"
      },
      {
        id: "saas-landing-page",
        title: "SaaS Landing Page",
        difficulty: "Intermediate",
        estimatedTime: "10 hours"
      },
      {
        id: "real-time-weather-dashboard",
        title: "Real-time Weather Dashboard",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "collaborative-task-manager",
        title: "Collaborative Task Manager",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "full-stack-blog-platform",
        title: "Full-stack Blog Platform",
        difficulty: "Advanced",
        estimatedTime: "20 hours"
      },
      {
        id: "recipe-search-and-save-app",
        title: "Recipe Search and Save App",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      },
      {
        id: "real-time-chat-application",
        title: "Real-time Chat Application",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      },
      {
        id: "interactive-quiz-platform",
        title: "Interactive Quiz Platform",
        difficulty: "Beginner",
        estimatedTime: "4 hours"
      },
      {
        id: "movie-database-browser",
        title: "Movie Database Browser",
        difficulty: "Intermediate",
        estimatedTime: "7 hours"
      },
      {
        id: "personal-fitness-tracker",
        title: "Personal Fitness Tracker",
        difficulty: "Advanced",
        estimatedTime: "18 hours"
      }
    ]
  },
  {
    id: "golang",
    title: "Golang",
    icon: "Zap",
    color: "bg-cyan-500",
    skills: 45,
    coursesCount: 3,
    projectsCount: 3,
    description: "Master Go's concurrency model and build scalable services for cloud infrastructure, microservices, and high-performance backends.",
    courses: [
      {
        id: "go-intro",
        title: "Introduction to Go",
        duration: "12 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 35
      },
      {
        id: "go-concurrency",
        title: "Concurrency in Go",
        duration: "10 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 25
      },
      {
        id: "go-microservices",
        title: "Building Microservices with Go",
        duration: "18 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 45
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Setting Up a Linux Server",
        difficulty: "Beginner",
        estimatedTime: "4 hours"
      },
      {
        id: "high-performance-rest-api",
        title: "Building a High-Performance REST API",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      },
      {
        id: "concurrent-web-crawler",
        title: "Developing a Concurrent Web Crawler",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      }
    ]
  },
  {
    id: "java",
    title: "Java Development",
    icon: "Coffee",
    color: "bg-red-600",
    skills: 156,
    coursesCount: 4,
    projectsCount: 3,
    description: "Master Java development with a focus on object-oriented design, REST APIs, concurrency, and persistence layers.",
    courses: [
      {
        id: "java-fundamentals",
        title: "Java Fundamentals",
        duration: "16 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 45
      },
      {
        id: "spring-boot-microservices",
        title: "Building Microservices with Spring Boot",
        duration: "24 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 55
      },
      {
        id: "java-concurrency",
        title: "Advanced Java Concurrency",
        duration: "14 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 30
      },
      {
        id: "hibernate-persistence",
        title: "Data Persistence with Hibernate",
        duration: "12 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 25
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Secure Banking System",
        difficulty: "Advanced",
        estimatedTime: "18 hours"
      },
      {
        id: "inventory-management-system",
        title: "Inventory Management System",
        difficulty: "Intermediate",
        estimatedTime: "10 hours"
      },
      {
        id: "multi-threaded-chat-server",
        title: "Multi-threaded Chat Server",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      }
    ]
  },
  {
    id: "cpp",
    title: "C++ Programming",
    icon: "Cpu",
    color: "bg-blue-700",
    skills: 112,
    coursesCount: 4,
    projectsCount: 3,
    description: "Master C++ for high-performance coding, leveraging memory management, object-oriented programming, and the STL.",
    courses: [
      {
        id: "cpp-fundamentals",
        title: "C++ Fundamentals",
        duration: "20 hours",
        level: "Beginner",
        lessons: 50
      },
      {
        id: "cpp-graphics-programming",
        title: "Graphics Programming with C++",
        duration: "30 hours",
        level: "Advanced",
        lessons: 70
      },
      {
        id: "cpp-standard-template-library",
        title: "C++ Standard Template Library",
        duration: "18 hours",
        level: "Intermediate",
        lessons: 40
      },
      {
        id: "cpp-embedded-systems",
        title: "Embedded Systems Development with C++",
        duration: "25 hours",
        level: "Advanced",
        lessons: 60
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Linux Server Setup with C++",
        difficulty: "Advanced",
        estimatedTime: "40 hours"
      },
      {
        id: "2d-game-engine-development",
        title: "2D Game Engine Development",
        difficulty: "Advanced",
        estimatedTime: "30 hours"
      },
      {
        id: "3d-ray-tracer-implementation",
        title: "3D Ray Tracer Implementation",
        difficulty: "Advanced",
        estimatedTime: "25 hours"
      }
    ]
  },
  {
    id: "react",
    title: "React Development",
    icon: "Atom",
    color: "bg-cyan-400",
    skills: 88,
    coursesCount: 4,
    projectsCount: 3,
    description: "Master React fundamentals, advanced patterns, and ecosystem tools to build scalable and performant applications.",
    courses: [
      {
        id: "react-fundamentals",
        title: "React Fundamentals",
        duration: "12 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 35
      },
      {
        id: "react-advanced-patterns",
        title: "Advanced React Patterns",
        duration: "15 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 40
      },
      {
        id: "react-native-development",
        title: "React Native Development",
        duration: "20 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 50
      },
      {
        id: "nextjs-fullstack",
        title: "Full-Stack Development with Next.js",
        duration: "18 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 45
      }
    ],
    projects: [
      {
        id: "admin-dashboard-ui",
        title: "Admin Dashboard UI",
        difficulty: "Intermediate",
        estimatedTime: "12 hours"
      },
      {
        id: "social-media-feed",
        title: "Social Media Feed",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      },
      {
        id: "ecommerce-storefront",
        title: "E-commerce Storefront",
        difficulty: "Intermediate",
        estimatedTime: "10 hours"
      }
    ]
  },
  {
    id: "rust",
    title: "Rust Programming",
    icon: "Wrench",
    color: "bg-stone-700",
    skills: 76,
    coursesCount: 3,
    projectsCount: 12,
    description: "Learn Rust's ownership model, build web services, CLI tools, and compile to WebAssembly for systems software, browsers, and cloud infrastructure.",
    courses: [
      {
        id: "rust-introduction",
        title: "Introduction to Rust Programming",
        duration: "15 hours",
        level: "Intermediate",
        lessons: 45
      },
      {
        id: "rust-web-development",
        title: "Building Web Services with Actix-web",
        duration: "12 hours",
        level: "Advanced",
        lessons: 35
      },
      {
        id: "rust-webassembly",
        title: "WebAssembly Development with Rust",
        duration: "10 hours",
        level: "Advanced",
        lessons: 30
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Building a Minimal Linux Server in Rust",
        difficulty: "Advanced",
        estimatedTime: "40 hours"
      },
      {
        id: "blockchain-implementation",
        title: "Implementing a Blockchain in Rust",
        difficulty: "Advanced",
        estimatedTime: "20 hours"
      },
      {
        id: "command-line-tool",
        title: "Creating a Custom Command-Line Tool in Rust",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "file-system-organizer",
        title: "Building a File System Organizer in Rust",
        difficulty: "Intermediate",
        estimatedTime: "10 hours"
      },
      {
        id: "network-protocol-implementation",
        title: "Implementing a Network Protocol in Rust",
        difficulty: "Advanced",
        estimatedTime: "25 hours"
      },
      {
        id: "database-management-system",
        title: "Creating a Database Management System in Rust",
        difficulty: "Advanced",
        estimatedTime: "30 hours"
      },
      {
        id: "web-scraper",
        title: "Building a Web Scraper in Rust",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      },
      {
        id: "game-development",
        title: "Introduction to Game Development in Rust",
        difficulty: "Intermediate",
        estimatedTime: "15 hours"
      },
      {
        id: "machine-learning",
        title: "Introduction to Machine Learning in Rust",
        difficulty: "Advanced",
        estimatedTime: "20 hours"
      },
      {
        id: "embedded-systems",
        title: "Introduction to Embedded Systems in Rust",
        difficulty: "Advanced",
        estimatedTime: "25 hours"
      },
      {
        id: "cloud-infrastructure",
        title: "Building Cloud Infrastructure in Rust",
        difficulty: "Advanced",
        estimatedTime: "30 hours"
      },
      {
        id: "system-administration",
        title: "Introduction to System Administration in Rust",
        difficulty: "Intermediate",
        estimatedTime: "12 hours"
      }
    ]
  },
  {
    id: "algorithms",
    title: "Algorithms Fundamentals",
    icon: "Binary",
    color: "bg-violet-600",
    skills: 210,
    coursesCount: 3,
    projectsCount: 3,
    description: "Master the fundamentals of algorithms, including sorting, searching, graph traversal, dynamic programming, and complexity analysis.",
    courses: [
      {
        id: "algorithm-design",
        title: "Algorithm Design and Analysis",
        duration: "20 hours",
        level: "Intermediate",
        lessons: 50
      },
      {
        id: "advanced-graph-algorithms",
        title: "Advanced Graph Algorithms",
        duration: "15 hours",
        level: "Advanced",
        lessons: 35
      },
      {
        id: "dynamic-programming",
        title: "Dynamic Programming",
        duration: "12 hours",
        level: "Advanced",
        lessons: 30
      }
    ],
    projects: [
      {
        id: "pathfinding-visualizer",
        title: "Pathfinding Visualizer",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "sorting-visualizer",
        title: "Sorting Algorithm Visualizer",
        difficulty: "Beginner",
        estimatedTime: "4 hours"
      },
      {
        id: "huffman-coding-compression",
        title: "Huffman Coding Compression Tool",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      }
    ]
  },
  {
    id: "data-structures",
    title: "Data Structures",
    icon: "Layers",
    color: "bg-fuchsia-600",
    skills: 145,
    coursesCount: 4,
    projectsCount: 10,
    description: "Mastering data structures is crucial for efficient coding. This learning path covers arrays, linked lists, trees, heaps, hash tables, and graphs, teaching you when and why to use each one to solve complex problems.",
    courses: [
      {
        id: "data-structures-fundamentals",
        title: "Data Structures Fundamentals",
        duration: "15 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 40
      },
      {
        id: "advanced-trees-and-heaps",
        title: "Advanced Trees and Heaps",
        duration: "12 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 30
      },
      {
        id: "graph-theory",
        title: "Graph Theory",
        duration: "10 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 25
      },
      {
        id: "hash-tables-and-sets",
        title: "Hash Tables and Sets",
        duration: "8 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 20
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Implementing a Custom Hash Table",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "b-tree-file-system",
        title: "B-Tree Based File System",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "mini-graph-database-engine",
        title: "Mini Graph Database Engine",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      },
      {
        id: "array-and-linked-list-optimization",
        title: "Array and Linked List Optimization",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      },
      {
        id: "heap-and-priority-queue-implementation",
        title: "Heap and Priority Queue Implementation",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "tree-traversal-and-search",
        title: "Tree Traversal and Search",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "graph-traversal-and-search",
        title: "Graph Traversal and Search",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "set-and-map-implementation",
        title: "Set and Map Implementation",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "data-structure-comparison",
        title: "Data Structure Comparison",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "real-world-data-structure-applications",
        title: "Real-World Data Structure Applications",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      }
    ]
  },
  {
    id: "machine-learning",
    title: "Machine Learning Fundamentals",
    icon: "Brain",
    color: "bg-teal-600",
    skills: 180,
    coursesCount: 4,
    projectsCount: 3,
    description: "Machine learning transforms data into informed decisions, revolutionizing industries. This learning path covers building and training neural networks, computer vision, natural language processing, and model deployment.",
    courses: [
      {
        id: "math-for-ml",
        title: "Mathematics for Machine Learning",
        duration: "12 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 30
      },
      {
        id: "deep-learning-fundamentals",
        title: "Deep Learning Fundamentals",
        duration: "40 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 100
      },
      {
        id: "nlp-foundations",
        title: "Natural Language Processing Foundations",
        duration: "15 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 40
      },
      {
        id: "computer-vision-with-opencv",
        title: "Computer Vision with OpenCV",
        duration: "18 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 45
      }
    ],
    projects: [
      {
        id: "ai-chatbot",
        title: "AI-Powered Chatbot",
        difficulty: "Advanced",
        estimatedTime: "25 hours"
      },
      {
        id: "real-time-face-detection",
        title: "Real-Time Face Detection",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      },
      {
        id: "personalized-recommendation-system",
        title: "Personalized Recommendation System",
        difficulty: "Intermediate",
        estimatedTime: "10 hours"
      }
    ]
  },
  {
    id: "typescript",
    title: "TypeScript Fundamentals and Advanced Topics",
    icon: "FileCode",
    color: "bg-brand-blue",
    skills: 65,
    coursesCount: 2,
    projectsCount: 2,
    description: "Master TypeScript to bring discipline and scalability to your JavaScript projects. Learn type systems, interfaces, and generics to catch bugs at compile time.",
    courses: [
      {
        id: "typescript-fundamentals",
        title: "TypeScript Fundamentals",
        duration: "8 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 25
      },
      {
        id: "advanced-typescript",
        title: "Advanced TypeScript Types",
        duration: "10 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 30
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Building a Simple TypeScript ORM",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "javascript-library-structure",
        title: "Type-Safe Utility Library",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      }
    ]
  },
  {
    id: "nodejs",
    title: "Node.js Development",
    icon: "Server",
    color: "bg-green-600",
    skills: 92,
    coursesCount: 3,
    projectsCount: 2,
    description: "Learn Node.js fundamentals, build scalable server-side applications, and develop RESTful APIs with Express.",
    courses: [
      {
        id: "node-fundamentals",
        title: "Node.js Fundamentals",
        duration: "10 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 30
      },
      {
        id: "express-api-development",
        title: "Building RESTful APIs with Express",
        duration: "12 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 35
      },
      {
        id: "node-security-best-practices",
        title: "Securing Node.js Applications",
        duration: "8 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 20
      }
    ],
    projects: [
      {
        id: "realtime-chat-application",
        title: "Real-time Chat Application with Socket.io",
        difficulty: "Intermediate",
        estimatedTime: "10 hours"
      },
      {
        id: "video-streaming-server",
        title: "Video Streaming Server with Node.js",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      }
    ]
  },
  {
    id: "shell",
    title: "Shell Scripting",
    icon: "Command",
    color: "bg-zinc-700",
    skills: 55,
    coursesCount: 4,
    projectsCount: 18,
    description: "Master Bash scripting to automate system administration tasks, such as backups, deployments, and log analysis.",
    courses: [
      {
        id: "shell-fundamentals",
        title: "Introduction to Shell Scripting",
        duration: "4 hours",
        level: "Beginner",
        lessons: 15
      },
      {
        id: "shell-scripting-techniques",
        title: "Advanced Shell Scripting Techniques",
        duration: "8 hours",
        level: "Intermediate",
        lessons: 25
      },
      {
        id: "shell-scripting-best-practices",
        title: "Shell Scripting Best Practices",
        duration: "2 hours",
        level: "Intermediate",
        lessons: 10
      },
      {
        id: "shell-scripting-tools",
        title: "Shell Scripting Tools and Utilities",
        duration: "6 hours",
        level: "Advanced",
        lessons: 20
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Automate Linux Server Setup",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "system-monitoring-dashboard",
        title: "System Monitoring Dashboard",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "backup-automation-script",
        title: "Automated Backup Script",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "security-audit-tool",
        title: "Security Audit Script",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "network-configuration-script",
        title: "Network Configuration Script",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "user-management-script",
        title: "User Management Script",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "disk-usage-analyzer-script",
        title: "Disk Usage Analyzer Script",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "process-management-script",
        title: "Process Management Script",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "system-update-script",
        title: "System Update Script",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "file-system-organization-script",
        title: "File System Organization Script",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "cron-job-scheduler-script",
        title: "Cron Job Scheduler Script",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "shell-scripting-template",
        title: "Shell Scripting Template",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "error-handling-script",
        title: "Error Handling Script",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "debugging-techniques-script",
        title: "Debugging Techniques Script",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "performance-optimization-script",
        title: "Performance Optimization Script",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "security-hardening-script",
        title: "Security Hardening Script",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "compliance-audit-script",
        title: "Compliance Audit Script",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "disaster-recovery-script",
        title: "Disaster Recovery Script",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      }
    ]
  },
  {
    id: "aws",
    title: "AWS Cloud Computing",
    icon: "Cloud",
    color: "bg-orange-500",
    skills: 340,
    coursesCount: 6,
    projectsCount: 30,
    description: "Learn to design, deploy, and manage scalable, secure, and efficient cloud-based systems on Amazon Web Services (AWS).",
    courses: [
      {
        id: "aws-cloud-practitioner",
        title: "AWS Cloud Practitioner",
        duration: "8 hours",
        level: "Beginner",
        lessons: 25
      },
      {
        id: "aws-solutions-architect",
        title: "AWS Solutions Architect Associate",
        duration: "30 hours",
        level: "Intermediate",
        lessons: 80
      },
      {
        id: "aws-sysops-administrator",
        title: "AWS SysOps Administrator Associate",
        duration: "25 hours",
        level: "Intermediate",
        lessons: 65
      },
      {
        id: "aws-developer-associate",
        title: "AWS Developer Associate",
        duration: "20 hours",
        level: "Intermediate",
        lessons: 55
      },
      {
        id: "aws-devops-engineer",
        title: "AWS DevOps Engineer Professional",
        duration: "35 hours",
        level: "Advanced",
        lessons: 90
      },
      {
        id: "aws-security-specialty",
        title: "AWS Security Specialty",
        duration: "28 hours",
        level: "Advanced",
        lessons: 70
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Deploy a Linux Server on EC2",
        difficulty: "Beginner",
        estimatedTime: "1.5 hours"
      },
      {
        id: "s3-static-website",
        title: "Host a Static Website on S3",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "vpc-setup",
        title: "Build a Custom VPC from Scratch",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "rds-postgresql-deployment",
        title: "Deploy a Managed PostgreSQL Database with RDS",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "lambda-api-gateway",
        title: "Serverless REST API with Lambda and API Gateway",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "ecs-fargate-deployment",
        title: "Containerized Application on ECS Fargate",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "eks-kubernetes-cluster",
        title: "Deploy an EKS Kubernetes Cluster",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "cloudfront-cdn",
        title: "Global CDN with CloudFront and S3",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "iam-policies",
        title: "Least-Privilege IAM Policies",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "cloudwatch-alarms",
        title: "CloudWatch Alarms and Dashboards",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "codepipeline-ci-cd",
        title: "CI/CD Pipeline with CodePipeline",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "terraform-infrastructure",
        title: "AWS Infrastructure with Terraform",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "secrets-manager",
        title: "Secret Rotation with Secrets Manager",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "sns-sqs-event-driven",
        title: "Event-Driven Architecture with SNS and SQS",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "waf-shield",
        title: "DDoS Protection with WAF and Shield",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "aurora-serverless",
        title: "Serverless Database with Aurora",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      },
      {
        id: "config-compliance",
        title: "Compliance Automation with AWS Config",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "route53-failover",
        title: "Multi-Region Failover with Route 53",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      },
      {
        id: "kinesis-stream",
        title: "Real-time Data Streaming with Kinesis",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "glue-etl",
        title: "ETL Pipeline with AWS Glue",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "step-functions-workflow",
        title: "Workflow Orchestration with Step Functions",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "sagemaker-deployment",
        title: "Deploy an ML Model with SageMaker",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "guardduty-threat-detection",
        title: "Threat Detection with GuardDuty",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "ssm-patch-management",
        title: "Patch Management with Systems Manager",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "elb-autoscaling",
        title: "Auto Scaling with ELB and Launch Templates",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "transit-gateway",
        title: "Multi-VPC Network with Transit Gateway",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "backup-policy",
        title: "Centralized Backup Policy with AWS Backup",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "lake-formation",
        title: "Data Lake with Lake Formation",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "control-tower",
        title: "Multi-Account Governance with Control Tower",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "eventbridge-rules",
        title: "Event-Driven Automation with EventBridge",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      }
    ]
  },
  {
    id: "azure",
    title: "Azure",
    icon: "CloudSun",
    color: "bg-brand-blue",
    skills: 310,
    coursesCount: 3,
    projectsCount: 30,
    description: "Learn to architect and administer Azure services, including virtual machines, networking, storage, identity, and managed services, preparing you for AZ-900, AZ-104, and AZ-305 certifications.",
    courses: [
      {
        id: "azure-basics",
        title: "Azure Fundamentals (AZ-900)",
        duration: "10 hours",
        level: "Beginner",
        lessons: 30
      },
      {
        id: "azure-admin",
        title: "Azure Administrator (AZ-104)",
        duration: "25 hours",
        level: "Intermediate",
        lessons: 65
      },
      {
        id: "azure-architect",
        title: "Azure Solutions Architect (AZ-305)",
        duration: "35 hours",
        level: "Advanced",
        lessons: 90
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Setup a Linux Virtual Machine",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "azure-vpn-gateway",
        title: "Configure Azure VPN Gateway",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "storage-account-with-blobs",
        title: "Setup Storage Account with Blobs",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "manage-identity-with-azure-ad",
        title: "Manage Identity with Azure AD",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "configure-azure-bastion",
        title: "Configure Azure Bastion",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "setup-azure-container-registry",
        title: "Setup Azure Container Registry",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "scalable-azure-web-app",
        title: "Setup a Scalable Azure Web App",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      },
      {
        id: "configure-azure-load-balancer",
        title: "Configure Azure Load Balancer",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "app-service-with-slots",
        title: "Setup App Service with Slots",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "implement-azure-functions",
        title: "Implement Azure Functions",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "azure-monitor-and-log-analytics",
        title: "Configure Azure Monitor & Log Analytics",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "configure-azure-firewall",
        title: "Configure Azure Firewall",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      },
      {
        id: "setup-azure-kubernetes-service",
        title: "Setup Azure Kubernetes Service",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "implement-azure-devops-pipelines",
        title: "Implement Azure DevOps Pipelines",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "configure-azure-key-vault",
        title: "Configure Azure Key Vault",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "setup-azure-sql-db",
        title: "Setup Azure SQL Database",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "configure-azure-traffic-manager",
        title: "Configure Azure Traffic Manager",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "setup-azure-data-factory",
        title: "Setup Azure Data Factory",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "implement-azure-private-link",
        title: "Implement Azure Private Link",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "configure-azure-app-gateway",
        title: "Configure Azure App Gateway",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      },
      {
        id: "setup-azure-virtual-desktop",
        title: "Setup Azure Virtual Desktop",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "implement-azure-sentinel",
        title: "Implement Azure Sentinel (SIEM)",
        difficulty: "Advanced",
        estimatedTime: "15 hours"
      },
      {
        id: "configure-azure-expressroute",
        title: "Configure Azure ExpressRoute",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "setup-azure-synapse-analytics",
        title: "Setup Azure Synapse Analytics",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "implement-azure-api-management",
        title: "Implement Azure API Management",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      }
    ]
  },
  {
    id: "c-lang",
    title: "C Programming",
    icon: "Cpu",
    color: "bg-slate-600",
    skills: 95,
    coursesCount: 5,
    projectsCount: 10,
    description: "Master C programming fundamentals, including manual memory management and low-level systems concepts.",
    courses: [
      {
        id: "c-fundamentals",
        title: "Introduction to C Programming",
        duration: "20 hours",
        level: "Beginner",
        lessons: 60
      },
      {
        id: "c-pointers",
        title: "Mastering Pointers in C",
        duration: "15 hours",
        level: "Intermediate",
        lessons: 40
      },
      {
        id: "c-data-structures",
        title: "Data Structures in C",
        duration: "18 hours",
        level: "Intermediate",
        lessons: 50
      },
      {
        id: "c-file-input-output",
        title: "File Input/Output in C",
        duration: "10 hours",
        level: "Beginner",
        lessons: 30
      },
      {
        id: "c-best-practices",
        title: "Best Practices for C Programming",
        duration: "12 hours",
        level: "Advanced",
        lessons: 35
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Setting up a Linux Server",
        difficulty: "Intermediate",
        estimatedTime: "15 hours"
      },
      {
        id: "shell-implementation",
        title: "Building a Custom Shell",
        difficulty: "Advanced",
        estimatedTime: "25 hours"
      },
      {
        id: "http-server-implementation",
        title: "Creating a Simple HTTP Server",
        difficulty: "Intermediate",
        estimatedTime: "18 hours"
      },
      {
        id: "command-line-tool",
        title: "Developing a Command-Line Tool",
        difficulty: "Intermediate",
        estimatedTime: "15 hours"
      },
      {
        id: "file-system-utility",
        title: "Building a File System Utility",
        difficulty: "Beginner",
        estimatedTime: "10 hours"
      },
      {
        id: "network-socket-programming",
        title: "Introduction to Network Socket Programming",
        difficulty: "Advanced",
        estimatedTime: "22 hours"
      },
      {
        id: "multithreading-in-c",
        title: "Multithreading in C",
        difficulty: "Advanced",
        estimatedTime: "20 hours"
      },
      {
        id: "cryptography-in-c",
        title: "Cryptography Fundamentals in C",
        difficulty: "Advanced",
        estimatedTime: "25 hours"
      },
      {
        id: "database-connection",
        title: "Connecting to a Database using C",
        difficulty: "Intermediate",
        estimatedTime: "18 hours"
      },
      {
        id: "embedded-systems-programming",
        title: "Introduction to Embedded Systems Programming",
        difficulty: "Advanced",
        estimatedTime: "28 hours"
      }
    ]
  },
  {
    id: "cloud-native",
    title: "Cloud Native",
    icon: "Cloud",
    color: "bg-brand-blue",
    skills: 145,
    coursesCount: 4,
    projectsCount: 12,
    description: "Master cloud-native principles, including microservices design, service meshes, serverless architectures, and observability practices to build scalable systems.",
    courses: [
      {
        id: "cloud-native-fundamentals",
        title: "Cloud Native Fundamentals",
        duration: "6 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 15
      },
      {
        id: "microservices-architecture",
        title: "Microservices Architecture Design",
        duration: "10 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 25
      },
      {
        id: "serverless-architecture",
        title: "Serverless Architecture Patterns",
        duration: "8 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 20
      },
      {
        id: "observability-and-monitoring",
        title: "Observability and Monitoring",
        duration: "7 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 18
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Linux Server Setup",
        difficulty: "Beginner",
        estimatedTime: "4 hours"
      },
      {
        id: "istio-service-mesh",
        title: "Istio Service Mesh Implementation",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "serverless-api-gateway",
        title: "Serverless API Gateway",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "containerization-with-docker",
        title: "Containerization with Docker",
        difficulty: "Beginner",
        estimatedTime: "4 hours"
      },
      {
        id: "kubernetes-deployment",
        title: "Kubernetes Deployment",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "cloud-security-best-practices",
        title: "Cloud Security Best Practices",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "serverless-data-processing",
        title: "Serverless Data Processing",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "microservices-communication",
        title: "Microservices Communication",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      },
      {
        id: "cloud-cost-optimization",
        title: "Cloud Cost Optimization",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "disaster-recovery-planning",
        title: "Disaster Recovery Planning",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "cloud-native-continuous-integration",
        title: "Cloud Native Continuous Integration",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "cloud-native-continuous-delivery",
        title: "Cloud Native Continuous Delivery",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      }
    ]
  },
  {
    id: "devsecops",
    title: "DevSecOps",
    icon: "Shield",
    color: "bg-red-500",
    skills: 130,
    coursesCount: 3,
    projectsCount: 8,
    description: "Integrate security into your CI/CD pipelines with DevSecOps, ensuring automated scanning, compliance checks, and vulnerability management.",
    courses: [
      {
        id: "devsecops-fundamentals",
        title: "DevSecOps Fundamentals",
        duration: "5 hours",
        level: "Beginner",
        lessons: 12
      },
      {
        id: "vulnerability-management",
        title: "Automated Vulnerability Management",
        duration: "8 hours",
        level: "Intermediate",
        lessons: 20
      },
      {
        id: "compliance-automation",
        title: "Compliance Automation with InSpec",
        duration: "7 hours",
        level: "Advanced",
        lessons: 15
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Secure Linux Server Setup",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      },
      {
        id: "kubernetes-hardening",
        title: "Hardening Kubernetes Clusters",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "container-security",
        title: "Securing Containerized Applications",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      },
      {
        id: "infrastructure-as-code",
        title: "Infrastructure as Code Security",
        difficulty: "Intermediate",
        estimatedTime: "10 hours"
      },
      {
        id: "cloud-security",
        title: "Cloud Security Best Practices",
        difficulty: "Beginner",
        estimatedTime: "6 hours"
      },
      {
        id: "security-monitoring",
        title: "Security Monitoring and Incident Response",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "compliance-scanning",
        title: "Compliance Scanning and Reporting",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      },
      {
        id: "devsecops-tooling",
        title: "DevSecOps Tooling and Integration",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      }
    ]
  },
  {
    id: "sre",
    title: "Site Reliability Engineering",
    icon: "Activity",
    color: "bg-indigo-500",
    skills: 160,
    coursesCount: 4,
    projectsCount: 10,
    description: "Learn to ensure high availability and reliability of systems, defining service level indicators, objectives, and agreements, and managing on-call rotations and chaos engineering experiments.",
    courses: [
      {
        id: "sre-fundamentals",
        title: "SRE Fundamentals",
        duration: "6 hours",
        level: "Beginner",
        lessons: 14
      },
      {
        id: "service-level-management",
        title: "Service Level Management",
        duration: "4 hours",
        level: "Intermediate",
        lessons: 10
      },
      {
        id: "incident-response",
        title: "Incident Response and Management",
        duration: "7 hours",
        level: "Intermediate",
        lessons: 18
      },
      {
        id: "chaos-engineering-principles",
        title: "Chaos Engineering Principles",
        duration: "9 hours",
        level: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Linux Server Setup and Configuration",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      },
      {
        id: "chaos-mesh-lab",
        title: "Chaos Mesh Lab: Designing and Implementing Chaos Experiments",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "on-call-rotation",
        title: "On-Call Rotation Management: Best Practices and Tools",
        difficulty: "Beginner",
        estimatedTime: "3 hours"
      },
      {
        id: "service-level-indicators",
        title: "Service Level Indicators Development: Metrics and Monitoring",
        difficulty: "Intermediate",
        estimatedTime: "8 hours"
      },
      {
        id: "post-incident-review",
        title: "Post-Incident Review and Analysis: Root Cause Identification",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      },
      {
        id: "capacity-planning",
        title: "Capacity Planning and Management: Scaling and Optimization",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "release-management",
        title: "Release Management and Deployment: Best Practices and Tools",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "monitoring-and-logging",
        title: "Monitoring and Logging Systems: Design and Implementation",
        difficulty: "Beginner",
        estimatedTime: "4 hours"
      },
      {
        id: "security-and-compliance",
        title: "Security and Compliance in SRE: Best Practices and Frameworks",
        difficulty: "Advanced",
        estimatedTime: "12 hours"
      },
      {
        id: "communication-and-collaboration",
        title: "Effective Communication and Collaboration in SRE: Teamwork and Leadership",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      }
    ]
  },
  {
    id: "blockchain",
    title: "Blockchain Development",
    icon: "Link",
    color: "bg-orange-500",
    skills: 110,
    coursesCount: 3,
    projectsCount: 6,
    description: "Master the core principles of blockchain technology, including designing, testing, and deploying robust smart contracts and secure decentralized applications.",
    courses: [
      {
        id: "blockchain-fundamentals",
        title: "Blockchain Fundamentals",
        duration: "8 hours",
        level: "Beginner",
        lessons: 18
      },
      {
        id: "solidity-smart-contract-dev",
        title: "Smart Contract Development with Solidity",
        duration: "18 hours",
        level: "Intermediate",
        lessons: 40
      },
      {
        id: "web3-decentralized-app-dev",
        title: "Decentralized Application Development on Web3",
        duration: "15 hours",
        level: "Advanced",
        lessons: 35
      }
    ],
    projects: [
      {
        id: "nft-marketplace-dev",
        title: "NFT Marketplace Development",
        difficulty: "Advanced",
        estimatedTime: "25 hours"
      },
      {
        id: "dao-governance-system",
        title: "Decentralized Autonomous Organization (DAO) Governance System",
        difficulty: "Advanced",
        estimatedTime: "20 hours"
      },
      {
        id: "supply-chain-management-blockchain",
        title: "Blockchain-Based Supply Chain Management",
        difficulty: "Intermediate",
        estimatedTime: "18 hours"
      },
      {
        id: "cryptocurrency-wallet-development",
        title: "Cryptocurrency Wallet Development",
        difficulty: "Intermediate",
        estimatedTime: "15 hours"
      },
      {
        id: "defi-application-development",
        title: "Decentralized Finance (DeFi) Application Development",
        difficulty: "Advanced",
        estimatedTime: "28 hours"
      },
      {
        id: "blockchain-security-auditing",
        title: "Blockchain Security Auditing and Penetration Testing",
        difficulty: "Advanced",
        estimatedTime: "24 hours"
      }
    ]
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    icon: "Brain",
    skills: 150,
    coursesCount: 5,
    projectsCount: 4,
    description: "Master large language models, advanced prompt engineering, and AI-powered agents to build, deploy, and scale intelligent applications securely.",
    color: "bg-brand-blue",
    courses: [
      {
        id: "ai-fundamentals",
        title: "Artificial Intelligence Fundamentals",
        duration: "6 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 10
      },
      {
        id: "prompt-engineering",
        title: "Advanced Prompt Engineering",
        duration: "8 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 15
      },
      {
        id: "generative-ai",
        title: "Generative AI Models",
        duration: "12 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 20
      },
      {
        id: "ai-agents",
        title: "Building AI-Powered Agents",
        duration: "15 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 25
      },
      {
        id: "ai-ethics",
        title: "AI Ethics and Safety Principles",
        duration: "4 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 8
      }
    ],
    projects: [
      {
        id: "ai-linux-server-setup",
        title: "Deploying AI Models on Linux Servers",
        difficulty: "Intermediate",
        estimatedTime: "5 hours"
      },
      {
        id: "image-gen-app",
        title: "Building an AI-Powered Image Generation App",
        difficulty: "Intermediate",
        estimatedTime: "6 hours"
      },
      {
        id: "rag-system",
        title: "RAG System for Document Analysis and Retrieval",
        difficulty: "Advanced",
        estimatedTime: "10 hours"
      },
      {
        id: "ai-content-gen",
        title: "Automated Content Generation with AI",
        difficulty: "Intermediate",
        estimatedTime: "4 hours"
      }
    ]
  },
  {
    id: "finops",
    title: "Cloud Financial Operations",
    icon: "DollarSign",
    skills: 120,
    coursesCount: 3,
    projectsCount: 4,
    description: "Master the intersection of cloud engineering and financial management by analyzing and optimizing cloud spend across AWS, Azure, and GCP through robust tagging, rightsizing, and cost accountability strategies.",
    color: "bg-emerald-500",
    courses: [
      {
        id: "finops-foundations",
        title: "FinOps Fundamentals",
        duration: "4 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 12
      },
      {
        id: "cloud-cost-optimization",
        title: "Cloud Cost Optimization Strategies",
        duration: "8 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 20
      },
      {
        id: "k8s-finops-mastery",
        title: "Kubernetes FinOps Mastery and Best Practices",
        duration: "10 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 25
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Setting Up a Linux Server for FinOps",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "kubernetes-cost-visibility",
        title: "Implementing Kubernetes Cost Visibility with Kubecost",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "aws-cost-explorer-automation",
        title: "Automating AWS Cost Explorer for Enhanced Visibility",
        difficulty: "Intermediate",
        estimatedTime: "3 hours"
      },
      {
        id: "gcp-billing-export-to-bigquery",
        title: "Exporting GCP Billing Data to BigQuery for Advanced Analysis",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      }
    ]
  },
  {
    id: "cka",
    title: "CKA Certification",
    icon: "Ship",
    skills: 200,
    coursesCount: 5,
    projectsCount: 25,
    description: "The Certified Kubernetes Administrator (CKA) exam is the gold standard for Kubernetes professionals. This rigorous path meticulously follows the official CNCF curriculum guidelines, deeply covering all five exam domains: Cluster Architecture, Workloads & Scheduling, Services & Networking, Storage, and Troubleshooting.",
    color: "bg-blue-600",
    courses: [
      {
        id: "cluster-architecture",
        title: "Cluster Architecture, Installation & Configuration",
        duration: "14 hours",
        level: "Advanced",
        lessons: 52
      },
      {
        id: "workloads-and-scheduling",
        title: "Workloads & Scheduling",
        duration: "10 hours",
        level: "Intermediate",
        lessons: 38
      },
      {
        id: "services-and-networking",
        title: "Services & Networking",
        duration: "12 hours",
        level: "Advanced",
        lessons: 44
      },
      {
        id: "storage-management",
        title: "Storage Management",
        duration: "6 hours",
        level: "Intermediate",
        lessons: 22
      },
      {
        id: "troubleshooting-and-maintenance",
        title: "Troubleshooting and Maintenance",
        duration: "16 hours",
        level: "Advanced",
        lessons: 60
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Setup a Linux Server for Kubernetes",
        difficulty: "Beginner",
        estimatedTime: "2 hours"
      },
      {
        id: "add-worker-node",
        title: "Add a Worker Node to an Existing Cluster",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "upgrade-control-plane",
        title: "Upgrade a Control Plane with kubeadm",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "configure-high-availability-etcd",
        title: "Configure High-Availability etcd Cluster",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "backup-restore-etcd",
        title: "Backup & Restore etcd Snapshots",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "configure-tls-certificates",
        title: "Configure TLS Certificates for the API Server",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "rotate-expired-certificates",
        title: "Rotate Expired Certificates with kubeadm",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "configure-rbac",
        title: "Configure RBAC — Roles & RoleBindings",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "create-service-account",
        title: "Create and Bind a ServiceAccount with RBAC",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "restrict-api-server-access",
        title: "Restrict API Server Access with Audit Policies",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "enable-node-authorizer",
        title: "Enable and Configure the Node Authorizer",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "manage-kubeconfig",
        title: "Manage kubeconfig Files and Contexts",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "inspect-control-plane-logs",
        title: "Inspect Control Plane Component Logs",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "understand-kube-scheduler",
        title: "Understand kube-scheduler Decision Flow",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "configure-static-pods",
        title: "Configure Static Pods on Control Plane Node",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "manage-etcd",
        title: "Manage etcd with etcdctl",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "set-up-multi-node-cluster",
        title: "Set Up a Multi-node Cluster with kind Locally",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "configure-pod-security-standards",
        title: "Configure PodSecurity Standards Cluster-wide",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "apply-cis-kubernetes-benchmark",
        title: "Apply CIS Kubernetes Benchmark with kube-bench",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "deploy-and-scale-deployment",
        title: "Deploy and Scale a Deployment",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "roll-out-and-roll-back-deployment",
        title: "Roll Out and Roll Back a Deployment",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "configure-liveness-readiness-probes",
        title: "Configure Liveness, Readiness & Startup Probes",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "create-daemonset",
        title: "Create a DaemonSet for Node Monitoring Agent",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "create-statefulset",
        title: "Create a StatefulSet with Ordered Pod Identity",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      }
    ]
  },
  {
    id: 'ckad',
    title: 'CKAD Certification',
    icon: 'Code',
    skills: 200,
    coursesCount: 5,
    projectsCount: 200,
    description: 'The Certified Kubernetes Application Developer exam proves you can design, build, and deploy cloud-native applications on Kubernetes. This path follows the official CNCF syllabus across all five domains — application design, deployment, observability, configuration & security, and networking — with 200 hands-on missions in a live cluster. Every task is timed and graded exactly as it would be on exam day.',
    color: 'bg-violet-600',
    courses: [
      { id: 'ckad-design-build', title: 'Application Design and Build', duration: '10h', level: 'Intermediate', lessons: 42 },
      { id: 'ckad-deployment', title: 'Application Deployment', duration: '10h', level: 'Intermediate', lessons: 42 },
      { id: 'ckad-observability', title: 'Application Observability and Maintenance', duration: '8h', level: 'Intermediate', lessons: 34 },
      { id: 'ckad-env-config-security', title: 'Application Environment, Configuration and Security', duration: '12h', level: 'Advanced', lessons: 50 },
      { id: 'ckad-networking', title: 'Services and Networking', duration: '10h', level: 'Intermediate', lessons: 42 },
    ],
    projects: [
      // ─── Domain 1: Application Design and Build (20%) ───
      { id: 'ckad-1-01', title: 'Build a Container Image with a Multi-stage Dockerfile', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-1-02', title: 'Reduce Image Size Using Distroless Base Image', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-1-03', title: 'Run a Container Locally with Docker and Inspect Layers', difficulty: 'Beginner', estimatedTime: '45m' },
      { id: 'ckad-1-04', title: 'Push an Image to a Container Registry', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-05', title: 'Create a Pod from a Custom Image', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-06', title: 'Run a Multi-container Pod with a Sidecar Logger', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-07', title: 'Run a Multi-container Pod with an Ambassador Proxy', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-1-08', title: 'Run a Multi-container Pod with an Adapter Pattern', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-1-09', title: 'Use an Init Container to Pre-populate a Volume', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-10', title: 'Use an Init Container to Wait for a Dependency', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-11', title: 'Create a Job That Completes Successfully', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-12', title: 'Create a Job with Retry on Failure (backoffLimit)', difficulty: 'Beginner', estimatedTime: '45m' },
      { id: 'ckad-1-13', title: 'Create a Parallel Job with completions and parallelism', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-14', title: 'Create a CronJob That Runs Every 5 Minutes', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-15', title: 'Suspend and Resume a CronJob', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-16', title: 'Limit CronJob History (successfulJobsHistoryLimit)', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-17', title: 'Use a Persistent Volume in a Pod', difficulty: 'Beginner', estimatedTime: '45m' },
      { id: 'ckad-1-18', title: 'Share Data Between Containers Using emptyDir', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-19', title: 'Build a Distroless Go App Image from Scratch', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-1-20', title: 'Build and Tag Multiple Image Versions (semver)', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-21', title: 'Configure a Pod with hostPath Volume (read-only)', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-22', title: 'Implement a Sidecar That Rotates Logs to stdout', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-1-23', title: 'Use projected Volume to Combine SA Token + ConfigMap', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-24', title: 'Set ENTRYPOINT and CMD Override in Pod Spec', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-25', title: 'Debug a Failing Docker Build (bad layer cache)', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-26', title: 'Configure a Pod to Use a Private Registry Secret', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-27', title: 'Use ephemeralContainers for Live Debugging', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-1-28', title: 'Implement Canary Image Version in a Deployment', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-1-29', title: 'Create a CronJob with a startingDeadlineSeconds Guard', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-30', title: 'Build a Helm-packaged Application Image Pipeline', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-1-31', title: 'Use kubectl debug to Attach an Ephemeral Debug Container', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-32', title: 'Implement Pod Lifecycle Hooks (postStart / preStop)', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-33', title: 'Run a Task with a Completion Indexed Job', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-34', title: 'Scan a Container Image with Trivy', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-1-35', title: 'Optimize a Node.js App Dockerfile with .dockerignore', difficulty: 'Beginner', estimatedTime: '45m' },
      { id: 'ckad-1-36', title: 'Mount a Secret as a File vs Environment Variable', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-1-37', title: 'Configure imagePullPolicy: Always vs IfNotPresent', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-1-38', title: 'Automate Image Build with a GitHub Actions Pipeline', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-1-39', title: 'Build an OCI Image with Buildah (Rootless)', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-1-40', title: 'Design a 3-tier App Using Separate Pod Templates', difficulty: 'Advanced', estimatedTime: '3h' },

      // ─── Domain 2: Application Deployment (20%) ───
      { id: 'ckad-2-01', title: 'Create and Scale a Deployment Imperatively', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-2-02', title: 'Update a Deployment Image with kubectl set image', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-03', title: 'Roll Back a Deployment to the Previous Revision', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-04', title: 'Roll Back to a Specific Revision Number', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-05', title: 'Configure a RollingUpdate Strategy (maxSurge, maxUnavailable)', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-2-06', title: 'Configure a Recreate Deployment Strategy', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-2-07', title: 'Pause and Resume a Rolling Deployment', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-2-08', title: 'Implement a Blue-Green Deployment Using Labels', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-2-09', title: 'Implement a Canary Deployment by Splitting Traffic', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-2-10', title: 'Deploy an Application with Helm', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-2-11', title: 'Upgrade a Helm Release to a New Chart Version', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-2-12', title: 'Roll Back a Helm Release', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-2-13', title: 'Customise a Helm Chart with values.yaml', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-2-14', title: 'Use kustomize to Patch a Base Deployment', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-2-15', title: 'Use kustomize overlays for dev / staging / prod', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-2-16', title: 'Annotate a Deployment with change-cause for Audit Trail', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-17', title: 'Inspect Deployment Rollout History', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-18', title: 'Set Deployment Revision History Limit', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-19', title: 'Scale a Deployment to Zero and Restore It', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-20', title: 'Trigger a Restart of a Deployment Without Downtime', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-21', title: 'Configure minReadySeconds to Slow a Rolling Update', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-2-22', title: 'Use progressDeadlineSeconds to Detect Stuck Rollout', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-2-23', title: 'Deploy a StatefulSet and Verify Ordered Pod Creation', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-2-24', title: 'Update a StatefulSet with RollingUpdate and Partition', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-2-25', title: 'Deploy a DaemonSet and Verify One Pod per Node', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-2-26', title: 'Update a DaemonSet and Observe Node-by-node Rollout', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-2-27', title: 'Use kubectl diff Before Applying a Change', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-28', title: 'Dry-run an Apply and Inspect the Planned Change', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-29', title: 'Deploy an App with Server-side Apply', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-2-30', title: 'Implement GitOps Deploy Loop with ArgoCD App of Apps', difficulty: 'Advanced', estimatedTime: '4h' },
      { id: 'ckad-2-31', title: 'Write a Helm Chart for a Simple Web App from Scratch', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-2-32', title: 'Set Resource Requests on a Deployment and Verify Placement', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-2-33', title: 'Use envFrom to Inject All ConfigMap Keys as Env Vars', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-2-34', title: 'Deploy a Multi-replica Nginx App Behind a LoadBalancer', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-2-35', title: 'Pin a Deployment to a Specific Node with nodeSelector', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-2-36', title: 'Apply Pod Anti-affinity to Spread Replicas Across Nodes', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-2-37', title: 'Verify Deployment Readiness with rollout status', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-2-38', title: 'Configure Topology Spread Constraints', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-2-39', title: 'Implement a Zero-downtime Deploy with PreStop Hook', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-2-40', title: 'Full Deploy Pipeline: Build → Push → Helm Deploy', difficulty: 'Advanced', estimatedTime: '4h' },

      // ─── Domain 3: Application Observability and Maintenance (15%) ───
      { id: 'ckad-3-01', title: 'Configure a Liveness Probe (HTTP GET)', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-3-02', title: 'Configure a Liveness Probe (TCP Socket)', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-3-03', title: 'Configure a Liveness Probe (Exec Command)', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-3-04', title: 'Configure a Readiness Probe and Observe Traffic Gate', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-3-05', title: 'Configure a Startup Probe for Slow-starting Apps', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-3-06', title: 'Tune Probe Thresholds (initialDelaySeconds, periodSeconds)', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-3-07', title: 'Debug a CrashLooping Pod Using kubectl logs', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-3-08', title: 'Stream Live Logs from a Running Container', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-3-09', title: 'Retrieve Previous Container Logs (--previous)', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-3-10', title: 'Read Logs from a Specific Container in a Multi-container Pod', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-3-11', title: 'Use kubectl describe to Diagnose Pod Events', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-3-12', title: 'Use kubectl get events to Trace Scheduling Failure', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-3-13', title: 'Use kubectl top pod to Identify a CPU Hog', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-3-14', title: 'Monitor Resource Consumption Across a Namespace', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-3-15', title: 'Expose Custom Metrics via /metrics Endpoint', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-3-16', title: 'Scrape App Metrics with Prometheus', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-3-17', title: 'Build a Grafana Dashboard for App RED Metrics', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-3-18', title: 'Configure Structured JSON Logging in a Container', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-3-19', title: 'Stream Logs to an External Aggregator (Fluentd Sidecar)', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-3-20', title: 'Trace a Request with OpenTelemetry in a Pod', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-3-21', title: 'Debug a Failing Readiness Probe With exec', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-3-22', title: 'Identify the Root Cause of an OOMKilled Container', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-3-23', title: 'Set Up a Pod Disruption Budget for an API Service', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-3-24', title: 'Detect and Fix a Misconfigured Liveness Probe Flapping', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-3-25', title: 'Use kubectl exec to Run Diagnostics Inside a Pod', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-3-26', title: 'Use kubectl port-forward to Inspect an In-cluster App', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-3-27', title: 'Configure Horizontal Pod Autoscaler (HPA) Based on CPU', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-3-28', title: 'Configure HPA Based on Custom Metrics', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-3-29', title: 'Verify Application Deprecation Using API Version Check', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-3-30', title: 'Implement Graceful Shutdown with SIGTERM Handler', difficulty: 'Advanced', estimatedTime: '2h' },

      // ─── Domain 4: Application Environment, Configuration and Security (25%) ───
      { id: 'ckad-4-01', title: 'Create a ConfigMap from Literals', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-02', title: 'Create a ConfigMap from a File', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-03', title: 'Mount a ConfigMap as Environment Variables', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-04', title: 'Mount a ConfigMap as a Volume (individual keys)', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-4-05', title: 'Create a Secret from Literals', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-06', title: 'Create a Secret from a File (TLS cert)', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-4-07', title: 'Reference a Secret Key as an Environment Variable', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-08', title: 'Mount a Secret as a Volume and Verify File Permissions', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-4-09', title: 'Create a ServiceAccount and Bind a Role', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-10', title: 'Assign a ServiceAccount to a Pod', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-11', title: 'Disable Auto-mount of Service Account Token', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-12', title: 'Use the Downward API to Expose Pod Name and Namespace', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-13', title: 'Use the Downward API to Expose Resource Limits as Env Vars', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-14', title: 'Set a Pod Security Context (runAsUser, runAsGroup)', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-15', title: 'Set a Pod Security Context (fsGroup)', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-16', title: 'Configure a Container Security Context (readOnlyRootFilesystem)', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-17', title: 'Drop All Linux Capabilities from a Container', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-18', title: 'Add a Specific Linux Capability (NET_ADMIN)', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-19', title: 'Prevent Privilege Escalation in a Pod', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-20', title: 'Configure a Pod to Run in the Baseline PSA Profile', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-21', title: 'Configure a Pod to Run in the Restricted PSA Profile', difficulty: 'Advanced', estimatedTime: '1.5h' },
      { id: 'ckad-4-22', title: 'Use ResourceQuota to Enforce Namespace Limits', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-4-23', title: 'Use LimitRange to Set Default Resource Requests', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-4-24', title: 'Set Environment Variables Directly on a Container', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-25', title: 'Override a ConfigMap Value with a Direct Env Var', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-26', title: 'Use envFrom with a Secret for Bulk Injection', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-27', title: 'Run a Pod in a Custom Namespace with RBAC Access', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-28', title: 'Verify Permissions with kubectl auth can-i', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-29', title: 'Configure Admission Control with LimitRanger + Quota', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-4-30', title: 'Use an External Secret Store (Vault Agent Injector)', difficulty: 'Advanced', estimatedTime: '4h' },
      { id: 'ckad-4-31', title: 'Configure a Pod with Multiple Environment Sources', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-32', title: 'Hotload a ConfigMap Change Without Pod Restart', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-4-33', title: 'Create a TLS Secret and Use It in a Pod', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-34', title: 'Rotate a Secret and Update the Referencing Deployment', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-4-35', title: 'Configure a Pod with a Custom seccomp Profile', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-4-36', title: 'Verify that a Pod Cannot Write to Read-only Filesystem', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-37', title: 'Configure a CRD-backed Custom Resource for App Config', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-4-38', title: 'Validate Config Changes with a Dry-run Apply', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-4-39', title: 'Use Sealed Secrets to Store Secrets in Git Safely', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-4-40', title: 'Audit All Secret Access in a Namespace', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-4-41', title: 'Inject Sidecar Config via Mutating Admission Webhook', difficulty: 'Advanced', estimatedTime: '4h' },
      { id: 'ckad-4-42', title: 'Configure App to Read Config from Mounted ConfigMap Files', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-4-43', title: 'Use subPath to Mount a Single ConfigMap Key', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-44', title: 'Configure RBAC So a SA Can Only Get/List Pods', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-45', title: 'Debug 403 Forbidden Error for In-cluster API Call', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-46', title: 'Use PodPreset-style Injection via Kyverno Policy', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-4-47', title: 'Encrypt a Secret Value with kubeseal', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-4-48', title: 'Verify runAsNonRoot Enforcement in a Pod', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-4-49', title: 'Configure Pod to Run as a Specific UID:GID', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-4-50', title: 'Full Security Hardening Scenario — Restrict a Namespace End-to-end', difficulty: 'Advanced', estimatedTime: '4h' },

      // ─── Domain 5: Services and Networking (20%) ───
      { id: 'ckad-5-01', title: 'Expose a Pod with a ClusterIP Service', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-5-02', title: 'Expose a Deployment with a NodePort Service', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-5-03', title: 'Expose a Service with kubectl expose', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-5-04', title: 'Verify Service to Pod Connectivity with curl', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-5-05', title: 'Debug a Service with Wrong Label Selector', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-5-06', title: 'Create an Ingress with a Single HTTP Rule', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-07', title: 'Create an Ingress with Path-based Routing', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-08', title: 'Create an Ingress with Host-based Routing', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-09', title: 'Secure an Ingress with a TLS Secret', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-5-10', title: 'Configure Ingress Rewrite Annotation (nginx)', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-11', title: 'Create a Default-Deny Ingress NetworkPolicy', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-12', title: 'Allow Only Frontend → Backend Traffic via NetworkPolicy', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-5-13', title: 'Allow DNS Egress While Blocking All Other Egress', difficulty: 'Intermediate', estimatedTime: '1.5h' },
      { id: 'ckad-5-14', title: 'Restrict a Namespace to Accept Only Internal Traffic', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-15', title: 'Allow Traffic Only from a Specific Namespace', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-16', title: 'Test NetworkPolicy Enforcement with a Test Pod', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-17', title: 'Create a Headless Service and Verify Pod DNS Records', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-18', title: 'Use DNS to Connect Pods Across Namespaces', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-19', title: 'Resolve a Service by FQDN from Within a Pod', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-5-20', title: 'Configure Session Affinity on a Service', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-5-21', title: 'Inspect Endpoints Object Backing a Service', difficulty: 'Beginner', estimatedTime: '20m' },
      { id: 'ckad-5-22', title: 'Debug a Pod That Cannot Reach a Service', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-23', title: 'Debug Ingress Returning 404 — Misconfigured pathType', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-24', title: 'Configure an ExternalName Service to Alias an FQDN', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-5-25', title: 'Create a Multi-port Service and Target the Right Port', difficulty: 'Beginner', estimatedTime: '30m' },
      { id: 'ckad-5-26', title: 'Use NetworkPolicy to Protect a Database Pod', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-27', title: 'Configure Ingress Rate Limiting Annotation', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-28', title: 'Configure Internal Traffic Policy on a Service', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-29', title: 'Test Connectivity Between Two Services in Different Namespaces', difficulty: 'Intermediate', estimatedTime: '1h' },
      { id: 'ckad-5-30', title: 'Full-stack Networking Scenario: App → DB with NetworkPolicy + Ingress', difficulty: 'Advanced', estimatedTime: '3h' },
      { id: 'ckad-5-31', title: 'Full Exam Simulation — Timed Mock (Set 1)', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-32', title: 'Full Exam Simulation — Timed Mock (Set 2)', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-33', title: 'Full Exam Simulation — Timed Mock (Set 3)', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-34', title: 'Full Exam Simulation — Timed Mock (Set 4)', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-35', title: 'Full Exam Simulation — Timed Mock (Set 5)', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-36', title: 'Full Exam Simulation — Timed Mock (Set 6)', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-37', title: 'Full Exam Simulation — Timed Mock (Set 7)', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-38', title: 'Full Exam Simulation — Timed Mock (Set 8)', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-39', title: 'Full Exam Simulation — Timed Mock (Set 9)', difficulty: 'Advanced', estimatedTime: '2h' },
      { id: 'ckad-5-40', title: 'Killer.sh-style Final Practice Cluster Challenge', difficulty: 'Advanced', estimatedTime: '3h' },
    ]
  },

  // ─── Kubernetes Combo Labs ───────────────────────────────────────────────

  {
    id: "k8s-docker",
    title: "Kubernetes and Docker",
    icon: "Ship",
    skills: 48,
    coursesCount: 2,
    projectsCount: 20,
    description: "Master container orchestration from the ground up. Learn to build and optimize Docker images, deploy them onto a Kubernetes cluster, manage rolling updates, and operate the full container lifecycle.",
    color: "bg-blue-500",
    courses: [
      {
        id: "k8s-docker-images",
        title: "Building Production-Ready Docker Images",
        duration: "5 hours",
        level: "Intermediate",
        lessons: 20
      },
      {
        id: "k8s-docker-orchestration",
        title: "Orchestrating Containers with Kubernetes",
        duration: "8 hours",
        level: "Intermediate",
        lessons: 28
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Write a Multi-stage Dockerfile for a Node.js API",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "linux-server-setup",
        title: "Build and Tag an Image with Semantic Versioning",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Push an Image to Docker Hub / GHCR",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Run a Pod from a Custom Image on Kubernetes",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Configure imagePullSecrets for a Private Registry",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Deploy a Deployment and Perform a Rolling Update",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "linux-server-setup",
        title: "Roll Back a Bad Image Push",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Scan an Image for CVEs with Trivy Before Deploying",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "linux-server-setup",
        title: "Set Resource Requests and Limits on a Container",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Configure a Liveness and Readiness Probe",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "linux-server-setup",
        title: "Use a Sidecar Container for Log Shipping",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "linux-server-setup",
        title: "Run a Docker Compose App on Kubernetes with Kompose",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "linux-server-setup",
        title: "Build a Distroless Production Image",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "linux-server-setup",
        title: "Implement a GitHub Actions Pipeline: Build → Scan → Push → Deploy",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "linux-server-setup",
        title: "Set Up a Local Mirror Registry with containerd Pull-through Cache",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "linux-server-setup",
        title: "Configure Pod Security Context for a Non-root Container",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "linux-server-setup",
        title: "Run a Multi-container Pod (App + Nginx Reverse Proxy)",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "linux-server-setup",
        title: "Use Init Containers to Bootstrap App Config",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "linux-server-setup",
        title: "Implement Blue-Green Deploy with Two Image Tags",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "linux-server-setup",
        title: "Full Pipeline: Monorepo Build → Multi-arch Image → K8s Deploy",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      }
    ]
  },

  {
    id: "k8s-helm",
    title: "Kubernetes + Helm",
    icon: "Package",
    skills: 40,
    coursesCount: 2,
    projectsCount: 20,
    description: "Helm is the package manager for Kubernetes. You'll learn to install community charts, customize values, write your own charts from scratch, manage releases across environments with overlays, and publish a chart repository.",
    color: "bg-blue-700",
    courses: [
      {
        id: "helm-fundamentals",
        title: "Helm Fundamentals",
        duration: "5 hours",
        level: "Intermediate",
        lessons: 20
      },
      {
        id: "helm-advanced",
        title: "Writing and Publishing Helm Charts",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install Helm and Add the Bitnami Repository",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Deploy Nginx with Helm Install and Override Values",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Upgrade a Release to a New Chart Version",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Roll Back a Helm Release to a Previous Revision",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "linux-server-setup",
        title: "List and Inspect Release History with Helm History",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Create a Helm Chart from Scratch with Helm Create",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "linux-server-setup",
        title: "Template a Deployment with Values and Helpers",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "linux-server-setup",
        title: "Add a ConfigMap and Secret Template to Your Chart",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "linux-server-setup",
        title: "Write Chart Tests with Helm Test",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "linux-server-setup",
        title: "Lint and Dry-run a Chart with Helm Lint / --dry-run",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "linux-server-setup",
        title: "Use Helm Hooks for Pre-install DB Migration Jobs",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "linux-server-setup",
        title: "Manage Dev / Staging / Prod with Helmfile",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "linux-server-setup",
        title: "Render Templates for Multiple Environments with Kustomize + Helm",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "linux-server-setup",
        title: "Package and Publish a Chart to GitHub Pages OCI Registry",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "linux-server-setup",
        title: "Deploy a Full Microservices Stack with an Umbrella Chart",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "linux-server-setup",
        title: "Use Helm Secrets Plugin to Encrypt values.yaml",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "linux-server-setup",
        title: "Add Conditional Templates with if / range / with Blocks",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "linux-server-setup",
        title: "Write a Chart Dependency and Lock It with Helm Dependency",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "linux-server-setup",
        title: "Validate Chart Inputs with JSON Schema (values.schema.json)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "linux-server-setup",
        title: "CI Pipeline: Lint → Test → Package → Push on Every PR",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      }
    ]
  },

  {
    id: "k8s-terraform",
    title: "Kubernetes and Terraform",
    icon: "Layers",
    skills: 40,
    coursesCount: 2,
    projectsCount: 20,
    description: "Provision and manage Kubernetes clusters using Terraform, integrating with cloud providers and implementing GitOps-ready infrastructure as code pipelines.",
    color: "bg-purple-600",
    courses: [
      {
        id: "tf-k8s-provisioning",
        title: "Provisioning Kubernetes Clusters with Terraform",
        duration: "8 hours",
        level: "Advanced",
        lessons: 28
      },
      {
        id: "tf-k8s-workloads",
        title: "Managing Workloads with the Kubernetes Provider",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install Terraform and Configure the Azure Provider",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "aks-cluster-provisioning",
        title: "Provision an AKS Cluster with Terraform",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "eks-cluster-provisioning",
        title: "Provision an EKS Cluster with Terraform",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "aks-node-pool-configuration",
        title: "Add a Node Pool to an AKS Cluster via Terraform",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "terraform-state-management",
        title: "Store Terraform State in Azure Blob / S3 with Locking",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "kubernetes-deployment",
        title: "Use the Kubernetes Terraform Provider to Deploy a Namespace",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "deployment-and-service",
        title: "Deploy a Deployment and Service with the K8s Provider",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "helm-release-deployment",
        title: "Deploy a Helm Release via the Helm Terraform Provider",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "rbac-management",
        title: "Manage RBAC (Roles + RoleBindings) with Terraform",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "terraform-modules",
        title: "Use Terraform Modules to Reuse Cluster Configuration",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "environment-parameterization",
        title: "Parameterise Environments (dev/staging/prod) with Workspaces",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "terraform-cloud-integration",
        title: "Set Up Terraform Cloud for Remote Runs and Plan History",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "github-actions-integration",
        title: "Integrate Terraform with GitHub Actions (Plan on PR, Apply on Merge)",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "resource-import",
        title: "Import an Existing K8s Resource into Terraform State",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "drift-detection",
        title: "Drift Detection — Detect Manual Changes with terraform plan",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "cluster-destroy-and-recreate",
        title: "Destroy and Recreate a Cluster with Zero Data Loss",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "terratest-integration",
        title: "Use Terratest to Write Go Tests for Your Terraform Module",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "private-aks-cluster",
        title: "Provision a Private AKS Cluster with VNet Integration",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "cluster-autoscaler",
        title: "Manage Cluster Autoscaler Configuration via Terraform",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "full-iac-stack",
        title: "Full IaC Stack: VNet → AKS → Helm Apps → RBAC in One Plan",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      }
    ]
  },

  {
    id: "k8s-argocd",
    title: "Kubernetes + ArgoCD",
    icon: "GitBranch",
    skills: 40,
    coursesCount: 2,
    projectsCount: 20,
    description: "Learn GitOps with ArgoCD, including installation, application declaration, self-healing reconciliation, and integration with Sealed Secrets and Argo Rollouts.",
    color: "bg-orange-500",
    courses: [
      {
        id: "argocd-fundamentals",
        title: "GitOps Fundamentals with ArgoCD",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      },
      {
        id: "argocd-advanced",
        title: "Advanced ArgoCD and Multi-cluster Delivery",
        duration: "8 hours",
        level: "Advanced",
        lessons: 28
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install ArgoCD on a Kubernetes Cluster",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "github-connection",
        title: "Connect ArgoCD to a GitHub Repository",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "argocd-app-creation",
        title: "Create an ArgoCD Application from a YAML Manifest",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "auto-sync-enablement",
        title: "Enable Auto-sync and Self-healing on an Application",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "sync-triggering",
        title: "Trigger a Sync and Watch the Rollout in the ArgoCD UI",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "argocd-cli-management",
        title: "Manage an ArgoCD App Using the argocd CLI",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "helm-chart-deployment",
        title: "Deploy a Helm Chart via an ArgoCD Application",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "kustomize-deployment",
        title: "Deploy a kustomize Overlay via ArgoCD",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "secret-management",
        title: "Manage Secrets in Git with Sealed Secrets + ArgoCD",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "app-of-apps-pattern",
        title: "Implement the App of Apps Pattern",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "multi-cluster-delivery-setup",
        title: "Set Up an ApplicationSet for Multi-cluster Delivery",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "rbac-configuration",
        title: "Configure ArgoCD RBAC — Restrict Developers to One Namespace",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "sso-configuration",
        title: "Configure SSO Login to ArgoCD with GitHub OAuth",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "rollouts-configuration",
        title: "Set Up Argo Rollouts for Canary Deployments",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "blue-green-rollout-implementation",
        title: "Implement a Blue-Green Rollout with Argo Rollouts",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "analysis-template-implementation",
        title: "Add Analysis Templates to Auto-promote or Abort a Rollout",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "github-actions-integration",
        title: "Integrate ArgoCD with GitHub Actions for Image Tag Updates",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "notification-implementation",
        title: "Implement Notifications for Sync Success/Failure to Slack",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "disaster-recovery-plan",
        title: "Disaster Recovery — Restore Apps from Git After Cluster Wipe",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "full-gitops-platform-implementation",
        title: "Full GitOps Platform: ArgoCD + Sealed Secrets + Rollouts + Notifications",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      }
    ]
  },

  {
    id: "k8s-prometheus",
    title: "Kubernetes and Prometheus",
    icon: "Activity",
    skills: 40,
    coursesCount: 2,
    projectsCount: 20,
    description: "Learn to deploy and manage Prometheus in Kubernetes, write PromQL queries, configure alerting rules, and instrument applications for observability.",
    color: "bg-rose-600",
    courses: [
      {
        id: "prom-fundamentals",
        title: "Prometheus Fundamentals and PromQL",
        duration: "7 hours",
        level: "Intermediate",
        lessons: 26
      },
      {
        id: "prom-alerting",
        title: "Alerting, Recording Rules, and Federation",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Deploy kube-prometheus-stack with Helm",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "prometheus-ui-exploration",
        title: "Explore the Prometheus UI and Default Metrics",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "promql-cpu-usage",
        title: "Write a PromQL Query for CPU Usage by Pod",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "promql-http-request-rate",
        title: "Write a PromQL Query for HTTP Request Rate (rate())",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "recording-rule",
        title: "Create a Recording Rule to Pre-compute a Heavy Query",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "alerting-rule",
        title: "Create an Alerting Rule for High Pod Restart Count",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "alertmanager-routing",
        title: "Configure Alertmanager to Route Alerts to Slack",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "alertmanager-pagerduty",
        title: "Configure Alertmanager to Route Critical Alerts to PagerDuty",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "servicemonitor",
        title: "Create a ServiceMonitor to Scrape a Custom App",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "prometheus-client-library",
        title: "Instrument a Go App with the Prometheus Client Library",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "nodejs-instrumentation",
        title: "Instrument a Node.js App and Expose /metrics Endpoint",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "podmonitor",
        title: "Use a PodMonitor to Scrape a Sidecar Container",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "prometheus-remote-write",
        title: "Configure Prometheus Remote Write to Thanos",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "thanos-query",
        title: "Query Aggregated Metrics Across Clusters with Thanos Query",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "thanos-store",
        title: "Set Up Long-term Metric Storage with Thanos Store + Object Storage",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "silence-alert",
        title: "Silence a Non-actionable Alert in Alertmanager",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "slo-alert",
        title: "Write a Multi-window Multi-burn-rate SLO Alert",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "debug-missing-scrape-targets",
        title: "Debug Missing Scrape Targets in the Prometheus /targets Page",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "prometheus-operator-tls",
        title: "Configure Prometheus Operator TLS Scraping",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "full-observability-stack",
        title: "Full Observability Stack: Metrics + Alerts + SLOs + Thanos",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      }
    ]
  },

  {
    id: "k8s-grafana",
    title: "Kubernetes and Grafana",
    icon: "BarChart3",
    skills: 40,
    coursesCount: 2,
    projectsCount: 20,
    description: "Learn to build actionable insights with Grafana by creating dashboards, connecting data sources, configuring alerting, and exporting production-grade dashboards to Git.",
    color: "bg-amber-500",
    courses: [
      {
        id: "grafana-dashboards",
        title: "Building Grafana Dashboards",
        duration: "6 hours",
        level: "Intermediate",
        lessons: 22
      },
      {
        id: "grafana-advanced",
        title: "Alerting, Loki, and Unified Observability",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Deploy Grafana with Helm and Configure Persistence",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "prometheus-connection",
        title: "Connect Grafana to a Prometheus Data Source",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "cluster-overview-dashboard",
        title: "Import the Kubernetes Cluster Overview Dashboard (ID 315)",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "cpu-usage-panel",
        title: "Build a Time-series Panel for CPU Usage",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "requests-per-second-panel",
        title: "Build a Stat Panel for Total Requests per Second",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "namespace-filter-variable",
        title: "Add a Dashboard Variable to Filter by Namespace",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "top-memory-pods-panel",
        title: "Add a Table Panel Showing Top 10 Memory-using Pods",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "service-row-with-collapsed-panels",
        title: "Create a Row with Collapsed Panels for Each Service",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "error-rate-alert-rule",
        title: "Configure a Grafana Alert Rule for High Error Rate",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "slack-contact-point",
        title: "Route Grafana Alerts to a Slack Contact Point",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "loki-deployment",
        title: "Deploy Loki and Connect It as a Log Data Source",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "log-queries",
        title: "Query Kubernetes Pod Logs in Grafana Explore with LogQL",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "logs-and-metrics-correlation",
        title: "Correlate Logs and Metrics in a Single Dashboard Panel",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "tempo-deployment",
        title: "Deploy Tempo and Enable Distributed Tracing",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "tracing-link",
        title: "Link Traces from Grafana to Tempo from a Log Line",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "dashboards-as-code",
        title: "Provision Dashboards as Code via Grafana Operator / ConfigMap",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "dashboard-export",
        title: "Export and Version-control a Dashboard JSON in Git",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "slo-error-budget-dashboard",
        title: "Build a SLO / Error-budget Dashboard",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "public-dashboard-snapshot",
        title: "Share a Public Dashboard Snapshot",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "full-observability-platform",
        title: "Full Observability Platform: Metrics + Logs + Traces in One Dashboard",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      }
    ]
  },

  {
    id: "k8s-fluentd",
    title: "Kubernetes and Fluentd Log Management",
    icon: "FileText",
    skills: 35,
    coursesCount: 2,
    projectsCount: 20,
    description: "Centralize and structure logs emitted by your cluster with Fluentd. Learn to deploy Fluentd as a DaemonSet, parse and enrich log records, route logs to Elasticsearch and object storage, and build a pipeline for real-time log search.",
    color: "bg-teal-600",
    courses: [
      {
        id: "fluentd-basics",
        title: "Log Collection with Fluentd on Kubernetes",
        duration: "5 hours",
        level: "Intermediate",
        lessons: 18
      },
      {
        id: "fluentd-pipelines",
        title: "Building Reliable Log Pipelines",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Deploy Fluentd as a DaemonSet with Helm",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "collect-container-logs",
        title: "Collect All Container Logs from /var/log/containers",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "parse-json-log",
        title: "Parse a JSON-format Application Log with a Parser",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "parse-java-stack-trace",
        title: "Parse a Multi-line Java Stack Trace Log",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "add-kubernetes-metadata",
        title: "Add Kubernetes Metadata (namespace, pod, node) to Each Log",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "filter-health-check-noise",
        title: "Filter Out Health-check Noise with a grep Filter",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "route-logs-to-elasticsearch",
        title: "Route Logs to Elasticsearch with the Elasticsearch Output Plugin",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "route-logs-to-azure-blob-storage",
        title: "Route Logs to Azure Blob Storage (Azure Output Plugin)",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "route-logs-to-s3",
        title: "Route Logs to S3 with the S3 Output Plugin",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "configure-buffer-retry-policy",
        title: "Configure Buffer + Retry Policy for Reliability",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "route-critical-logs",
        title: "Route Critical Logs to a Separate Index",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "mask-pii-fields",
        title: "Mask PII Fields in Logs with a Record Transformer",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "deploy-fluent-bit",
        title: "Deploy Fluent Bit as a Lightweight Alternative on Edge Nodes",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "set-up-aggregator-pattern",
        title: "Set Up a Fluentd Aggregator Pattern (Forwarder → Aggregator)",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "monitor-fluentd-buffer-metrics",
        title: "Monitor Fluentd Buffer Metrics with Prometheus",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "handle-log-backpressure",
        title: "Handle Log Backpressure — Tune Buffer Size and Limits",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "add-structured-logging-pattern",
        title: "Add a Structured Logging Pattern to a Node.js App",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "configure-rbac",
        title: "Configure RBAC for the Fluentd ServiceAccount",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "rotate-log-output-files",
        title: "Rotate Log Output Files with the File Output Plugin",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "full-log-pipeline",
        title: "Full Log Pipeline: App → Fluent Bit → Fluentd → Elasticsearch → Grafana",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      }
    ]
  },

  {
    id: "k8s-istio",
    title: "Kubernetes + Istio",
    icon: "Network",
    skills: 45,
    coursesCount: 2,
    projectsCount: 20,
    description: "Istio provides a transparent service mesh for handling mTLS encryption, advanced traffic management, and distributed observability without modifying application code. This learning path covers deploying Istio, injecting sidecars, enforcing zero-trust mTLS policies, running canary and mirror traffic experiments, and integrating with Prometheus and Jaeger for full mesh telemetry.",
    color: "bg-indigo-600",
    courses: [
      {
        id: "istio-fundamentals",
        title: "Service Mesh Fundamentals with Istio",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      },
      {
        id: "istio-traffic",
        title: "Traffic Management and Security Policies",
        duration: "8 hours",
        level: "Advanced",
        lessons: 28
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install Istio with istioctl and Verify the Control Plane",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "automatic-sidecar-injection",
        title: "Enable Automatic Sidecar Injection on a Namespace",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "bookinfo-sample-app",
        title: "Deploy the Bookinfo Sample App and Explore the Mesh",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "traffic-routing-by-weight",
        title: "Create a VirtualService to Route Traffic by Weight",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "destination-rule-with-subsets",
        title: "Create a DestinationRule with Subsets (v1 / v2)",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "canary-release",
        title: "Run a Canary Release Using VirtualService Weight Splits",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "traffic-shadowing",
        title: "Mirror Live Traffic to a New Version (Traffic Shadowing)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "timeout-and-circuit-breaker",
        title: "Configure a Timeout and Circuit Breaker in a DestinationRule",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "inject-fault",
        title: "Inject a Fault (delay + abort) to Test Resilience",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "enforce-mtls",
        title: "Enforce Strict mTLS Across the Entire Mesh",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "authorization-policy",
        title: "Configure an AuthorizationPolicy to Deny All by Default",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "allow-specific-communication",
        title: "Allow Only Specific Service-to-service Communication",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "configure-gateway",
        title: "Configure a Gateway and VirtualService for Ingress Traffic",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "terminate-tls",
        title: "Terminate TLS at the Istio Ingress Gateway",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "configure-egress-gateway",
        title: "Configure an Egress Gateway to Control Outbound Traffic",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "collect-distributed-traces",
        title: "Collect Distributed Traces with Jaeger via Istio",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "view-mesh-topology",
        title: "View Mesh Topology in Kiali",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "configure-rate-limiting",
        title: "Configure Rate Limiting on a VirtualService",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "upgrade-istio",
        title: "Upgrade Istio with Canary Control Plane Strategy",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "full-mesh-setup",
        title: "Full Mesh Setup: mTLS + AuthPolicy + Canary + Traces + Kiali",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      }
    ]
  },

  {
    id: "k8s-nginx-ingress",
    title: "Kubernetes + NGINX Ingress",
    icon: "Globe",
    skills: 35,
    coursesCount: 2,
    projectsCount: 20,
    description: "Configure NGINX Ingress Controller for Kubernetes workloads, including host and path routing, TLS termination, rate limiting, IP allowlisting, and more.",
    color: "bg-green-600",
    courses: [
      {
        id: "nginx-ingress-basics",
        title: "NGINX Ingress Controller Fundamentals",
        duration: "5 hours",
        level: "Intermediate",
        lessons: 18
      },
      {
        id: "nginx-ingress-advanced",
        title: "Advanced Traffic Routing and Security",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "kni-01",
        title: "Install NGINX Ingress Controller with Helm",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "kni-02",
        title: "Create an Ingress for a Single Service",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "kni-03",
        title: "Configure Path-based Fan-out to Two Backends",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "kni-04",
        title: "Configure Host-based Virtual Hosting",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "kni-05",
        title: "Install cert-manager and Create a ClusterIssuer (Let's Encrypt)",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "kni-06",
        title: "Automate TLS Certificate Provisioning for an Ingress",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "kni-07",
        title: "Configure HTTP → HTTPS Redirect",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "kni-08",
        title: "Apply a Rate Limit Annotation (nginx.ingress.kubernetes.io/limit-rps)",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "kni-09",
        title: "Allow Traffic Only from a Specific IP Range (whitelist)",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "kni-10",
        title: "Configure Basic Auth on an Ingress",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "kni-11",
        title: "Configure a Custom Default Backend for 404 Errors",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "kni-12",
        title: "Enable CORS Headers on an Ingress",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "kni-13",
        title: "Configure Rewrite Rules with nginx.ingress.kubernetes.io/rewrite-target",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "kni-14",
        title: "Expose a gRPC Service Through an Ingress",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kni-15",
        title: "Expose a WebSocket Service Through an Ingress",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kni-16",
        title: "Configure Session Affinity (Sticky Sessions)",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "kni-17",
        title: "Configure Upstream Keepalive and Proxy Buffer Tuning",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kni-18",
        title: "Enable ModSecurity WAF on the Ingress Controller",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "kni-19",
        title: "Deploy Two Ingress Controller Classes (public + internal)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kni-20",
        title: "Full Routing Setup: TLS + Rate Limit + WAF + CORS + gRPC",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      }
    ]
  },

  {
    id: "k8s-keda",
    title: "Kubernetes and KEDA",
    icon: "Zap",
    skills: 35,
    coursesCount: 2,
    projectsCount: 20,
    description: "Learn to deploy KEDA, implement event-driven autoscaling, and build a fully event-driven architecture with Kubernetes.",
    color: "bg-yellow-500",
    courses: [
      {
        id: "keda-fundamentals",
        title: "Event-driven Autoscaling with KEDA",
        duration: "6 hours",
        level: "Intermediate",
        lessons: 22
      },
      {
        id: "keda-advanced",
        title: "Advanced Scalers and Scale-to-zero Patterns",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install KEDA with Helm",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "scaled-object-cron-trigger",
        title: "Create a ScaledObject Backed by a Cron Trigger",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "prometheus-metric-scaling",
        title: "Scale a Deployment Based on a Prometheus Metric",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "rabbitmq-queue-depth-scaling",
        title: "Scale a Worker Based on RabbitMQ Queue Depth",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "kafka-consumer-group-lag-scaling",
        title: "Scale a Consumer Based on Kafka Consumer Group Lag",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "azure-storage-queue-length-scaling",
        title: "Scale a Job Based on Azure Storage Queue Length",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "azure-service-bus-queue-scaling",
        title: "Scale a Deployment Based on Azure Service Bus Queue",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "scale-to-zero-with-keda",
        title: "Implement Scale-to-zero with KEDA ScaledObject",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "http-add-on-configuration",
        title: "Configure HTTP Add-on for HTTP-based Scaling",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "scaled-job-configuration",
        title: "Configure ScaledJob for Batch Processing on Events",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "min-max-replicas-configuration",
        title: "Set Min / Max Replicas and Cooldown Period",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "multiple-triggers-configuration",
        title: "Add Multiple Triggers to a Single ScaledObject",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "trigger-authentication-configuration",
        title: "Use TriggerAuthentication to Store Credentials in a Secret",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "cluster-trigger-authentication-configuration",
        title: "Use ClusterTriggerAuthentication for Cross-namespace Reuse",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "prometheus-grafana-monitoring",
        title: "Monitor KEDA Scaling Events with Prometheus + Grafana",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "debugging-scaled-object",
        title: "Debug a ScaledObject That Is Not Scaling (paused / no metrics)",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "keda-hpa-combination",
        title: "Combine KEDA with HPA for Hybrid Scaling",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "night-mode-scale-down-schedule",
        title: "Implement a Cost-saving Night-mode Scale-down Schedule",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "load-testing-keda-scaled-api",
        title: "Load Test a KEDA-scaled API and Observe Scale-out",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "full-event-driven-architecture",
        title: "Full Event-driven Architecture: Queue → KEDA → Worker → Scale-to-zero",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      }
    ]
  },

  {
    id: "k8s-vault",
    title: "Kubernetes + Vault",
    icon: "Lock",
    skills: 40,
    coursesCount: 2,
    projectsCount: 20,
    description: "Learn how to deploy Vault on Kubernetes, configure the Kubernetes auth method, use the Agent Injector and the Vault Secrets Operator to deliver secrets to pods, and implement PKI for automated certificate lifecycle.",
    color: "bg-slate-700",
    courses: [
      {
        id: "vault-k8s-basics",
        title: "Vault on Kubernetes: Auth and Secret Engines",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      },
      {
        id: "vault-k8s-dynamic",
        title: "Dynamic Secrets, PKI and the Vault Secrets Operator",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Deploy Vault on Kubernetes with Helm (Dev Mode)",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "vault-unseal",
        title: "Initialise and Unseal a Production Vault Cluster",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kubernetes-auth",
        title: "Configure the Kubernetes Auth Method",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "kv-write-read",
        title: "Write a Secret to KV v2 and Read It Back",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "vault-policy",
        title: "Configure a Vault Policy and Bind It to a ServiceAccount",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "vault-agent-injector",
        title: "Inject Secrets into a Pod via the Vault Agent Injector",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "vault-secrets-operator",
        title: "Use the Vault Secrets Operator to Sync Secrets to K8s Secrets",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "dynamic-postgres",
        title: "Configure Dynamic PostgreSQL Credentials with the Database Engine",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "dynamic-azure",
        title: "Configure Dynamic Azure Service Principal Credentials",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "dynamic-aws",
        title: "Configure Dynamic AWS IAM Credentials",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "vault-pki",
        title: "Set Up Vault PKI to Issue Short-lived TLS Certificates",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "cert-manager",
        title: "Configure cert-manager to Use Vault as a CA",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "secret-leases",
        title: "Configure Secret Leases, Renewals and Revocation",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "audit-logging",
        title: "Enable Audit Logging and Inspect Vault Access Logs",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "auto-unseal",
        title: "Configure Auto-unseal with Azure Key Vault",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "secret-versioning",
        title: "Implement Secret Versioning and Rollback with KV v2",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "vault-namespaces",
        title: "Configure Vault Namespaces for Multi-team Isolation",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "migrate-secrets",
        title: "Migrate Existing Kubernetes Secrets to Vault",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "monitor-vault",
        title: "Monitor Vault Health with Prometheus Metrics",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "full-secrets-platform",
        title: "Full Secrets Platform: Vault + Agent Injector + PKI + Dynamic DB Creds",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      }
    ]
  },

  {
    id: "k8s-opa",
    title: "Kubernetes + OPA",
    icon: "Shield",
    skills: 35,
    coursesCount: 2,
    projectsCount: 20,
    description: "Enforce security and compliance rules across every resource admission in Kubernetes using Open Policy Agent and Gatekeeper.",
    color: "bg-red-700",
    courses: [
      {
        id: "opa-rego",
        title: "Writing Policies in Rego",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      },
      {
        id: "opa-gatekeeper",
        title: "Enforcing Policy with OPA Gatekeeper",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install OPA Gatekeeper with Helm",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "rego-policy-allow-deny",
        title: "Write Your First Rego Policy (allow/deny)",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "opa-cli-policy-test",
        title: "Test a Rego Policy with the OPA CLI",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "constraint-template-block-privileged-pods",
        title: "Create a ConstraintTemplate to Block Privileged Pods",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "constraint-resource-limits",
        title: "Create a Constraint That Requires Resource Limits on All Containers",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "constraint-required-label",
        title: "Create a Constraint That Requires a Required Label on Namespaces",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "trusted-registry-allowlist",
        title: "Enforce a Trusted Registry Allowlist",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "run-as-non-root",
        title: "Enforce runAsNonRoot on All Pods",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "block-hostpath-volume-mounts",
        title: "Block hostPath Volume Mounts",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "block-hostnetwork-hostpid",
        title: "Block hostNetwork and hostPID on Pods",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "gatekeeper-warn-mode",
        title: "Set Gatekeeper to Warn Mode for a Constraint",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "exempt-system-namespace",
        title: "Exempt a System Namespace from a Constraint",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "conftest-validation",
        title: "Use conftest to Validate Manifests in a CI Pipeline",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "ingress-domain-allowlist",
        title: "Write a Policy That Enforces Ingress Domain Allowlist",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "unique-ingress-hostnames",
        title: "Write a Policy to Enforce Unique Ingress Hostnames",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "gatekeeper-mutations",
        title: "Use Gatekeeper Mutations to Inject a Sidecar Automatically",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "audit-policy-violations",
        title: "Audit Existing Resources for Policy Violations",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "kyverno-policy-engine",
        title: "Use Kyverno as an Alternative Policy Engine",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "opa-unit-tests",
        title: "Build a Policy Test Suite with OPA Unit Tests",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "full-policy-framework",
        title: "Full Policy Framework: Gatekeeper + conftest CI Gate + Audit + Mutations",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      }
    ]
  },

  {
    id: "k8s-kubecost",
    title: "Kubernetes and Kubecost Cost Management",
    icon: "DollarSign",
    skills: 30,
    coursesCount: 2,
    projectsCount: 20,
    description: "Gain real-time cost visibility and control in Kubernetes environments with Kubecost. Learn to configure cloud billing integration, allocate costs to teams, set budget alerts, and identify wasted spend.",
    color: "bg-emerald-600",
    courses: [
      {
        id: "kubecost-visibility",
        title: "Kubernetes Cost Visibility with Kubecost",
        duration: "5 hours",
        level: "Intermediate",
        lessons: 18
      },
      {
        id: "kubecost-finops",
        title: "FinOps Practices and Chargeback Modelling",
        duration: "5 hours",
        level: "Advanced",
        lessons: 18
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install Kubecost with Helm",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "kubecost-ui-exploration",
        title: "Explore the Kubecost UI — Cluster, Namespaces, Deployments",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "azure-cost-export",
        title: "Configure Cloud Billing Integration (Azure Cost Export)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "aws-cost-export",
        title: "Configure Cloud Billing Integration (AWS Cost and Usage Report)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cost-allocation",
        title: "Allocate Costs to Teams Using Namespace Labels",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "budget-alert",
        title: "Set a Budget Alert for a Namespace",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "top-expensive-deployments",
        title: "Identify the Top 5 Most Expensive Deployments",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "right-sizing",
        title: "Identify Idle / Unused Resources (right-sizing)",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "resource-quota",
        title: "Implement a Resource Quota to Enforce Cost Ceiling",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "allocation-api",
        title: "Query Kubecost Allocation API Programmatically",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "grafana-dashboard",
        title: "Export Cost Data to a Grafana Dashboard",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "savings-recommendations",
        title: "Configure Savings Recommendations and Apply Right-sizing",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "multi-cluster-environment",
        title: "Set Up Kubecost for a Multi-cluster Environment",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "spot-vs-on-demand",
        title: "Model Spot vs On-demand Node Cost Comparison",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cost-report-email",
        title: "Schedule a Cost Report Email with the Kubecost API",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "shared-cost-allocation",
        title: "Configure Shared Cost Allocation (cluster overhead split)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "chargeback-report",
        title: "Implement a Chargeback Report Exported to CSV",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "node-pool-scale-down",
        title: "Use Kubecost Turndown to Schedule Node Pool Scale-down",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "slack-alerts",
        title: "Set Up Slack Alerts for Spend Anomalies",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "full-finops-platform",
        title: "Full FinOps Platform: Kubecost + Cloud Billing + Grafana + Chargeback Reports",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      }
    ]
  },

  {
    id: "k8s-crossplane",
    title: "Kubernetes and Crossplane",
    icon: "Layers",
    skills: 45,
    coursesCount: 2,
    projectsCount: 20,
    description: "Crossplane turns Kubernetes into a Universal Control Plane for all your cloud infrastructure. You'll learn to install Crossplane, provision Azure and AWS resources as Kubernetes CRDs, build Compositions and CompositeResourceDefinitions, publish self-service platform APIs for developers, and implement the full Platform Engineering workflow.",
    color: "bg-sky-600",
    courses: [
      {
        id: "crossplane-basics",
        title: "Crossplane Fundamentals and Cloud Providers",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      },
      {
        id: "crossplane-compositions",
        title: "Compositions, XRDs, and Platform APIs",
        duration: "8 hours",
        level: "Advanced",
        lessons: 28
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install Crossplane and the Azure Provider",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "azure-provider-config",
        title: "Configure Azure Provider Credentials via a ProviderConfig",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "azure-resource-group",
        title: "Provision an Azure Resource Group as a Managed Resource",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "azure-postgresql",
        title: "Provision an Azure PostgreSQL Flexible Server",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "azure-storage-account",
        title: "Provision an Azure Storage Account and Blob Container",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "aks-cluster",
        title: "Provision an AKS Cluster via a Crossplane Managed Resource",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "aws-provider-install",
        title: "Install the AWS Provider and Provision an S3 Bucket",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "aws-rds-postgresql",
        title: "Provision an RDS PostgreSQL Instance on AWS",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "composition-bundle-db-secret",
        title: "Create a Composition That Bundles a DB + Secret",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "composite-resource-definition",
        title: "Define a CompositeResourceDefinition (XRD) for a Platform API",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "claim-based-api",
        title: "Publish a Claim-based API for Developer Self-service",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "observe-patch-resources",
        title: "Observe and Patch Resources in a Composition",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "debug-managed-resource",
        title: "Debug a Managed Resource Stuck in Creating State",
        difficulty: "Advanced",
        estimatedTime: "1.5 hours"
      },
      {
        id: "rbac-configuration",
        title: "Configure RBAC for Platform Consumers vs Platform Admins",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "configuration-packages",
        title: "Use Configuration Packages to Distribute Compositions",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "crossplane-package-publish",
        title: "Publish a Crossplane Package to a Registry",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "multi-cloud-composition",
        title: "Implement a Multi-cloud Composition (Azure + AWS)",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "argocd-integration",
        title: "Integrate ArgoCD with Crossplane for GitOps Infrastructure",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "prometheus-monitoring",
        title: "Monitor Crossplane Resources with Prometheus",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "full-platform-engineering",
        title: "Full Platform Engineering: XRD + Composition + ArgoCD + Dev Self-service",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      }
    ]
  },

  {
    id: "k8s-cilium",
    title: "Kubernetes + Cilium Networking and Security",
    icon: "Shield",
    skills: 40,
    coursesCount: 2,
    projectsCount: 20,
    description: "Learn to install Cilium as the CNI, enforce network policies, enable mutual authentication, and deploy Hubble for real-time network flow visibility in Kubernetes.",
    color: "bg-orange-600",
    courses: [
      {
        id: "cilium-networking",
        title: "eBPF Networking with Cilium",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      },
      {
        id: "cilium-security",
        title: "Identity-aware Security and Hubble Observability",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install Cilium as the CNI and Verify Node Connectivity",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "cilium-proxy-free",
        title: "Replace kube-proxy with Cilium eBPF (kube-proxy free)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-l3-l4-policy",
        title: "Apply a Cilium L3/L4 NetworkPolicy (allow by identity)",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "cilium-l7-policy",
        title: "Apply a Cilium L7 HTTP NetworkPolicy (allow GET /api only)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-dns-policy",
        title: "Apply a DNS-based Egress Policy (allow only *.azure.com)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-mutual-auth",
        title: "Enable Mutual Authentication (mTLS) Between Two Services",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-hubble-deploy",
        title: "Deploy Hubble and Inspect Live Network Flows",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "cilium-hubble-cli",
        title: "Use the Hubble CLI to Filter Flows by Namespace/Pod",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "cilium-hubble-ui",
        title: "View the Service Map in the Hubble UI",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "cilium-debug-flow",
        title: "Debug a Dropped Flow in Hubble",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-cluster-mesh",
        title: "Configure Cilium Cluster Mesh for Two Clusters",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "cilium-global-services",
        title: "Enable Global Services Across a Cluster Mesh",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-bandwidth-management",
        title: "Configure Bandwidth Management (Egress Rate Limiting)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-wireguard",
        title: "Enable Encrypted Pod-to-pod Traffic with WireGuard",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-ipam-azure",
        title: "Configure IPAM with Azure IPAM for AKS",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-lb-ipam",
        title: "Enable the Cilium Load Balancer IP Address Management (LB-IPAM)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-connectivity-test",
        title: "Run the Cilium Connectivity Test Suite",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "cilium-prometheus-grafana",
        title: "Monitor Cilium with Prometheus and Grafana",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "cilium-clusterwide-policy",
        title: "Apply a CiliumClusterwideNetworkPolicy for Global Deny-all",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "cilium-full-security-stack",
        title: "Full Network Security Stack: Cilium + L7 Policies + mTLS + Hubble + Cluster Mesh",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      }
    ]
  },

  {
    id: "k8s-kubeflow",
    title: "Kubernetes and Kubeflow",
    icon: "Cpu",
    skills: 45,
    coursesCount: 2,
    projectsCount: 20,
    description: "Learn to deploy Kubeflow Pipelines, author and run DAG-based pipelines, train models with distributed training operators, and serve models with KFServing on your own Kubernetes cluster.",
    color: "bg-cyan-600",
    courses: [
      {
        id: "kubeflow-pipelines",
        title: "Kubeflow Pipelines",
        duration: "8 hours",
        level: "Advanced",
        lessons: 28
      },
      {
        id: "kubeflow-training",
        title: "Distributed Training and Model Serving",
        duration: "8 hours",
        level: "Advanced",
        lessons: 28
      }
    ],
    projects: [
      {
        id: "k8s-kubeflow-01",
        title: "Install Kubeflow Pipelines on a Kubernetes Cluster",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "k8s-kubeflow-02",
        title: "Create a Simple One-step Pipeline with the KFP SDK",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "k8s-kubeflow-03",
        title: "Build a Multi-step DAG Pipeline (preprocess → train → evaluate)",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "k8s-kubeflow-04",
        title: "Pass Data Between Components Using Artifacts",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "k8s-kubeflow-05",
        title: "Run a Pipeline with Persistent Volume Claim for Data Storage",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "k8s-kubeflow-06",
        title: "Schedule a Recurring Pipeline Run",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "k8s-kubeflow-07",
        title: "Track Metrics and Artifacts in the Kubeflow UI",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "k8s-kubeflow-08",
        title: "Train a PyTorch Model with the PyTorchJob Operator",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "k8s-kubeflow-09",
        title: "Train a TensorFlow Model with the TFJob Operator",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "k8s-kubeflow-10",
        title: "Run Distributed Training Across Multiple GPU Nodes",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "k8s-kubeflow-11",
        title: "Use Katib for Automated Hyperparameter Tuning",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "k8s-kubeflow-12",
        title: "Configure Katib with a Custom Search Algorithm",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "k8s-kubeflow-13",
        title: "Serve a Model with the KServe InferenceService",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "k8s-kubeflow-14",
        title: "A/B Test Two Model Versions with KServe Canary",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "k8s-kubeflow-15",
        title: "Monitor Prediction Latency and Throughput with Prometheus",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "k8s-kubeflow-16",
        title: "Use Kubeflow Notebooks for Interactive Data Science",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "k8s-kubeflow-17",
        title: "Build an End-to-end Training Pipeline with MLflow Tracking",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "k8s-kubeflow-18",
        title: "Implement a Feature Store Integration with Feast",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "k8s-kubeflow-19",
        title: "Set Up Multi-tenancy with Kubeflow Profiles and RBAC",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "k8s-kubeflow-20",
        title: "Full MLOps Pipeline: Kubeflow Pipelines + Katib + KServe + Monitoring",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      }
    ]
  },

  {
    id: "k8s-mlflow",
    title: "Kubernetes and MLflow",
    icon: "BarChart3",
    skills: 35,
    coursesCount: 2,
    projectsCount: 20,
    description: "Learn to deploy MLflow on Kubernetes, track experiments, package models, and deploy them to production.",
    color: "bg-blue-500",
    courses: [
      {
        id: "mlflow-tracking",
        title: "Experiment Tracking with MLflow",
        duration: "6 hours",
        level: "Intermediate",
        lessons: 22
      },
      {
        id: "mlflow-deployment",
        title: "Model Registry and Production Serving",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Deploy the MLflow Tracking Server on Kubernetes",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "azure-blob-storage",
        title: "Configure Azure Blob Storage as the Artifact Store",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "s3-artifact-store",
        title: "Configure S3 as the Artifact Store",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "postgresql-backend",
        title: "Configure PostgreSQL as the MLflow Backend Store",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "log-training-run",
        title: "Log a Training Run with Parameters and Metrics",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "log-trained-model",
        title: "Log a Trained Model as an Artifact",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "compare-runs",
        title: "Compare Two Runs in the MLflow UI",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "register-model",
        title: "Register a Model in the MLflow Model Registry",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "transition-model",
        title: "Transition a Model from Staging to Production",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "serve-model",
        title: "Serve a Registered Model with mlflow models serve",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "build-docker-image",
        title: "Build a Docker Image from a Registered MLflow Model",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "deploy-model-container",
        title: "Deploy a Model Container as a Kubernetes Deployment + Service",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "configure-authentication",
        title: "Configure Authentication on the MLflow Tracking Server",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "integrate-kubeflow",
        title: "Integrate MLflow with a Kubeflow Pipeline Step",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "auto-log-scikit-learn",
        title: "Auto-log a scikit-learn Experiment with mlflow.autolog()",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "hyperparameter-grid-search",
        title: "Run a Hyperparameter Grid Search and Log All Runs",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "mlflow-projects-format",
        title: "Use the MLflow Projects Format to Reproduce a Training Run",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "trigger-model-promotion",
        title: "Trigger Model Promotion via GitHub Actions on New Best Score",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "monitor-served-model",
        title: "Monitor a Served Model for Data Drift with Evidently",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "full-ml-lifecycle",
        title: "Full ML Lifecycle: Train → Track → Register → Containerise → Serve → Monitor",
        difficulty: "Advanced",
        estimatedTime: "6 hours"
      }
    ]
  },

  {
    id: "k8s-kserve",
    title: "Kubernetes and KServe",
    icon: "Cpu",
    skills: 40,
    coursesCount: 2,
    projectsCount: 20,
    description: "KServe is a standard model inference platform for Kubernetes, providing serverless, auto-scaling model serving for various machine learning frameworks. This learning path covers deploying InferenceServices, running canary and shadow deployments, enabling GPU scheduling, and building production-grade serving infrastructure.",
    color: "bg-violet-600",
    courses: [
      {
        id: "kserve-basics",
        title: "Model Serving with KServe",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      },
      {
        id: "kserve-advanced",
        title: "Canary Rollouts, Transformers, and LLM Serving",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Install KServe with the Knative Serverless Stack",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "scikit-learn-deployment",
        title: "Deploy a scikit-learn Model with an InferenceService",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "tensorflow-deployment",
        title: "Deploy a TensorFlow SavedModel with an InferenceService",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "pytorch-deployment",
        title: "Deploy a PyTorch TorchServe Model",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "onnx-deployment",
        title: "Deploy an ONNX Model",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "inference-request",
        title: "Send an Inference Request with curl and Inspect the Response",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "canary-traffic-split",
        title: "Enable Canary Traffic Split Between Two Model Versions",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "shadow-deployment",
        title: "Configure Shadow Deployment for Safe Model Testing",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "scale-to-zero",
        title: "Configure Scale-to-zero with Knative Serving",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "gpu-scheduling",
        title: "Configure GPU Node Scheduling for a Model",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "transformer-configuration",
        title: "Add a Transformer to Pre-process Requests Before Inference",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "explainer-configuration",
        title: "Add an Explainer (SHAP) to an InferenceService",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "tls-configuration",
        title: "Enable TLS on an InferenceService Endpoint",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "prediction-metrics",
        title: "Monitor Prediction Metrics with Prometheus + Grafana",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "model-storage",
        title: "Configure Model Storage from Azure Blob / S3",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "llm-deployment",
        title: "Deploy an LLM (Llama 2) with KServe Hugging Face Runtime",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "custom-runtime",
        title: "Implement a Custom Runtime for a Proprietary Model Format",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "multi-model-serving",
        title: "Set Up Multi-model Serving on a Single Inference Server",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "request-batching",
        title: "Configure Request Batching for High-throughput Inference",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "full-serving-platform",
        title: "Full Serving Platform: KServe + Canary + GPU + Transformer + Monitoring",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      }
    ]
  },

  {
    id: "k8s-ollama",
    title: "Kubernetes and Ollama",
    icon: "Cpu",
    skills: 35,
    coursesCount: 2,
    projectsCount: 20,
    description: "Deploy and operate Ollama on Kubernetes for private LLM serving. Learn to deploy Ollama as a GPU-accelerated Deployment, expose inference via an OpenAI-compatible API, implement model caching, auto-scale with KEDA, and more.",
    color: "bg-gray-700",
    courses: [
      {
        id: "ollama-deploy",
        title: "Deploying LLMs on Kubernetes with Ollama",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      },
      {
        id: "ollama-scale",
        title: "Scaling and Operating Private LLM Serving with Ollama",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Deploy Ollama as a Kubernetes Deployment with a Persistent Volume Claim",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "pull-llama-model",
        title: "Pull and Run a Llama 3 Model Inside the Ollama Pod",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "pull-mistral-model",
        title: "Pull and Run Mistral 7B Inside the Ollama Pod",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "expose-ollama-service",
        title: "Expose Ollama via a ClusterIP Service",
        difficulty: "Beginner",
        estimatedTime: "20 minutes"
      },
      {
        id: "send-chat-request",
        title: "Send a Chat Completion Request via curl to the Ollama API",
        difficulty: "Beginner",
        estimatedTime: "30 minutes"
      },
      {
        id: "use-openai-api",
        title: "Use the OpenAI-compatible API Endpoint from a Python App",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "pre-pull-models",
        title: "Pre-pull Models at Startup with an Init Container",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "configure-gpu-resources",
        title: "Configure GPU Resource Requests on the Ollama Deployment",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "deploy-gpu-node-pool",
        title: "Deploy Ollama on a GPU Node Pool (AKS / EKS)",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "persist-model-files",
        title: "Persist Model Files Across Pod Restarts with a Persistent Volume Claim",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "expose-ollama-externally",
        title: "Expose Ollama Externally via NGINX Ingress with Authentication",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "scale-ollama-with-keda",
        title: "Scale Ollama with KEDA Based on Request Queue Depth",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "deploy-open-webui",
        title: "Deploy Open WebUI as a Chat Front-end for Ollama",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "deploy-litellem-proxy",
        title: "Deploy LiteLLM as a Proxy in Front of Multiple Ollama Pods",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "monitor-ollama-latency",
        title: "Monitor Ollama Request Latency with Prometheus + Grafana",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "run-fine-tuned-model",
        title: "Run a Fine-tuned Model (Modelfile) in Ollama",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "implement-rag-pipeline",
        title: "Implement a RAG Pipeline Using Ollama + Chroma on Kubernetes",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "implement-rate-limiting",
        title: "Implement Rate Limiting on the Ollama Ingress",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "hot-swap-model",
        title: "Use a ConfigMap to Hot-swap the Default Ollama Model",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "full-private-llm-platform",
        title: "Full Private LLM Platform: Ollama + Open WebUI + LiteLLM + KEDA + GPU",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      }
    ]
  },

  {
    id: "k8s-envoy",
    title: "Kubernetes and Envoy",
    icon: "Network",
    skills: 40,
    coursesCount: 2,
    projectsCount: 20,
    description: "Learn to deploy Envoy as a high-performance L7 proxy, configure routes, clusters, and listeners via xDS API, and apply traffic management features like retries, circuit breaking, and rate limiting.",
    color: "bg-purple-700",
    courses: [
      {
        id: "envoy-fundamentals",
        title: "Envoy Proxy Fundamentals",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      },
      {
        id: "envoy-xds",
        title: "xDS Dynamic Configuration and Traffic Management",
        duration: "7 hours",
        level: "Advanced",
        lessons: 26
      }
    ],
    projects: [
      {
        id: "linux-server-setup",
        title: "Deploy Envoy as a Sidecar Proxy Alongside a Service",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "static-listener-config",
        title: "Configure a Static Listener and Route to a Cluster",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "weighted-routing-config",
        title: "Configure Weighted Routing Between Two Upstream Clusters",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "health-check-config",
        title: "Configure a Health Check on an Upstream Cluster",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "retry-config",
        title: "Configure Retries and Retry Budget on a Route",
        difficulty: "Intermediate",
        estimatedTime: "1.5 hours"
      },
      {
        id: "circuit-breaker-config",
        title: "Configure a Circuit Breaker (Outlier Detection)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "global-rate-limit-config",
        title: "Configure a Global Rate Limit Filter",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "local-rate-limit-config",
        title: "Configure a Local Rate Limit Filter on a Route",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "timeout-config",
        title: "Configure Timeouts (connection + stream) on a Route",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "mtls-config",
        title: "Enable mTLS Between Envoy Sidecars",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "http2-grpc-proxying",
        title: "Configure HTTP/2 and gRPC Proxying",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "grpc-json-transcoding",
        title: "Configure gRPC-JSON Transcoding",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "access-logging",
        title: "Configure Access Logging to stdout (JSON format)",
        difficulty: "Beginner",
        estimatedTime: "45 minutes"
      },
      {
        id: "distributed-tracing",
        title: "Enable Distributed Tracing with Zipkin/Jaeger via Envoy",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "prometheus-stats",
        title: "Expose Envoy Stats to Prometheus via the /stats/prometheus Endpoint",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "envoy-admin-api",
        title: "Use the Envoy Admin API to Inspect Live Config and Stats",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "dynamic-configuration",
        title: "Implement Dynamic Configuration via an xDS Control Plane",
        difficulty: "Advanced",
        estimatedTime: "4 hours"
      },
      {
        id: "contour-deployment",
        title: "Deploy Contour as a Kubernetes-native Envoy Ingress",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "custom-filter",
        title: "Write a Custom Envoy Filter in WebAssembly (Wasm)",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      },
      {
        id: "full-l7-traffic-stack",
        title: "Full L7 Traffic Stack: Envoy Edge + Rate Limit + Tracing + Circuit Breaker",
        difficulty: "Advanced",
        estimatedTime: "7 hours"
      }
    ]
  },

  {
    id: "k8s-inference-gateway",
    title: "Kubernetes Inference Gateway",
    icon: "Zap",
    skills: 35,
    coursesCount: 2,
    projectsCount: 20,
    description: "Learn to deploy, configure, and manage the Kubernetes Inference Gateway (KIG) for routing, load-balancing, and managing large language model (LLM) inference traffic.",
    color: "bg-pink-600",
    courses: [
      {
        id: "kig-fundamentals",
        title: "Kubernetes Inference Gateway Fundamentals",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      },
      {
        id: "kig-advanced",
        title: "Multi-model Routing, Rate Limiting, and Observability",
        duration: "6 hours",
        level: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "kig-linux-server-setup",
        title: "Install Kubernetes Inference Gateway CRDs and Controller",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-vllm-backend-deployment",
        title: "Deploy a vLLM Backend as a Kubernetes Deployment",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-model-registration",
        title: "Register a Model Backend with an InferenceModel Resource",
        difficulty: "Advanced",
        estimatedTime: "1.5 hours"
      },
      {
        id: "kig-inference-pool-creation",
        title: "Create an InferencePool to Group Multiple Model Replicas",
        difficulty: "Advanced",
        estimatedTime: "1.5 hours"
      },
      {
        id: "kig-routing-requests",
        title: "Route Requests to a Specific Model via a Gateway HTTPRoute",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-openai-chat-completion",
        title: "Send an OpenAI-compatible Chat Completion Request via KIG",
        difficulty: "Intermediate",
        estimatedTime: "1 hour"
      },
      {
        id: "kig-load-balancing",
        title: "Configure Load Balancing Across Two vLLM Replicas",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-rate-limiting",
        title: "Implement Model-level Rate Limiting (tokens per minute)",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-token-budget-enforcement",
        title: "Implement per-user Token Budget Enforcement",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "kig-header-based-routing",
        title: "Route to a Different Model Based on Request Header",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-ab-routing",
        title: "A/B Route Traffic Between Two LLM Models",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-prefix-caching",
        title: "Configure Prefix Caching Awareness for KV Cache Efficiency",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "kig-keda-scaling",
        title: "Scale a vLLM Backend with KEDA on GPU Utilisation",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      },
      {
        id: "kig-prometheus-metrics",
        title: "Observe Token Throughput and TTFT with Prometheus Metrics",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-grafana-dashboard",
        title: "Build a Grafana Dashboard for LLM Serving RED Metrics",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-circuit-breaking",
        title: "Implement Circuit Breaking When a Model Backend is Overloaded",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-tls-termination",
        title: "Configure TLS Termination at the Inference Gateway",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-ollama-deployment",
        title: "Deploy Ollama as a Backend Behind KIG",
        difficulty: "Advanced",
        estimatedTime: "2 hours"
      },
      {
        id: "kig-semantic-routing",
        title: "Implement Semantic Routing (route by topic/intent) via an Ext Proc Filter",
        difficulty: "Advanced",
        estimatedTime: "5 hours"
      },
      {
        id: "kig-full-routing-platform",
        title: "Full LLM Routing Platform: KIG + vLLM + Ollama + Rate Limit + Observability",
        difficulty: "Advanced",
        estimatedTime: "8 hours"
      }
    ]
  },
  {
    id: "ai-engineering",
    title: "AI Engineering",
    icon: "Brain",
    color: "bg-blue-600",
    skills: 85,
    coursesCount: 3,
    projectsCount: 3,
    description: "Master modern AI systems development. Build robust RAG pipelines, design self-correcting agentic workflows, and orchestrate multi-agent applications using standard tooling.",
    courses: [
      {
        id: "ai-eng-fundamentals",
        title: "LLM Foundations & Prompt Engineering",
        duration: "5 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 10
      },
      {
        id: "ai-eng-rag-systems",
        title: "Building Retrieval-Augmented Generation (RAG) Systems",
        duration: "8 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 15
      },
      {
        id: "ai-eng-agentic-frameworks",
        title: "Agentic AI Workflows & Multi-Agent Orchestration",
        duration: "12 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 20
      }
    ],
    projects: [
      {
        id: "ai-eng-lab-openai-api",
        title: "Ollama Local OpenAI API Sandbox",
        difficulty: "Beginner",
        estimatedTime: "1 hour"
      },
      {
        id: "ai-eng-lab-chromadb-rag",
        title: "ChromaDB RAG Pipeline Implementation",
        difficulty: "Intermediate",
        estimatedTime: "2 hours"
      },
      {
        id: "ai-eng-lab-langgraph-agents",
        title: "Self-Correcting Coding Agent with LangGraph",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      }
    ]
  },
  {
    id: "aws-ml-engineering",
    title: "AWS Machine Learning Engineering",
    icon: "Cloud",
    color: "bg-amber-500",
    skills: 90,
    coursesCount: 3,
    projectsCount: 3,
    description: "Learn to build, train, optimize, and deploy machine learning models on Amazon Web Services using SageMaker, Pipelines, Feature Store, and Triton Inference Server.",
    courses: [
      {
        id: "aws-ml-sage-maker",
        title: "Model Development with AWS SageMaker",
        duration: "6 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 12
      },
      {
        id: "aws-ml-pipelines",
        title: "SageMaker Pipelines & Feature Store",
        duration: "10 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 18
      },
      {
        id: "aws-ml-production",
        title: "Deploying Models to Production on AWS",
        duration: "14 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 25
      }
    ],
    projects: [
      {
        id: "aws-ml-lab-sagemaker-train",
        title: "SageMaker Classifier Training Job",
        difficulty: "Beginner",
        estimatedTime: "1.5 hours"
      },
      {
        id: "aws-ml-lab-sagemaker-pipeline",
        title: "SageMaker Pipeline Orchestration",
        difficulty: "Intermediate",
        estimatedTime: "2.5 hours"
      },
      {
        id: "aws-ml-lab-triton-serving",
        title: "SageMaker Triton Multi-Model Endpoints",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      }
    ]
  },
  {
    id: "ml-optimisation",
    title: "Machine Learning Optimisation",
    icon: "Zap",
    color: "bg-teal-600",
    skills: 95,
    coursesCount: 3,
    projectsCount: 3,
    description: "Deep dive into resource-efficient machine learning. Study quantization, structural pruning, TensorRT compilation, and high-throughput LLM serving via DeepSpeed.",
    courses: [
      {
        id: "ml-opt-quantization",
        title: "Quantization, Pruning, & Distillation",
        duration: "5 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 10
      },
      {
        id: "ml-opt-hardware-acceleration",
        title: "Hardware Acceleration: GPUs, TPUs & TensorRT",
        duration: "9 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 16
      },
      {
        id: "ml-opt-vllm-serving",
        title: "High-Throughput LLM Serving with vLLM & DeepSpeed",
        duration: "12 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 22
      }
    ],
    projects: [
      {
        id: "ml-opt-lab-quantize-gguf",
        title: "HuggingFace to GGUF Model Quantization",
        difficulty: "Beginner",
        estimatedTime: "1.5 hours"
      },
      {
        id: "ml-opt-lab-tensorrt-convert",
        title: "ONNX to TensorRT GPU Engine Conversion",
        difficulty: "Intermediate",
        estimatedTime: "2.5 hours"
      },
      {
        id: "ml-opt-lab-vllm-deepspeed",
        title: "High-Throughput Inference with vLLM & DeepSpeed",
        difficulty: "Advanced",
        estimatedTime: "3 hours"
      }
    ]
  },
  {
    id: "kafka-mlops",
    title: "Data Streaming & MLOps",
    icon: "Infinity",
    color: "bg-indigo-600",
    skills: 110,
    coursesCount: 3,
    projectsCount: 3,
    description: "Design and implement event-driven machine learning systems. Deploy Apache Kafka streaming pipelines, compute real-time features, and build automated drift-detection mechanisms.",
    courses: [
      {
        id: "kafka-mlops-streaming",
        title: "Real-Time Data Streaming with Apache Kafka",
        duration: "6 hours",
        level: "Beginner",
        difficulty: "Beginner",
        lessons: 12
      },
      {
        id: "kafka-mlops-feature-calculation",
        title: "Real-time Feature Calculation with Kafka Streams & Flink",
        duration: "10 hours",
        level: "Intermediate",
        difficulty: "Intermediate",
        lessons: 18
      },
      {
        id: "kafka-mlops-deployment",
        title: "Continuous Delivery & Drift Detection in Event-Driven MLOps",
        duration: "12 hours",
        level: "Advanced",
        difficulty: "Advanced",
        lessons: 20
      }
    ],
    projects: [
      {
        id: "kafka-mlops-lab-producer-consumer",
        title: "Kafka Streaming Producer & Consumer Pipeline",
        difficulty: "Beginner",
        estimatedTime: "1.5 hours"
      },
      {
        id: "kafka-mlops-lab-realtime-inference",
        title: "Real-Time Inference Service via Faust Stream",
        difficulty: "Intermediate",
        estimatedTime: "2.5 hours"
      },
      {
        id: "kafka-mlops-lab-drift-detection",
        title: "Evidently AI Real-time Data Drift Detection",
        difficulty: "Advanced",
        estimatedTime: "3.5 hours"
      }
    ]
  }
];
