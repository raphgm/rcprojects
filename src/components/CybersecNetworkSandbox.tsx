import React, { useState, useEffect } from 'react';
import {
  Shield, Search, AlertTriangle, CheckCircle2, XCircle,
  ChevronRight, Play, Activity, Lock, Server, Globe,
  Wifi, Eye, FileText, Plus, Trash2, RefreshCw, Zap, Filter,
  Terminal, ShieldAlert, ShieldCheck
} from 'lucide-react';

interface Props {
  currentStepIndex: number;
  onVerifyStep: (action: string, inputs: Record<string, string>) => boolean;
  onStepSuccess: () => void;
  onWarning?: (msg: string) => void;
  checkProgressTrigger?: number | null;
}

type NavTab = 'scanner' | 'firewall' | 'ids' | 'report';
type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';
type ScanPhase = 'idle' | 'discovering' | 'scanning' | 'analyzing' | 'done';

interface Finding {
  host: string;
  port: number;
  service: string;
  version: string;
  severity: Severity;
  cve?: string;
  description: string;
}

interface FirewallRule {
  id: string;
  action: 'ACCEPT' | 'DROP' | 'REJECT';
  proto: string;
  src: string;
  dst: string;
  dport: string;
}

interface IdsRule {
  id: string;
  sid: number;
  name: string;
  pattern: string;
  severity: Severity;
  enabled: boolean;
}

const SEV_BADGE: Record<Severity, string> = {
  critical: 'bg-red-100 text-red-700 border-red-200',
  high:     'bg-orange-100 text-orange-700 border-orange-200',
  medium:   'bg-amber-100 text-amber-700 border-amber-200',
  low:      'bg-blue-100 text-blue-700 border-blue-200',
  info:     'bg-zinc-100 text-zinc-500 border-zinc-200',
};

const SEV_DOT: Record<Severity, string> = {
  critical: 'bg-red-500',
  high:     'bg-orange-500',
  medium:   'bg-amber-500',
  low:      'bg-blue-500',
  info:     'bg-zinc-400',
};

const SCAN_FINDINGS: Finding[] = [
  { host: '192.168.1.10', port: 80,   service: 'HTTP',       version: 'Apache 2.4.52',   severity: 'high',     cve: 'CVE-2021-41773', description: 'Path traversal / RCE in Apache HTTPD 2.4.49-2.4.50' },
  { host: '192.168.1.10', port: 3306, service: 'MySQL',      version: '8.0.31',          severity: 'critical', cve: 'CVE-2023-21980', description: 'MySQL Server privilege escalation via component access' },
  { host: '192.168.1.10', port: 22,   service: 'SSH',        version: 'OpenSSH 8.9p1',   severity: 'medium',   cve: 'CVE-2023-38408', description: 'Remote code execution via ssh-agent forwarding' },
  { host: '192.168.1.20', port: 8080, service: 'Tomcat',     version: '9.0.65',          severity: 'critical', cve: 'CVE-2023-28708', description: 'HTTP Request Smuggling in Apache Tomcat' },
  { host: '192.168.1.20', port: 22,   service: 'SSH',        version: 'OpenSSH 7.4',     severity: 'high',     cve: 'CVE-2020-15778', description: 'scp allows command injection via shell metacharacters' },
  { host: '192.168.1.20', port: 5432, service: 'PostgreSQL', version: '14.5',            severity: 'medium',   description: 'PostgreSQL exposed without IP restrictions in pg_hba.conf' },
  { host: '192.168.1.30', port: 25,   service: 'SMTP',       version: 'Postfix 3.5.18',  severity: 'medium',   description: 'SMTP open relay misconfiguration detected' },
  { host: '192.168.1.30', port: 110,  service: 'POP3',       version: 'Dovecot 2.3.19',  severity: 'low',      description: 'POP3 plaintext authentication over unencrypted connection' },
];

