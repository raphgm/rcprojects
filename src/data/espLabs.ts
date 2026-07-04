import { LabContent } from '../types/content';

export const espLabs: LabContent[] = [
  // LEVEL 1: ESP Foundations
  {
    projectId: "esp-security-basics",
    environment: "linux",
    description: "Learn essential security practices to protect against common threats.",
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
        commands: [{text: "esp_action_inbox", explanation: "Execute command"}],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Lock the Terminal",
        instruction: "Switch to the 'Clean Desk' tab. Click 'Press Ctrl+Alt+L to Lock' under the laptop screen card and verify the terminal is locked.",
        summary: "Lock the terminal to prevent unauthorized access.",
        whyNeeded: "Unlocked terminals are vulnerable to unauthorized access.",
        pillarConnection: "Security Awareness",
        commands: [{text: "Ctrl+Alt+L", explanation: "Execute command"}],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Verify Authenticator Code",
        instruction: "Switch to the 'MFA Portal' tab. Input the token '124056' and click 'Verify MFA'.",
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
        instruction: "Switch to the 'Clean Desk' tab. Clear all sticky notes and verify the desk is clean.",
        summary: "Clear sticky notes to prevent sensitive information exposure.",
        whyNeeded: "Sticky notes can contain sensitive information.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk_all",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Verify Terminal Security",
        instruction: "Switch to the 'Clean Desk' tab. Verify the terminal is locked and the desk is clean.",
        summary: "Verify the terminal and desk are secure.",
        whyNeeded: "A secure terminal and desk prevent unauthorized access.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk_all",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-passwords",
    environment: "linux",
    description: "This lab focuses on credential hygiene and the importance of secure password management. You will learn how to configure Multi-Factor Authentication (MFA) and prevent credential hijacking.",
    objective: "Configure and deploy secure password management protocols to prevent credential hijacking.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Configure MFA Settings",
        instruction: "Run the command `esp_mfa_setup` to initiate the MFA configuration process. Enter the token '124056' and follow the prompts to complete the setup.",
        summary: "Configure MFA settings.",
        whyNeeded: "MFA adds an additional layer of security to prevent unauthorized access.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_mfa_setup", explanation: "Execute command"}],
        checkCommand: "esp_mfa_status",
        expectedOutput: "Enabled"
      },
      {
        id: "2",
        title: "Remove Stored Passwords",
        instruction: "Run the command `esp_password_clear` to remove all stored passwords from the system.",
        summary: "Remove stored passwords.",
        whyNeeded: "Storing passwords in plaintext compromises security.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_password_clear", explanation: "Execute command"}],
        checkCommand: "esp_password_list",
        expectedOutput: "No passwords stored"
      },
      {
        id: "3",
        title: "Audit Password Policy",
        instruction: "Run the command `esp_password_policy_audit` to review the current password policy settings.",
        summary: "Audit password policy settings.",
        whyNeeded: "A strong password policy is essential for secure password management.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_password_policy_audit", explanation: "Execute command"}],
        checkCommand: "esp_password_policy_status",
        expectedOutput: "Policy is up-to-date"
      },
      {
        id: "4",
        title: "Enforce Password Expiration",
        instruction: "Run the command `esp_password_expiration_enforce` to enforce password expiration settings.",
        summary: "Enforce password expiration settings.",
        whyNeeded: "Regular password rotation is essential for security.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_password_expiration_enforce", explanation: "Execute command"}],
        checkCommand: "esp_password_expiration_status",
        expectedOutput: "Expiration is enforced"
      },
      {
        id: "5",
        title: "Verify Password Security",
        instruction: "Run the command `esp_password_security_verify` to verify the overall password security settings.",
        summary: "Verify password security settings.",
        whyNeeded: "A secure password policy is essential for protecting against credential hijacking.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_password_security_verify", explanation: "Execute command"}],
        checkCommand: "esp_password_security_status",
        expectedOutput: "Security is good"
      }
    ]
  },
  {
    projectId: "esp-phishing",
    environment: "linux",
    description: "This lab focuses on identifying and mitigating phishing threats by analyzing email headers, detecting BEC gift card requests, and flagging suspicious URLs.",
    objective: "To develop skills in identifying and reporting phishing emails, analyzing suspicious URLs, and securing authentication methods.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Identify and Report Phishing Email",
        instruction: "Open the 'Email Inbox' tab and select the email with the subject ' Urgent: CEO Gift Card Request'. Click the 'Report as Phishing' button.",
        summary: "Report suspicious email to prevent phishing attacks.",
        whyNeeded: "Phishing emails often contain urgent requests from external sources, which must be reported to prevent security breaches.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_inbox", explanation: "Execute command"}],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Analyze and Flag Suspicious URL",
        instruction: "Switch to the 'URL Inspector' tab and enter 'microsoft-security-auth.net' in the URL field. Click the 'Flag Threat' button.",
        summary: "Inspect and flag suspicious URLs to prevent phishing attacks.",
        whyNeeded: "Phishing URLs often redirect to credential harvesters, which must be flagged to prevent security breaches.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_url", explanation: "Execute command"}],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Enable Two-Factor Authentication",
        instruction: "Switch to the 'MFA Portal' tab and enter the verification code '124056'. Click the 'Enroll MFA' button.",
        summary: "Enable two-factor authentication to secure user accounts.",
        whyNeeded: "Two-factor authentication provides an additional layer of security to prevent phishing attacks.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_mfa", explanation: "Execute command"}],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Secure the Workplace Terminal",
        instruction: "Switch to the 'Clean Desk' tab and verify that the laptop screen is locked. Ensure that no sensitive information is exposed.",
        summary: "Secure the workplace terminal to prevent unauthorized access.",
        whyNeeded: "Unlocked devices can be vulnerable to local session takeover, which must be prevented to maintain security.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_desk", explanation: "Execute command"}],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Verify Phishing Threat Mitigation",
        instruction: "Verify that the 'ceo_giftcard' email remains reported and no sensitive information is exposed under the 'Clean Desk' tab.",
        summary: "Verify that phishing threats have been effectively mitigated.",
        whyNeeded: "Consistently following security rules and procedures is essential to preventing phishing incidents.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_desk_all", explanation: "Execute command"}],
        checkCommand: "esp_action_desk_all",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-browsing",
    environment: "linux",
    description: "Learn to identify and mitigate browser-related security threats, including phishing, malware, and unauthorized access.",
    objective: "Enhance browser security by identifying and reporting suspicious links, emails, and MFA enrollment processes.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Inspect Redirect URL Host",
        instruction: "In the URL Inspector tab, enter 'microsoft-security-auth.net' and click Flag Threat.",
        summary: "Flag malicious host to prevent unauthorized access.",
        whyNeeded: "Domain lookalikes can fool users during redirects, leading to security breaches.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_url", explanation: "Execute command"}],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Flag Suspicious Email",
        instruction: "In the Email Inbox tab, select 'ceo_giftcard' and click Report as Phishing.",
        summary: "Report suspicious emails to prevent phishing attacks.",
        whyNeeded: "Deceptive emails often contain redirection links that can compromise security.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_inbox", explanation: "Execute command"}],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Configure MFA Enrollment",
        instruction: "In the MFA Portal tab, input '124056' and click Enroll MFA.",
        summary: "Configure mobile authenticator to enhance browser security.",
        whyNeeded: "Enforcing MFA protects against browser session hijacking and unauthorized access.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_mfa", explanation: "Execute command"}],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Secure Browser Workspace",
        instruction: "In the Clean Desk tab, lock the active screen and verify.",
        summary: "Lock laptop console to prevent unauthorized access.",
        whyNeeded: "Leaving active browser sessions unlocked risks account hijacking and security breaches.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_desk", explanation: "Execute command"}],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Verify Workspace Security",
        instruction: "Verify all physical items are locked and sticky notes cleared under the Clean Desk tab.",
        summary: "Audit physical desk workspace to ensure security best practices.",
        whyNeeded: "Clean desks minimize target exposure and reduce the risk of security breaches.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_desk_all", explanation: "Execute command"}],
        checkCommand: "esp_action_desk_all",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-privacy",
    environment: "linux",
    description: "Understand the importance of protecting sensitive customer information and company assets by implementing robust privacy measures.",
    objective: "Implement a comprehensive privacy framework to safeguard customer data and company assets.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Implement Data Classification Policy",
        instruction: "Review the data classification policy and ensure it aligns with industry standards. Verify that sensitive customer data is properly labeled and stored.",
        summary: "Classify and label sensitive data.",
        whyNeeded: "Proper data classification helps prevent unauthorized access and ensures compliance with data protection regulations.",
        pillarConnection: "Data Governance",
        commands: [{text: "esp_action_data_classification", explanation: "Execute command"}],
        checkCommand: "esp_action_data_classification_status",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Conduct Regular Security Audits",
        instruction: "Run a security audit to identify vulnerabilities and weaknesses in the system. Verify that all sensitive data is properly encrypted and access controls are in place.",
        summary: "Identify and remediate security vulnerabilities.",
        whyNeeded: "Regular security audits help prevent data breaches and ensure the confidentiality, integrity, and availability of sensitive customer data.",
        pillarConnection: "Vulnerability Management",
        commands: [{text: "esp_action_security_audit", explanation: "Execute command"}],
        checkCommand: "esp_action_security_audit_status",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Implement Access Controls and Authentication",
        instruction: "Configure access controls and multi-factor authentication to ensure only authorized personnel can access sensitive customer data. Verify that all access requests are properly approved and audited.",
        summary: "Implement access controls and authentication.",
        whyNeeded: "Access controls and authentication help prevent unauthorized access and ensure the integrity of sensitive customer data.",
        pillarConnection: "Identity and Access Management",
        commands: [
          "esp_action_access_controls",
          "esp_action_mfa"
        ],
        checkCommand: "esp_action_access_controls_status",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Develop a Data Breach Response Plan",
        instruction: "Develop a data breach response plan to ensure prompt and effective response in the event of a data breach. Verify that all stakeholders are aware of their roles and responsibilities.",
        summary: "Develop a data breach response plan.",
        whyNeeded: "A data breach response plan helps minimize the impact of a data breach and ensures compliance with regulatory requirements.",
        pillarConnection: "Incident Response",
        commands: [{text: "esp_action_data_breach_response", explanation: "Execute command"}],
        checkCommand: "esp_action_data_breach_response_status",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Conduct Regular Training and Awareness",
        instruction: "Conduct regular training and awareness programs to educate employees on the importance of data privacy and the risks associated with data breaches. Verify that all employees have completed the training program.",
        summary: "Conduct regular training and awareness.",
        whyNeeded: "Regular training and awareness programs help prevent data breaches and ensure employees understand their roles and responsibilities in protecting sensitive customer data.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_training", explanation: "Execute command"}],
        checkCommand: "esp_action_training_status",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-physical-security",
    environment: "linux",
    description: "Implement a Physical Security Policy to protect sensitive information and equipment.",
    objective: "Enforce Physical Security compliance standards to prevent unauthorized access and data breaches.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Secure Physical Access",
        instruction: "Switch to the 'Access Control' tab. Verify that all doors are locked and click 'Verify'.",
        summary: "Ensure all doors are locked.",
        whyNeeded: "Unlocked doors can compromise physical security.",
        pillarConnection: "Physical Security",
        commands: [],
        checkCommand: "esp_action_access",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Lock Workstations",
        instruction: "Click 'Press Ctrl+Alt+Del to Lock' under the screen lock card and click 'Verify'.",
        summary: "Lock monitor display screen.",
        whyNeeded: "Station walk-aways require screen locks to prevent unauthorized access.",
        pillarConnection: "Physical Security",
        commands: [],
        checkCommand: "esp_action_desk_all",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Conduct a Physical Security Audit",
        instruction: "Switch to the 'Audit' tab. Verify that all sensitive information is stored securely and click 'Verify'.",
        summary: "Ensure sensitive information is stored securely.",
        whyNeeded: "Physical security audits help identify vulnerabilities and prevent data breaches.",
        pillarConnection: "Physical Security",
        commands: [],
        checkCommand: "esp_action_audit",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Implement a Clean Desk Policy",
        instruction: "Switch to the 'Clean Desk' tab. Remove all sensitive information from the workspace and click 'Verify'.",
        summary: "Ensure the workspace is clean and free of sensitive information.",
        whyNeeded: "Clean desk policies help prevent data breaches and unauthorized access.",
        pillarConnection: "Physical Security",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Report Physical Security Incidents",
        instruction: "Switch to the 'Incident Report' tab. Select 'Physical Security Incident' and click 'Report'.",
        summary: "Report physical security incidents.",
        whyNeeded: "Reporting physical security incidents helps identify vulnerabilities and prevent future breaches.",
        pillarConnection: "Physical Security",
        commands: [],
        checkCommand: "esp_action_incident",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-remote-access",
    environment: "linux",
    description: "Configure secure remote access by setting up a virtual private network (VPN) and enabling multi-factor authentication (MFA).",
    objective: "Configure secure remote access using a VPN and MFA.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Configure VPN Connection",
        instruction: "Switch to the 'Network Settings' tab and input 'vpn.example.com' as the VPN server address. Click 'Connect'.",
        summary: "Establish a secure VPN connection.",
        whyNeeded: "Remote access requires a secure VPN tunnel.",
        pillarConnection: "Network Security",
        commands: [
          "sudo apt-get update",
          "sudo apt-get install openvpn"
        ],
        checkCommand: "esp_action_vpn",
        expectedOutput: "Connected to VPN"
      },
      {
        id: "2",
        title: "Enable Multi-Factor Authentication",
        instruction: "Switch to the 'MFA Portal' tab and input '124056'. Click 'Enroll MFA'.",
        summary: "Set up MFA keys for secure authentication.",
        whyNeeded: "MFA provides an additional layer of security.",
        pillarConnection: "Authentication Security",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Verify VPN Connection",
        instruction: "Switch to the 'Network Settings' tab and verify the VPN connection status.",
        summary: "Verify the VPN connection is established.",
        whyNeeded: "A secure VPN connection is essential for remote access.",
        pillarConnection: "Network Security",
        commands: [],
        checkCommand: "esp_action_vpn_status",
        expectedOutput: "Connected to VPN"
      },
      {
        id: "4",
        title: "Configure MFA Notification",
        instruction: "Switch to the 'MFA Portal' tab and configure MFA notification settings.",
        summary: "Set up MFA notification preferences.",
        whyNeeded: "MFA notifications ensure timely security alerts.",
        pillarConnection: "Authentication Security",
        commands: [],
        checkCommand: "esp_action_mfa_notification",
        expectedOutput: "MFA notification settings updated"
      },
      {
        id: "5",
        title: "Verify MFA Enrollment",
        instruction: "Switch to the 'MFA Portal' tab and verify MFA enrollment status.",
        summary: "Verify MFA enrollment is complete.",
        whyNeeded: "MFA enrollment ensures secure authentication.",
        pillarConnection: "Authentication Security",
        commands: [],
        checkCommand: "esp_action_mfa_enrolled",
        expectedOutput: "MFA enrolled"
      }
    ]
  },
  {
    projectId: "esp-incident",
    environment: "linux",
    description: "This lab focuses on incident response procedures, including identifying suspicious activities, documenting alert logs, and notifying security teams.",
    objective: "To effectively respond to and contain a security incident by identifying and reporting suspicious activities and alerting security teams.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Identify Suspicious Domain Activity",
        instruction: "Run the command `esp_action_url` to check for suspicious domain activity.",
        summary: "Identify potential threat domains.",
        whyNeeded: "Reporting suspicious domains helps security teams to take proactive measures to prevent attacks.",
        pillarConnection: "Threat Intelligence",
        commands: [{text: "esp_action_url", explanation: "Execute command"}],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Report Phishing Email",
        instruction: "Run the command `esp_action_inbox` to report a phishing email.",
        summary: "Flag a phishing email to prevent users from falling victim to the attack.",
        whyNeeded: "Reporting phishing emails helps to prevent users from falling victim to the attack and reduces the risk of data breaches.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_inbox", explanation: "Execute command"}],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Secure Physical Logs",
        instruction: "Run the command `esp_action_desk` to secure physical logs.",
        summary: "Clear physical logs to prevent unauthorized access to sensitive information.",
        whyNeeded: "Securing physical logs helps to prevent unauthorized access to sensitive information and reduces the risk of data breaches.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_desk", explanation: "Execute command"}],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Enroll Incident Response MFA",
        instruction: "Run the command `esp_action_mfa` to enroll incident response MFA.",
        summary: "Enroll MFA to secure incident response access.",
        whyNeeded: "Enrolling MFA helps to secure incident response access and reduces the risk of unauthorized access.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_mfa", explanation: "Execute command"}],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Verify Incident Containment",
        instruction: "Run the command `esp_action_desk_all` to verify incident containment.",
        summary: "Verify that incident containment procedures are in place.",
        whyNeeded: "Verifying incident containment procedures helps to ensure that the incident is contained and reduces the risk of further damage.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_desk_all", explanation: "Execute command"}],
        checkCommand: "esp_action_desk_all",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-insider",
    environment: "linux",
    description: "Identify and mitigate insider threats by enforcing workspace compliance and protecting sensitive information.",
    objective: "Implement effective insider threat management controls.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Conduct a Workspace Audit",
        instruction: "Run the command `esp_action_desk` to initiate the audit. Verify that all sensitive information is properly secured.",
        summary: "Ensure workspace compliance and protect sensitive information.",
        whyNeeded: "Insider threats often exploit unsecured workspaces to access sensitive information.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_desk", explanation: "Execute command"}],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Implement Terminal Lockdown",
        instruction: "Run the command `esp_action_desk_all` to lock all unattended terminals. Verify that the terminals are properly locked.",
        summary: "Prevent unauthorized access to unattended terminals.",
        whyNeeded: "Unlocked terminals can be exploited by insiders to gain unauthorized access to sensitive information.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_desk_all", explanation: "Execute command"}],
        checkCommand: "esp_action_desk_all",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Detect and Flag Suspicious URLs",
        instruction: "Run the command `esp_action_url` to inspect and flag suspicious URLs. Verify that the suspicious URL 'microsoft-security-auth.net' is properly flagged.",
        summary: "Detect and prevent insider threats that exploit suspicious URLs.",
        whyNeeded: "Insiders may use suspicious URLs to harvest credentials or spread malware.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_url", explanation: "Execute command"}],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Configure Multi-Factor Authentication",
        instruction: "Run the command `esp_action_mfa` to configure MFA. Input the enrollment code '124056' and click Enroll MFA. Verify that MFA is properly configured.",
        summary: "Implement MFA to prevent insider threats that exploit weak authentication.",
        whyNeeded: "MFA limits the ability of insiders to gain unauthorized access to sensitive information.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_mfa", explanation: "Execute command"}],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Report Suspicious Email Requests",
        instruction: "Run the command `esp_action_inbox` to report suspicious email requests. Select the email 'ceo_giftcard' and click Report as Phishing. Verify that the email is properly reported.",
        summary: "Detect and prevent insider threats that exploit suspicious email requests.",
        whyNeeded: "Insiders may use suspicious email requests to harvest credentials or spread malware.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_inbox", explanation: "Execute command"}],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-ai",
    environment: "linux",
    description: "Implementing AI Security Measures: Preventing Data Exfiltration through Unsecured LLMs",
    objective: "Configure AI systems to prevent data exfiltration through unsecured Large Language Models (LLMs).",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Configure AI System to Prevent Data Exfiltration",
        instruction: "Navigate to the AI System settings and enable the 'Data Exfiltration Prevention' feature.",
        summary: "Configure AI system to prevent data exfiltration.",
        whyNeeded: "Unsecured LLMs can lead to data exfiltration, compromising sensitive information.",
        pillarConnection: "Data Protection",
        commands: [
          "sudo apt-get update",
          "sudo apt-get install python3-pip",
          "pip3 install transformers"
        ],
        checkCommand: "esp_action_ai",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Implement Secure LLM Configuration",
        instruction: "Configure the LLM to use a secure prompt box and enable input validation.",
        summary: "Implement secure LLM configuration to prevent data exfiltration.",
        whyNeeded: "Secure LLM configuration prevents data exfiltration and ensures sensitive information remains protected.",
        pillarConnection: "Data Protection",
        commands: [
          "sudo nano /etc/llm/config.json",
          "echo '{\secure_prompt_box\: true, \input_validation\: true}' >> /etc/llm/config.json"
        ],
        checkCommand: "esp_action_llm",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Monitor AI System for Data Exfiltration",
        instruction: "Configure the AI system to monitor for data exfiltration attempts and alert the security team.",
        summary: "Monitor AI system for data exfiltration attempts.",
        whyNeeded: "Monitoring AI system for data exfiltration attempts ensures prompt detection and response.",
        pillarConnection: "Data Protection",
        commands: [
          "sudo nano /etc/llm/monitoring.conf",
          "echo 'alert_security_team = true' >> /etc/llm/monitoring.conf"
        ],
        checkCommand: "esp_action_monitor",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Implement AI System Auditing",
        instruction: "Configure the AI system to perform regular audits for data exfiltration and provide detailed reports.",
        summary: "Implement AI system auditing to detect data exfiltration.",
        whyNeeded: "Regular auditing ensures prompt detection and response to data exfiltration attempts.",
        pillarConnection: "Data Protection",
        commands: [
          "sudo nano /etc/llm/audit.conf",
          "echo 'audit_frequency = daily' >> /etc/llm/audit.conf"
        ],
        checkCommand: "esp_action_audit",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Verify AI System Configuration",
        instruction: "Verify that the AI system is configured to prevent data exfiltration and monitor for attempts.",
        summary: "Verify AI system configuration.",
        whyNeeded: "Verification ensures that the AI system is properly configured to prevent data exfiltration.",
        pillarConnection: "Data Protection",
        commands: [
          "sudo esp_action_ai",
          "sudo esp_action_llm",
          "sudo esp_action_monitor"
        ],
        checkCommand: "esp_action_verify",
        expectedOutput: "true"
      }
    ]
  },

  // CAPSTONE PROJECTS
  {
    projectId: "esp-phishing-emails",
    environment: "linux",
    description: "Identify and flag suspicious phishing emails in a simulated inbox.",
    objective: "Develop skills to detect and report phishing emails.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Flag Suspicious Email from CEO",
        instruction: "Switch to the 'Email Inbox' tab and select the email from the CEO with the subject 'Urgent: Gift Card Request'. Click 'Report as Phishing'.",
        summary: "Report a suspicious email.",
        whyNeeded: "Verify the authenticity of urgent requests.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Flag Spoofed Redirect Domain URL",
        instruction: "Switch to the 'URL Inspector' tab and enter the URL 'microsoft-security-auth.net'. Click 'Flag Threat'.",
        summary: "Flag a suspicious URL.",
        whyNeeded: "Prevent phishing links from redirecting to spoofed login pages.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Verify Email Header Information",
        instruction: "Switch to the 'Email Header' tab and verify the sender's email address and IP address.",
        summary: "Verify email header information.",
        whyNeeded: "Identify potential phishing emails based on sender information.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_email_header",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Verify Email Content",
        instruction: "Switch to the 'Email Content' tab and verify the email content for any suspicious links or attachments.",
        summary: "Verify email content.",
        whyNeeded: "Identify potential phishing emails based on content.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_email_content",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Report Phishing Email",
        instruction: "Switch to the 'Report' tab and report the phishing email.",
        summary: "Report a phishing email.",
        whyNeeded: "Report suspicious emails to prevent potential harm.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_report",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-project-mfa",
    environment: "linux",
    description: "Implement Multi-Factor Authentication (MFA) to enhance account security and protect against unauthorized access.",
    objective: "Configure and verify MFA settings to ensure robust account protection.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Configure MFA Settings",
        instruction: "Navigate to the MFA settings page and enter the enrollment code '124056'. Click 'Enroll MFA' to complete the setup.",
        summary: "Verify MFA configuration.",
        whyNeeded: "MFA adds an additional layer of security to prevent unauthorized access to accounts.",
        pillarConnection: "Security Controls",
        commands: [{text: "mfa_setup", explanation: "Execute command"}],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Secure Physical Password Storage",
        instruction: "Clear the yellow sticky note password card on the 'Clean Desk' tab and verify that it is empty.",
        summary: "Verify physical password storage security.",
        whyNeeded: "Exposing passwords on paper can compromise account security.",
        pillarConnection: "Security Awareness",
        commands: [{text: "clear_sticky_note", explanation: "Execute command"}],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Flag Spoofed Accounts Redirect Domain",
        instruction: "Navigate to the 'URL Inspector' tab and enter the suspicious domain 'microsoft-security-auth.net'. Click 'Flag Threat' to report the issue.",
        summary: "Verify URL inspection and threat reporting.",
        whyNeeded: "Flagging spoofed domains helps prevent phishing attacks.",
        pillarConnection: "Security Controls",
        commands: [{text: "flag_spoofed_domain", explanation: "Execute command"}],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Report Deceptive Accounts Login Alert",
        instruction: "Select the suspicious email 'ceo_giftcard' on the 'Email Inbox' tab and click 'Report as Phishing' to report the issue.",
        summary: "Verify email threat reporting.",
        whyNeeded: "Reporting suspicious emails helps protect against phishing attacks.",
        pillarConnection: "Security Awareness",
        commands: [{text: "report_phishing_email", explanation: "Execute command"}],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Verify Final Physical Desk Checklist",
        instruction: "Verify that the screen is locked and the 'Clean Desk' tab is clear. Click 'Verify' to complete the checklist.",
        summary: "Verify final physical desk security.",
        whyNeeded: "A secure workspace reduces insider threats.",
        pillarConnection: "Security Awareness",
        commands: [{text: "verify_screen_locked", explanation: "Execute command"}],
        checkCommand: "esp_action_desk_all",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-project-physical",
    environment: "linux",
    description: "Conduct a thorough office security audit to identify and mitigate physical security risks.",
    objective: "Identify and address physical security vulnerabilities in the office environment.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Secure Physical Workspace Assets",
        instruction: "Inspect the office workspace to identify and secure any sensitive assets.",
        summary: "Verify that all sensitive assets are properly secured.",
        whyNeeded: "Physical security risks can compromise sensitive information and assets.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_desk", explanation: "Execute command"}],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Lock Unattended Workstations",
        instruction: "Verify that all unattended workstations are locked to prevent unauthorized access.",
        summary: "Ensure that all unattended workstations are properly locked.",
        whyNeeded: "Unlocked workstations can be easily accessed by unauthorized individuals.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_desk_all", explanation: "Execute command"}],
        checkCommand: "esp_action_desk_all",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Identify and Report Phishing Attempts",
        instruction: "Inspect the office email inbox to identify and report any suspicious emails.",
        summary: "Verify that all suspicious emails are properly reported.",
        whyNeeded: "Phishing attempts can compromise sensitive information and assets.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_url", explanation: "Execute command"}],
        checkCommand: "esp_action_url",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Implement Multi-Factor Authentication",
        instruction: "Verify that all user accounts have multi-factor authentication enabled.",
        summary: "Ensure that all user accounts have multi-factor authentication enabled.",
        whyNeeded: "Multi-factor authentication provides an additional layer of security to prevent unauthorized access.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_mfa", explanation: "Execute command"}],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Report Suspicious Activity",
        instruction: "Inspect the office email inbox to identify and report any suspicious activity.",
        summary: "Verify that all suspicious activity is properly reported.",
        whyNeeded: "Suspicious activity can compromise sensitive information and assets.",
        pillarConnection: "Security Awareness",
        commands: [{text: "esp_action_inbox", explanation: "Execute command"}],
        checkCommand: "esp_action_inbox",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-project-remote",
    environment: "linux",
    description: "Establish a secure remote workspace by configuring VPN tunnels, home Wi-Fi keys, and preventing data leakage.",
    objective: "Configure a secure remote workspace.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Configure VPN tunnel encryption",
        instruction: "Switch to the 'VPN Settings' tab. Select 'AES-256' encryption and click Save.",
        summary: "Encrypt VPN tunnel data.",
        whyNeeded: "Remote access requires secure data transmission.",
        pillarConnection: "Network Security",
        commands: [
          "sudo apt-get update",
          "sudo apt-get install openvpn"
        ],
        checkCommand: "esp_action_vpn",
        expectedOutput: "AES-256"
      },
      {
        id: "2",
        title: "Secure home Wi-Fi network",
        instruction: "Switch to the 'Wi-Fi Settings' tab. Change the password to 'strong_password123' and click Save.",
        summary: "Secure home Wi-Fi network.",
        whyNeeded: "Unsecured Wi-Fi networks expose data to unauthorized access.",
        pillarConnection: "Network Security",
        commands: [
          "sudo apt-get update",
          "sudo apt-get install hostapd"
        ],
        checkCommand: "esp_action_wifi",
        expectedOutput: "strong_password123"
      },
      {
        id: "3",
        title: "Prevent data leakage",
        instruction: "Switch to the 'Data Leak Prevention' tab. Enable 'Data Loss Prevention' and click Save.",
        summary: "Prevent data leakage.",
        whyNeeded: "Data leakage exposes sensitive information to unauthorized access.",
        pillarConnection: "Data Loss Prevention",
        commands: [
          "sudo apt-get update",
          "sudo apt-get install datadog"
        ],
        checkCommand: "esp_action_dlp",
        expectedOutput: "Enabled"
      },
      {
        id: "4",
        title: "Configure remote access MFA",
        instruction: "Switch to the 'MFA Settings' tab. Input '124056' and click Enroll MFA.",
        summary: "Configure remote access MFA.",
        whyNeeded: "Remote access requires strict multi-factor validation.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Lock unattended remote workspace display",
        instruction: "Switch to the 'Clean Desk' tab. Lock active screen and verify.",
        summary: "Lock laptop monitor.",
        whyNeeded: "Remote screens must be locked when unattended.",
        pillarConnection: "Security Awareness",
        commands: [],
        checkCommand: "esp_action_desk",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "esp-project-incident-response",
    environment: "linux",
    description: "This lab focuses on the critical process of incident response, emphasizing the importance of swift action in containing and mitigating security breaches.",
    objective: "Demonstrate the ability to respond to and contain a security incident in a timely and effective manner.",
    missionNumber: 1,
    totalMissions: 5,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Initiate Incident Response",
        instruction: "Review system alerts headers for potential security incidents and report any suspicious activity.",
        summary: "Identify and report potential security incidents.",
        whyNeeded: "Prompt incident response is crucial in minimizing damage and containing the breach.",
        pillarConnection: "Incident Response",
        commands: [],
        checkCommand: "esp_action_incident",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Contain Phishing Attack",
        instruction: "Switch to the 'Email Inbox' tab and select the 'ceo_giftcard' email. Click 'Report as Phishing' to contain the attack.",
        summary: "Report and contain phishing attacks to prevent further damage.",
        whyNeeded: "Phishing attacks can lead to significant data breaches if left unchecked.",
        pillarConnection: "Phishing Defense",
        commands: [],
        checkCommand: "esp_action_phish",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Secure Exposed Logins",
        instruction: "Switch to the 'Clean Desk' tab and remove any exposed login credentials. Verify that the credentials are secure.",
        summary: "Secure exposed login credentials to prevent unauthorized access.",
        whyNeeded: "Exposed login credentials can be exploited by attackers to gain unauthorized access.",
        pillarConnection: "Credential Security",
        commands: [],
        checkCommand: "esp_action_login",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Implement MFA",
        instruction: "Switch to the 'MFA Portal' tab and input the MFA token '124056'. Click 'Enroll MFA' to implement multi-factor authentication.",
        summary: "Implement multi-factor authentication to enhance security and prevent unauthorized access.",
        whyNeeded: "MFA provides an additional layer of security, making it more difficult for attackers to gain access.",
        pillarConnection: "Authentication Security",
        commands: [],
        checkCommand: "esp_action_mfa",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Lock Active Terminals",
        instruction: "Switch to the 'Clean Desk' tab and verify that all active terminals are locked. Click 'Verify' to confirm.",
        summary: "Lock active terminals to prevent further unauthorized access.",
        whyNeeded: "Locked terminals prevent attackers from gaining access to sensitive information.",
        pillarConnection: "Terminal Security",
        commands: [],
        checkCommand: "esp_action_terminal",
        expectedOutput: "true"
      }
    ]
  }
];
