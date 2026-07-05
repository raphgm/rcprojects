import React, { useState, useEffect, useRef } from 'react';
import {
  Shield, AlertTriangle, CheckCircle2, XCircle, Activity,
  Search, Bell, FileText, Play, Plus, RefreshCw,
  AlertCircle, ChevronRight, Eye, Lock, Zap, Terminal,
  ShieldAlert, ShieldCheck, Filter, Clock, User
} from 'lucide-react';

interface Props {
  currentStepIndex: number;
  onVerifyStep: (action: string, inputs: Record<string, string>) => boolean;
  onStepSuccess: () => void;
  onWarning?: (msg: string) => void;
  checkProgressTrigger?: number | null;
}

type NavTab = 'logs' | 'alerts' | 'incidents' | 'playbooks';
type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';
type IncidentStatus = 'new' | 'investigating' | 'contained' | 'resolved';

interface LogEntry {
  id: string;
  ts: string;
  src: string;
  dst: string;
  type: string;
  message: string;
  severity: Severity;
  ioc?: boolean;
}

interface SiemAlert {
  id: string;
  rule: string;
  severity: Severity;
  src: string;
  count: number;
  firstSeen: string;
  status: 'new' | 'acknowledged' | 'false_positive';
}

interface Incident {
  id: string;
  title: string;
  severity: Severity;
  status: IncidentStatus;
  assignee: string;
  created: string;
  iocs: string[];
}

interface Playbook {
  id: string;
  name: string;
  type: string;
  steps: string[];
  executed: boolean;
}

const SEV_BADGE: Record<Severity, string> = {
  critical: 'bg-red-100 text-red-700 border-red-200',
  high:     'bg-orange-100 text-orange-700 border-orange-200',
  medium:   'bg-amber-100 text-amber-700 border-amber-200',
  low:      'bg-blue-100 text-blue-700 border-blue-200',
  info:     'bg-zinc-100 text-zinc-500 border-zinc-200',
};

const SEV_ROW: Record<Severity, string> = {
  critical: 'bg-red-50/60 border-l-2 border-red-400',
  high:     'bg-orange-50/40 border-l-2 border-orange-400',
  medium:   'bg-amber-50/30 border-l-2 border-amber-300',
  low:      '',
  info:     '',
};

const INITIAL_LOGS: LogEntry[] = [
  { id: 'l1',  ts: '14:02:31', src: '203.0.113.42',   dst: '192.168.1.10', type: 'WEB',     message: 'GET /admin/.env HTTP/1.1 — 404',                                  severity: 'medium', ioc: true },
  { id: 'l2',  ts: '14:02:45', src: '203.0.113.42',   dst: '192.168.1.10', type: 'WEB',     message: "POST /login username=admin' OR '1'='1 — 200 OK",                  severity: 'critical', ioc: true },
  { id: 'l3',  ts: '14:03:12', src: '192.168.1.10',   dst: '10.0.0.5',     type: 'NET',     message: 'New outbound connection on port 4444 (reverse shell indicator)',   severity: 'critical', ioc: true },
  { id: 'l4',  ts: '14:03:28', src: '10.0.0.5',       dst: '192.168.1.20', type: 'NET',     message: 'Lateral movement: SMB connection attempt',                        severity: 'high', ioc: true },
  { id: 'l5',  ts: '14:04:01', src: '192.168.1.10',   dst: '192.168.1.10', type: 'AUTH',    message: 'sudo su — root escalation from www-data',                         severity: 'critical', ioc: true },
  { id: 'l6',  ts: '14:04:15', src: '192.168.1.10',   dst: '203.0.113.42', type: 'DNS',     message: 'Suspicious DNS lookup: exfil.attacker-c2.xyz (known bad)',         severity: 'high', ioc: true },
  { id: 'l7',  ts: '14:04:33', src: '192.168.1.30',   dst: '192.168.1.30', type: 'AUTH',    message: '5 failed login attempts for user admin (SSH)',                     severity: 'medium' },
  { id: 'l8',  ts: '14:05:02', src: '192.168.1.20',   dst: '10.0.0.1',     type: 'NET',     message: 'ARP spoofing detected on VLAN 10',                                severity: 'high' },
  { id: 'l9',  ts: '14:05:44', src: '192.168.1.10',   dst: '0.0.0.0',      type: 'FILE',    message: '/etc/shadow read by www-data process',                            severity: 'critical', ioc: true },
  { id: 'l10', ts: '14:06:12', src: '10.0.0.1',       dst: '192.168.1.10', type: 'NET',     message: 'ICMP flood from gateway — possible DoS',                          severity: 'medium' },
];

