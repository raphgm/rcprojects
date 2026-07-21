import { LabContent } from '../types/content';

export const espLabs: LabContent[] = [
  // LEVEL 1: ESP Foundations
  {
    projectId: "esp-intro",
    environment: "linux",
    description: "Learn essential security practices to protect against common threat vectors.",
    objective: "Understand and apply fundamental security measures to safeguard against unauthorized access.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Secure Email Inbox",
        instruction: "Switch to the 'Email Inbox' tab. Select the 'ceo_giftcard' email and click 'Report as Phishing / Threat'. Verify the email is flagged.",
        summary: "Flag phishing emails to prevent unauthorized access.",
        whyNeeded: "Phishing emails can compromise sensitive information.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Lock the Terminal",
        instruction: "Switch to the 'Clean Desk' tab. Under 'Laptop Screen Lock', click 'Press Win+L to Lock' to lock the terminal.",
        summary: "Lock the terminal to prevent unauthorized access.",
        whyNeeded: "Unlocked terminals are vulnerable to unauthorized access.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Verify Authenticator Code",
        instruction: "Switch to the 'MFA Portal' tab. Input the token '124056' and click 'Enroll MFA'.",
        summary: "Verify the authenticator code to ensure MFA is enabled.",
        whyNeeded: "MFA provides an additional layer of security against unauthorized access.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Clear Sticky Notes",
        instruction: "Switch to the 'Clean Desk' tab. Click 'Remove Sticky Note' to clear credentials exposure.",
        summary: "Clear sticky notes to prevent sensitive information exposure.",
        whyNeeded: "Sticky notes can contain sensitive information.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Verify URL Inspector",
        instruction: "Switch to the 'URL Inspector' tab. Enter 'microsoft-security-auth.net' and click 'Flag Threat'.",
        summary: "Verify and report malicious domains.",
        whyNeeded: "Identifying spoofed domains helps block credential theft attempts.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-passwords",
    environment: "linux",
    description: "This lab focuses on credential hygiene and the importance of secure password management.",
    objective: "Configure and deploy secure password management protocols to prevent credential hijacking.",
    missionNumber: 2,
    totalMissions: 5,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Clear Workplace Sticky Notes",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to secure the cleartext password.",
        summary: "Secure the physical workspace password note.",
        whyNeeded: "Cleartext passwords left on desks compromise security.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Enable Multi-Factor Authentication",
        instruction: "Switch to the 'MFA Portal' tab, input token '558912', and click 'Enroll MFA'.",
        summary: "Configure MFA verification.",
        whyNeeded: "MFA adds a critical authentication verification layer.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Inspect Password Reset Link",
        instruction: "Switch to the 'URL Inspector' tab, enter 'portal-mfa-verify.com', and click 'Flag Threat'.",
        summary: "Flag password spoofing domain threat.",
        whyNeeded: "Lookalike domains are used in credential harvesting attacks.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Report Password Reset Phish",
        instruction: "Switch to the 'Email Inbox' tab, select the 'pass_reset' email, and click 'Report as Phishing / Threat'.",
        summary: "Report the fake password reset email.",
        whyNeeded: "Reporting malicious requests prevents company-wide compromise.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Secure Active Workspace Display",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' under Laptop Screen Lock.",
        summary: "Lock active screen display.",
        whyNeeded: "Unlocked displays are susceptible to physical session hijacking.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-phishing",
    environment: "linux",
    description: "This lab focuses on identifying and mitigating phishing threats by analyzing invoice requests.",
    objective: "To develop skills in identifying and reporting phishing emails, analyzing suspicious URLs, and securing authentication methods.",
    missionNumber: 3,
    totalMissions: 5,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Detect Invoice Payment Request",
        instruction: "Switch to the 'Email Inbox' tab, select the 'invoice_pay' email, and click 'Report as Phishing / Threat'.",
        summary: "Report finance-themed phishing email.",
        whyNeeded: "Invoice phishing is the leading Business Email Compromise (BEC) vector.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Inspect Billing Host Domain",
        instruction: "Switch to the 'URL Inspector' tab, enter 'secure-billing-login.com', and click 'Flag Threat'.",
        summary: "Inspect and flag fake billing host.",
        whyNeeded: "Flagging links prevents finance team credentials from being stolen.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Enroll Safe MFA Profile",
        instruction: "Switch to the 'MFA Portal' tab, input token '983412', and click 'Enroll MFA'.",
        summary: "Complete MFA setup.",
        whyNeeded: "MFA blocks access even if the password gets compromised.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Clear Billing Note",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to clear the billing system password.",
        summary: "Clear credential sticky notes.",
        whyNeeded: "Visible passwords compromise billing systems.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Secure Active Workspace Screen",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the screen console.",
        summary: "Lock unattended active screen console.",
        whyNeeded: "Prevent walk-by administrative console hijack.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-browsing",
    environment: "linux",
    description: "Learn to identify and mitigate browser-related security threats, including lookalike domains.",
    objective: "Enhance browser security by identifying and reporting suspicious links, emails, and MFA enrollment processes.",
    missionNumber: 4,
    totalMissions: 5,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Flag Malicious Plugin Host",
        instruction: "Switch to the 'URL Inspector' tab, enter 'chrome-update-security.org', and click 'Flag Threat'.",
        summary: "Flag malicious browser update redirect host.",
        whyNeeded: "Fake update pages are watering holes designed to deliver malware payload packages.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Report Browser Update Phish",
        instruction: "Switch to the 'Email Inbox' tab, select the 'browser_update' email, and click 'Report as Phishing / Threat'.",
        summary: "Report lookalike update instructions email.",
        whyNeeded: "Browser warning phish is a common drive-by download trick.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Secure Session Authentication",
        instruction: "Switch to the 'MFA Portal' tab, input token '652199', and click 'Enroll MFA'.",
        summary: "Complete MFA authentication registration.",
        whyNeeded: "MFA blocks malicious browser session takeovers.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Lock Browser Console",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the workstation.",
        summary: "Secure the unattended workstation screen.",
        whyNeeded: "Leaving active browser session credentials open is high risk.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Remove Root Password Note",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to secure the desk area.",
        summary: "Clean the workspace desk area.",
        whyNeeded: "Clean desks minimize corporate target exposure.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-privacy",
    environment: "linux",
    description: "Understand the importance of protecting sensitive customer information and company assets by implementing robust privacy measures.",
    objective: "Implement a comprehensive privacy framework to safeguard customer data and company assets.",
    missionNumber: 5,
    totalMissions: 5,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Flag Database Share URL",
        instruction: "Switch to the 'URL Inspector' tab, enter 'customer-data-cloud.net', and click 'Flag Threat'.",
        summary: "Flag unsecured database export cloud host.",
        whyNeeded: "Unchecked database link sharing causes massive PII leaks.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Report Database Backup Phish",
        instruction: "Switch to the 'Email Inbox' tab, select the 'db_backup' email, and click 'Report as Phishing / Threat'.",
        summary: "Report dangerous customer database request email.",
        whyNeeded: "GDPR compliance rules command strict security over customer profiles.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Access Control Authentication",
        instruction: "Switch to the 'MFA Portal' tab, input token '441029', and click 'Enroll MFA'.",
        summary: "Secure PII storage with MFA token.",
        whyNeeded: "MFA blocks unauthorized personnel from accessing customer tables.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Lock Exposed Customer Data Screen",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the screen.",
        summary: "Lock active database workstation screen.",
        whyNeeded: "Exposing customer lists violates corporate privacy standards.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Clean Secret Sticky Note",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to clean the desk.",
        summary: "Clean the workspace desk area.",
        whyNeeded: "PII access keys must never be stored on physical sticky notes.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-physical",
    environment: "linux",
    description: "Implement a Physical Security Policy to protect sensitive information and equipment.",
    objective: "Enforce Physical Security compliance standards to prevent unauthorized access and data breaches.",
    missionNumber: 6,
    totalMissions: 5,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Secure Exposed Access PIN Note",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to clean the desk area.",
        summary: "Clear visible access key note.",
        whyNeeded: "Physical security begins with keeping workspace credentials hidden.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Lock Unattended Workstation",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the screen console.",
        summary: "Lock console workstation display.",
        whyNeeded: "Unlocked stations allow physical intruders session control access.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Flag Visitor Registry Domain",
        instruction: "Switch to the 'URL Inspector' tab, enter 'office-visitor-reg.com', and click 'Flag Threat'.",
        summary: "Flag lookalike visitor registry link.",
        whyNeeded: "Watering hole attacks target building access registration sites.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Report Lost Access Badge Email",
        instruction: "Switch to the 'Email Inbox' tab, select the 'lost_badge' email, and click 'Report as Phishing / Threat'.",
        summary: "Report suspicious receptionist update mail.",
        whyNeeded: "Social engineering relies on mimicking building facilities updates.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Authenticate Security Office Profile",
        instruction: "Switch to the 'MFA Portal' tab, input token '712390', and click 'Enroll MFA'.",
        summary: "Complete MFA validation setup.",
        whyNeeded: "Authentication tokens block session hijackers from administrator dashboards.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-remote",
    environment: "linux",
    description: "Configure secure remote access by setting up VPN connections and securing authentication.",
    objective: "Configure secure remote access using VPN networks and MFA controls.",
    missionNumber: 7,
    totalMissions: 5,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Authenticate Remote Connection Profile",
        instruction: "Switch to the 'MFA Portal' tab, input token '320145', and click 'Enroll MFA'.",
        summary: "Configure MFA key registration.",
        whyNeeded: "Remote workspace access requires strict validation tokens.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Secure Public Workspace Desk",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to clear the VPN credentials.",
        summary: "Clear cleartext credentials from remote desk.",
        whyNeeded: "Working from public cafes raises threat levels of visual credential eavesdropping.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Lock Remote Workspace Display",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the screen.",
        summary: "Lock active remote display console.",
        whyNeeded: "Locking the screen blocks walk-away remote session takeovers.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Flag Remote Login Gateway",
        instruction: "Switch to the 'URL Inspector' tab, enter 'remote-login-gateway.net', and click 'Flag Threat'.",
        summary: "Flag credential harvesting redirect host.",
        whyNeeded: "Spoofed gateways collect employee intranet passwords.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Report VPN Configuration Phish",
        instruction: "Switch to the 'Email Inbox' tab, select the 'vpn_config' email, and click 'Report as Phishing / Threat'.",
        summary: "Report spoofed IT support mail.",
        whyNeeded: "Fake IT alerts are high priority risks to remote teams.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-incident",
    environment: "linux",
    description: "This lab focuses on incident response procedures including reporting suspicious activities.",
    objective: "To effectively respond to and contain a security incident by identifying and reporting threats.",
    missionNumber: 8,
    totalMissions: 5,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Report Account Login Warning Email",
        instruction: "Switch to the 'Email Inbox' tab, select the 'security_alert' email, and click 'Report as Phishing / Threat'.",
        summary: "Report suspicious login alert email.",
        whyNeeded: "Promptly reporting warnings triggers active incident response workflows.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Flag Incident C2 Host Domain",
        instruction: "Switch to the 'URL Inspector' tab, enter 'compromised-host-c2.net', and click 'Flag Threat'.",
        summary: "Flag suspicious command control server.",
        whyNeeded: "DNS blocking mitigates further corporate asset compromise.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Authenticate Incident Response Tunnel",
        instruction: "Switch to the 'MFA Portal' tab, input token '855321', and click 'Enroll MFA'.",
        summary: "Enroll incident response account protection.",
        whyNeeded: "Incident response roles require strict authentication gates.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Secure Incident Desk Notes",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to clear the incident key.",
        summary: "Clear credential notes during incident audit.",
        whyNeeded: "Leaving system backdoors in plain sight blocks response success.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Lock Active Incident Screen",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the terminal.",
        summary: "Lock unattended active incident logs screen.",
        whyNeeded: "Locking the screen prevents interference from walk-by observers.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-insider",
    environment: "linux",
    description: "Identify and mitigate insider threats by enforcing workspace compliance and protecting sensitive information.",
    objective: "Implement effective insider threat management controls.",
    missionNumber: 9,
    totalMissions: 5,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Secure Intellectual Property Note",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to secure the IP access secrets.",
        summary: "Clear sensitive workspace information notes.",
        whyNeeded: "Insider threats exploit cleartext notes to steal design secrets.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Lock Exposed Code Repository Screen",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the machine display.",
        summary: "Lock unattended workstation console.",
        whyNeeded: "Unlocked screens allow bad actors direct database exfiltration access.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Flag Repo Exfiltration Host",
        instruction: "Switch to the 'URL Inspector' tab, enter 'exfiltrate-repo-data.org', and click 'Flag Threat'.",
        summary: "Flag unauthorized git server host.",
        whyNeeded: "DNS containment stops source code downloads.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Report Git Download Phishing Request",
        instruction: "Switch to the 'Email Inbox' tab, select the 'git_download' email, and click 'Report as Phishing / Threat'.",
        summary: "Report spoofed git portal alert email.",
        whyNeeded: "Lookalike dev portals harvest developer private SSH keys.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Enroll Access Token Protection",
        instruction: "Switch to the 'MFA Portal' tab, input token '294815', and click 'Enroll MFA'.",
        summary: "Complete MFA registration workflow.",
        whyNeeded: "Strict verification tokens prevent hijacked account actions.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-ai",
    environment: "linux",
    description: "Implementing AI Security Measures: Preventing Data Exfiltration through Unsecured LLMs",
    objective: "Configure AI systems to prevent data exfiltration through unsecured Large Language Models (LLMs).",
    missionNumber: 10,
    totalMissions: 5,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Flag Unsecured AI Chatbot Host",
        instruction: "Switch to the 'URL Inspector' tab, enter 'unsecured-chat-assistant.net', and click 'Flag Threat'.",
        summary: "Flag rogue LLM chatbot gateway site.",
        whyNeeded: "Entering corporate code base segments in public AI tools risks leakage.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Report Free Bot Productivity Phish",
        instruction: "Switch to the 'Email Inbox' tab, select the 'ai_tool' email, and click 'Report as Phishing / Threat'.",
        summary: "Report suspicious AI helper email advertisement.",
        whyNeeded: "Malicious AI sites are used to gather uploaded corporate records.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Secure AI Admin Token Note",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to clear the API bearer token key.",
        summary: "Secure the cleartext AI console API key.",
        whyNeeded: "Exposing API keys permits cost hijack and system breach opportunities.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Secure AI Admin Terminal Display",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' under Laptop Screen Lock.",
        summary: "Lock active AI console screen.",
        whyNeeded: "Unlocked admin screens leak system architecture details.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Authenticate AI Admin Console",
        instruction: "Switch to the 'MFA Portal' tab, input token '198273', and click 'Enroll MFA'.",
        summary: "Complete AI workspace MFA verification.",
        whyNeeded: "Enforcing MFA shields critical infrastructure parameters.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      }
    ]
  },

  // CAPSTONE PROJECTS
  {
    projectId: "esp-project-phishing",
    environment: "linux",
    description: "Identify and flag suspicious phishing emails in a simulated inbox.",
    objective: "Develop skills to detect and report phishing emails.",
    missionNumber: 11,
    totalMissions: 5,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Report Urgent BEC Wire Request",
        instruction: "Switch to the 'Email Inbox' tab, select the 'wire_transfer' email, and click 'Report as Phishing / Threat'.",
        summary: "Report spoofed wire transfer email request.",
        whyNeeded: "Impersonation of corporate leads to execute fake transactions must be reported.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Flag Fake Wire Portal Host",
        instruction: "Switch to the 'URL Inspector' tab, enter 'wire-transfer-portal.com', and click 'Flag Threat'.",
        summary: "Flag fraudulent transaction host site.",
        whyNeeded: "DNS filtering limits click-throughs to banking replica gateways.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Authenticate Bank Portal Access",
        instruction: "Switch to the 'MFA Portal' tab, input token '419082', and click 'Enroll MFA'.",
        summary: "Verify MFA for financial accounts protection.",
        whyNeeded: "MFA blocks fraudulent transfers even if passwords are stolen.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Clean Banking Credential Note",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to clear the password note.",
        summary: "Remove finance login sticky notes.",
        whyNeeded: "Financial dashboard credentials must remain hidden.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Secure Bank Transaction Screen",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the screen.",
        summary: "Lock active finance console monitor.",
        whyNeeded: "Unattended banking pages lead to walk-by compliance breaches.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-project-mfa",
    environment: "linux",
    description: "Implement Multi-Factor Authentication (MFA) to enhance account security and protect against unauthorized access.",
    objective: "Configure and verify MFA settings to ensure robust account protection.",
    missionNumber: 12,
    totalMissions: 5,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Authenticate Token Manager Profile",
        instruction: "Switch to the 'MFA Portal' tab, input token '883204', and click 'Enroll MFA'.",
        summary: "Complete MFA key token enrollment.",
        whyNeeded: "Strong multi-factor guards corporate registry dashboards.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Secure MFA Backup Code Note",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to secure the backup key.",
        summary: "Clear recovery token details notes.",
        whyNeeded: "MFA backup keys must never lie exposed on desk surfaces.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Lock Credentials Console Screen",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the machine.",
        summary: "Lock active authentication settings screen.",
        whyNeeded: "Active dashboard consoles invite account registry hijack attempts.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Flag Suspicious Reset Host",
        instruction: "Switch to the 'URL Inspector' tab, enter 'token-re-enroll.com', and click 'Flag Threat'.",
        summary: "Flag MFA enrollment spoof site domain.",
        whyNeeded: "Malicious forms try to duplicate enrollment steps to intercept QR tokens.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Report MFA Re-enrollment Phish",
        instruction: "Switch to the 'Email Inbox' tab, select the 'mfa_reset' email, and click 'Report as Phishing / Threat'.",
        summary: "Report suspicious security tokens reset email request.",
        whyNeeded: "BEC attacks frequently mimic tech support reset prompts.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-project-physical",
    environment: "linux",
    description: "Conduct a thorough office security audit to identify and mitigate physical security risks.",
    objective: "Identify and address physical security vulnerabilities in the office environment.",
    missionNumber: 13,
    totalMissions: 5,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Secure Office Workspace Assets",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to clear safe combination keys.",
        summary: "Remove safe credentials note.",
        whyNeeded: "Written passwords compromise physical document files repositories.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Lock Workstation Display Screen",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the laptop screen.",
        summary: "Lock unattended monitor dashboard screen.",
        whyNeeded: "Locking prevents walk-by access to sensitive corporate directories.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Flag Workspace Camera Domain",
        instruction: "Switch to the 'URL Inspector' tab, enter 'workspace-camera-feeds.net', and click 'Flag Threat'.",
        summary: "Flag rogue video streaming registry URL.",
        whyNeeded: "Attackers try to hijack surveillance networks to spy on workspace areas.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Report Facility Patrol Violation Email",
        instruction: "Switch to the 'Email Inbox' tab, select the 'unattended_workstation' email, and click 'Report as Phishing / Threat'.",
        summary: "Report spoofed building patrol alert email.",
        whyNeeded: "Phishing mails often use workspace violation scares to steal login details.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Authenticate Office Sentinel Registry",
        instruction: "Switch to the 'MFA Portal' tab, input token '611032', and click 'Enroll MFA'.",
        summary: "Enroll MFA verification.",
        whyNeeded: "Verification tokens guard administrative console dashboard operations.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-project-remote",
    environment: "linux",
    description: "Establish a secure remote workspace by configuring VPN tunnels and securing devices.",
    objective: "Configure a secure remote workspace network connection and protect devices.",
    missionNumber: 14,
    totalMissions: 5,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Authenticate Intranet VPN Connection",
        instruction: "Switch to the 'MFA Portal' tab, input token '105492', and click 'Enroll MFA'.",
        summary: "Verify MFA token for network entry.",
        whyNeeded: "Strict multi-factor gates secure private corporate servers.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Secure Remote Workspace Secrets",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to clear the backup tunnel key.",
        summary: "Remove cleartext VPN notes.",
        whyNeeded: "Remote spaces have high risks of shoulder surfing exposure.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Lock Fallback Access Screen",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the screen.",
        summary: "Lock remote display console monitor.",
        whyNeeded: "Unattended computers can be stolen or accessed by physical bypass.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Flag Fallback Remote Host Domain",
        instruction: "Switch to the 'URL Inspector' tab, enter 'fallback-remote-gateway.net', and click 'Flag Threat'.",
        summary: "Flag spoofed fallback portal host.",
        whyNeeded: "Attackers mimic corporate outages to direct traffic to harvesting logins.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Report Remote Network Outage Phish",
        instruction: "Switch to the 'Email Inbox' tab, select the 'emergency_fallback' email, and click 'Report as Phishing / Threat'.",
        summary: "Report spoofed emergency IT alerts email.",
        whyNeeded: "Mitigating alert spam is critical to keeping channels clear.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-project-incident",
    environment: "linux",
    description: "This lab focuses on the critical process of incident response, emphasizing threat containment.",
    objective: "Demonstrate the ability to respond to and contain a security incident in a timely and effective manner.",
    missionNumber: 15,
    totalMissions: 5,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Report Network Segmentation Link",
        instruction: "Switch to the 'Email Inbox' tab, select the 'ransomware_detect' email, and click 'Report as Phishing / Threat'.",
        summary: "Report critical ransomware threat email request.",
        whyNeeded: "Social engineering alerts are sent during active attacks to panic response leads.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Flag Ransomware Payload C2 Server",
        instruction: "Switch to the 'URL Inspector' tab, enter 'ransomware-payload-server.xyz', and click 'Flag Threat'.",
        summary: "Flag threat C2 distribution site.",
        whyNeeded: "Blocking active payload servers prevents organization-wide encryption.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Authenticate SOC Emergency Dashboard",
        instruction: "Switch to the 'MFA Portal' tab, input token '754902', and click 'Enroll MFA'.",
        summary: "Complete emergency profile MFA authentication.",
        whyNeeded: "Administrative containment tools require strict multi-factor verification.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Clean SOC Decryption Key Note",
        instruction: "Switch to the 'Clean Desk' tab and click 'Remove Sticky Note' to clear the decryption key.",
        summary: "Remove decryption key cleartext note.",
        whyNeeded: "Written SOC keys compromise active containment procedures.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Secure SOC Alert Stream Screen",
        instruction: "Switch to the 'Clean Desk' tab and click 'Press Win+L to Lock' to lock the screen console.",
        summary: "Lock active incident room terminal display.",
        whyNeeded: "Securing monitors prevents unauthorized disclosure of active breaches.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      }
    ]
  }
];
