import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Server, Database, GitBranch, Shield, Activity, 
  Sparkles, Flame, Zap, Trophy, Users, Globe, ArrowUpRight, 
  DollarSign, AlertTriangle, CheckCircle, Plus, HardDrive, Terminal as TermIcon,
  ChevronLeft, ChevronRight, Search, X
} from 'lucide-react';

interface SreCommandCenterProps {
  onStartLab: (projectId: string, projectTitle: string) => void;
  onLaunchDockerQuest?: () => void;
  completedLabs: string[];
  xp: number;
}

export function SreCommandCenter({ onStartLab, onLaunchDockerQuest, completedLabs, xp }: SreCommandCenterProps) {
  // Game Economy States
  const [cash, setCash] = useState<number>(10);
  const [activeUsers, setActiveUsers] = useState<number>(42);
  const [cpuCores, setCpuCores] = useState<number>(1);
  const [dbReplicas, setDbReplicas] = useState<number>(1);
  const [loadBalancers, setLoadBalancers] = useState<number>(1);
  const [pipelineLvl, setPipelineLvl] = useState<number>(0);
  
  // Alert & Health States
  const [systemHealth, setSystemHealth] = useState<number>(100);
  const [isAlertActive, setIsAlertActive] = useState<boolean>(false);
  const [activeAlertText, setActiveAlertText] = useState<string>('');
  
  // Interaction Visual States
  const [clickPackets, setClickPackets] = useState<{ id: number; x: number; y: number; text: string }[]>([]);
  const [clickCount, setClickCount] = useState(0);
  const [shake, setShake] = useState(false);
  const [activeQuestIndex, setActiveQuestIndex] = useState(0);
  const [activeDataQuestIndex, setActiveDataQuestIndex] = useState(0);
  const [activeCyberQuestIndex, setActiveCyberQuestIndex] = useState(0);
  const [activeFinOpsQuestIndex, setActiveFinOpsQuestIndex] = useState(0);
  const [activeDockerQuestIndex, setActiveDockerQuestIndex] = useState(0);
  const [questSearchQuery, setQuestSearchQuery] = useState('');

  // Live Terminal Logs
  const [logs, setLogs] = useState<string[]>([
    '[SYSTEM] Booting CloudQuest SRE Cluster...',
    '[SYSTEM] Establishing secure gRPC channels...',
    '[INFO] 127.0.0.1 - GET /index.html - 200 OK (5ms)'
  ]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Dynamic calculations based on hardware and SRE completions
  const webLvl = completedLabs.includes('1') ? 3 : 1;
  const dbLvl = completedLabs.includes('3') ? 3 : 1;
  const cicdLvl = completedLabs.includes('5') ? 3 : 1;
  const monLvl = completedLabs.includes('2') ? 3 : 1;

  // Multiplier from load balancers
  const clickMultiplier = 5 + (loadBalancers - 1) * 3;
  const requestsPerSec = (webLvl * 50) + (cpuCores * 20) + (dbReplicas * 15) + (isAlertActive ? -40 : 0);
  
  // Passive income is halved if system health drops below 50%
  const basePassiveIncome = Math.max(1, Math.floor(requestsPerSec / 8)) + (pipelineLvl * 4);
  const passiveIncome = systemHealth < 50 ? Math.floor(basePassiveIncome / 2) : basePassiveIncome;

  // Add a log helper
  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-30), msg]);
  };

  // Auto-scroll logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Passive game loop (cash generation, active users scaling, health decay)
  useEffect(() => {
    const interval = setInterval(() => {
      setCash(prev => prev + passiveIncome);
      
      // Health decay if alert is active
      if (isAlertActive) {
        setSystemHealth(prev => Math.max(15, prev - 4));
      } else {
        setSystemHealth(prev => Math.min(100, prev + 2));
      }

      // Scaling active users
      setActiveUsers(prev => {
        const targetUsers = 42 + (webLvl * 200) + (dbReplicas * 100) + (loadBalancers * 150);
        if (prev < targetUsers) return prev + 3;
        if (prev > targetUsers) return prev - 2;
        return prev;
      });

      // Periodic random log entries
      const ips = ['192.168.1.5', '10.0.2.14', '8.8.8.8', '172.16.0.4'];
      const endpoints = ['/api/v1/metrics', '/static/bundle.js', '/healthz', '/api/v1/auth/login'];
      const lat = Math.floor(Math.random() * 20) + 1;
      const randomIp = ips[Math.floor(Math.random() * ips.length)];
      const randomEnd = endpoints[Math.floor(Math.random() * endpoints.length)];
      addLog(`[INFO] ${randomIp} - GET ${randomEnd} - 200 OK (${lat}ms)`);
    }, 1000);
    return () => clearInterval(interval);
  }, [passiveIncome, isAlertActive, webLvl, dbReplicas, loadBalancers]);

  // Alert generation loop
  useEffect(() => {
    const alertInterval = setInterval(() => {
      if (!isAlertActive && Math.random() > 0.4) {
        setIsAlertActive(true);
        const alerts = [
          'High Latency spike on PostgreSQL cluster DB-01',
          'Kubernetes Pod CrashLoopBackOff: web-deployment',
          'CPU saturation threat detected on Web-Node-02',
          '502 Bad Gateway response rates rising'
        ];
        const chosenAlert = alerts[Math.floor(Math.random() * alerts.length)];
        setActiveAlertText(chosenAlert);
        addLog(`[CRITICAL] ${chosenAlert}`);
      }
    }, 15000);
    return () => clearInterval(alertInterval);
  }, [isAlertActive]);

  // Click handler to manually dispatch traffic
  const handleManualDispatch = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setClickPackets(prev => [...prev, { id: Date.now(), x, y, text: `+$${clickMultiplier}` }]);
    setCash(prev => prev + clickMultiplier);
    setClickCount(c => c + 1);
    setShake(true);
    setTimeout(() => setShake(false), 150);

    const randomLogs = [
      '[PING] Sent ping packet to node-web-01...',
      `[TRAFFIC] Dispatched manual request multiplier (+${clickMultiplier} cash)`,
      '[PING] Latency check target-ip: 8.8.8.8 success (12ms)'
    ];
    addLog(randomLogs[Math.floor(Math.random() * randomLogs.length)]);

    // Auto cleanup particles
    setTimeout(() => {
      setClickPackets(prev => prev.filter(p => Date.now() - p.id < 900));
    }, 1000);
  };

  // Hardware upgrade handlers
  const buyCpuCore = () => {
    const cost = cpuCores * 40;
    if (cash >= cost) {
      setCash(prev => prev - cost);
      setCpuCores(prev => prev + 1);
      addLog(`[UPGRADE] CPU Cores scaled to ${cpuCores + 1} (Spent $${cost})`);
    }
  };

  const buyDbReplica = () => {
    const cost = dbReplicas * 60;
    if (cash >= cost) {
      setCash(prev => prev - cost);
      setDbReplicas(prev => prev + 1);
      addLog(`[UPGRADE] Database replicas scaled to ${dbReplicas + 1} (Spent $${cost})`);
    }
  };

  const buyLoadBalancer = () => {
    const cost = loadBalancers * 90;
    if (cash >= cost) {
      setCash(prev => prev - cost);
      setLoadBalancers(prev => prev + 1);
      addLog(`[UPGRADE] Load balancer nodes scaled to ${loadBalancers + 1} (Spent $${cost})`);
    }
  };

  const buyPipelineLvl = () => {
    const cost = (pipelineLvl + 1) * 120;
    if (cash >= cost) {
      setCash(prev => prev - cost);
      setPipelineLvl(prev => prev + 1);
      addLog(`[UPGRADE] CI/CD pipeline level upgraded to ${pipelineLvl + 1} (Spent $${cost})`);
    }
  };

  const resolveIncident = () => {
    setIsAlertActive(false);
    setSystemHealth(100);
    addLog('[SUCCESS] Incident resolved! Hot-rebooted node successfully.');
  };

  // SRE rank calculations
  const getRank = (xpValue: number) => {
    if (xpValue >= 2000) return 'SRE Legend';
    if (xpValue >= 1000) return 'Cluster Commander';
    if (xpValue >= 500) return 'Infrastructure Officer';
    return 'DevOps Recruit';
  };

  const currentRank = getRank(xp);

  const devOpsQuests = [
    {
      id: '5',
      title: 'Pipeline Fire Drill',
      labTitle: 'CI/CD Pipeline with GitHub Actions',
      signal: 'Build queue is jammed before release freeze.',
      reward: '+ pipeline income',
      accent: 'cyan'
    },
    {
      id: '83',
      title: 'Jenkins War Room',
      labTitle: 'Jenkins Pipeline as Code with Groovy',
      signal: 'Controller needs a versioned Jenkinsfile before agents scale.',
      reward: '+ release velocity',
      accent: 'amber'
    },
    {
      id: '84',
      title: 'Config Drift Hunt',
      labTitle: 'Ansible Configuration Management for Web Servers',
      signal: 'Web nodes disagree on packages, templates, and service state.',
      reward: '+ stable fleet',
      accent: 'emerald'
    },
    {
      id: '1',
      title: 'Harden The Edge',
      labTitle: 'Linux Web Server Setup & Security',
      signal: 'Public traffic is hitting an under-hardened web tier.',
      reward: '+ web tier capacity',
      accent: 'rose'
    },
    {
      id: '4',
      title: 'Backup Blackout',
      labTitle: 'Enterprise Shell Automation & Backup',
      signal: 'Nightly backups are manual and nobody trusts the restore path.',
      reward: '+ recovery confidence',
      accent: 'purple'
    },
    {
      id: '10',
      title: 'GitOps Takeover',
      labTitle: 'GitOps Workflow with ArgoCD',
      signal: 'Cluster state needs to converge from Git instead of shell history.',
      reward: '+ deployment control',
      accent: 'cyan'
    },
    {
      id: 'docker-swarm-cluster',
      title: 'Swarm Surge',
      labTitle: 'Docker Swarm Cluster',
      signal: 'Container services need high availability before traffic spikes.',
      reward: '+ service resilience',
      accent: 'emerald'
    },
    {
      id: 'gitlab-ci-node',
      title: 'Merge Train Express',
      labTitle: 'GitLab CI Node Pipeline',
      signal: 'Node builds need fast feedback and registry-backed delivery.',
      reward: '+ feedback speed',
      accent: 'amber'
    },
    {
      id: 'sonarqube-quality',
      title: 'Quality Gate Lockdown',
      labTitle: 'SonarQube Quality Gate',
      signal: 'Security and code smells are slipping past the pipeline.',
      reward: '+ code trust',
      accent: 'rose'
    },
    {
      id: 'grafana-dashboards',
      title: 'Dashboard Command Post',
      labTitle: 'Grafana Dashboards',
      signal: 'Executives want live infrastructure metrics before launch.',
      reward: '+ observability',
      accent: 'purple'
    }
  ];

  const dataQuests = [
    { id: 'excel-fundamentals', title: 'Spreadsheet Launchpad', labTitle: 'Excel Fundamentals', signal: 'Ops needs clean formulas before the first dashboard can ship.', reward: '+ analysis accuracy', accent: 'emerald' },
    { id: 'excel-formatting', title: 'Executive Report Polish', labTitle: 'Excel Formatting', signal: 'The sales report works, but leadership cannot scan it quickly.', reward: '+ report clarity', accent: 'cyan' },
    { id: 'excel-basic-formulas', title: 'Formula Control Room', labTitle: 'Excel Basic Formulas', signal: 'Manual calculations are slowing every handoff in the finance queue.', reward: '+ calculation speed', accent: 'amber' },
    { id: 'excel-essential-functions', title: 'Function Arsenal', labTitle: 'Excel Essential Functions', signal: 'Analysts need IF, text, date, and aggregate logic in one workbook.', reward: '+ workbook power', accent: 'purple' },
    { id: 'pbi-intro', title: 'BI Command Briefing', labTitle: 'Introduction to Business Intelligence', signal: 'Stakeholders need their first published report before the next review.', reward: '+ dashboard reach', accent: 'cyan' },
    { id: 'pbi-getdata', title: 'Connector Scramble', labTitle: 'Getting Data Ingestion', signal: 'Data is split across files, databases, and APIs with stale refreshes.', reward: '+ source coverage', accent: 'emerald' },
    { id: 'pbi-modeling', title: 'Star Schema Forge', labTitle: 'Data Modeling Star Schema', signal: 'Fact tables and dimensions need clean relationships before DAX scales.', reward: '+ model trust', accent: 'amber' },
    { id: 'pbi-dax-fund', title: 'KPI Engine Room', labTitle: 'DAX Fundamentals', signal: 'The dashboard needs reliable measures instead of static totals.', reward: '+ KPI velocity', accent: 'purple' }
  ];

  const cyberQuests = [
    { id: '125', title: 'Network Recon', labTitle: 'Network Vulnerability Assessment with Nmap', signal: 'Rogue devices detected on the management subnet. Run a full discovery scan.', reward: '+ threat visibility', accent: 'cyan' },
    { id: '117', title: 'Intrusion Detection', labTitle: 'Intrusion Detection with Snort IDS', signal: 'Suspicious outbound traffic spikes at 3 AM. Deploy an IDS to monitor the wire.', reward: '+ network defense', accent: 'amber' },
    { id: '123', title: 'WAF Deployment', labTitle: 'Web Application Firewall Configuration', signal: 'SQL injection attempts are hitting the login page. Block them at the edge.', reward: '+ app security', accent: 'emerald' },
    { id: '121', title: 'SIEM Integration', labTitle: 'SIEM Setup with ELK Stack', signal: 'Logs are scattered across 50 nodes. Centralize them before the audit.', reward: '+ log correlation', accent: 'purple' },
    { id: '121', title: 'SOC Incident Response', labTitle: 'SOC Analyst Playbook', signal: 'Incident response is ad hoc. A formal playbook is required before audit week.', reward: '+ response speed', accent: 'rose' },
    { id: '127', title: 'Vulnerability Sweep', labTitle: 'Vulnerability Management Scanner', signal: 'Compliance team needs a full CVE scan report before the quarterly review.', reward: '+ compliance score', accent: 'emerald' },
    { id: 'ssh-hardening', title: 'SSH Fortress', labTitle: 'SSH Hardening and Key Management', signal: 'Password auth is still enabled on 8 production servers. Close the gap now.', reward: '+ access control', accent: 'amber' },
    { id: '129', title: 'Container Lockdown', labTitle: 'Container Security in CI/CD', signal: 'Runtime threats in the container layer are invisible without a syscall monitor.', reward: '+ runtime defence', accent: 'purple' }
  ];

  const finopsQuests = [
    { id: '139', title: 'Cost Visibility Mission', labTitle: 'Kubernetes Cost Visibility with Kubecost', signal: 'SkillCloud Ltd. has zero K8s cost visibility. Deploy Kubecost before the board review.', reward: '+ cost transparency', accent: 'emerald' },
    { id: '140', title: 'Quota Governance Run', labTitle: 'Optimizing Kubernetes Resource Quotas', signal: 'Dev namespace is running unconstrained. Apply quotas before the next sprint ships.', reward: '+ spend control', accent: 'cyan' },
    { id: 'aws-cost-explorer', title: 'AWS Billing Audit', labTitle: 'AWS Cost Explorer Automation', signal: 'Finance needs a scripted monthly AWS cost breakdown — dashboards are not enough.', reward: '+ billing clarity', accent: 'amber' },
    { id: 'gcp-billing-export', title: 'GCP BigQuery Export', labTitle: 'GCP Billing Export to BigQuery', signal: 'GCP costs are not queryable. Export to BigQuery before the FinOps review.', reward: '+ multi-cloud insight', accent: 'purple' },
    { id: '139', title: 'Rightsizing Sprint', labTitle: 'CPU and Memory Rightsizing with Kubecost API', signal: 'Cluster is over-provisioned by 5x. Run the Kubecost requestSizingV2 API now.', reward: '+ $48/month saved', accent: 'rose' },
    { id: '140', title: 'LimitRange Sweep', labTitle: 'LimitRange Default Injection', signal: 'Developers are shipping pods with no resource requests. Inject safe defaults.', reward: '+ cost predictability', accent: 'emerald' }
  ];

  const dockerQuests = [
    { id: 'world-1', title: 'Dependency Hell Mission', labTitle: 'District 1: Dependency Hell & Environment Isolation', signal: 'Dispatch server failed due to Python & Node library conflicts on host OS. Deploy Docker container pod to isolate environments.', reward: '+ CONTAINER ISOLATION', accent: 'cyan' },
    { id: 'world-2', title: 'Shipping Port Pod Crate', labTitle: 'District 2: Standardized Transport Pod Crate', signal: 'Port manager needs NGINX web server pod packaged into a standardized shipping container pod.', reward: '+ UNIVERSAL PACKAGING', accent: 'cyan' },
    { id: 'world-3', title: 'Pod Control & Exec Shell', labTitle: 'District 3: Container Lifecycle Ops & Interactive Shell', signal: 'Web pod overheated! Inspect, stop, restart & execute an interactive bash shell session inside the container core.', reward: '+ RUNTIME CONTROL', accent: 'cyan' },
    { id: 'world-4', title: 'Image Vault Blueprints', labTitle: 'District 4: Image Vaults & Immutable Blueprints', signal: 'Redis cache blueprint vault must spawn multiple identical worker instances across server towers.', reward: '+ IMMUTABLE BLUEPRINT', accent: 'cyan' },
    { id: 'world-5', title: 'Dockerfile Factory Floor', labTitle: 'District 5: Dockerfile Factory & Layer Cache', signal: 'Assemble custom Node.js application image with layer-cached assembly line instructions.', reward: '+ FAST LAYER BUILD', accent: 'cyan' },
    { id: 'world-6', title: 'Volume Vault Storage', labTitle: 'District 6: Volume Vaults & Data Persistence', signal: 'PostgreSQL database container lost patient records! Secure data in persistent underground volume vault.', reward: '+ DATA PERSISTENCE', accent: 'cyan' }
  ];

  const activeQuest = devOpsQuests[activeQuestIndex];
  const activeDataQuest = dataQuests[activeDataQuestIndex];
  const activeCyberQuest = cyberQuests[activeCyberQuestIndex];
  const activeFinOpsQuest = finopsQuests[activeFinOpsQuestIndex];
  const activeDockerQuest = dockerQuests[activeDockerQuestIndex];
  const completedQuestCount = devOpsQuests.filter(quest => completedLabs.includes(quest.id)).length;
  const completedDataQuestCount = dataQuests.filter(quest => completedLabs.includes(quest.id)).length;
  const completedCyberQuestCount = cyberQuests.filter(quest => completedLabs.includes(quest.id)).length;
  const completedFinOpsQuestCount = finopsQuests.filter(quest => completedLabs.includes(quest.id)).length;
  const completedDockerQuestCount = dockerQuests.filter(quest => completedLabs.includes(quest.id)).length;
  const browseQuest = (direction: -1 | 1) => {
    setActiveQuestIndex((currentIndex) => (currentIndex + direction + devOpsQuests.length) % devOpsQuests.length);
  };
  const browseDataQuest = (direction: -1 | 1) => {
    setActiveDataQuestIndex((currentIndex) => (currentIndex + direction + dataQuests.length) % dataQuests.length);
  };
  const browseCyberQuest = (direction: -1 | 1) => {
    setActiveCyberQuestIndex((currentIndex) => (currentIndex + direction + cyberQuests.length) % cyberQuests.length);
  };
  const browseFinOpsQuest = (direction: -1 | 1) => {
    setActiveFinOpsQuestIndex((currentIndex) => (currentIndex + direction + finopsQuests.length) % finopsQuests.length);
  };
  const browseDockerQuest = (direction: -1 | 1) => {
    setActiveDockerQuestIndex((currentIndex) => (currentIndex + direction + dockerQuests.length) % dockerQuests.length);
  };

  const allQuestsCombined = [
    ...devOpsQuests.map(q => ({ ...q, category: 'DevOps SRE' })),
    ...dataQuests.map(q => ({ ...q, category: 'Data Infrastructure' })),
    ...cyberQuests.map(q => ({ ...q, category: 'Cyber Security' })),
    ...finopsQuests.map(q => ({ ...q, category: 'FinOps Cost' })),
    ...dockerQuests.map(q => ({ ...q, category: 'Docker Container' })),
  ];

  const filteredQuests = questSearchQuery.trim()
    ? allQuestsCombined.filter(q =>
        q.title.toLowerCase().includes(questSearchQuery.toLowerCase()) ||
        q.labTitle.toLowerCase().includes(questSearchQuery.toLowerCase()) ||
        q.signal.toLowerCase().includes(questSearchQuery.toLowerCase()) ||
        q.category.toLowerCase().includes(questSearchQuery.toLowerCase())
      )
    : [];
  const accentClasses: Record<string, { border: string; text: string; bg: string; button: string; glow: string }> = {
    cyan: { border: 'border-cyan-500/40', text: 'text-cyan-400', bg: 'bg-cyan-950/20', button: 'bg-cyan-500 hover:bg-cyan-400', glow: 'shadow-cyan-500/20' },
    amber: { border: 'border-amber-500/40', text: 'text-amber-400', bg: 'bg-amber-950/20', button: 'bg-amber-400 hover:bg-amber-300', glow: 'shadow-amber-500/20' },
    emerald: { border: 'border-emerald-500/40', text: 'text-emerald-400', bg: 'bg-emerald-950/20', button: 'bg-emerald-400 hover:bg-emerald-300', glow: 'shadow-emerald-500/20' },
    rose: { border: 'border-rose-500/40', text: 'text-rose-400', bg: 'bg-rose-950/20', button: 'bg-rose-400 hover:bg-rose-300', glow: 'shadow-rose-500/20' },
    purple: { border: 'border-purple-500/40', text: 'text-purple-400', bg: 'bg-purple-950/20', button: 'bg-purple-400 hover:bg-purple-300', glow: 'shadow-purple-500/20' }
  };

  return (
    <div id="tycoon-section" className={`bg-[#07090e] border-y border-cyan-500/10 text-zinc-100 font-mono relative overflow-hidden py-16 transition-all duration-150 ${shake ? 'translate-y-1' : ''}`}>
      <div className="absolute inset-0 bg-grid-cyber pointer-events-none z-0 opacity-80" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        
        {/* Title & Quest Search Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-8 border-b border-zinc-800/80 pb-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse shrink-0" />
            <div>
              <h2 className="text-sm font-black uppercase tracking-widest text-cyan-400">CLOUDQUEST: SRE IDLE TYCOON</h2>
              <div className="text-[10px] text-zinc-500">MANAGE TRAFFIC, BUY UPGRADES, UNLOCK LABS</div>
            </div>
          </div>

          {/* Search Bar Across All Quests */}
          <div className="relative w-full lg:w-[360px]">
            <div className="relative">
              <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={questSearchQuery}
                onChange={(e) => setQuestSearchQuery(e.target.value)}
                placeholder="Search all quests (e.g. Docker, Ansible, Kubecost)..."
                className="w-full pl-10 pr-9 py-2 rounded-xl bg-zinc-950/90 border border-cyan-500/30 text-xs font-mono text-cyan-200 placeholder-zinc-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 transition-all shadow-inner"
              />
              {questSearchQuery && (
                <button
                  type="button"
                  onClick={() => setQuestSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-cyan-300"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Live Search Results Dropdown Overlay */}
            {questSearchQuery.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-zinc-950/95 backdrop-blur-md border border-cyan-500/40 rounded-2xl p-3 shadow-2xl shadow-cyan-950/80 max-h-80 overflow-y-auto space-y-2 font-mono">
                <div className="flex items-center justify-between text-[10px] text-cyan-400 border-b border-zinc-800 pb-2 px-1 font-bold">
                  <span>Found {filteredQuests.length} Quest Match{filteredQuests.length === 1 ? '' : 'es'}</span>
                  <button onClick={() => setQuestSearchQuery('')} className="text-zinc-500 hover:text-white">Clear</button>
                </div>

                {filteredQuests.length === 0 ? (
                  <div className="text-xs text-zinc-500 py-4 text-center">No quests matching "{questSearchQuery}"</div>
                ) : (
                  filteredQuests.map((quest) => {
                    const isCompleted = completedLabs.includes(quest.id);
                    const isDocker = quest.category === 'Docker Container' || quest.id.startsWith('world-');

                    return (
                      <div
                        key={quest.id}
                        onClick={() => {
                          if (isDocker && onLaunchDockerQuest) {
                            onLaunchDockerQuest();
                          } else {
                            onStartLab(quest.id, quest.labTitle);
                          }
                          setQuestSearchQuery('');
                        }}
                        className="p-2.5 rounded-xl border border-zinc-800 hover:border-cyan-500/50 bg-zinc-900/60 hover:bg-cyan-950/30 transition-all cursor-pointer flex items-center justify-between gap-3 group"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                              {quest.category}
                            </span>
                            <span className="text-xs font-bold text-zinc-100 truncate group-hover:text-cyan-300">{quest.title}</span>
                          </div>
                          <div className="text-[10px] text-zinc-400 truncate">{quest.labTitle}</div>
                        </div>

                        <button className="px-3 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 font-extrabold text-[10px] transition shrink-0 flex items-center gap-1">
                          <span>{isCompleted ? 'Cleared' : 'Launch'}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {/* Stats Bar */}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2 border border-cyan-500/20 px-3 py-1.5 rounded-xl bg-cyan-950/10">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span className="text-zinc-500 font-bold uppercase">CASH:</span>
              <span className="text-emerald-400 font-black">${cash}</span>
            </div>
            <div className="flex items-center gap-2 border border-zinc-800 bg-zinc-950/30 px-3 py-1.5 rounded-xl">
              <Trophy className="w-4 h-4 text-cyan-400" />
              <span className="text-zinc-500 font-bold uppercase">RANK:</span>
              <span className="text-zinc-300 font-black">{currentRank}</span>
            </div>
            <div className="flex items-center gap-2 border border-zinc-800 bg-zinc-950/30 px-3 py-1.5 rounded-xl">
              <Users className="w-4 h-4 text-cyan-400" />
              <span className="text-zinc-500 font-bold uppercase">USERS:</span>
              <span className="text-cyan-400 font-black">{activeUsers}</span>
            </div>
            <div className="flex items-center gap-2 border border-zinc-800 bg-zinc-950/30 px-3 py-1.5 rounded-xl">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span className="text-zinc-500 font-bold uppercase">TRAFFIC:</span>
              <span className="text-cyan-400 font-black">{requestsPerSec} r/s</span>
            </div>
          </div>
        </div>

        {/* System Health Meter */}
        <div className="bg-zinc-950/60 border border-zinc-800 rounded-2xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-zinc-300">CLUSTER HEALTH:</span>
            <span className={`text-xs font-black ${systemHealth < 50 ? 'text-rose-500' : 'text-emerald-400'}`}>{systemHealth}%</span>
          </div>

          <div className="w-full md:w-[60%] h-3 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/80">
            <div 
              className={`h-full transition-all duration-300 ${systemHealth < 40 ? 'bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : systemHealth < 75 ? 'bg-amber-500' : 'bg-emerald-400'}`}
              style={{ width: `${systemHealth}%` }}
            />
          </div>

          {systemHealth < 50 && (
            <div className="text-[10px] text-rose-500 font-black animate-pulse">⚠️ DEGRADED HEALTH: 50% PASSIVE INCOME LOSS!</div>
          )}
        </div>

        {/* Incident Alerts */}
        <AnimatePresence>
          {isAlertActive && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-rose-950/60 border border-rose-500/30 rounded-2xl p-4 mb-8 flex items-center justify-between gap-4 backdrop-blur-sm animate-pulse"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-500 animate-bounce" />
                <div>
                  <div className="text-[10px] text-rose-400 font-bold uppercase">CRITICAL INCIDENT ALERT</div>
                  <div className="text-xs text-zinc-200">{activeAlertText}</div>
                </div>
              </div>
              <button
                onClick={resolveIncident}
                className="px-4 py-2 bg-rose-500 hover:bg-rose-400 text-zinc-950 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-rose-500/20"
              >
                QUICK REBOOT
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Deck of Infrastructure Cards */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">INFRASTRUCTURE CARD DECK</h3>
              <span className="text-[10px] text-zinc-500">Buy upgrades to increase capacity & multiplier</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Web Server Card */}
              <div className="border border-zinc-800 bg-[#0a0d14]/40 hover:border-cyan-500/30 rounded-2xl p-5 flex flex-col justify-between transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Server className="w-5 h-5 text-cyan-400" />
                    <span className="text-[9px] text-zinc-500 font-bold uppercase">TIER {webLvl}</span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-200 mb-1">Web Server Node</h4>
                  <p className="text-[10px] text-zinc-500 leading-relaxed mb-4">Capacity: {webLvl * 100} req/s. Upgrade tier by completing the Linux Web Server lab.</p>
                </div>
                <div className="border-t border-zinc-900 pt-3 flex items-center justify-between">
                  <div className="text-[10px] text-zinc-400">CPU Cores: {cpuCores}</div>
                  <button
                    onClick={buyCpuCore}
                    disabled={cash < cpuCores * 40}
                    className="px-2 py-1 bg-cyan-950 border border-cyan-500/30 text-cyan-400 rounded-lg text-[9px] hover:bg-cyan-900 transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    +1 Core (${cpuCores * 40})
                  </button>
                </div>
              </div>

              {/* Database Cluster Card */}
              <div className="border border-zinc-800 bg-[#0a0d14]/40 hover:border-purple-500/30 rounded-2xl p-5 flex flex-col justify-between transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Database className="w-5 h-5 text-purple-400" />
                    <span className="text-[9px] text-zinc-500 font-bold uppercase">TIER {dbLvl}</span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-200 mb-1">Database Cluster</h4>
                  <p className="text-[10px] text-zinc-500 leading-relaxed mb-4">Redundancy: {dbLvl > 1 ? 'Cosmos Distributed' : 'Local SQLite'}. Complete Database lab to unlock tier 3.</p>
                </div>
                <div className="border-t border-zinc-900 pt-3 flex items-center justify-between">
                  <div className="text-[10px] text-zinc-400">Replicas: {dbReplicas}</div>
                  <button
                    onClick={buyDbReplica}
                    disabled={cash < dbReplicas * 60}
                    className="px-2 py-1 bg-purple-950 border border-purple-500/30 text-purple-400 rounded-lg text-[9px] hover:bg-purple-900 transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    +1 Replica (${dbReplicas * 60})
                  </button>
                </div>
              </div>

              {/* Load Balancer Card */}
              <div className="border border-zinc-800 bg-[#0a0d14]/40 hover:border-emerald-500/30 rounded-2xl p-5 flex flex-col justify-between transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Globe className="w-5 h-5 text-emerald-400" />
                    <span className="text-[9px] text-zinc-500 font-bold uppercase">MULTIPLIER: x{clickMultiplier}</span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-200 mb-1">Load Balancer</h4>
                  <p className="text-[10px] text-zinc-500 leading-relaxed mb-4">Boosts manual dispatch click value. Distributes traffic efficiently across nodes.</p>
                </div>
                <div className="border-t border-zinc-900 pt-3 flex items-center justify-between">
                  <div className="text-[10px] text-zinc-400">Balancers: {loadBalancers}</div>
                  <button
                    onClick={buyLoadBalancer}
                    disabled={cash < loadBalancers * 90}
                    className="px-2 py-1 bg-emerald-950 border border-emerald-500/30 text-emerald-400 rounded-lg text-[9px] hover:bg-emerald-900 transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    +1 Balancer (${loadBalancers * 90})
                  </button>
                </div>
              </div>

              {/* CI/CD Pipeline Card */}
              <div className="border border-zinc-800 bg-[#0a0d14]/40 hover:border-amber-500/30 rounded-2xl p-5 flex flex-col justify-between transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <GitBranch className="w-5 h-5 text-amber-400" />
                    <span className="text-[9px] text-zinc-500 font-bold uppercase">LEVEL {pipelineLvl}</span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-200 mb-1">CI/CD Pipeline</h4>
                  <p className="text-[10px] text-zinc-500 leading-relaxed mb-4">Generates passive cash upgrades automatically. Complete CI/CD lab to unlock tier 3.</p>
                </div>
                <div className="border-t border-zinc-900 pt-3 flex items-center justify-between">
                  <div className="text-[10px] text-zinc-400">Auto Cash: +${pipelineLvl * 4}/s</div>
                  <button
                    onClick={buyPipelineLvl}
                    disabled={cash < (pipelineLvl + 1) * 120}
                    className="px-2 py-1 bg-amber-950 border border-amber-500/30 text-amber-400 rounded-lg text-[9px] hover:bg-amber-900 transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    Upgrade (${(pipelineLvl + 1) * 120})
                  </button>
                </div>
              </div>

            </div>

            {/* Interactive Terminal clicker console */}
            <div className="border border-cyan-500/20 bg-zinc-950/80 rounded-2xl p-6 relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] text-cyan-400 font-bold uppercase">MANUAL REQUEST CONTROLLER</span>
                <span className="text-[9px] text-zinc-500">Dispatch packets manually to generate traffic</span>
              </div>
              
              <button
                onClick={handleManualDispatch}
                className="w-full py-10 border border-dashed border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-950/10 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all relative overflow-hidden active:scale-[0.99] select-none"
              >
                <Zap className="w-6 h-6 text-cyan-400 animate-bounce" />
                <span className="text-xs font-black text-cyan-400 tracking-widest uppercase">DISPATCH SYSTEM TRAFFIC</span>
                <span className="text-[9px] text-zinc-500">Pings: {clickCount}</span>

                {/* Flying click packet particles */}
                {clickPackets.map(p => (
                  <motion.div 
                    key={p.id}
                    initial={{ y: p.y, x: p.x, scale: 1, opacity: 1 }}
                    animate={{ y: p.y - 120, scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute text-emerald-400 text-xs font-black pointer-events-none select-none"
                  >
                    {p.text}
                  </motion.div>
                ))}
              </button>
            </div>

            {/* Live Terminal Log Ticker */}
            <div className="border border-zinc-800 bg-[#06080d] rounded-2xl p-4 flex flex-col h-[150px] overflow-hidden">
              <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-2">
                <div className="flex items-center gap-2">
                  <TermIcon className="w-3.5 h-3.5 text-zinc-500" />
                  <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">LIVE SYSTEM LOG STREAM</span>
                </div>
                <span className="text-[8px] text-zinc-600">STDOUT / STDERR</span>
              </div>
              <div ref={logContainerRef} className="flex-1 overflow-y-auto space-y-1 scrollbar-none font-mono text-[9px] text-zinc-500 leading-relaxed max-h-[100px] select-text">
                {logs.map((log, index) => {
                  const isCritical = log.includes('[CRITICAL]');
                  const isUpgrade = log.includes('[UPGRADE]');
                  const isSuccess = log.includes('[SUCCESS]');
                  return (
                    <div 
                      key={index} 
                      className={`break-all ${isCritical ? 'text-rose-400 font-bold' : isUpgrade ? 'text-amber-400' : isSuccess ? 'text-emerald-400' : 'text-zinc-500'}`}
                    >
                      {log}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Upgrade Missions & Advisory */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quest Card Stack */}
            <div className="border border-cyan-500/10 bg-[#0a0d14]/75 rounded-2xl p-6 backdrop-blur-md overflow-hidden">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-cyan-400" /> DEVOPS QUEST DECK
                  </h3>
                  <div className="text-[9px] text-zinc-500 mt-1 uppercase tracking-wider">Choose a quest card to upgrade the platform</div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] text-zinc-500 uppercase font-bold">Cleared</div>
                  <div className="text-xs font-black text-emerald-400">{completedQuestCount}/{devOpsQuests.length}</div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => browseQuest(-1)}
                  className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Previous quest card"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex-1 text-center">
                  <div className="text-[9px] text-zinc-500 uppercase font-black tracking-wider">Browsing Quest</div>
                  <div className="text-xs text-zinc-200 font-black">{activeQuestIndex + 1} / {devOpsQuests.length}</div>
                </div>
                <button
                  type="button"
                  onClick={() => browseQuest(1)}
                  className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Next quest card"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="relative mb-4">
                <div className="relative min-h-61.25 mb-4">
                  {[3, 2, 1].map((depth) => (
                    <div
                      key={depth}
                      className="absolute left-3 right-3 h-full rounded-2xl border border-cyan-500/10 bg-zinc-950/50"
                      style={{
                        top: `${depth * 8}px`,
                        transform: `scale(${1 - depth * 0.025})`,
                        opacity: 0.35 - depth * 0.07,
                        zIndex: 3 - depth
                      }}
                    />
                  ))}

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeQuest.id}
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className={`relative z-10 rounded-2xl border p-5 min-h-61.25 ${accentClasses[activeQuest.accent].border} ${accentClasses[activeQuest.accent].bg} shadow-2xl ${accentClasses[activeQuest.accent].glow} ring-1 ring-cyan-400/20`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-11 h-11 rounded-2xl border ${accentClasses[activeQuest.accent].border} ${accentClasses[activeQuest.accent].bg} flex items-center justify-center shrink-0`}>
                            {completedLabs.includes(activeQuest.id) ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : <GitBranch className={`w-5 h-5 ${accentClasses[activeQuest.accent].text}`} />}
                          </div>
                          <div className="min-w-0">
                            <div className={`text-[10px] font-black uppercase tracking-wider ${accentClasses[activeQuest.accent].text}`}>Quest {activeQuestIndex + 1}</div>
                            <div className="text-base font-black text-zinc-100 leading-tight">{activeQuest.title}</div>
                          </div>
                        </div>
                        <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${completedLabs.includes(activeQuest.id) ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-900/60'}`}>
                          {completedLabs.includes(activeQuest.id) ? 'Cleared' : 'Open'}
                        </span>
                      </div>

                      <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Target Lab</div>
                      <div className="text-sm text-zinc-200 font-black leading-snug mb-4">{activeQuest.labTitle}</div>
                      <p className="text-xs text-zinc-400 leading-relaxed mb-5">{activeQuest.signal}</p>

                      <div className="mt-auto pt-4 border-t border-zinc-800 flex items-center justify-between gap-3">
                        <span className="text-[9px] text-zinc-500 uppercase font-bold">Reward: <span className={accentClasses[activeQuest.accent].text}>{activeQuest.reward}</span></span>
                        <span className="text-[9px] text-cyan-400 uppercase font-black">Selected</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="grid grid-cols-1 gap-2">
                {devOpsQuests.map((quest, index) => {
                  const isActive = index === activeQuestIndex;
                  const isCompleted = completedLabs.includes(quest.id);
                  const accent = accentClasses[quest.accent];

                  return (
                    <button
                      key={quest.id}
                      type="button"
                      onClick={() => setActiveQuestIndex(index)}
                      aria-pressed={isActive}
                      className={`text-left rounded-xl border px-3 py-2 transition-all duration-200 cursor-pointer ${isActive ? `${accent.border} bg-cyan-950/20` : 'border-zinc-800 bg-zinc-950/60 hover:border-cyan-500/25 hover:bg-zinc-900/80'}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`w-7 h-7 rounded-lg border ${accent.border} ${accent.bg} flex items-center justify-center shrink-0`}>
                            {isCompleted ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <GitBranch className={`w-3.5 h-3.5 ${accent.text}`} />}
                          </div>
                          <div className="min-w-0">
                            <div className={`text-[8px] font-black uppercase tracking-wider ${accent.text}`}>Quest {index + 1}</div>
                            <div className="text-[10px] font-black text-zinc-200 truncate">{quest.title}</div>
                          </div>
                        </div>
                        <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${isCompleted ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-900/60'}`}>
                          {isCompleted ? 'Cleared' : 'Open'}
                        </span>
                      </div>
                    </button>
                  );
                })}
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5 mb-5">
                {devOpsQuests.map((quest, index) => {
                  const isActive = index === activeQuestIndex;
                  const isCompleted = completedLabs.includes(quest.id);
                  return (
                    <button
                      key={`${quest.id}-dot`}
                      type="button"
                      onClick={() => setActiveQuestIndex(index)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${isActive ? 'w-6 bg-cyan-400' : isCompleted ? 'w-2 bg-emerald-400/70 hover:bg-emerald-400' : 'w-2 bg-zinc-700 hover:bg-zinc-500'}`}
                      aria-label={`Select quest ${index + 1}`}
                    />
                  );
                })}
              </div>

              <button
                onClick={() => onStartLab(activeQuest.id, activeQuest.labTitle)}
                className={`w-full py-2.5 ${accentClasses[activeQuest.accent].button} text-zinc-950 rounded-xl text-xs font-black hover:shadow-lg ${accentClasses[activeQuest.accent].glow} transition-all flex items-center justify-center gap-1 cursor-pointer uppercase tracking-wider`}
              >
                Launch Selected Quest <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Advisory chats */}
            <div className="border border-cyan-500/10 bg-[#0a0d14]/75 rounded-2xl p-6 backdrop-blur-md">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-4">OPS CHAT & ADVICES</h3>
              <div className="space-y-4 max-h-[220px] overflow-y-auto no-scrollbar">
                
                <div className="border border-zinc-900 bg-zinc-950/40 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-cyan-400">Zia & Mia</span>
                    <span className="text-[8px] text-zinc-600">Advisors</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    "Use cash to add CPU cores and database replicas. They boost traffic income passively every second!"
                  </p>
                </div>

                <div className="border border-zinc-900 bg-zinc-950/40 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-cyan-400">Raphael Gabriels</span>
                    <span className="text-[8px] text-zinc-600">CEO</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 leading-relaxed font-light">
                    "Amazing velocity, Commander! Let's get our Active Users scaled past 1,000 soon."
                  </p>
                </div>

                <div className="border border-zinc-900 bg-zinc-950/40 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-cyan-400">Dumka Esaenwi PhD</span>
                    <span className="text-[8px] text-zinc-600">CTO</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 leading-relaxed font-light">
                    "Alerts decrease capacity and slow down requests. Be sure to resolve active alerts quickly!"
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* DevOps Quest Section */}
        <div className="mt-10 relative border border-cyan-500/15 rounded-2xl p-6 backdrop-blur-md overflow-hidden" style={{background: 'linear-gradient(135deg, #04121c 0%, #050b14 50%, #030710 100%)'}}>
          {/* Ambient glow */}
          <div aria-hidden className="pointer-events-none absolute -top-24 -left-20 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                <GitBranch className="w-4 h-4 text-cyan-400" /> DEVOPS QUESTS
              </h3>
              <div className="text-[9px] text-zinc-500 mt-1 uppercase tracking-wider">Choose the outage, then fix the system — CI/CD, GitOps, config drift, observability</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-[9px] text-zinc-500 uppercase font-bold">Cleared</div>
                <div className="text-xs font-black text-cyan-400">{completedQuestCount}/{devOpsQuests.length}</div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => browseQuest(-1)} className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center justify-center cursor-pointer" aria-label="Previous devops quest card">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => browseQuest(1)} className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors flex items-center justify-center cursor-pointer" aria-label="Next devops quest card">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <div className="relative min-h-72">
                {[3, 2, 1].map((depth) => (
                  <div key={depth} className="absolute left-4 right-4 h-full rounded-2xl border border-cyan-500/10 bg-zinc-950/50" style={{ top: `${depth * 9}px`, transform: `scale(${1 - depth * 0.022})`, opacity: 0.34 - depth * 0.07, zIndex: 3 - depth }} />
                ))}
                <AnimatePresence mode="wait">
                  <motion.div key={`devops-hero-${activeQuest.id}`} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.18 }} className={`relative z-10 rounded-2xl border p-6 min-h-72 ${accentClasses[activeQuest.accent].border} ${accentClasses[activeQuest.accent].bg} shadow-2xl ${accentClasses[activeQuest.accent].glow} ring-1 ring-cyan-400/20`}>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-12 h-12 rounded-2xl border ${accentClasses[activeQuest.accent].border} ${accentClasses[activeQuest.accent].bg} flex items-center justify-center shrink-0`}>
                          {completedLabs.includes(activeQuest.id) ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : <GitBranch className={`w-5 h-5 ${accentClasses[activeQuest.accent].text}`} />}
                        </div>
                        <div className="min-w-0">
                          <div className={`text-[10px] font-black uppercase tracking-wider ${accentClasses[activeQuest.accent].text}`}>DevOps Quest {activeQuestIndex + 1}</div>
                          <div className="text-xl font-black text-zinc-100 leading-tight">{activeQuest.title}</div>
                        </div>
                      </div>
                      <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${completedLabs.includes(activeQuest.id) ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-900/60'}`}>
                        {completedLabs.includes(activeQuest.id) ? 'Cleared' : 'Open'}
                      </span>
                    </div>

                    <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Target Lab</div>
                    <div className="text-sm text-zinc-200 font-black leading-snug mb-4">{activeQuest.labTitle}</div>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-6">{activeQuest.signal}</p>

                    <div className="mt-auto pt-4 border-t border-zinc-800 flex items-center justify-between gap-3">
                      <span className="text-[9px] text-zinc-500 uppercase font-bold">Reward: <span className={accentClasses[activeQuest.accent].text}>{activeQuest.reward}</span></span>
                      <span className="text-[9px] text-cyan-400 uppercase font-black">Selected</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {devOpsQuests.map((quest, index) => {
                  const isActive = index === activeQuestIndex;
                  const isCompleted = completedLabs.includes(quest.id);
                  const accent = accentClasses[quest.accent];

                  return (
                    <button key={`devops-grid-${quest.id}`} type="button" onClick={() => setActiveQuestIndex(index)} aria-pressed={isActive} className={`text-left rounded-xl border px-3 py-2.5 transition-all duration-200 cursor-pointer ${isActive ? `${accent.border} bg-cyan-950/20` : 'border-zinc-800 bg-zinc-950/60 hover:border-cyan-500/25 hover:bg-zinc-900/80'}`}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`w-8 h-8 rounded-lg border ${accent.border} ${accent.bg} flex items-center justify-center shrink-0`}>
                            {isCompleted ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <GitBranch className={`w-3.5 h-3.5 ${accent.text}`} />}
                          </div>
                          <div className="min-w-0">
                            <div className={`text-[8px] font-black uppercase tracking-wider ${accent.text}`}>DevOps Quest {index + 1}</div>
                            <div className="text-[10px] font-black text-zinc-200 truncate">{quest.title}</div>
                          </div>
                        </div>
                        <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${isCompleted ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-900/60'}`}>
                          {isCompleted ? 'Cleared' : 'Open'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center justify-center gap-1.5">
                  {devOpsQuests.map((quest, index) => {
                    const isActive = index === activeQuestIndex;
                    const isCompleted = completedLabs.includes(quest.id);
                    return (
                      <button key={`devops-dot-${quest.id}`} type="button" onClick={() => setActiveQuestIndex(index)} className={`h-2 rounded-full transition-all cursor-pointer ${isActive ? 'w-6 bg-cyan-400' : isCompleted ? 'w-2 bg-emerald-400/70 hover:bg-emerald-400' : 'w-2 bg-zinc-700 hover:bg-zinc-500'}`} aria-label={`Select devops quest ${index + 1}`} />
                    );
                  })}
                </div>
                <button onClick={() => onStartLab(activeQuest.id, activeQuest.labTitle)} className={`px-5 py-2.5 ${accentClasses[activeQuest.accent].button} text-zinc-950 rounded-xl text-xs font-black hover:shadow-lg ${accentClasses[activeQuest.accent].glow} transition-all flex items-center justify-center gap-1 cursor-pointer uppercase tracking-wider`}>
                  Launch DevOps Quest <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Quest Section */}
        <div className="mt-10 relative border border-emerald-500/10 bg-[#0a0d14]/75 rounded-2xl p-6 backdrop-blur-md overflow-hidden">
          {/* Ambient glow */}
          <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-500/15 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-24 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Database className="w-4 h-4 text-emerald-400" /> EXCEL & POWER BI QUESTS
              </h3>
              <div className="text-[9px] text-zinc-500 mt-1 uppercase tracking-wider">Analytics missions for spreadsheets, models, DAX, and dashboards</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-[9px] text-zinc-500 uppercase font-bold">Cleared</div>
                <div className="text-xs font-black text-emerald-400">{completedDataQuestCount}/{dataQuests.length}</div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => browseDataQuest(-1)} className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors flex items-center justify-center cursor-pointer" aria-label="Previous analytics quest card">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => browseDataQuest(1)} className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors flex items-center justify-center cursor-pointer" aria-label="Next analytics quest card">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <div className="relative min-h-72">
                {[3, 2, 1].map((depth) => (
                  <div key={depth} className="absolute left-4 right-4 h-full rounded-2xl border border-emerald-500/10 bg-zinc-950/50" style={{ top: `${depth * 9}px`, transform: `scale(${1 - depth * 0.022})`, opacity: 0.34 - depth * 0.07, zIndex: 3 - depth }} />
                ))}
                <AnimatePresence mode="wait">
                  <motion.div key={activeDataQuest.id} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.18 }} className={`relative z-10 rounded-2xl border p-6 min-h-72 ${accentClasses[activeDataQuest.accent].border} ${accentClasses[activeDataQuest.accent].bg} shadow-2xl ${accentClasses[activeDataQuest.accent].glow} ring-1 ring-emerald-400/20`}>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-12 h-12 rounded-2xl border ${accentClasses[activeDataQuest.accent].border} ${accentClasses[activeDataQuest.accent].bg} flex items-center justify-center shrink-0`}>
                          {completedLabs.includes(activeDataQuest.id) ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : <Activity className={`w-5 h-5 ${accentClasses[activeDataQuest.accent].text}`} />}
                        </div>
                        <div className="min-w-0">
                          <div className={`text-[10px] font-black uppercase tracking-wider ${accentClasses[activeDataQuest.accent].text}`}>Data Quest {activeDataQuestIndex + 1}</div>
                          <div className="text-xl font-black text-zinc-100 leading-tight">{activeDataQuest.title}</div>
                        </div>
                      </div>
                      <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${completedLabs.includes(activeDataQuest.id) ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-900/60'}`}>
                        {completedLabs.includes(activeDataQuest.id) ? 'Cleared' : 'Open'}
                      </span>
                    </div>

                    <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Target Lab</div>
                    <div className="text-sm text-zinc-200 font-black leading-snug mb-4">{activeDataQuest.labTitle}</div>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-6">{activeDataQuest.signal}</p>

                    <div className="mt-auto pt-4 border-t border-zinc-800 flex items-center justify-between gap-3">
                      <span className="text-[9px] text-zinc-500 uppercase font-bold">Reward: <span className={accentClasses[activeDataQuest.accent].text}>{activeDataQuest.reward}</span></span>
                      <span className="text-[9px] text-emerald-400 uppercase font-black">Selected</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {dataQuests.map((quest, index) => {
                  const isActive = index === activeDataQuestIndex;
                  const isCompleted = completedLabs.includes(quest.id);
                  const accent = accentClasses[quest.accent];

                  return (
                    <button key={quest.id} type="button" onClick={() => setActiveDataQuestIndex(index)} aria-pressed={isActive} className={`text-left rounded-xl border px-3 py-2.5 transition-all duration-200 cursor-pointer ${isActive ? `${accent.border} bg-emerald-950/20` : 'border-zinc-800 bg-zinc-950/60 hover:border-emerald-500/25 hover:bg-zinc-900/80'}`}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`w-8 h-8 rounded-lg border ${accent.border} ${accent.bg} flex items-center justify-center shrink-0`}>
                            {isCompleted ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Activity className={`w-3.5 h-3.5 ${accent.text}`} />}
                          </div>
                          <div className="min-w-0">
                            <div className={`text-[8px] font-black uppercase tracking-wider ${accent.text}`}>Data Quest {index + 1}</div>
                            <div className="text-[10px] font-black text-zinc-200 truncate">{quest.title}</div>
                          </div>
                        </div>
                        <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${isCompleted ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-900/60'}`}>
                          {isCompleted ? 'Cleared' : 'Open'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center justify-center gap-1.5">
                  {dataQuests.map((quest, index) => {
                    const isActive = index === activeDataQuestIndex;
                    const isCompleted = completedLabs.includes(quest.id);
                    return (
                      <button key={`${quest.id}-dot`} type="button" onClick={() => setActiveDataQuestIndex(index)} className={`h-2 rounded-full transition-all cursor-pointer ${isActive ? 'w-6 bg-emerald-400' : isCompleted ? 'w-2 bg-emerald-400/70 hover:bg-emerald-400' : 'w-2 bg-zinc-700 hover:bg-zinc-500'}`} aria-label={`Select analytics quest ${index + 1}`} />
                    );
                  })}
                </div>
                <button onClick={() => onStartLab(activeDataQuest.id, activeDataQuest.labTitle)} className={`px-5 py-2.5 ${accentClasses[activeDataQuest.accent].button} text-zinc-950 rounded-xl text-xs font-black hover:shadow-lg ${accentClasses[activeDataQuest.accent].glow} transition-all flex items-center justify-center gap-1 cursor-pointer uppercase tracking-wider`}>
                  Launch Analytics Quest <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Cybersecurity Quest Section */}
        <div className="mt-10 relative border border-rose-500/15 rounded-2xl p-6 backdrop-blur-md overflow-hidden" style={{background: 'linear-gradient(135deg, #1a0a0a 0%, #12060a 50%, #0a0505 100%)'}}>
          {/* Ambient glow */}
          <div aria-hidden className="pointer-events-none absolute -top-24 -left-20 w-96 h-96 rounded-full bg-rose-500/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-rose-400" /> CYBERSECURITY QUESTS
              </h3>
              <div className="text-[9px] text-zinc-500 mt-1 uppercase tracking-wider">Threat detection, hardening, IDS, WAF, SIEM, and container security</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-[9px] text-zinc-500 uppercase font-bold">Cleared</div>
                <div className="text-xs font-black text-rose-400">{completedCyberQuestCount}/{cyberQuests.length}</div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => browseCyberQuest(-1)} className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-rose-400 hover:border-rose-500/40 transition-colors flex items-center justify-center cursor-pointer" aria-label="Previous cyber quest card">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => browseCyberQuest(1)} className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-rose-400 hover:border-rose-500/40 transition-colors flex items-center justify-center cursor-pointer" aria-label="Next cyber quest card">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <div className="relative min-h-72">
                {[3, 2, 1].map((depth) => (
                  <div key={depth} className="absolute left-4 right-4 h-full rounded-2xl border border-rose-500/10 bg-zinc-950/50" style={{ top: `${depth * 9}px`, transform: `scale(${1 - depth * 0.022})`, opacity: 0.34 - depth * 0.07, zIndex: 3 - depth }} />
                ))}
                <AnimatePresence mode="wait">
                  <motion.div key={activeCyberQuest.id} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.18 }} className={`relative z-10 rounded-2xl border p-6 min-h-72 ${accentClasses[activeCyberQuest.accent].border} ${accentClasses[activeCyberQuest.accent].bg} shadow-2xl ${accentClasses[activeCyberQuest.accent].glow} ring-1 ring-rose-400/20`}>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-12 h-12 rounded-2xl border ${accentClasses[activeCyberQuest.accent].border} ${accentClasses[activeCyberQuest.accent].bg} flex items-center justify-center shrink-0`}>
                          {completedLabs.includes(activeCyberQuest.id) ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : <Shield className={`w-5 h-5 ${accentClasses[activeCyberQuest.accent].text}`} />}
                        </div>
                        <div className="min-w-0">
                          <div className={`text-[10px] font-black uppercase tracking-wider ${accentClasses[activeCyberQuest.accent].text}`}>Cyber Quest {activeCyberQuestIndex + 1}</div>
                          <div className="text-xl font-black text-zinc-100 leading-tight">{activeCyberQuest.title}</div>
                        </div>
                      </div>
                      <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${completedLabs.includes(activeCyberQuest.id) ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-900/60'}`}>
                        {completedLabs.includes(activeCyberQuest.id) ? 'Cleared' : 'Open'}
                      </span>
                    </div>

                    <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Target Lab</div>
                    <div className="text-sm text-zinc-200 font-black leading-snug mb-4">{activeCyberQuest.labTitle}</div>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-6">{activeCyberQuest.signal}</p>

                    <div className="mt-auto pt-4 border-t border-zinc-800 flex items-center justify-between gap-3">
                      <span className="text-[9px] text-zinc-500 uppercase font-bold">Reward: <span className={accentClasses[activeCyberQuest.accent].text}>{activeCyberQuest.reward}</span></span>
                      <span className="text-[9px] text-rose-400 uppercase font-black">Selected</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {cyberQuests.map((quest, index) => {
                  const isActive = index === activeCyberQuestIndex;
                  const isCompleted = completedLabs.includes(quest.id);
                  const accent = accentClasses[quest.accent];

                  return (
                    <button key={quest.id} type="button" onClick={() => setActiveCyberQuestIndex(index)} aria-pressed={isActive} className={`text-left rounded-xl border px-3 py-2.5 transition-all duration-200 cursor-pointer ${isActive ? `${accent.border} bg-rose-950/20` : 'border-zinc-800 bg-zinc-950/60 hover:border-rose-500/25 hover:bg-zinc-900/80'}`}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`w-8 h-8 rounded-lg border ${accent.border} ${accent.bg} flex items-center justify-center shrink-0`}>
                            {isCompleted ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Shield className={`w-3.5 h-3.5 ${accent.text}`} />}
                          </div>
                          <div className="min-w-0">
                            <div className={`text-[8px] font-black uppercase tracking-wider ${accent.text}`}>Cyber Quest {index + 1}</div>
                            <div className="text-[10px] font-black text-zinc-200 truncate">{quest.title}</div>
                          </div>
                        </div>
                        <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${isCompleted ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-900/60'}`}>
                          {isCompleted ? 'Cleared' : 'Open'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center justify-center gap-1.5">
                  {cyberQuests.map((quest, index) => {
                    const isActive = index === activeCyberQuestIndex;
                    const isCompleted = completedLabs.includes(quest.id);
                    return (
                      <button key={`${quest.id}-dot`} type="button" onClick={() => setActiveCyberQuestIndex(index)} className={`h-2 rounded-full transition-all cursor-pointer ${isActive ? 'w-6 bg-rose-400' : isCompleted ? 'w-2 bg-emerald-400/70 hover:bg-emerald-400' : 'w-2 bg-zinc-700 hover:bg-zinc-500'}`} aria-label={`Select cyber quest ${index + 1}`} />
                    );
                  })}
                </div>
                <button onClick={() => onStartLab(activeCyberQuest.id, activeCyberQuest.labTitle)} className={`px-5 py-2.5 ${accentClasses[activeCyberQuest.accent].button} text-zinc-950 rounded-xl text-xs font-black hover:shadow-lg ${accentClasses[activeCyberQuest.accent].glow} transition-all flex items-center justify-center gap-1 cursor-pointer uppercase tracking-wider`}>
                  Launch Cyber Quest <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FinOps Quest Section */}
        <div className="mt-10 relative border border-emerald-500/15 rounded-2xl p-6 backdrop-blur-md overflow-hidden" style={{background: 'linear-gradient(135deg, #022c22 0%, #051f18 50%, #03110c 100%)'}}>
          {/* Ambient glow */}
          <div aria-hidden className="pointer-events-none absolute -top-24 -left-20 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl" />
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-emerald-400" /> FINOPS COST QUESTS
              </h3>
              <div className="text-[9px] text-zinc-500 mt-1 uppercase tracking-wider">Kubecost, quotas, AWS Cost Explorer, GCP BigQuery billing exports</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-[9px] text-zinc-500 uppercase font-bold">Cleared</div>
                <div className="text-xs font-black text-emerald-400">{completedFinOpsQuestCount}/{finopsQuests.length}</div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => browseFinOpsQuest(-1)} className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors flex items-center justify-center cursor-pointer" aria-label="Previous finops quest card">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => browseFinOpsQuest(1)} className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors flex items-center justify-center cursor-pointer" aria-label="Next finops quest card">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <div className="relative min-h-72">
                {[3, 2, 1].map((depth) => (
                  <div key={depth} className="absolute left-4 right-4 h-full rounded-2xl border border-emerald-500/10 bg-zinc-950/50" style={{ top: `${depth * 9}px`, transform: `scale(${1 - depth * 0.022})`, opacity: 0.34 - depth * 0.07, zIndex: 3 - depth }} />
                ))}
                <AnimatePresence mode="wait">
                  <motion.div key={`${activeFinOpsQuest.id}-${activeFinOpsQuestIndex}`} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.18 }} className={`relative z-10 rounded-2xl border p-6 min-h-72 ${accentClasses[activeFinOpsQuest.accent].border} ${accentClasses[activeFinOpsQuest.accent].bg} shadow-2xl ${accentClasses[activeFinOpsQuest.accent].glow} ring-1 ring-emerald-400/20`}>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-12 h-12 rounded-2xl border ${accentClasses[activeFinOpsQuest.accent].border} ${accentClasses[activeFinOpsQuest.accent].bg} flex items-center justify-center shrink-0`}>
                          {completedLabs.includes(activeFinOpsQuest.id) ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : <DollarSign className={`w-5 h-5 ${accentClasses[activeFinOpsQuest.accent].text}`} />}
                        </div>
                        <div className="min-w-0">
                          <div className={`text-[10px] font-black uppercase tracking-wider ${accentClasses[activeFinOpsQuest.accent].text}`}>FinOps Quest {activeFinOpsQuestIndex + 1}</div>
                          <div className="text-xl font-black text-zinc-100 leading-tight">{activeFinOpsQuest.title}</div>
                        </div>
                      </div>
                      <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${completedLabs.includes(activeFinOpsQuest.id) ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-900/60'}`}>
                        {completedLabs.includes(activeFinOpsQuest.id) ? 'Cleared' : 'Open'}
                      </span>
                    </div>

                    <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Target Lab</div>
                    <div className="text-sm text-zinc-200 font-black leading-snug mb-4">{activeFinOpsQuest.labTitle}</div>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-6">{activeFinOpsQuest.signal}</p>

                    <div className="mt-auto pt-4 border-t border-zinc-800 flex items-center justify-between gap-3">
                      <span className="text-[9px] text-zinc-500 uppercase font-bold">Reward: <span className={accentClasses[activeFinOpsQuest.accent].text}>{activeFinOpsQuest.reward}</span></span>
                      <span className="text-[9px] text-emerald-400 uppercase font-black">Selected</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {finopsQuests.map((quest, index) => {
                  const isActive = index === activeFinOpsQuestIndex;
                  const isCompleted = completedLabs.includes(quest.id);
                  const accent = accentClasses[quest.accent];

                  return (
                    <button key={`${quest.id}-${index}`} type="button" onClick={() => setActiveFinOpsQuestIndex(index)} aria-pressed={isActive} className={`text-left rounded-xl border px-3 py-2.5 transition-all duration-200 cursor-pointer ${isActive ? `${accent.border} bg-emerald-950/25` : 'border-zinc-800 bg-zinc-950/60 hover:border-emerald-500/25 hover:bg-zinc-900/80'}`}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`w-8 h-8 rounded-lg border ${accent.border} ${accent.bg} flex items-center justify-center shrink-0`}>
                            {isCompleted ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <DollarSign className={`w-3.5 h-3.5 ${accent.text}`} />}
                          </div>
                          <div className="min-w-0">
                            <div className={`text-[8px] font-black uppercase tracking-wider ${accent.text}`}>FinOps Quest {index + 1}</div>
                            <div className="text-[10px] font-black text-zinc-200 truncate">{quest.title}</div>
                          </div>
                        </div>
                        <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${isCompleted ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-zinc-700 text-zinc-500 bg-zinc-900/60'}`}>
                          {isCompleted ? 'Cleared' : 'Open'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center justify-center gap-1.5">
                  {finopsQuests.map((quest, index) => {
                    const isActive = index === activeFinOpsQuestIndex;
                    const isCompleted = completedLabs.includes(quest.id);
                    return (
                      <button key={`${quest.id}-${index}-dot`} type="button" onClick={() => setActiveFinOpsQuestIndex(index)} className={`h-2 rounded-full transition-all cursor-pointer ${isActive ? 'w-6 bg-emerald-400' : isCompleted ? 'w-2 bg-emerald-400/70 hover:bg-emerald-400' : 'w-2 bg-zinc-700 hover:bg-zinc-500'}`} aria-label={`Select finops quest ${index + 1}`} />
                    );
                  })}
                </div>
                <button onClick={() => onStartLab(activeFinOpsQuest.id, activeFinOpsQuest.labTitle)} className={`px-5 py-2.5 ${accentClasses[activeFinOpsQuest.accent].button} text-zinc-950 rounded-xl text-xs font-black hover:shadow-lg ${accentClasses[activeFinOpsQuest.accent].glow} transition-all flex items-center justify-center gap-1 cursor-pointer uppercase tracking-wider`}>
                  Launch FinOps Quest <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Docker Container Quest Section (Docker Blue Palette & Blue Whale) */}
        <div className="mt-10 relative border border-cyan-500/25 rounded-2xl p-6 backdrop-blur-md overflow-hidden" style={{background: 'linear-gradient(135deg, #021f2d 0%, #032b3d 50%, #011420 100%)'}}>
          {/* Ambient Docker Blue glow */}
          <div aria-hidden className="pointer-events-none absolute -top-24 -left-20 w-96 h-96 rounded-full bg-cyan-500/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-blue-600/20 blur-3xl" />
          
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xs font-black uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <span className="text-base">🐳</span> DOCKER CONTAINER QUESTS
              </h3>
              <div className="text-[9px] text-zinc-400 mt-1 uppercase tracking-wider font-semibold">CONTAINERS, DOCKERFILES, VOLUMES, BRIDGES & DOCKER COMPOSE CITY</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-[9px] text-zinc-400 uppercase font-bold">Cleared</div>
                <div className="text-xs font-black text-cyan-400">{completedDockerQuestCount}/{dockerQuests.length}</div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => browseDockerQuest(-1)} className="h-9 w-9 rounded-xl border border-cyan-500/30 bg-zinc-950/80 text-cyan-400 hover:bg-cyan-500/20 transition-colors flex items-center justify-center cursor-pointer" aria-label="Previous docker quest card">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => browseDockerQuest(1)} className="h-9 w-9 rounded-xl border border-cyan-500/30 bg-zinc-950/80 text-cyan-400 hover:bg-cyan-500/20 transition-colors flex items-center justify-center cursor-pointer" aria-label="Next docker quest card">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <div className="relative min-h-72">
                {[3, 2, 1].map((depth) => (
                  <div key={depth} className="absolute left-4 right-4 h-full rounded-2xl border border-cyan-500/15 bg-zinc-950/50" style={{ top: `${depth * 9}px`, transform: `scale(${1 - depth * 0.022})`, opacity: 0.34 - depth * 0.07, zIndex: 3 - depth }} />
                ))}
                <AnimatePresence mode="wait">
                  <motion.div key={`${activeDockerQuest.id}-${activeDockerQuestIndex}`} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.18 }} className="relative z-10 rounded-2xl border border-cyan-500/40 bg-cyan-950/20 p-6 min-h-72 shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-400/30">
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-2xl border border-cyan-400/40 bg-cyan-500/10 flex items-center justify-center shrink-0 text-2xl shadow-inner">
                          🐳
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] font-black uppercase tracking-wider text-cyan-400">Docker Quest {activeDockerQuestIndex + 1}</div>
                          <div className="text-xl font-black text-zinc-100 leading-tight">{activeDockerQuest.title}</div>
                        </div>
                      </div>
                      <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${completedLabs.includes(activeDockerQuest.id) ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-cyan-500/30 text-cyan-400 bg-cyan-950/60'}`}>
                        {completedLabs.includes(activeDockerQuest.id) ? 'Cleared' : 'Open'}
                      </span>
                    </div>

                    <div className="text-[10px] text-cyan-400/80 uppercase font-bold tracking-wider mb-1">Target Lab</div>
                    <div className="text-sm text-zinc-100 font-black leading-snug mb-4">{activeDockerQuest.labTitle}</div>
                    <p className="text-xs text-zinc-300 leading-relaxed mb-6">{activeDockerQuest.signal}</p>

                    <div className="mt-auto pt-4 border-t border-cyan-900/60 flex items-center justify-between gap-3">
                      <span className="text-[9px] text-zinc-400 uppercase font-bold">Reward: <span className="text-cyan-400 font-black">{activeDockerQuest.reward}</span></span>
                      <span className="text-[9px] text-cyan-400 uppercase font-black tracking-widest">Selected</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {dockerQuests.map((quest, index) => {
                  const isActive = index === activeDockerQuestIndex;
                  const isCompleted = completedLabs.includes(quest.id);

                  return (
                    <button key={`${quest.id}-${index}`} type="button" onClick={() => setActiveDockerQuestIndex(index)} aria-pressed={isActive} className={`text-left rounded-xl border px-3 py-2.5 transition-all duration-200 cursor-pointer ${isActive ? 'border-cyan-400 bg-cyan-950/40 ring-1 ring-cyan-400/30' : 'border-zinc-800 bg-zinc-950/60 hover:border-cyan-500/30 hover:bg-zinc-900/80'}`}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-8 h-8 rounded-lg border border-cyan-500/30 bg-cyan-950/30 flex items-center justify-center shrink-0 text-sm">
                            {isCompleted ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <span>🐳</span>}
                          </div>
                          <div className="min-w-0">
                            <div className="text-[8px] font-black uppercase tracking-wider text-cyan-400">Docker Quest {index + 1}</div>
                            <div className="text-[10px] font-black text-zinc-200 truncate">{quest.title}</div>
                          </div>
                        </div>
                        <span className={`text-[8px] uppercase font-black px-2 py-1 rounded-full border ${isCompleted ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' : 'border-cyan-500/20 text-cyan-400 bg-cyan-950/40'}`}>
                          {isCompleted ? 'Cleared' : 'Open'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center justify-center gap-1.5">
                  {dockerQuests.map((quest, index) => {
                    const isActive = index === activeDockerQuestIndex;
                    const isCompleted = completedLabs.includes(quest.id);
                    return (
                      <button key={`${quest.id}-${index}-dot`} type="button" onClick={() => setActiveDockerQuestIndex(index)} className={`h-2 rounded-full transition-all cursor-pointer ${isActive ? 'w-6 bg-cyan-400' : isCompleted ? 'w-2 bg-emerald-400/70 hover:bg-emerald-400' : 'w-2 bg-zinc-700 hover:bg-zinc-500'}`} aria-label={`Select docker quest ${index + 1}`} />
                    );
                  })}
                </div>
                <button 
                  onClick={() => onLaunchDockerQuest ? onLaunchDockerQuest() : onStartLab(activeDockerQuest.id, activeDockerQuest.labTitle)} 
                  className="px-6 py-3 bg-cyan-400 hover:bg-cyan-300 text-zinc-950 rounded-xl text-xs font-black shadow-lg shadow-cyan-500/30 transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider"
                >
                  LAUNCH DOCKER QUEST ↗
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