const INITIAL_ALERTS: SiemAlert[] = [
  { id: 'a1', rule: 'SQL Injection Detected',      severity: 'critical', src: '203.0.113.42', count: 3,  firstSeen: '14:02:45', status: 'new' },
  { id: 'a2', rule: 'Reverse Shell Connection',    severity: 'critical', src: '192.168.1.10', count: 1,  firstSeen: '14:03:12', status: 'new' },
  { id: 'a3', rule: 'Privilege Escalation',        severity: 'critical', src: '192.168.1.10', count: 1,  firstSeen: '14:04:01', status: 'new' },
  { id: 'a4', rule: 'C2 DNS Beacon',               severity: 'high',     src: '192.168.1.10', count: 5,  firstSeen: '14:04:15', status: 'new' },
  { id: 'a5', rule: 'Lateral Movement (SMB)',       severity: 'high',     src: '10.0.0.5',     count: 2,  firstSeen: '14:03:28', status: 'new' },
  { id: 'a6', rule: 'SSH Brute Force',             severity: 'medium',   src: '192.168.1.30', count: 5,  firstSeen: '14:04:33', status: 'new' },
  { id: 'a7', rule: 'Sensitive File Access',       severity: 'critical', src: '192.168.1.10', count: 1,  firstSeen: '14:05:44', status: 'new' },
];

const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'INC-001', title: 'Web Application Compromise — Active Intrusion',
    severity: 'critical', status: 'new', assignee: 'Unassigned', created: '14:02:45',
    iocs: ['203.0.113.42', 'exfil.attacker-c2.xyz', 'port/4444 reverse shell'],
  }
];

const PLAYBOOKS: Playbook[] = [
  {
    id: 'pb1', name: 'Web Application Compromise Response', type: 'Incident Response',
    steps: [
      'Isolate the compromised web server from network',
      'Revoke all active sessions and rotate credentials',
      'Preserve memory dump and disk image for forensics',
      'Block attacker IPs at perimeter firewall',
      'Scan all hosts for lateral movement indicators',
      'Patch the exploited vulnerability (SQL injection)',
      'Restore from last known good backup',
      'Notify CISO and legal team per data breach protocol',
    ],
    executed: false,
  },
  {
    id: 'pb2', name: 'C2 Beacon Containment', type: 'Threat Hunt',
    steps: [
      'Identify all hosts communicating with IOC domain',
      'Block IOC domain at DNS and proxy level',
      'Search endpoint logs for persistence mechanisms',
      'Remove malicious scheduled tasks and startup entries',
      'Reset credentials for all affected accounts',
    ],
    executed: false,
  },
  {
    id: 'pb3', name: 'Brute Force Response', type: 'Access Management',
    steps: [
      'Temporarily block source IP at firewall',
      'Verify target account was not compromised',
      'Enforce account lockout policy (5 attempts)',
      'Enable MFA for targeted accounts',
      'Review SSH key authentication requirements',
    ],
    executed: false,
  },
];