const DEFAULT_FW_RULES: FirewallRule[] = [
  { id: 'r1', action: 'ACCEPT', proto: 'tcp', src: '0.0.0.0/0', dst: '0.0.0.0/0', dport: '22' },
  { id: 'r2', action: 'ACCEPT', proto: 'tcp', src: '0.0.0.0/0', dst: '0.0.0.0/0', dport: '80' },
  { id: 'r3', action: 'ACCEPT', proto: 'tcp', src: '0.0.0.0/0', dst: '0.0.0.0/0', dport: '443' },
];

const DEFAULT_IDS_RULES: IdsRule[] = [
  { id: 'ids1', sid: 1000001, name: 'SQL Injection Attempt',  pattern: 'content:"UNION SELECT"', severity: 'high',     enabled: true  },
  { id: 'ids2', sid: 1000002, name: 'XSS Payload Detected',   pattern: 'content:"<script>"',      severity: 'medium',   enabled: true  },
  { id: 'ids3', sid: 1000003, name: 'SSH Brute Force',        pattern: 'threshold:10,seconds:60', severity: 'high',     enabled: false },
];

export function CybersecNetworkSandbox({ currentStepIndex, onVerifyStep, onStepSuccess, onWarning, checkProgressTrigger }: Props) {
  const [tab, setTab] = useState<NavTab>('scanner');
  const [showWarningBanner, setShowWarningBanner] = useState(false);

  useEffect(() => {
    if (checkProgressTrigger && checkProgressTrigger > 0) {
      setShowWarningBanner(true);
      setTimeout(() => setShowWarningBanner(false), 5000);
      onWarning?.('You have uncompleted tasks! Please attempt and complete the sandbox tasks before checking progress.');
    }
  }, [checkProgressTrigger]);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'info'; text: string }>({ type: 'info', text: 'Network Security Workstation ready. Select a target and begin scanning.' });
  const [scanPhase, setScanPhase] = useState<ScanPhase>('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const [scanLog, setScanLog] = useState<string[]>([]);
  const [discoveries, setDiscoveries] = useState<string[]>([]);
  const [portResults, setPortResults] = useState<Finding[]>([]);
  const [vulnResults, setVulnResults] = useState<Finding[]>([]);
  const [targetRange, setTargetRange] = useState('192.168.1.0/24');
  const [scanType, setScanType] = useState<'syn' | 'udp' | 'full'>('syn');
  const [firewallRules, setFirewallRules] = useState<FirewallRule[]>(DEFAULT_FW_RULES);
  const [idsRules, setIdsRules] = useState<IdsRule[]>(DEFAULT_IDS_RULES);
  const [fwForm, setFwForm] = useState({ action: 'DROP', proto: 'tcp', src: '0.0.0.0/0', dst: '0.0.0.0/0', dport: '3306' } as Omit<FirewallRule,'id'>);
  const [idsForm, setIdsForm] = useState({ name: '', pattern: '', severity: 'high' as Severity });
  const [reportGenerated, setReportGenerated] = useState(false);
  const [hostsBlocked, setHostsBlocked] = useState<Set<string>>(new Set());
  const [scanComplete, setScanComplete] = useState(false);
  const [hostDiscoveryDone, setHostDiscoveryDone] = useState(false);
  const [portScanDone, setPortScanDone] = useState(false);
  const [vulnScanDone, setVulnScanDone] = useState(false);

  useEffect(() => {
    if (currentStepIndex === 0) setTab('scanner');
    else if (currentStepIndex === 1) setTab('scanner');
    else if (currentStepIndex === 2) setTab('scanner');
    else if (currentStepIndex === 3) setTab('firewall');
    else if (currentStepIndex === 4) setTab('ids');
    else if (currentStepIndex === 5) setTab('report');
  }, [currentStepIndex]);

  const flash = (type: 'success' | 'error' | 'info', text: string) => setStatus({ type, text });

  const runScan = (phase: 'discover' | 'ports' | 'vuln') => {
    if (scanPhase !== 'idle') return;
    const phases: ScanPhase[] = phase === 'discover' ? ['discovering', 'done'] : phase === 'ports' ? ['scanning', 'done'] : ['analyzing', 'done'];
    setScanPhase(phases[0]);
    setScanProgress(0);
    setScanLog([]);

    const logs: Record<string, string[]> = {
      discover: [
        `Starting Nmap 7.94 ( https://nmap.org ) at ${new Date().toISOString()}`,
        `Scanning 192.168.1.0/24 [256 hosts]`,
        `192.168.1.10 — Host is up (0.0012s latency)`,
        `192.168.1.20 — Host is up (0.0023s latency)`,
        `192.168.1.30 — Host is up (0.0019s latency)`,
        `192.168.1.40 — Host is down`,
        `Nmap done: 256 IP addresses (3 hosts up) scanned in 4.21s`,
      ],
      ports: [
        `Starting SYN scan on 3 discovered hosts`,
        `192.168.1.10: 22/tcp open ssh, 80/tcp open http, 443/tcp open https, 3306/tcp open mysql`,
        `192.168.1.20: 22/tcp open ssh, 5432/tcp open postgresql, 8080/tcp open http-proxy`,
        `192.168.1.30: 25/tcp open smtp, 110/tcp open pop3, 143/tcp open imap`,
        `Port scan complete. 10 open ports found across 3 hosts.`,
      ],
      vuln: [
        `Starting vulnerability scan with CVE database v2024.07`,
        `[CRITICAL] 192.168.1.10:3306 — CVE-2023-21980 (MySQL privilege escalation)`,
        `[CRITICAL] 192.168.1.20:8080 — CVE-2023-28708 (Tomcat HTTP Request Smuggling)`,
        `[HIGH]     192.168.1.10:80   — CVE-2021-41773 (Apache path traversal / RCE)`,
        `[HIGH]     192.168.1.20:22   — CVE-2020-15778 (OpenSSH scp command injection)`,
        `[MEDIUM]   192.168.1.10:22   — CVE-2023-38408 (OpenSSH agent forwarding RCE)`,
        `[MEDIUM]   192.168.1.20:5432 — PostgreSQL unrestricted access (no pg_hba rules)`,
        `Scan complete: 2 CRITICAL · 2 HIGH · 2 MEDIUM · 2 LOW`,
      ],
    };

    let progress = 0;
    const lines = logs[phase];
    const interval = setInterval(() => {
      progress += Math.floor(100 / lines.length);
      setScanProgress(Math.min(progress, 100));
      setScanLog(prev => [...prev, lines[Math.floor((progress / 100) * lines.length) - 1] ?? ''].filter(Boolean));
      if (progress >= 100) {
        clearInterval(interval);
        setScanPhase('done');
        if (phase === 'discover') {
          setDiscoveries(['192.168.1.10 (web-server-01)', '192.168.1.20 (db-server-01)', '192.168.1.30 (mail-server-01)']);
          setHostDiscoveryDone(true);
          flash('success', '3 live hosts discovered in 192.168.1.0/24.');
          const ok = onVerifyStep('host_discovery', { range: targetRange });
          if (ok) onStepSuccess();
        } else if (phase === 'ports') {
          setPortResults(SCAN_FINDINGS.filter((_, i) => i < 5));
          setPortScanDone(true);
          flash('success', '10 open ports found across 3 hosts.');
          const ok = onVerifyStep('port_scan', { range: targetRange });
          if (ok) onStepSuccess();
        } else {
          setVulnResults(SCAN_FINDINGS);
          setVulnScanDone(true);
          setScanComplete(true);
          flash('success', '8 vulnerabilities found: 2 critical, 2 high, 2 medium, 2 low.');
          const ok = onVerifyStep('vuln_scan', { range: targetRange });
          if (ok) onStepSuccess();
        }
        setTimeout(() => setScanPhase('idle'), 800);
      }
    }, 300);
  };

  const addFirewallRule = () => {
    if (!fwForm.dport.trim()) { flash('error', 'Destination port is required.'); return; }
    const rule: FirewallRule = { ...fwForm, id: `r${Date.now()}` };
    setFirewallRules(prev => [...prev, rule]);
    flash('success', `Rule added: ${rule.action} ${rule.proto.toUpperCase()} from ${rule.src} to port ${rule.dport}`);
    const ok = onVerifyStep('firewall_rule', { action: rule.action, dport: rule.dport });
    if (ok) onStepSuccess();
  };

  const deleteFirewallRule = (id: string) => setFirewallRules(prev => prev.filter(r => r.id !== id));

  const addIdsRule = () => {
    if (!idsForm.name.trim() || !idsForm.pattern.trim()) { flash('error', 'Name and pattern are required.'); return; }
    const nextSid = Math.max(...idsRules.map(r => r.sid)) + 1;
    const rule: IdsRule = { id: `ids${Date.now()}`, sid: nextSid, name: idsForm.name, pattern: idsForm.pattern, severity: idsForm.severity, enabled: true };
    setIdsRules(prev => [...prev, rule]);
    setIdsForm({ name: '', pattern: '', severity: 'high' });
    flash('success', `IDS rule SID ${nextSid} created: ${rule.name}`);
    const ok = onVerifyStep('ids_rule', { name: rule.name, pattern: rule.pattern });
    if (ok) onStepSuccess();
  };

  const generateReport = () => {
    setReportGenerated(true);
    flash('success', 'Vulnerability Assessment Report generated. 8 findings documented.');
    const ok = onVerifyStep('report', { findings: String(SCAN_FINDINGS.length) });
    if (ok) onStepSuccess();
  };

  const criticals = vulnResults.filter(f => f.severity === 'critical').length;
  const highs = vulnResults.filter(f => f.severity === 'high').length;

  return (
    <div className="border border-zinc-200 bg-[#f4f5f6] rounded-2xl overflow-hidden text-zinc-800 flex flex-col h-full font-mono text-sm shadow-xl">
      {showWarningBanner && (
        <div className="bg-amber-50 border-b-2 border-amber-500 px-4 py-2.5 flex items-center gap-2.5 shrink-0 font-sans">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span className="text-xs font-bold text-amber-900">
            ⚠️ WARNING: You have uncompleted tasks. Please attempt the task first.
          </span>
        </div>
      )}
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1e2433] text-white border-b border-zinc-700">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-400" />
          <span className="text-sm font-semibold tracking-wide">Network Security Workstation</span>
          <span className="ml-2 text-[10px] text-zinc-400 bg-zinc-700 px-2 py-0.5 rounded-full">TARGET: 192.168.1.0/24</span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-zinc-400">nmap 7.94</span>
          <span className="flex items-center gap-1 text-emerald-400"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />online</span>
        </div>
      </div>

      {/* Status Bar */}
      <div className={`px-4 py-2 text-xs flex items-center gap-2 border-b border-zinc-200 ${
        status.type === 'success' ? 'bg-emerald-50 text-emerald-700' :
        status.type === 'error'   ? 'bg-red-50 text-red-700' :
                                    'bg-blue-50 text-blue-700'
      }`}>
        {status.type === 'success' ? <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> :
         status.type === 'error'   ? <XCircle className="w-3.5 h-3.5 shrink-0" /> :
                                     <Activity className="w-3.5 h-3.5 shrink-0" />}
        {status.text}
      </div>

      {/* Nav Tabs */}
      <div className="flex border-b border-zinc-200 bg-white text-xs font-sans">
        {([
          { id: 'scanner',  label: 'Scanner',  icon: <Search className="w-3.5 h-3.5" /> },
          { id: 'firewall', label: 'Firewall',  icon: <Lock className="w-3.5 h-3.5" /> },
          { id: 'ids',      label: 'IDS Rules', icon: <Zap className="w-3.5 h-3.5" /> },
          { id: 'report',   label: 'Report',    icon: <FileText className="w-3.5 h-3.5" /> },
        ] as { id: NavTab; label: string; icon: React.ReactNode }[]).map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-4 py-2.5 border-b-2 transition-colors cursor-pointer ${
              tab === t.id ? 'border-rose-500 text-rose-600 bg-rose-50' : 'border-transparent text-zinc-500 hover:text-zinc-700 hover:bg-zinc-50'
            }`}>
            {t.icon}{t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans">

        {/* SCANNER TAB */}
        {tab === 'scanner' && (
          <div className="space-y-4">
            {/* Scan Config */}
            <div className="bg-white border border-zinc-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-zinc-700 mb-3 flex items-center gap-2"><Globe className="w-4 h-4 text-rose-500" />Scan Configuration</h3>
              <div className="grid grid-cols-3 gap-3 mb-3">
                <div>
                  <label className="text-xs text-zinc-500 font-medium mb-1 block">Target Range</label>
                  <input value={targetRange} onChange={e => setTargetRange(e.target.value)}
                    className="w-full border border-zinc-300 rounded-md px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:border-rose-400" />
                </div>
                <div>
                  <label className="text-xs text-zinc-500 font-medium mb-1 block">Scan Type</label>
                  <select value={scanType} onChange={e => setScanType(e.target.value as 'syn'|'udp'|'full')}
                    className="w-full border border-zinc-300 rounded-md px-2.5 py-1.5 text-xs bg-white focus:outline-none focus:border-rose-400 cursor-pointer">
                    <option value="syn">SYN Stealth (-sS)</option>
                    <option value="udp">UDP Scan (-sU)</option>
                    <option value="full">Full Scan (-A)</option>
                  </select>
                </div>
                <div className="flex flex-col justify-end">
                  <label className="text-xs text-zinc-500 font-medium mb-1 block invisible">Go</label>
                  <div className="flex gap-2">
                    <button disabled={scanPhase !== 'idle'} onClick={() => runScan('discover')}
                      className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed transition-colors">
                      <Play className="w-3 h-3" /> Discover
                    </button>
                    <button disabled={scanPhase !== 'idle' || !hostDiscoveryDone} onClick={() => runScan('ports')}
                      className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-zinc-700 hover:bg-zinc-800 text-white text-xs font-semibold disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed transition-colors">
                      <Search className="w-3 h-3" /> Ports
                    </button>
                    <button disabled={scanPhase !== 'idle' || !portScanDone} onClick={() => runScan('vuln')}
                      className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed transition-colors">
                      <AlertTriangle className="w-3 h-3" /> Vulns
                    </button>
                  </div>
                </div>
              </div>

              {/* Progress */}
              {scanPhase !== 'idle' && (
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-zinc-500 mb-1">
                    <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3 animate-spin" /> {scanPhase === 'discovering' ? 'Host Discovery' : scanPhase === 'scanning' ? 'Port Scan' : 'Vulnerability Analysis'}...</span>
                    <span>{scanProgress}%</span>
                  </div>
                  <div className="w-full bg-zinc-200 rounded-full h-1.5"><div className="bg-rose-500 h-1.5 rounded-full transition-all" style={{ width: `${scanProgress}%` }} /></div>
                </div>
              )}
            </div>

            {/* Scan Log */}
            {scanLog.length > 0 && (
              <div className="bg-[#1a1a2e] border border-zinc-700 rounded-lg p-3">
                <div className="text-[10px] text-zinc-400 mb-2 font-medium">SCAN OUTPUT</div>
                {scanLog.map((line, i) => (
                  <div key={i} className={`text-[11px] font-mono leading-relaxed ${
                    line.includes('CRITICAL') ? 'text-red-400' :
                    line.includes('HIGH')     ? 'text-orange-400' :
                    line.includes('MEDIUM')   ? 'text-amber-400' :
                    line.includes('up')       ? 'text-emerald-400' :
                    line.includes('done')     ? 'text-emerald-300' : 'text-zinc-300'
                  }`}>{line}</div>
                ))}
              </div>
            )}

            {/* Discovered Hosts */}
            {discoveries.length > 0 && (
              <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2 bg-zinc-50 border-b border-zinc-200">
                  <Server className="w-3.5 h-3.5 text-zinc-500" />
                  <span className="text-xs font-semibold text-zinc-600">Live Hosts ({discoveries.length})</span>
                </div>
                <table className="w-full text-xs">
                  <thead><tr className="text-zinc-400 border-b border-zinc-100 bg-zinc-50">
                    <th className="px-3 py-1.5 text-left">IP Address</th><th className="px-3 py-1.5 text-left">Hostname</th><th className="px-3 py-1.5 text-left">Status</th>
                  </tr></thead>
                  <tbody>
                    {[{ ip: '192.168.1.10', host: 'web-server-01' }, { ip: '192.168.1.20', host: 'db-server-01' }, { ip: '192.168.1.30', host: 'mail-server-01' }].map(h => (
                      <tr key={h.ip} className="border-b border-zinc-50 hover:bg-zinc-50">
                        <td className="px-3 py-2 font-mono text-zinc-700">{h.ip}</td>
                        <td className="px-3 py-2 text-zinc-600">{h.host}</td>
                        <td className="px-3 py-2"><span className="flex items-center gap-1 text-emerald-600"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />up</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Vulnerability Findings */}
            {vulnResults.length > 0 && (
              <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 bg-zinc-50 border-b border-zinc-200">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />
                    <span className="text-xs font-semibold text-zinc-600">Vulnerabilities ({vulnResults.length})</span>
                  </div>
                  <div className="flex gap-2 text-[10px]">
                    <span className="px-1.5 py-0.5 rounded border bg-red-100 text-red-700 border-red-200">{criticals} Critical</span>
                    <span className="px-1.5 py-0.5 rounded border bg-orange-100 text-orange-700 border-orange-200">{highs} High</span>
                  </div>
                </div>
                <table className="w-full text-xs">
                  <thead><tr className="text-zinc-400 border-b border-zinc-100 text-[10px]">
                    <th className="px-3 py-1.5 text-left">Severity</th><th className="px-3 py-1.5 text-left">Host</th><th className="px-3 py-1.5 text-left">Port / Service</th><th className="px-3 py-1.5 text-left">CVE</th><th className="px-3 py-1.5 text-left">Description</th>
                  </tr></thead>
                  <tbody>
                    {vulnResults.map((f, i) => (
                      <tr key={i} className="border-b border-zinc-50 hover:bg-zinc-50 align-top">
                        <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded text-[10px] border font-medium ${SEV_BADGE[f.severity]}`}>{f.severity}</span></td>
                        <td className="px-3 py-2 font-mono text-zinc-600">{f.host}</td>
                        <td className="px-3 py-2 text-zinc-500">{f.port}/{f.service}</td>
                        <td className="px-3 py-2 text-blue-600 font-mono text-[10px]">{f.cve ?? '—'}</td>
                        <td className="px-3 py-2 text-zinc-500 max-w-[200px] text-[11px]">{f.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* FIREWALL TAB */}
        {tab === 'firewall' && (
          <div className="space-y-4">
            <div className="bg-white border border-zinc-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-zinc-700 mb-3 flex items-center gap-2"><Lock className="w-4 h-4 text-rose-500" />Add iptables Rule</h3>
              <div className="grid grid-cols-5 gap-2 mb-3 text-xs">
                {[
                  { label: 'Action', key: 'action', el: <select value={fwForm.action} onChange={e => setFwForm(f => ({...f, action: e.target.value as 'ACCEPT'|'DROP'|'REJECT'}))} className="w-full border border-zinc-300 rounded-md px-2 py-1.5 bg-white focus:outline-none focus:border-rose-400 cursor-pointer"><option>ACCEPT</option><option>DROP</option><option>REJECT</option></select> },
                  { label: 'Protocol', key: 'proto', el: <select value={fwForm.proto} onChange={e => setFwForm(f => ({...f, proto: e.target.value}))} className="w-full border border-zinc-300 rounded-md px-2 py-1.5 bg-white focus:outline-none focus:border-rose-400 cursor-pointer"><option>tcp</option><option>udp</option><option>icmp</option></select> },
                  { label: 'Source IP', key: 'src', el: <input value={fwForm.src} onChange={e => setFwForm(f => ({...f, src: e.target.value}))} className="w-full border border-zinc-300 rounded-md px-2 py-1.5 font-mono focus:outline-none focus:border-rose-400" /> },
                  { label: 'Destination IP', key: 'dst', el: <input value={fwForm.dst} onChange={e => setFwForm(f => ({...f, dst: e.target.value}))} className="w-full border border-zinc-300 rounded-md px-2 py-1.5 font-mono focus:outline-none focus:border-rose-400" /> },
                  { label: 'Dest Port', key: 'dport', el: <input value={fwForm.dport} onChange={e => setFwForm(f => ({...f, dport: e.target.value}))} placeholder="e.g. 3306" className="w-full border border-zinc-300 rounded-md px-2 py-1.5 font-mono focus:outline-none focus:border-rose-400" /> },
                ].map(field => (
                  <div key={field.key}>
                    <label className="text-zinc-500 font-medium mb-1 block">{field.label}</label>
                    {field.el}
                  </div>
                ))}
              </div>
              <button onClick={addFirewallRule}
                className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer transition-colors">
                <Plus className="w-3.5 h-3.5" /> Add Rule
              </button>
            </div>

            <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 bg-zinc-50 border-b border-zinc-200">
                <Terminal className="w-3.5 h-3.5 text-zinc-500" />
                <span className="text-xs font-semibold text-zinc-600">iptables — FORWARD chain ({firewallRules.length} rules)</span>
              </div>
              <div className="bg-[#1a1a2e] p-3 text-[11px] font-mono">
                <div className="text-zinc-400 mb-2">Chain FORWARD (policy DROP)</div>
                <div className="text-zinc-500 mb-2">target   prot  opt  source          destination     dport</div>
                {firewallRules.map((r) => (
                  <div key={r.id} className="flex items-center justify-between hover:bg-white/5 px-1 rounded py-0.5 group">
                    <span className={r.action === 'DROP' || r.action === 'REJECT' ? 'text-red-400' : 'text-emerald-400'}>
                      {r.action.padEnd(8)} {r.proto.padEnd(5)} {r.src.padEnd(17)} {r.dst.padEnd(17)} {r.dport}
                    </span>
                    <button onClick={() => deleteFirewallRule(r.id)} className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-red-400 cursor-pointer transition-all ml-2">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* IDS TAB */}
        {tab === 'ids' && (
          <div className="space-y-4">
            <div className="bg-white border border-zinc-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-zinc-700 mb-3 flex items-center gap-2"><Zap className="w-4 h-4 text-rose-500" />Create Snort Rule</h3>
              <div className="grid grid-cols-3 gap-3 mb-3 text-xs">
                <div>
                  <label className="text-zinc-500 font-medium mb-1 block">Rule Name</label>
                  <input value={idsForm.name} onChange={e => setIdsForm(f => ({...f, name: e.target.value}))} placeholder="e.g. Port Scan Detect"
                    className="w-full border border-zinc-300 rounded-md px-2.5 py-1.5 focus:outline-none focus:border-rose-400" />
                </div>
                <div>
                  <label className="text-zinc-500 font-medium mb-1 block">Detection Pattern</label>
                  <input value={idsForm.pattern} onChange={e => setIdsForm(f => ({...f, pattern: e.target.value}))} placeholder='e.g. content:"UNION SELECT"'
                    className="w-full border border-zinc-300 rounded-md px-2.5 py-1.5 font-mono focus:outline-none focus:border-rose-400" />
                </div>
                <div>
                  <label className="text-zinc-500 font-medium mb-1 block">Severity</label>
                  <select value={idsForm.severity} onChange={e => setIdsForm(f => ({...f, severity: e.target.value as Severity}))}
                    className="w-full border border-zinc-300 rounded-md px-2.5 py-1.5 bg-white focus:outline-none focus:border-rose-400 cursor-pointer">
                    <option value="critical">Critical</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option>
                  </select>
                </div>
              </div>
              <button onClick={addIdsRule}
                className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer transition-colors">
                <Plus className="w-3.5 h-3.5" /> Create Rule
              </button>
            </div>

            <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 bg-zinc-50 border-b border-zinc-200">
                <ShieldAlert className="w-3.5 h-3.5 text-zinc-500" />
                <span className="text-xs font-semibold text-zinc-600">Active Signatures ({idsRules.length})</span>
              </div>
              <table className="w-full text-xs">
                <thead><tr className="text-zinc-400 border-b border-zinc-100 text-[10px] bg-zinc-50">
                  <th className="px-3 py-1.5 text-left">SID</th><th className="px-3 py-1.5 text-left">Name</th><th className="px-3 py-1.5 text-left">Pattern</th><th className="px-3 py-1.5 text-left">Severity</th><th className="px-3 py-1.5 text-left">Status</th>
                </tr></thead>
                <tbody>
                  {idsRules.map(r => (
                    <tr key={r.id} className="border-b border-zinc-50 hover:bg-zinc-50">
                      <td className="px-3 py-2 font-mono text-zinc-500">{r.sid}</td>
                      <td className="px-3 py-2 font-medium text-zinc-700">{r.name}</td>
                      <td className="px-3 py-2 font-mono text-[10px] text-zinc-500">{r.pattern}</td>
                      <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded border text-[10px] font-medium ${SEV_BADGE[r.severity]}`}>{r.severity}</span></td>
                      <td className="px-3 py-2">
                        <button onClick={() => setIdsRules(prev => prev.map(x => x.id === r.id ? {...x, enabled: !x.enabled} : x))}
                          className={`px-2 py-0.5 rounded text-[10px] font-medium cursor-pointer border transition-colors ${r.enabled ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' : 'bg-zinc-100 text-zinc-400 border-zinc-200 hover:bg-zinc-200'}`}>
                          {r.enabled ? 'Enabled' : 'Disabled'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* REPORT TAB */}
        {tab === 'report' && (
          <div className="space-y-4">
            <div className="bg-white border border-zinc-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-zinc-700 flex items-center gap-2"><FileText className="w-4 h-4 text-rose-500" />Vulnerability Assessment Report</h3>
                <button onClick={generateReport}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer transition-colors">
                  <FileText className="w-3.5 h-3.5" /> Generate Report
                </button>
              </div>

              {!reportGenerated ? (
                <div className="text-center py-8 text-zinc-400">
                  <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Complete the vulnerability scan first, then click Generate Report.</p>
                </div>
              ) : (
                <div className="space-y-4 text-xs">
                  <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-4">
                    <div className="text-sm font-bold text-zinc-800 mb-1">Network Vulnerability Assessment</div>
                    <div className="text-zinc-500">Target: 192.168.1.0/24 · Date: {new Date().toLocaleDateString()} · Analyst: Security Analyst</div>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { label: 'Critical', count: criticals || 2, color: 'text-red-700 bg-red-50 border-red-200' },
                      { label: 'High',     count: highs || 2,     color: 'text-orange-700 bg-orange-50 border-orange-200' },
                      { label: 'Medium',   count: 2,              color: 'text-amber-700 bg-amber-50 border-amber-200' },
                      { label: 'Low',      count: 2,              color: 'text-blue-700 bg-blue-50 border-blue-200' },
                    ].map(s => (
                      <div key={s.label} className={`rounded-lg border p-3 text-center ${s.color}`}>
                        <div className="text-2xl font-bold">{s.count}</div>
                        <div className="font-medium">{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="font-semibold text-zinc-700 mb-2">Executive Summary</div>
                    <p className="text-zinc-600 leading-relaxed">The assessment identified 8 vulnerabilities across 3 live hosts in the 192.168.1.0/24 subnet. Two critical vulnerabilities require immediate remediation: MySQL privilege escalation (CVE-2023-21980) and Apache Tomcat HTTP Request Smuggling (CVE-2023-28708). Recommend patching all critical/high findings within 24 hours and reviewing firewall rules to restrict database port exposure.</p>
                  </div>
                  <div>
                    <div className="font-semibold text-zinc-700 mb-2">Remediation Priorities</div>
                    {SCAN_FINDINGS.filter(f => f.severity === 'critical' || f.severity === 'high').map((f, i) => (
                      <div key={i} className="flex items-start gap-2 mb-2">
                        <span className={`mt-0.5 px-1.5 py-0.5 rounded border text-[10px] font-bold shrink-0 ${SEV_BADGE[f.severity]}`}>{f.severity.toUpperCase()}</span>
                        <span className="text-zinc-600"><span className="font-medium">{f.host}:{f.port}</span> — {f.description}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Report generated and ready for submission. Firewall rules and IDS signatures have been applied to mitigate critical findings.
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
