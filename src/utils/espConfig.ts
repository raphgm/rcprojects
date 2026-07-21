export interface EspProjectConfig {
  email: {
    id: string;
    sender: string;
    subject: string;
    body: string;
  };
  mfaCode: string;
  phishingUrl: string;
  stickyNoteText: string;
  laptopLockText: string;
}

export const espConfigs: { [projectId: string]: EspProjectConfig } = {
  'esp-intro': {
    email: {
      id: 'ceo_giftcard',
      sender: 'CEO Office <ceo-urgent-mail-portal@gmail.com>',
      subject: 'Immediate purchase of gift cards required for client meeting.',
      body: 'Hi Team,\nI am in a high-priority meeting. I need you to purchase 10 Amazon Gift Cards ($100 each) and send me the codes immediately. Do not call my phone as it is on silent. Reply as soon as possible.'
    },
    mfaCode: '124056',
    phishingUrl: 'microsoft-security-auth.net',
    stickyNoteText: 'AdminPass123!',
    laptopLockText: 'The laptop is active, unlocked, and logged into the corporate payroll dashboard database.'
  },
  'esp-passwords': {
    email: {
      id: 'pass_reset',
      sender: 'Accounts Security <accounts-security@office-update.com>',
      subject: 'Urgent: Password Reset Required Immediately',
      body: 'Dear Employee,\nOur security system detected suspicious activities on your login profile. You are required to click the password-reset link within 24 hours to secure your workspace.'
    },
    mfaCode: '558912',
    phishingUrl: 'portal-mfa-verify.com',
    stickyNoteText: 'Password2026!_DO_NOT_SHARE',
    laptopLockText: 'The laptop console is currently unlocked and showing the corporate credentials manager.'
  },
  'esp-phishing': {
    email: {
      id: 'invoice_pay',
      sender: 'Finance Dept <billing-finance-dept@external-payroll.com>',
      subject: 'Pending Invoice #8091 - Action Required',
      body: 'Hello,\nPlease find attached our pending corporate invoice of $2,490. Verify the details and make the payment by wire transfer to avoid service termination.'
    },
    mfaCode: '983412',
    phishingUrl: 'secure-billing-login.com',
    stickyNoteText: 'BillingAdminKey!',
    laptopLockText: 'The terminal screen is left unlocked on the finance transaction dashboard page.'
  },
  'esp-browsing': {
    email: {
      id: 'browser_update',
      sender: 'Browser Support <browser-update@lookalike-support.net>',
      subject: 'Action Required: Browser plugin update required',
      body: 'Attention,\nYour web browser plugin has expired. Download the latest critical security patch from our portal to resume secure connection sessions.'
    },
    mfaCode: '652199',
    phishingUrl: 'chrome-update-security.org',
    stickyNoteText: 'LocalRootPwd',
    laptopLockText: 'The web browser is unlocked showing active sessions on public developer forums.'
  },
  'esp-privacy': {
    email: {
      id: 'db_backup',
      sender: 'Database Admin <db-admin@internal-backup-server.net>',
      subject: 'Customer Database CSV Backup Share',
      body: 'Hi,\nI have uploaded the latest customer database CSV files including names, emails, and phone numbers. Let me know if you can access the share portal link.'
    },
    mfaCode: '441029',
    phishingUrl: 'customer-data-cloud.net',
    stickyNoteText: 'PII_Access_Secret',
    laptopLockText: 'The desktop is unlocked and displaying customer PII database tables.'
  },
  'esp-physical': {
    email: {
      id: 'lost_badge',
      sender: 'Reception Desk <building-reception@visitor-entry.com>',
      subject: 'Found Item: Lost Security Badge Report',
      body: 'Hi,\nA security access badge was found near the elevators. Please check if it belongs to your department by logging into our badge registry.'
    },
    mfaCode: '712390',
    phishingUrl: 'office-visitor-reg.com',
    stickyNoteText: 'DeskDrawerPin_4490',
    laptopLockText: 'The screen is active and logged in as administrator while the user is away.'
  },
  'esp-remote': {
    email: {
      id: 'vpn_config',
      sender: 'IT Helpdesk <it-support@corp-vpn-gateway.net>',
      subject: 'Remote VPN Profile Connection Config',
      body: 'Hello,\nWe have updated the corporate remote VPN access profiles. Download the new configuration profile and authenticate via the portal link.'
    },
    mfaCode: '320145',
    phishingUrl: 'remote-login-gateway.net',
    stickyNoteText: 'VPNTunnelPassword',
    laptopLockText: 'The laptop is connected to public Wi-Fi and unlocked showing terminal logs.'
  },
  'esp-incident': {
    email: {
      id: 'security_alert',
      sender: 'SOC Alerts <security-alerts@corporate-sentinel.net>',
      subject: 'Suspicious login from unauthorized country detected',
      body: 'Critical Alert,\nA login attempt from IP 185.220.101.5 was intercepted on your account. Review details and flag if this was not you.'
    },
    mfaCode: '855321',
    phishingUrl: 'compromised-host-c2.net',
    stickyNoteText: 'incident_response_key',
    laptopLockText: 'The machine is unlocked showing system event logs during a live intrusion audit.'
  },
  'esp-insider': {
    email: {
      id: 'git_download',
      sender: 'Git Admin <git-admin@codebase-backup.com>',
      subject: 'Urgent: Download your department\'s Git repository backup',
      body: 'Hi,\nPlease verify that the codebase repositories for our core platform are backed up locally. Click the link to clone the archive.'
    },
    mfaCode: '294815',
    phishingUrl: 'exfiltrate-repo-data.org',
    stickyNoteText: 'IP_Design_Secret',
    laptopLockText: 'The computer screen is active and logged in to a code hosting platform containing proprietary IP.'
  },
  'esp-ai': {
    email: {
      id: 'ai_tool',
      sender: 'AI Productivity Helper <helper-bot@productivity-ai-free.com>',
      subject: 'Try out this new AI Productivity Tool chatbot',
      body: 'Hey there,\nPaste your source code or customer emails into our free AI assistant chatbot online to draft summaries instantly. Try the link.'
    },
    mfaCode: '198273',
    phishingUrl: 'unsecured-chat-assistant.net',
    stickyNoteText: 'AI_API_Bearer_Token',
    laptopLockText: 'The terminal displays an active chat history with an unsecured public LLM dashboard.'
  },
  'esp-project-phishing': {
    email: {
      id: 'wire_transfer',
      sender: 'Finance Director <finance-director@external-transfer.com>',
      subject: 'Immediate wire transfer of $50,000 required for vendor',
      body: 'Team,\nWe need to pay vendor invoice #9021 immediately to prevent shipping delays. Authenticate to the wire transfer portal below and release the funds.'
    },
    mfaCode: '419082',
    phishingUrl: 'wire-transfer-portal.com',
    stickyNoteText: 'FinanceSystemAdmin',
    laptopLockText: 'The screen is active and showing the bank accounts transaction portal.'
  },
  'esp-project-mfa': {
    email: {
      id: 'mfa_reset',
      sender: 'MFA Token Admin <mfa-support@corp-tokens-reset.com>',
      subject: 'Urgent: Re-enroll your expired MFA Token',
      body: 'Dear User,\nYour hardware authenticator token has expired. Register your profile at our mfa token portal link to continue system login.'
    },
    mfaCode: '883204',
    phishingUrl: 'token-re-enroll.com',
    stickyNoteText: 'MFABackupCode_9091',
    laptopLockText: 'The desktop is active and showing security credentials configuration profiles.'
  },
  'esp-project-physical': {
    email: {
      id: 'unattended_workstation',
      sender: 'Facilities Patrol <facilities-patrol@office-security.com>',
      subject: 'Unattended workstation security warning - Clean Desk Violation',
      body: 'Hello,\nDuring our evening audit, your workspace was found in violation of physical security policies. Review the report.'
    },
    mfaCode: '611032',
    phishingUrl: 'workspace-camera-feeds.net',
    stickyNoteText: 'SafeCombination_8871',
    laptopLockText: 'The monitor is active and showing internal camera networks.'
  },
  'esp-project-remote': {
    email: {
      id: 'emergency_fallback',
      sender: 'IT Operations <it-ops@remote-backup-access.net>',
      subject: 'Emergency remote network outage - Use backup VPN gateway',
      body: 'Hi All,\nOur primary VPN server is down. Connect to our fallback gateway link immediately to maintain corporate intranet access.'
    },
    mfaCode: '105492',
    phishingUrl: 'fallback-remote-gateway.net',
    stickyNoteText: 'BackupVPNSecret',
    laptopLockText: 'The terminal screen is left unlocked on the public Wi-Fi hotspot registration page.'
  },
  'esp-project-incident': {
    email: {
      id: 'ransomware_detect',
      sender: 'SOC Security Team <soc@security-sentinel.com>',
      subject: 'Ransomware detection warning on network segment C',
      body: 'Critical Alert,\nSuspicious encryption behavior detected. Log in to the command control portal below to deploy network segmentation.'
    },
    mfaCode: '754902',
    phishingUrl: 'ransomware-payload-server.xyz',
    stickyNoteText: 'SOC_Decryption_Key',
    laptopLockText: 'The server console is active and showing security event alert streams.'
  }
};

export function getEspConfig(projectId: string): EspProjectConfig {
  return espConfigs[projectId] || espConfigs['esp-intro'];
}