export function CybersecSocSandbox({ currentStepIndex, onVerifyStep, onStepSuccess, onWarning, checkProgressTrigger }: Props) {
  const [tab, setTab] = useState<NavTab>('logs');
  const [showWarningBanner, setShowWarningBanner] = useState(false);

  useEffect(() => {
    if (checkProgressTrigger && checkProgressTrigger > 0) {
      setShowWarningBanner(true);
      setTimeout(() => setShowWarningBanner(false), 5000);
      onWarning?.('You have uncompleted tasks! Please attempt and complete the sandbox tasks before checking progress.');
    }
  }, [checkProgressTrigger]);

  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'info'; text: string }>({ type: 'info', text: 'SOC Console active. 7 unacknowledged alerts in queue.' });
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [alerts, setAlerts] = useState<SiemAlert[]>(INITIAL_ALERTS);
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [playbooks, setPlaybooks] = useState<Playbook[]>(PLAYBOOKS);
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);
  const [selectedIncident, setSelectedIncident] = useState<string | null>('INC-001');
  const [searchQuery, setSearchQuery] = useState('');
  const [logIngestDone, setLogIngestDone] = useState(false);
  const [ruleCreated, setRuleCreated] = useState(false);
  const [alertTriaged, setAlertTriaged] = useState(false);
  const [threatHuntDone, setThreatHuntDone] = useState(false);
  const [incidentClassified, setIncidentClassified] = useState(false);
  const [playbookRan, setPlaybookRan] = useState(false);
  const [ingesting, setIngesting] = useState(false);
  const [ingestProgress, setIngestProgress] = useState(0);
  const [newRuleName, setNewRuleName] = useState('');
  const [newRulePattern, setNewRulePattern] = useState('');
  const [iocResults, setIocResults] = useState<LogEntry[]>([]);
  const [incidentSeverity, setIncidentSeverity] = useState<Severity>('critical');
  const [incidentClassValue, setIncidentClassValue] = useState('');
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentStepIndex === 0) setTab('logs');
    else if (currentStepIndex === 1) setTab('alerts');
    else if (currentStepIndex === 2) setTab('alerts');
    else if (currentStepIndex === 3) setTab('logs');
    else if (currentStepIndex === 4) setTab('incidents');
    else if (currentStepIndex === 5) setTab('playbooks');
  }, [currentStepIndex]);

  const flash = (type: 'success' | 'error' | 'info', text: string) => setStatus({ type, text });

  const ingestLogs = () => {
    if (ingesting) return;
    setIngesting(true);
    setIngestProgress(0);
    const interval = setInterval(() => {
      setIngestProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setIngesting(false);
          setLogIngestDone(true);
          flash('success', `${INITIAL_LOGS.length} log events ingested from 3 sources. 6 IOC-tagged events found.`);
          const ok = onVerifyStep('log_ingest', { count: String(INITIAL_LOGS.length) });
          if (ok) onStepSuccess();
          return 100;
        }
        return p + 8;
      });
    }, 150);
  };

  const createDetectionRule = () => {
    if (!newRuleName.trim() || !newRulePattern.trim()) { flash('error', 'Rule name and detection pattern are required.'); return; }
    setRuleCreated(true);
    flash('success', `Detection rule '${newRuleName}' created and active in SIEM.`);
    const ok = onVerifyStep('rule_create', { name: newRuleName, pattern: newRulePattern });
    if (ok) onStepSuccess();
  };

  const triageAlert = (id: string, action: 'acknowledge' | 'false_positive') => {
    setAlerts(prev => prev.map(a => a.id === id ? {...a, status: action === 'acknowledge' ? 'acknowledged' : 'false_positive'} : a));
    if (action === 'acknowledge') {
      setAlertTriaged(true);
      flash('success', 'Alert acknowledged and assigned to INC-001. Investigation in progress.');
      const ok = onVerifyStep('alert_triage', { alertId: id });
      if (ok) onStepSuccess();
    } else {
      flash('info', 'Alert marked as false positive. Will be tuned in detection rules.');
    }
  };

  const runThreatHunt = () => {
    if (!searchQuery.trim()) { flash('error', 'Enter an IOC (IP, domain, hash) to hunt for.'); return; }
    const q = searchQuery.toLowerCase();
    const results = logs.filter(l => l.src.includes(q) || l.dst.includes(q) || l.message.toLowerCase().includes(q));
    setIocResults(results);
    setThreatHuntDone(true);
    flash('success', `Threat hunt complete. ${results.length} log entries match IOC "${searchQuery}".`);
    const ok = onVerifyStep('threat_hunt', { ioc: searchQuery, count: String(results.length) });
    if (ok) onStepSuccess();
  };

  const classifyIncident = () => {
    if (!incidentClassValue) { flash('error', 'Select an incident classification.'); return; }
    setIncidents(prev => prev.map(i => i.id === 'INC-001' ? {...i, status: 'investigating', severity: incidentSeverity} : i));
    setIncidentClassified(true);
    flash('success', `INC-001 classified as ${incidentSeverity.toUpperCase()} — ${incidentClassValue}. Escalation triggered.`);
    const ok = onVerifyStep('incident_classify', { severity: incidentSeverity, type: incidentClassValue });
    if (ok) onStepSuccess();
  };

  const executePlaybook = (id: string) => {
    setPlaybooks(prev => prev.map(p => p.id === id ? {...p, executed: true} : p));
    const pb = playbooks.find(p => p.id === id);
    setPlaybookRan(true);
    flash('success', `Playbook '${pb?.name}' executed. ${pb?.steps.length} automated response actions completed.`);
    const ok = onVerifyStep('playbook_run', { playbookId: id });
    if (ok) onStepSuccess();
  };

  const newAlerts = alerts.filter(a => a.status === 'new').length;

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
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0f172a] text-white border-b border-slate-700">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-blue-400" />
          <span className="text-sm font-semibold tracking-wide">SOC Console — Security Operations Center</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1 text-red-400"><Bell className="w-3 h-3" />{newAlerts} active</span>
          <span className="flex items-center gap-1 text-emerald-400"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />ELK Stack online</span>
        </div>
      </div>

      {/* Status Bar */}
      <div className={`px-4 py-2 text-xs flex items-center gap-2 border-b border-zinc-200 font-sans ${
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
          { id: 'logs',      label: 'Log Stream',  icon: <Terminal className="w-3.5 h-3.5" />,   badge: logs.filter(l => l.ioc).length },
          { id: 'alerts',    label: 'Alert Queue', icon: <Bell className="w-3.5 h-3.5" />,       badge: newAlerts },
          { id: 'incidents', label: 'Incidents',   icon: <AlertTriangle className="w-3.5 h-3.5" />, badge: incidents.filter(i => i.status === 'new').length },
          { id: 'playbooks', label: 'Playbooks',   icon: <Play className="w-3.5 h-3.5" />,       badge: 0 },
        ] as { id: NavTab; label: string; icon: React.ReactNode; badge: number }[]).map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`relative flex items-center gap-1.5 px-4 py-2.5 border-b-2 transition-colors cursor-pointer ${
              tab === t.id ? 'border-blue-500 text-blue-600 bg-blue-50' : 'border-transparent text-zinc-500 hover:text-zinc-700 hover:bg-zinc-50'
            }`}>
            {t.icon}{t.label}
            {t.badge > 0 && <span className="ml-1 min-w-[16px] h-4 flex items-center justify-center rounded-full bg-red-500 text-[9px] text-white font-bold px-1">{t.badge}</span>}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans">

        {/* LOGS TAB */}
        {tab === 'logs' && (
          <div className="space-y-4">
            {/* Ingest Panel */}
            <div className="bg-white border border-zinc-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-zinc-700 flex items-center gap-2"><Activity className="w-4 h-4 text-blue-500" />Log Ingestion</h3>
                <button onClick={ingestLogs} disabled={ingesting || logIngestDone}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                  {ingesting ? <><RefreshCw className="w-3 h-3 animate-spin" /> Ingesting…</> : logIngestDone ? <><CheckCircle2 className="w-3 h-3" /> Ingested</> : <><Play className="w-3 h-3" /> Ingest Logs</>}
                </button>
              </div>
              {ingesting && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-zinc-500 mb-1"><span>Ingesting from Apache, Syslog, Firewall…</span><span>{ingestProgress}%</span></div>
                  <div className="w-full bg-zinc-200 rounded-full h-1.5"><div className="bg-blue-500 h-1.5 rounded-full transition-all" style={{ width: `${ingestProgress}%` }} /></div>
                </div>
              )}
              <div className="grid grid-cols-3 gap-3 text-center text-xs">
                {[{ label: 'Total Events', v: logs.length, c: 'text-zinc-800' }, { label: 'IOC Matches', v: logs.filter(l => l.ioc).length, c: 'text-red-600' }, { label: 'Critical', v: logs.filter(l => l.severity === 'critical').length, c: 'text-red-600' }].map(s => (
                  <div key={s.label} className="bg-zinc-50 border border-zinc-200 rounded-lg p-3">
                    <div className={`text-xl font-bold ${s.c}`}>{s.v}</div>
                    <div className="text-zinc-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Threat Hunt */}
            <div className="bg-white border border-zinc-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-zinc-700 mb-3 flex items-center gap-2"><Search className="w-4 h-4 text-blue-500" />Threat Hunt — IOC Search</h3>
              <div className="flex gap-2 mb-3">
                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Enter IOC: IP, domain, filename, hash…"
                  className="flex-1 border border-zinc-300 rounded-md px-3 py-1.5 text-xs font-mono focus:outline-none focus:border-blue-400" />
                <button onClick={runThreatHunt}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer transition-colors">
                  <Search className="w-3 h-3" /> Hunt
                </button>
              </div>
              {iocResults.length > 0 && (
                <div className="bg-[#0f172a] rounded-md p-3 text-[10px] font-mono max-h-28 overflow-y-auto">
                  {iocResults.map(l => <div key={l.id} className="text-amber-300">[{l.ts}] {l.src} → {l.dst} — {l.message}</div>)}
                </div>
              )}
            </div>

            {/* Log Stream */}
            <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 bg-zinc-50 border-b border-zinc-200">
                <Terminal className="w-3.5 h-3.5 text-zinc-500" />
                <span className="text-xs font-semibold text-zinc-600">Event Log Stream</span>
                <span className="ml-auto text-[10px] text-zinc-400">Elasticsearch · {logs.length} events</span>
              </div>
              <div ref={logRef} className="max-h-60 overflow-y-auto">
                {logs.map(l => (
                  <div key={l.id} className={`flex items-start gap-2 px-3 py-1.5 border-b border-zinc-50 text-xs hover:bg-zinc-50 transition-colors ${SEV_ROW[l.severity]}`}>
                    <span className="text-zinc-400 font-mono shrink-0 text-[10px] mt-0.5">{l.ts}</span>
                    <span className={`shrink-0 px-1 py-0.5 rounded text-[9px] font-bold border ${SEV_BADGE[l.severity]}`}>{l.severity.toUpperCase()}</span>
                    <span className="text-[10px] font-mono text-zinc-400 shrink-0">{l.type}</span>
                    <span className="text-zinc-600 text-[11px] break-all">{l.message}</span>
                    {l.ioc && <span className="ml-auto shrink-0 text-[9px] bg-red-100 text-red-600 border border-red-200 rounded px-1 font-bold">IOC</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ALERTS TAB */}
        {tab === 'alerts' && (
          <div className="space-y-4">
            {/* Rule Creation */}
            <div className="bg-white border border-zinc-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-zinc-700 mb-3 flex items-center gap-2"><Zap className="w-4 h-4 text-blue-500" />Create Detection Rule</h3>
              <div className="grid grid-cols-2 gap-3 mb-3 text-xs">
                <div>
                  <label className="text-zinc-500 font-medium mb-1 block">Rule Name</label>
                  <input value={newRuleName} onChange={e => setNewRuleName(e.target.value)} placeholder="e.g. Reverse Shell Detection"
                    className="w-full border border-zinc-300 rounded-md px-2.5 py-1.5 focus:outline-none focus:border-blue-400" />
                </div>
                <div>
                  <label className="text-zinc-500 font-medium mb-1 block">Detection Pattern (KQL / Sigma)</label>
                  <input value={newRulePattern} onChange={e => setNewRulePattern(e.target.value)} placeholder='e.g. port:4444 AND type:NET'
                    className="w-full border border-zinc-300 rounded-md px-2.5 py-1.5 font-mono focus:outline-none focus:border-blue-400" />
                </div>
              </div>
              <button onClick={createDetectionRule}
                className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer transition-colors">
                <Plus className="w-3.5 h-3.5" /> Create Rule
              </button>
            </div>

            {/* Alert Queue */}
            <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 bg-zinc-50 border-b border-zinc-200">
                <Bell className="w-3.5 h-3.5 text-zinc-500" />
                <span className="text-xs font-semibold text-zinc-600">Alert Queue — {newAlerts} unacknowledged</span>
              </div>
              <div className="divide-y divide-zinc-100">
                {alerts.map(a => (
                  <div key={a.id} onClick={() => setSelectedAlert(selectedAlert === a.id ? null : a.id)}
                    className={`p-3 cursor-pointer hover:bg-zinc-50 transition-colors ${selectedAlert === a.id ? 'bg-blue-50' : ''}`}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-1.5 py-0.5 rounded border text-[10px] font-bold ${SEV_BADGE[a.severity]}`}>{a.severity}</span>
                        <span className="text-xs font-semibold text-zinc-800">{a.rule}</span>
                      </div>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded border ${a.status === 'new' ? 'bg-red-50 text-red-600 border-red-200' : a.status === 'acknowledged' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-zinc-100 text-zinc-400 border-zinc-200'}`}>
                        {a.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="text-[10px] text-zinc-400 font-mono">Source: {a.src} · {a.count} event{a.count > 1 ? 's' : ''} · First seen: {a.firstSeen}</div>
                    {selectedAlert === a.id && a.status === 'new' && (
                      <div className="flex gap-2 mt-2" onClick={e => e.stopPropagation()}>
                        <button onClick={() => triageAlert(a.id, 'acknowledge')}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-semibold cursor-pointer transition-colors">
                          <CheckCircle2 className="w-3 h-3" /> Acknowledge
                        </button>
                        <button onClick={() => triageAlert(a.id, 'false_positive')}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-md border border-zinc-300 text-zinc-600 text-[10px] font-semibold hover:bg-zinc-50 cursor-pointer transition-colors">
                          <XCircle className="w-3 h-3" /> False Positive
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* INCIDENTS TAB */}
        {tab === 'incidents' && (
          <div className="space-y-4">
            {incidents.map(inc => (
              <div key={inc.id} className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
                <div className={`flex items-center justify-between px-4 py-3 border-b ${inc.severity === 'critical' ? 'bg-red-50 border-red-200' : 'bg-zinc-50 border-zinc-200'}`}>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className={`w-4 h-4 ${inc.severity === 'critical' ? 'text-red-500' : 'text-orange-500'}`} />
                    <span className="text-sm font-semibold text-zinc-800">{inc.id}: {inc.title}</span>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${
                    inc.status === 'new' ? 'bg-red-100 text-red-700 border-red-200' :
                    inc.status === 'investigating' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                    inc.status === 'contained' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                    'bg-emerald-100 text-emerald-700 border-emerald-200'
                  }`}>{inc.status}</span>
                </div>
                <div className="p-4 space-y-4 text-xs">
                  <div className="grid grid-cols-3 gap-3">
                    <div><span className="font-medium text-zinc-500 block mb-1">Severity</span><span className={`px-1.5 py-0.5 rounded border font-bold text-[10px] ${SEV_BADGE[inc.severity]}`}>{inc.severity}</span></div>
                    <div><span className="font-medium text-zinc-500 block mb-1">Assignee</span><span className="text-zinc-700">{inc.assignee}</span></div>
                    <div><span className="font-medium text-zinc-500 block mb-1">Created</span><span className="font-mono text-zinc-700">{inc.created}</span></div>
                  </div>
                  <div>
                    <span className="font-medium text-zinc-500 block mb-2">Indicators of Compromise</span>
                    <div className="flex flex-wrap gap-2">
                      {inc.iocs.map((ioc, i) => <code key={i} className="bg-red-50 border border-red-200 text-red-700 rounded px-2 py-0.5 text-[10px]">{ioc}</code>)}
                    </div>
                  </div>
                  {!incidentClassified && (
                    <div className="border border-blue-200 bg-blue-50 rounded-lg p-3 space-y-3">
                      <div className="font-medium text-blue-700">Classify this Incident</div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-zinc-500 font-medium mb-1 block">Severity</label>
                          <select value={incidentSeverity} onChange={e => setIncidentSeverity(e.target.value as Severity)}
                            className="w-full border border-zinc-300 rounded-md px-2 py-1.5 bg-white text-xs focus:outline-none focus:border-blue-400 cursor-pointer">
                            <option value="critical">Critical</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-zinc-500 font-medium mb-1 block">Incident Type</label>
                          <select value={incidentClassValue} onChange={e => setIncidentClassValue(e.target.value)}
                            className="w-full border border-zinc-300 rounded-md px-2 py-1.5 bg-white text-xs focus:outline-none focus:border-blue-400 cursor-pointer">
                            <option value="">Select…</option>
                            <option value="intrusion">Web Application Intrusion</option>
                            <option value="data_breach">Data Breach</option>
                            <option value="ransomware">Ransomware</option>
                            <option value="insider">Insider Threat</option>
                            <option value="ddos">DDoS Attack</option>
                          </select>
                        </div>
                      </div>
                      <button onClick={classifyIncident}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer transition-colors">
                        <AlertCircle className="w-3.5 h-3.5" /> Classify & Escalate
                      </button>
                    </div>
                  )}
                  {incidentClassified && (
                    <div className="flex items-center gap-2 text-blue-700 bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Incident classified. CISO notified. Proceed to Playbooks to execute the response.
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PLAYBOOKS TAB */}
        {tab === 'playbooks' && (
          <div className="space-y-4">
            {playbooks.map(pb => (
              <div key={pb.id} className={`bg-white border rounded-lg overflow-hidden ${pb.executed ? 'border-emerald-200' : 'border-zinc-200'}`}>
                <div className={`flex items-center justify-between px-4 py-3 border-b ${pb.executed ? 'bg-emerald-50 border-emerald-200' : 'bg-zinc-50 border-zinc-200'}`}>
                  <div className="flex items-center gap-2">
                    <Play className={`w-4 h-4 ${pb.executed ? 'text-emerald-500' : 'text-blue-500'}`} />
                    <div>
                      <div className="text-sm font-semibold text-zinc-800">{pb.name}</div>
                      <div className="text-[10px] text-zinc-400">{pb.type} · {pb.steps.length} steps</div>
                    </div>
                  </div>
                  <button onClick={() => executePlaybook(pb.id)} disabled={pb.executed}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer disabled:cursor-default transition-colors ${pb.executed ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}>
                    {pb.executed ? <><CheckCircle2 className="w-3 h-3" /> Executed</> : <><Play className="w-3 h-3" /> Execute</>}
                  </button>
                </div>
                <div className="p-4">
                  <div className="space-y-1.5">
                    {pb.steps.map((step, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <span className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[9px] font-bold ${pb.executed ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-100 text-zinc-500'}`}>{i + 1}</span>
                        <span className={pb.executed ? 'text-emerald-700' : 'text-zinc-600'}>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
