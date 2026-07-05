import React, { useState, useEffect } from 'react';
import {
  Search, Sun, CloudSun, CloudRain, Circle, CheckCircle2, Play, Settings,
  Users, ListTree, Server, Plus, KeyRound, HardDrive, ChevronRight, Bell,
  HelpCircle, LogOut, FolderGit2, XCircle, Home, Package, AlertTriangle
} from 'lucide-react';

interface JenkinsSandboxProps {
  currentStepIndex: number;
  onVerifyStep: (action: string, inputs: { [key: string]: string }) => boolean;
  onStepSuccess: () => void;
  onWarning?: (msg: string) => void;
  checkProgressTrigger?: number | null;
}

/** Official Jenkins butler logo. Loads the real asset, falls back to an inline mark. */
function JenkinsLogo({ size = 26 }: { size?: number }) {
  const [failed, setFailed] = useState(false);
  if (!failed) {
    return (
      <img
        src="https://www.jenkins.io/images/logos/jenkins/jenkins.svg"
        alt="Jenkins"
        width={size}
        height={size}
        style={{ height: size, width: 'auto' }}
        onError={() => setFailed(true)}
      />
    );
  }
  // Minimal inline fallback resembling the Jenkins butler
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-label="Jenkins">
      <circle cx="12" cy="12" r="11" fill="#D33833" />
      <ellipse cx="12" cy="13" rx="6" ry="7" fill="#F0D6B7" />
      <circle cx="9.5" cy="11" r="1.2" fill="#335061" />
      <circle cx="14.5" cy="11" r="1.2" fill="#335061" />
      <path d="M9 15c1.8 1.4 4.2 1.4 6 0" stroke="#C63B2E" strokeWidth="1" fill="none" />
    </svg>
  );
}

type Ball = 'blue' | 'red' | 'grey' | 'anime';

const StageView = ({ stages, parallel }: { stages: string[]; parallel?: boolean }) => (
  <div className="border border-zinc-200 rounded-md overflow-hidden bg-white">
    <div className="flex text-center text-[11px] font-semibold text-zinc-600 bg-[#f8f8f8] border-b border-zinc-200">
      {stages.map((s) => (
        <div key={s} className="flex-1 py-2 border-r border-zinc-200 last:border-r-0">{s}</div>
      ))}
    </div>
    <div className="flex">
      {stages.map((s, i) => (
        <div key={s} className="flex-1 p-2 border-r border-zinc-100 last:border-r-0">
          {parallel && s === 'Analysis' ? (
            <div className="space-y-1">
              <div className="bg-[#d5f5d5] border border-[#7dbb7d] text-[10px] text-center py-2 rounded-sm text-zinc-700">Lint · 3s</div>
              <div className="bg-[#d5f5d5] border border-[#7dbb7d] text-[10px] text-center py-2 rounded-sm text-zinc-700">Test · 6s</div>
            </div>
          ) : (
            <div className="bg-[#d5f5d5] border border-[#7dbb7d] text-[10px] text-center py-3 rounded-sm text-zinc-700">
              {(2 + i)}s
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

const WeatherIcon = ({ ok }: { ok: 'sun' | 'cloud' | 'rain' }) =>
  ok === 'sun' ? <Sun className="w-4 h-4 text-amber-500" /> :
  ok === 'cloud' ? <CloudSun className="w-4 h-4 text-zinc-400" /> :
  <CloudRain className="w-4 h-4 text-blue-500" />;

const BuildBall = ({ ball }: { ball: Ball }) => {
  if (ball === 'blue') return <span className="inline-block w-3 h-3 rounded-full bg-[#1a9bd7]" />;
  if (ball === 'red') return <span className="inline-block w-3 h-3 rounded-full bg-[#d33833]" />;
  if (ball === 'anime') return <span className="inline-block w-3 h-3 rounded-full bg-[#1a9bd7] animate-pulse" />;
  return <span className="inline-block w-3 h-3 rounded-full bg-zinc-300" />;
};

type NavView = 'dashboard' | 'pipeline' | 'manage-jenkins' | 'nodes' | 'new-item' | 'people' | 'build-history';

export function JenkinsSandbox({ currentStepIndex, onVerifyStep, onStepSuccess, onWarning, checkProgressTrigger }: JenkinsSandboxProps) {
  const [showWarningBanner, setShowWarningBanner] = useState(false);

  useEffect(() => {
    if (checkProgressTrigger && checkProgressTrigger > 0) {
      setShowWarningBanner(true);
      setTimeout(() => setShowWarningBanner(false), 5000);
      onWarning?.('You have uncompleted tasks! Please attempt and complete the sandbox tasks before checking progress.');
    }
  }, [checkProgressTrigger]);

  const [status, setStatus] = useState<{ type: 'info' | 'success' | 'error'; text: string }>({
    type: 'info',
    text: 'Jenkins 2.x is up. Controller online at :8080.',
  });
  const [navView, setNavView] = useState<NavView>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [buildNo, setBuildNo] = useState(6);
  const [builds, setBuilds] = useState<{ n: number; ball: Ball; label: string }[]>([
    { n: 5, ball: 'blue', label: '#5 · 4m ago' },
    { n: 4, ball: 'blue', label: '#4 · 21m ago' },
    { n: 3, ball: 'red', label: '#3 · 1h ago' },
  ]);

  // step state
  const [started, setStarted] = useState(false);
  const [jenkinsfile, setJenkinsfile] = useState(
`pipeline {
  agent any
  stages {
    stage('Build')  { steps { echo 'Compiling Source...' } }
    stage('Test')   { steps { echo 'Running Unit Tests...' } }
    stage('Deploy') { steps { echo 'Shipping to Staging...' } }
  }
}`);
  const [pipelineSaved, setPipelineSaved] = useState(false);
  const [credKind, setCredKind] = useState('Secret text');
  const [credId, setCredId] = useState('');
  const [credAdded, setCredAdded] = useState(false);
  const [agentName, setAgentName] = useState('');
  const [agentAdded, setAgentAdded] = useState(false);
  const [archived, setArchived] = useState(false);
  const [parallel, setParallel] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemType, setNewItemType] = useState('pipeline');
  const [jobs, setJobs] = useState<{ name: string; type: string; status: Ball }[]>([]);
  const [manageTab, setManageTab] = useState<'credentials' | 'system' | 'plugins' | 'security'>('credentials');
  const [selectedBuild, setSelectedBuild] = useState<number | null>(null);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [jenkinsUrl, setJenkinsUrl] = useState('http://localhost:8080/');
  const [adminEmail, setAdminEmail] = useState('admin@jenkins.local');
  const [execCount, setExecCount] = useState('2');

  // Auto-navigate sidebar to match the current lab step
  useEffect(() => {
    if (currentStepIndex === 0) setNavView('dashboard');
    else if (currentStepIndex === 1) setNavView('pipeline');
    else if (currentStepIndex === 2) { setNavView('manage-jenkins'); setManageTab('credentials'); }
    else if (currentStepIndex === 3) setNavView('nodes');
    else if (currentStepIndex === 4 || currentStepIndex === 5) setNavView('pipeline');
  }, [currentStepIndex]);

  const flash = (type: 'success' | 'error' | 'info', text: string) => setStatus({ type: type === 'info' ? 'info' : type, text });

  const runBuild = (ball: Ball = 'blue', label = 'Finished: SUCCESS') => {
    const n = buildNo;
    setBuilds((prev) => [{ n, ball, label: `#${n} · just now` }, ...prev].slice(0, 6));
    setBuildNo((v) => v + 1);
    flash(ball === 'red' ? 'error' : 'success', `Build #${n} — ${label}`);
  };

  const verify = (action: string, inputs: { [key: string]: string }, okMsg: string, errMsg: string) => {
    const ok = onVerifyStep(action, inputs);
    if (ok) {
      flash('success', okMsg);
      onStepSuccess();
    } else {
      flash('error', errMsg);
    }
    return ok;
  };

  const navItems: { icon: React.ReactNode; label: string; view: NavView }[] = [
    { icon: <Plus className="w-4 h-4" />,     label: 'New Item',       view: 'new-item' },
    { icon: <Users className="w-4 h-4" />,    label: 'People',         view: 'people' },
    { icon: <ListTree className="w-4 h-4" />, label: 'Build History',  view: 'build-history' },
    { icon: <Settings className="w-4 h-4" />, label: 'Manage Jenkins', view: 'manage-jenkins' },
    { icon: <Server className="w-4 h-4" />,   label: 'Nodes',          view: 'nodes' },
  ];

  type Crumb = { label: string; view?: NavView };
  const breadcrumb: Crumb[] = (() => {
    switch (navView) {
      case 'manage-jenkins':
        return [{ label: 'Dashboard', view: 'dashboard' }, { label: 'Manage Jenkins', view: 'manage-jenkins' }, { label: 'Credentials' }];
      case 'nodes':
        return [{ label: 'Dashboard', view: 'dashboard' }, { label: 'Nodes' }];
      case 'new-item':
        return [{ label: 'Dashboard', view: 'dashboard' }, { label: 'New Item' }];
      case 'people':
        return [{ label: 'Dashboard', view: 'dashboard' }, { label: 'People' }];
      case 'build-history':
        return [{ label: 'Dashboard', view: 'dashboard' }, { label: 'Build History' }];
      case 'pipeline':
        return [{ label: 'Dashboard', view: 'dashboard' }, { label: 'sap-cts-pipeline', view: 'pipeline' }, { label: 'Configure' }];
      default:
        return [{ label: 'Dashboard', view: 'dashboard' }, { label: 'sap-cts-pipeline' }];
    }
  })();

  // ── Panel renderers ────────────────────────────────────────────────────

  const renderDashboard = () => {
    if (!started) {
      return (
        <div className="max-w-xl">
          <h2 className="text-lg font-semibold text-zinc-800 mb-1">Getting Started</h2>
          <p className="text-sm text-zinc-500 mb-5">Jenkins is ready. Start the controller to begin building your first pipeline job.</p>
          <button
            onClick={() => {
              const ok = verify('start_jenkins', {}, 'Jenkins controller started. Dashboard ready.', 'Could not start Jenkins.');
              if (ok) setStarted(true);
            }}
            className="px-5 py-2.5 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] active:bg-[#1575a8] text-white text-sm font-semibold shadow-sm cursor-pointer transition-colors"
          >
            Start using Jenkins
          </button>
        </div>
      );
    }
    return (
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-zinc-800">All Jobs</h2>
          <button
            onClick={() => setNavView('new-item')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border border-zinc-300 text-xs text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> New Item
          </button>
        </div>
        <table className="w-full border border-zinc-200 rounded-[3px] overflow-hidden text-sm">
          <thead>
            <tr className="bg-[#f8f8f8] text-[11px] font-semibold text-zinc-500 border-b border-zinc-200">
              <th className="px-3 py-2 text-left w-6" />
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Last Success</th>
              <th className="px-3 py-2 text-left">Last Failure</th>
              <th className="px-3 py-2 text-left">Duration</th>
              <th className="px-3 py-2 text-left" />
            </tr>
          </thead>
          <tbody>
            <tr onClick={() => setNavView('pipeline')} className="hover:bg-[#f0f8ff] cursor-pointer border-b border-zinc-100 transition-colors">
              <td className="px-3 py-2"><BuildBall ball="blue" /></td>
              <td className="px-3 py-2">
                <span className="text-[#1a9bd7] hover:underline font-medium">sap-cts-pipeline</span>
                <span className="ml-2 text-[10px] text-zinc-400 bg-zinc-100 rounded px-1">Pipeline</span>
              </td>
              <td className="px-3 py-2 text-xs text-zinc-500">4 min ago</td>
              <td className="px-3 py-2 text-xs text-zinc-500">1h ago</td>
              <td className="px-3 py-2 text-xs text-zinc-500">12s</td>
              <td className="px-3 py-2">
                <button onClick={(e) => { e.stopPropagation(); runBuild('blue'); }}
                  className="flex items-center gap-1 px-2 py-1 rounded-[3px] border border-zinc-300 text-[11px] text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">
                  <Play className="w-3 h-3" /> Build
                </button>
              </td>
            </tr>
            {jobs.map((job) => (
              <tr key={job.name} className="hover:bg-[#f0f8ff] cursor-pointer border-b border-zinc-100 transition-colors">
                <td className="px-3 py-2"><BuildBall ball={job.status} /></td>
                <td className="px-3 py-2">
                  <span className="text-[#1a9bd7] font-medium">{job.name}</span>
                  <span className="ml-2 text-[10px] text-zinc-400 bg-zinc-100 rounded px-1">{job.type}</span>
                </td>
                <td className="px-3 py-2 text-xs text-zinc-400">N/A</td>
                <td className="px-3 py-2 text-xs text-zinc-400">N/A</td>
                <td className="px-3 py-2 text-xs text-zinc-400">N/A</td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-1">
                    <button onClick={(e) => { e.stopPropagation(); runBuild('blue'); }}
                      className="flex items-center gap-1 px-2 py-1 rounded-[3px] border border-zinc-300 text-[11px] text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">
                      <Play className="w-3 h-3" /> Build
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); setJobs(prev => prev.filter(j => j.name !== job.name)); flash('info', `Job '${job.name}' deleted.`); }}
                      className="px-2 py-1 rounded-[3px] border border-red-200 text-[11px] text-red-500 hover:bg-red-50 cursor-pointer transition-colors">✕</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderPipeline = () => {
    if (currentStepIndex === 1) {
      return (
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-zinc-500" />
              <h2 className="text-base font-semibold text-zinc-800">Pipeline · Configure</h2>
            </div>
            <button onClick={() => runBuild('blue')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border border-zinc-300 text-xs text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">
              <Play className="w-3.5 h-3.5" /> Build Now
            </button>
          </div>
          <label className="block text-xs font-semibold text-zinc-500 mb-1">Pipeline script (Jenkinsfile)</label>
          <textarea value={jenkinsfile} onChange={(e) => setJenkinsfile(e.target.value)} spellCheck={false}
            className="w-full h-52 font-mono text-[12px] leading-relaxed text-zinc-800 bg-[#fbfbfb] border border-zinc-300 rounded-[3px] p-3 focus:outline-none focus:border-[#1a9bd7] cursor-text resize-y" />
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => {
                const ok = verify('save_pipeline', { script: jenkinsfile }, 'Pipeline saved. Stage View generated.', 'Pipeline needs Build, Test and Deploy stages.');
                if (ok) { setPipelineSaved(true); runBuild('blue'); }
              }}
              className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] active:bg-[#1575a8] text-white text-xs font-semibold cursor-pointer transition-colors"
            >Save</button>
            <button onClick={() => runBuild('blue')}
              className="px-4 py-2 rounded-[3px] border border-zinc-300 text-zinc-700 text-xs font-semibold hover:bg-zinc-50 flex items-center gap-1.5 cursor-pointer transition-colors">
              <Play className="w-3.5 h-3.5" /> Build Now
            </button>
          </div>
          {pipelineSaved && (
            <div className="mt-4">
              <div className="text-[11px] font-semibold text-zinc-500 mb-1">Stage View</div>
              <StageView stages={['Build', 'Test', 'Deploy']} />
            </div>
          )}
        </div>
      );
    }
    if (currentStepIndex === 4) {
      return (
        <div className="max-w-xl">
          <h2 className="text-base font-semibold text-zinc-800 mb-3">Post-build · Archive Artifacts</h2>
          <p className="text-sm text-zinc-500 mb-3">Add a post section so built binaries are preserved with each run.</p>
          <div className="font-mono text-[12px] bg-[#fbfbfb] border border-zinc-300 rounded-[3px] p-3 text-zinc-700 mb-3 select-all cursor-text">
            {archived
              ? <span>{'post { success { archiveArtifacts artifacts: \'**/*.jar\', fingerprint: true } }'}</span>
              : <span className="text-zinc-400">// no post-build actions defined</span>}
          </div>
          <button
            onClick={() => {
              const ok = verify('add_archive', {}, 'archiveArtifacts stage added. Binaries fingerprinted.', 'Could not archive artifacts.');
              if (ok) { setArchived(true); runBuild('blue'); }
            }}
            className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] active:bg-[#1575a8] text-white text-xs font-semibold cursor-pointer transition-colors"
          >Apply archiveArtifacts</button>
        </div>
      );
    }
    if (currentStepIndex === 5) {
      return (
        <div className="max-w-2xl">
          <h2 className="text-base font-semibold text-zinc-800 mb-3">Optimize · Parallel Stages</h2>
          <p className="text-sm text-zinc-500 mb-3">Run Lint and Test at the same time to cut cycle time.</p>
          <button
            onClick={() => {
              const ok = verify('add_parallel', {}, 'Lint and Test now run in parallel. Feedback time reduced.', 'Could not parallelize stages.');
              if (ok) { setParallel(true); runBuild('blue'); }
            }}
            className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] active:bg-[#1575a8] text-white text-xs font-semibold mb-4 cursor-pointer transition-colors"
          >Convert to parallel</button>
          <div className="text-[11px] font-semibold text-zinc-500 mb-1">Stage View</div>
          <StageView stages={parallel ? ['Build', 'Analysis', 'Deploy'] : ['Build', 'Test', 'Deploy']} parallel={parallel} />
        </div>
      );
    }
    return (
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-4 h-4 text-zinc-500" />
            <h2 className="text-base font-semibold text-zinc-800">sap-cts-pipeline</h2>
          </div>
          <button onClick={() => runBuild('blue')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border border-zinc-300 text-xs text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">
            <Play className="w-3.5 h-3.5" /> Build Now
          </button>
        </div>
        <div className="text-[11px] font-semibold text-zinc-500 mb-1">Stage View</div>
        <StageView stages={parallel ? ['Build', 'Analysis', 'Deploy'] : ['Build', 'Test', 'Deploy']} parallel={parallel} />
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-[3px] text-xs text-amber-700">
          Complete the current lab step to configure this pipeline.
        </div>
      </div>
    );
  };

  const renderManageJenkins = () => {
    const isActive = currentStepIndex === 2;
    const tabs: { tab: 'credentials'|'system'|'plugins'|'security'; icon: React.ReactNode; label: string; sub: string }[] = [
      { tab: 'credentials', icon: <KeyRound className="w-4 h-4 text-[#1a9bd7]" />, label: 'Credentials', sub: 'Manage stored credentials' },
      { tab: 'system',      icon: <Settings className="w-4 h-4 text-zinc-500" />,  label: 'System',      sub: 'Configure global settings' },
      { tab: 'plugins',     icon: <Package  className="w-4 h-4 text-zinc-500" />,  label: 'Plugins',     sub: 'Add and update plugins' },
      { tab: 'security',    icon: <Users    className="w-4 h-4 text-zinc-500" />,  label: 'Security',    sub: 'Configure security options' },
    ];
    return (
      <div>
        <h2 className="text-base font-semibold text-zinc-800 mb-4">Manage Jenkins</h2>
        <div className="grid grid-cols-2 gap-3 mb-6 max-w-xl">
          {tabs.map((card) => (
            <button key={card.tab} onClick={() => setManageTab(card.tab)}
              className={`flex items-start gap-3 p-3 rounded-[3px] border text-left cursor-pointer transition-colors ${
                manageTab === card.tab || (card.tab === 'credentials' && isActive && manageTab === 'credentials')
                  ? 'border-[#1a9bd7] bg-[#f0f9ff]'
                  : 'border-zinc-200 bg-[#fbfbfb] hover:bg-zinc-50 hover:border-zinc-300'
              }`}>
              <div className="mt-0.5">{card.icon}</div>
              <div>
                <div className="text-sm font-medium text-zinc-800">{card.label}</div>
                <div className="text-xs text-zinc-500">{card.sub}</div>
              </div>
            </button>
          ))}
        </div>
        {manageTab === 'system' && (
          <div className="max-w-lg space-y-4">
            <h3 className="text-sm font-semibold text-zinc-800 mb-3">System Configuration</h3>
            <div className="space-y-3 border border-zinc-200 rounded-[3px] p-4 bg-[#fbfbfb]">
              <div>
                <label className="block text-xs font-semibold text-zinc-500 mb-1">Jenkins URL</label>
                <input value={jenkinsUrl} onChange={e => setJenkinsUrl(e.target.value)}
                  className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm font-mono cursor-text focus:outline-none focus:border-[#1a9bd7]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-500 mb-1">System Admin e-mail address</label>
                <input value={adminEmail} onChange={e => setAdminEmail(e.target.value)}
                  className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm cursor-text focus:outline-none focus:border-[#1a9bd7]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-500 mb-1"># of executors</label>
                <input type="number" min="1" max="20" value={execCount} onChange={e => setExecCount(e.target.value)}
                  className="w-24 border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm cursor-text focus:outline-none focus:border-[#1a9bd7]" />
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={() => flash('success', 'System configuration saved.')}
                  className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] text-white text-xs font-semibold cursor-pointer transition-colors">Save</button>
                <button onClick={() => { setJenkinsUrl('http://localhost:8080/'); setAdminEmail('admin@jenkins.local'); setExecCount('2'); flash('info', 'Changes discarded.'); }}
                  className="px-4 py-2 rounded-[3px] border border-zinc-300 text-zinc-600 text-xs font-semibold hover:bg-zinc-50 cursor-pointer transition-colors">Discard</button>
              </div>
            </div>
          </div>
        )}
        {manageTab === 'plugins' && (
          <div className="max-w-lg">
            <h3 className="text-sm font-semibold text-zinc-800 mb-3">Installed Plugins</h3>
            <div className="border border-zinc-200 rounded-[3px] overflow-hidden">
              <table className="w-full text-xs">
                <thead><tr className="bg-[#f8f8f8] text-zinc-500 border-b border-zinc-200">
                  <th className="px-3 py-2 text-left">Name</th><th className="px-3 py-2 text-left">Version</th><th className="px-3 py-2 text-left">Status</th><th className="px-3 py-2" />
                </tr></thead>
                <tbody>
                  {[{ name: 'Pipeline', ver: '2.7', enabled: true }, { name: 'Git', ver: '4.14', enabled: true }, { name: 'Docker Pipeline', ver: '1.29', enabled: true }, { name: 'Blue Ocean', ver: '1.27', enabled: false }, { name: 'Credentials Binding', ver: '657.v', enabled: true }].map(p => (
                    <tr key={p.name} className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors">
                      <td className="px-3 py-2 font-medium text-zinc-700">{p.name}</td>
                      <td className="px-3 py-2 text-zinc-500">{p.ver}</td>
                      <td className="px-3 py-2">{p.enabled ? <span className="text-emerald-600 font-medium">Enabled</span> : <span className="text-zinc-400">Disabled</span>}</td>
                      <td className="px-3 py-2">
                        <button onClick={() => flash('info', `${p.enabled ? 'Disabling' : 'Enabling'} ${p.name}...`)}
                          className="px-2 py-0.5 rounded-[3px] border border-zinc-300 text-[11px] text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">{p.enabled ? 'Disable' : 'Enable'}</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button onClick={() => flash('info', 'Checking for plugin updates...')}
              className="mt-3 px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] text-white text-xs font-semibold cursor-pointer transition-colors">Check for Updates</button>
          </div>
        )}
        {manageTab === 'security' && (
          <div className="max-w-lg space-y-4">
            <h3 className="text-sm font-semibold text-zinc-800 mb-3">Security Configuration</h3>
            <div className="space-y-3 border border-zinc-200 rounded-[3px] p-4 bg-[#fbfbfb]">
              <div>
                <label className="block text-xs font-semibold text-zinc-500 mb-1">Security Realm</label>
                <select className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm bg-white cursor-pointer focus:outline-none focus:border-[#1a9bd7]">
                  <option>Jenkins' own user database</option>
                  <option>LDAP</option>
                  <option>Delegate to servlet container</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-500 mb-1">Authorization</label>
                <select className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm bg-white cursor-pointer focus:outline-none focus:border-[#1a9bd7]">
                  <option>Matrix-based security</option>
                  <option>Project-based Matrix Authorization Strategy</option>
                  <option>Logged-in users can do anything</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="cursor-pointer" />
                <label className="text-sm text-zinc-700 cursor-pointer">Enable agent → controller access control</label>
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={() => flash('success', 'Security configuration saved.')}
                  className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] text-white text-xs font-semibold cursor-pointer transition-colors">Save</button>
                <button className="px-4 py-2 rounded-[3px] border border-zinc-300 text-zinc-600 text-xs font-semibold hover:bg-zinc-50 cursor-pointer transition-colors">Discard</button>
              </div>
            </div>
          </div>
        )}
        {manageTab === 'credentials' && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <KeyRound className="w-4 h-4 text-zinc-500" />
              <h3 className="text-sm font-semibold text-zinc-800">Credentials · System · Global</h3>
            </div>
          </div>
        )}
        {manageTab === 'credentials' && isActive ? (
          <div className="space-y-3 border border-zinc-200 rounded-[3px] p-4 bg-[#fbfbfb] max-w-lg">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-1">Kind</label>
              <select value={credKind} onChange={(e) => setCredKind(e.target.value)}
                className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm bg-white cursor-pointer focus:outline-none focus:border-[#1a9bd7]">
                <option>Secret text</option>
                <option>Username with password</option>
                <option>SSH Username with private key</option>
                <option>Certificate</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-1">ID</label>
              <input value={credId} onChange={(e) => setCredId(e.target.value)} placeholder="e.g. sap-api-key"
                className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm font-mono cursor-text focus:outline-none focus:border-[#1a9bd7]" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-1">Description <span className="font-normal text-zinc-400">(optional)</span></label>
              <input placeholder="What this credential is used for"
                className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm cursor-text focus:outline-none focus:border-[#1a9bd7]" />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const ok = verify('add_credential', { credId, credKind }, `Credential '${credId}' stored (encrypted).`, 'Give the credential an ID before saving.');
                  if (ok) setCredAdded(true);
                }}
                className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] active:bg-[#1575a8] text-white text-xs font-semibold cursor-pointer transition-colors"
              >Create</button>
              <button className="px-4 py-2 rounded-[3px] border border-zinc-300 text-zinc-600 text-xs font-semibold hover:bg-zinc-50 cursor-pointer transition-colors">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="border border-zinc-200 rounded-[3px] overflow-hidden max-w-lg">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#f8f8f8] text-zinc-500 border-b border-zinc-200">
                  <th className="px-3 py-2 text-left">Name</th><th className="px-3 py-2 text-left">Kind</th><th className="px-3 py-2 text-left">Description</th>
                </tr>
              </thead>
              <tbody>
                {credAdded
                  ? <tr className="border-b border-zinc-100"><td className="px-3 py-2 font-mono text-[#1a9bd7]">{credId}</td><td className="px-3 py-2 text-zinc-600">{credKind}</td><td className="px-3 py-2 text-zinc-400">—</td></tr>
                  : <tr><td colSpan={3} className="px-3 py-4 text-zinc-400 text-center">No credentials found.</td></tr>
                }
              </tbody>
            </table>
          </div>
        )}
        {manageTab === 'credentials' && credAdded && (
          <div className="mt-3 flex items-center gap-2 text-sm text-emerald-700 max-w-lg">
            <CheckCircle2 className="w-4 h-4" /> Stored in the Jenkins Credentials Store.
          </div>
        )}
      </div>
    );
  };

  const renderNodes = () => {
    const isActive = currentStepIndex === 3;
    return (
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-zinc-500" />
            <h2 className="text-base font-semibold text-zinc-800">Manage Nodes and Clouds</h2>
          </div>
          {isActive && (
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border border-zinc-300 text-xs text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">
              <Plus className="w-3.5 h-3.5" /> New Node
            </button>
          )}
        </div>
        <div className="border border-zinc-200 rounded-[3px] overflow-hidden mb-5 max-w-2xl">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-[#f8f8f8] text-zinc-500 border-b border-zinc-200">
                <th className="px-3 py-2 text-left">Name</th><th className="px-3 py-2 text-left">Architecture</th><th className="px-3 py-2 text-left">Executors</th><th className="px-3 py-2 text-left">Status</th><th className="px-3 py-2 text-left" />
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-100 hover:bg-zinc-50 cursor-pointer transition-colors">
                <td className="px-3 py-2 font-medium text-zinc-700">Built-In Node</td>
                <td className="px-3 py-2 text-zinc-500">Linux (amd64)</td>
                <td className="px-3 py-2 text-zinc-500">{execCount}</td>
                <td className="px-3 py-2 text-emerald-600 font-medium">● Idle</td>
                <td className="px-3 py-2">
                  <button onClick={() => flash('info', 'Built-In Node configuration is read-only.')}
                    className="px-2 py-0.5 rounded-[3px] border border-zinc-300 text-[11px] text-zinc-500 hover:bg-zinc-50 cursor-pointer transition-colors">Configure</button>
                </td>
              </tr>
              {agentAdded && (
                <tr className="border-b border-zinc-100 hover:bg-zinc-50 cursor-pointer transition-colors">
                  <td className="px-3 py-2 font-mono text-[#1a9bd7]">{agentName}</td>
                  <td className="px-3 py-2 text-zinc-500">Linux (amd64)</td>
                  <td className="px-3 py-2 text-zinc-500">2</td>
                  <td className="px-3 py-2 text-emerald-600 font-medium">● Connected</td>
                  <td className="px-3 py-2">
                    <div className="flex gap-1">
                      <button onClick={() => flash('info', `Configuring ${agentName}...`)}
                        className="px-2 py-0.5 rounded-[3px] border border-zinc-300 text-[11px] text-zinc-500 hover:bg-zinc-50 cursor-pointer transition-colors">Configure</button>
                      <button onClick={() => flash('info', `Disconnecting ${agentName}...`)}
                        className="px-2 py-0.5 rounded-[3px] border border-red-200 text-[11px] text-red-500 hover:bg-red-50 cursor-pointer transition-colors">Disconnect</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {isActive && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <HardDrive className="w-4 h-4 text-zinc-500" />
              <h3 className="text-sm font-semibold text-zinc-800">New Node</h3>
            </div>
            <div className="space-y-3 border border-zinc-200 rounded-[3px] p-4 bg-[#fbfbfb] max-w-lg">
              <div>
                <label className="block text-xs font-semibold text-zinc-500 mb-1">Node name</label>
                <input value={agentName} onChange={(e) => setAgentName(e.target.value)} placeholder="e.g. build-agent-01"
                  className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm font-mono cursor-text focus:outline-none focus:border-[#1a9bd7]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-500 mb-1">Type</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm text-zinc-700 cursor-pointer"><input type="radio" name="nodeType" defaultChecked className="cursor-pointer" /> Permanent Agent</label>
                  <label className="flex items-center gap-2 text-sm text-zinc-700 cursor-pointer"><input type="radio" name="nodeType" className="cursor-pointer" /> Copy Existing Node</label>
                </div>
              </div>
              <div className="text-xs text-zinc-500">Launch method: <span className="font-medium text-zinc-700">Launch agents via SSH</span></div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const ok = verify('add_agent', { agentName }, `Agent '${agentName}' connected via SSH.`, 'Name the build agent before creating it.');
                    if (ok) setAgentAdded(true);
                  }}
                  className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] active:bg-[#1575a8] text-white text-xs font-semibold cursor-pointer transition-colors"
                >Create Agent</button>
                <button className="px-4 py-2 rounded-[3px] border border-zinc-300 text-zinc-600 text-xs font-semibold hover:bg-zinc-50 cursor-pointer transition-colors">Cancel</button>
              </div>
            </div>
          </div>
        )}
        {agentAdded && (
          <div className="mt-3 flex items-center gap-2 text-sm text-emerald-700">
            <CheckCircle2 className="w-4 h-4" /> Agent online — 1 executor idle.
          </div>
        )}
      </div>
    );
  };

  const renderNewItem = () => {
    const trimmed = newItemName.trim();
    const isValidChars = !trimmed || /^[a-zA-Z0-9_\-.]+$/.test(trimmed);
    const isDuplicate = trimmed === 'sap-cts-pipeline' || jobs.some(j => j.name === trimmed);
    const canCreate = !!trimmed && isValidChars && !isDuplicate;
    return (
      <div className="max-w-lg">
        <h2 className="text-base font-semibold text-zinc-800 mb-4">New Item</h2>
        <div>
          <label className="block text-xs font-semibold text-zinc-500 mb-1">Enter an item name</label>
          <input value={newItemName} onChange={(e) => setNewItemName(e.target.value)} placeholder="e.g. my-pipeline"
            className={`w-full border rounded-[3px] px-3 py-2 text-sm font-mono focus:outline-none cursor-text ${
              trimmed && !isValidChars ? 'border-red-400 focus:border-red-500' :
              isDuplicate ? 'border-amber-400 focus:border-amber-500' :
              'border-zinc-300 focus:border-[#1a9bd7]'
            }`} />
          {trimmed && !isValidChars && <p className="text-red-500 text-xs mt-1">Name can only contain letters, numbers, hyphens, underscores, and periods.</p>}
          {isDuplicate && <p className="text-amber-600 text-xs mt-1">A job with this name already exists.</p>}
        </div>
        <div className="mt-4 space-y-2">
          {[
            { id: 'pipeline',    label: 'Pipeline',             desc: 'Orchestrates long-running activities that can span multiple build agents, using a DSL.' },
            { id: 'freestyle',   label: 'Freestyle project',    desc: 'Build a free-style software project combining any SCM with any build system.' },
            { id: 'multibranch', label: 'Multibranch Pipeline', desc: 'Creates a set of Pipeline projects according to detected branches in a source repository.' },
            { id: 'folder',      label: 'Folder',               desc: 'Creates a container to store nested items. Groups jobs by project or team.' },
          ].map((type) => (
            <button key={type.id} onClick={() => setNewItemType(type.id)}
              className={`w-full flex items-start gap-3 p-3 rounded-[3px] border text-left cursor-pointer transition-colors ${
                newItemType === type.id ? 'border-[#1a9bd7] bg-[#f0f9ff]' : 'border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50'
              }`}>
              <div className="w-8 h-8 rounded bg-zinc-100 flex items-center justify-center shrink-0 mt-0.5">
                <FolderGit2 className="w-4 h-4 text-zinc-500" />
              </div>
              <div>
                <div className="text-sm font-medium text-zinc-800">{type.label}</div>
                <div className="text-xs text-zinc-500 mt-0.5">{type.desc}</div>
              </div>
            </button>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          <button disabled={!canCreate}
            onClick={() => {
              if (canCreate) {
                setJobs(prev => [...prev, { name: trimmed, type: newItemType.charAt(0).toUpperCase() + newItemType.slice(1), status: 'grey' as Ball }]);
                flash('success', `Job '${trimmed}' created successfully.`);
                setNewItemName('');
                setNavView('dashboard');
              }
            }}
            className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] active:bg-[#1575a8] text-white text-xs font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors">OK</button>
          <button onClick={() => { setNewItemName(''); setNavView('dashboard'); }}
            className="px-4 py-2 rounded-[3px] border border-zinc-300 text-zinc-600 text-xs font-semibold hover:bg-zinc-50 cursor-pointer transition-colors">Cancel</button>
        </div>
      </div>
    );
  };

  const renderPeople = () => {
    const users = [
      { id: 'admin',    name: 'Administrator', last: '4 min ago',  email: 'admin@jenkins.local',  role: 'System Admin',     builds: 25 },
      { id: 'ci-bot',   name: 'CI Bot',        last: '21 min ago', email: 'ci-bot@jenkins.local', role: 'Build Operator',   builds: 103 },
      { id: 'dev-team', name: 'Dev Team',       last: '1h ago',     email: 'dev@jenkins.local',    role: 'Developer',        builds: 47 },
    ];
    return (
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-zinc-800">People</h2>
          <button onClick={() => flash('info', 'User creation requires Security configuration.')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border border-zinc-300 text-xs text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add User
          </button>
        </div>
        <table className="w-full border border-zinc-200 rounded-[3px] overflow-hidden text-sm">
          <thead>
            <tr className="bg-[#f8f8f8] text-[11px] font-semibold text-zinc-500 border-b border-zinc-200">
              <th className="px-3 py-2 text-left">User ID</th><th className="px-3 py-2 text-left">Name</th><th className="px-3 py-2 text-left">Last Commit Activity</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <React.Fragment key={u.id}>
                <tr onClick={() => setSelectedUser(selectedUser === u.id ? null : u.id)}
                  className="border-b border-zinc-100 hover:bg-zinc-50 cursor-pointer transition-colors">
                  <td className="px-3 py-2 font-mono text-[#1a9bd7]">{u.id}</td>
                  <td className="px-3 py-2 text-zinc-700">{u.name}</td>
                  <td className="px-3 py-2 text-zinc-500 flex items-center justify-between">
                    <span>{u.last}</span>
                    <ChevronRight className={`w-3.5 h-3.5 text-zinc-400 transition-transform ${selectedUser === u.id ? 'rotate-90' : ''}`} />
                  </td>
                </tr>
                {selectedUser === u.id && (
                  <tr className="border-b border-zinc-100 bg-[#f8fbff]">
                    <td colSpan={3} className="px-4 py-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1 text-xs text-zinc-600">
                          <div><span className="font-semibold text-zinc-500">Email:</span> {u.email}</div>
                          <div><span className="font-semibold text-zinc-500">Role:</span> {u.role}</div>
                          <div><span className="font-semibold text-zinc-500">Total Builds Triggered:</span> {u.builds}</div>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button onClick={() => flash('info', `Configuring user '${u.id}'...`)}
                            className="px-3 py-1.5 rounded-[3px] border border-zinc-300 text-xs text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">Configure</button>
                          {u.id !== 'admin' && (
                            <button onClick={() => flash('info', `Deleting user '${u.id}'...`)}
                              className="px-3 py-1.5 rounded-[3px] border border-red-200 text-xs text-red-500 hover:bg-red-50 cursor-pointer transition-colors">Delete</button>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderBuildHistory = () => {
    const logLines = (n: number, ball: Ball) => [
      `Started by user admin`,
      `[Pipeline] Start of Pipeline`,
      `[Pipeline] { stage ("Build") }`,
      `[Pipeline] echo`,
      `Compiling Source... OK`,
      `[Pipeline] { stage ("Test") }`,
      `[Pipeline] echo`,
      ball === 'red' ? `Tests FAILED — 2 failures detected` : `All tests passed (42/42)`,
      `[Pipeline] { stage ("Deploy") }`,
      ball === 'red' ? `[Pipeline] Skipped due to earlier failure` : `[Pipeline] echo`,
      ball === 'red' ? `` : `Deploying to staging... OK`,
      `[Pipeline] End of Pipeline`,
      `Finished: ${ball === 'red' ? 'FAILURE' : 'SUCCESS'} (${n % 3 === 0 ? '14s' : '11s'})`,
    ].filter(Boolean);
    return (
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-zinc-800">Build History</h2>
          <button onClick={() => runBuild('blue')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border border-zinc-300 text-xs text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">
            <Play className="w-3.5 h-3.5" /> Build Now
          </button>
        </div>
        <table className="w-full border border-zinc-200 rounded-[3px] overflow-hidden text-sm">
          <thead>
            <tr className="bg-[#f8f8f8] text-[11px] font-semibold text-zinc-500 border-b border-zinc-200">
              <th className="px-3 py-2 text-left w-6" /><th className="px-3 py-2 text-left">Build</th><th className="px-3 py-2 text-left">Time</th><th className="px-3 py-2 text-left">Duration</th><th className="px-3 py-2 w-5" />
            </tr>
          </thead>
          <tbody>
            {builds.map((b) => (
              <React.Fragment key={b.n}>
                <tr onClick={() => setSelectedBuild(selectedBuild === b.n ? null : b.n)}
                  className="border-b border-zinc-100 hover:bg-zinc-50 cursor-pointer transition-colors">
                  <td className="px-3 py-2"><BuildBall ball={b.ball} /></td>
                  <td className="px-3 py-2 text-[#1a9bd7] font-medium">#{b.n}</td>
                  <td className="px-3 py-2 text-zinc-500">{b.label.replace(`#${b.n} · `, '')}</td>
                  <td className="px-3 py-2 text-zinc-500">~{b.n % 3 === 0 ? '14' : '11'}s</td>
                  <td className="px-3 py-2">
                    <ChevronRight className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${selectedBuild === b.n ? 'rotate-90' : ''}`} />
                  </td>
                </tr>
                {selectedBuild === b.n && (
                  <tr className="border-b border-zinc-100">
                    <td colSpan={5} className="px-3 py-0">
                      <div className="bg-[#1a1a1a] text-green-400 font-mono text-[11px] p-3 rounded-[3px] my-2 leading-relaxed">
                        {logLines(b.n, b.ball).map((line, i) => (
                          <div key={i} className={line.includes('FAIL') ? 'text-red-400' : line.includes('SUCCESS') ? 'text-emerald-400' : ''}>
                            {line}
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2 pb-3">
                        <button onClick={() => { runBuild('blue'); setSelectedBuild(null); }}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border border-zinc-300 text-xs text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">
                          <Play className="w-3 h-3" /> Rebuild
                        </button>
                        <button onClick={() => setSelectedBuild(null)}
                          className="px-3 py-1.5 rounded-[3px] border border-zinc-300 text-xs text-zinc-600 hover:bg-zinc-50 cursor-pointer transition-colors">Close</button>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderMain = () => {
    switch (navView) {
      case 'dashboard':      return renderDashboard();
      case 'pipeline':       return renderPipeline();
      case 'manage-jenkins': return renderManageJenkins();
      case 'nodes':          return renderNodes();
      case 'new-item':       return renderNewItem();
      case 'people':         return renderPeople();
      case 'build-history':  return renderBuildHistory();
      default:               return renderDashboard();
    }
  };

  // ── Layout ─────────────────────────────────────────────────────────────
  return (
    <div className="w-full h-full flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-sm">
      {showWarningBanner && (
        <div className="bg-amber-50 border-b-2 border-amber-500 px-4 py-2.5 flex items-center gap-2.5 shrink-0 font-sans">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span className="text-xs font-bold text-amber-900">
            ⚠️ WARNING: You have uncompleted tasks. Please attempt the task first.
          </span>
        </div>
      )}
      {/* Top header */}
      <div className="h-12 bg-[#333333] flex items-center px-3 gap-3 shrink-0">
        <button
          onClick={() => setNavView('dashboard')}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <JenkinsLogo size={26} />
          <span className="text-white font-semibold tracking-tight">Jenkins</span>
        </button>
        <div className="flex-1 max-w-md ml-2">
          <div className="flex items-center bg-white rounded-[3px] px-2 h-7">
            <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search (CTRL+K)"
              className="flex-1 text-xs px-2 outline-none bg-transparent cursor-text"
            />
          </div>
        </div>
        <div className="ml-auto flex items-center gap-3 text-zinc-300">
          <button className="hover:text-white transition-colors cursor-pointer" title="Notifications"
            onClick={() => flash('info', 'No new notifications.')}>
            <Bell className="w-4 h-4" />
          </button>
          <button className="hover:text-white transition-colors cursor-pointer" title="Help"
            onClick={() => flash('info', 'Jenkins docs: jenkins.io/doc')}>
            <HelpCircle className="w-4 h-4" />
          </button>
          <span className="text-xs text-zinc-200">admin</span>
          <button className="hover:text-white transition-colors cursor-pointer" title="Log out"
            onClick={() => flash('info', 'Log out is disabled in sandbox mode.')}>
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="h-8 bg-white border-b border-zinc-200 flex items-center px-3 text-xs text-zinc-500 gap-1 shrink-0">
        {breadcrumb.map((crumb, i) => (
          <React.Fragment key={i}>
            {i < breadcrumb.length - 1 ? (
              <>
                <button
                  onClick={() => crumb.view && setNavView(crumb.view)}
                  className="hover:underline cursor-pointer text-zinc-500 hover:text-zinc-700 transition-colors"
                >
                  {crumb.label}
                </button>
                <ChevronRight className="w-3 h-3 text-zinc-400" />
              </>
            ) : (
              <span className="text-zinc-700 font-medium">{crumb.label}</span>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="flex-1 flex min-h-0">
        {/* Sidebar */}
        <div className="w-44 bg-[#f8f8f8] border-r border-zinc-200 py-2 shrink-0 hidden md:block overflow-y-auto">
          <button
            onClick={() => setNavView('dashboard')}
            className={`w-full flex items-center gap-2 px-3 py-1.5 text-[13px] transition-colors cursor-pointer ${
              navView === 'dashboard'
                ? 'bg-[#e0f0f8] text-[#1a9bd7] font-medium border-r-2 border-[#1a9bd7]'
                : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            <Home className="w-4 h-4" /><span>Dashboard</span>
          </button>
          {navItems.map((it) => (
            <button
              key={it.label}
              onClick={() => setNavView(it.view)}
              className={`w-full flex items-center gap-2 px-3 py-1.5 text-[13px] transition-colors cursor-pointer ${
                navView === it.view
                  ? 'bg-[#e0f0f8] text-[#1a9bd7] font-medium border-r-2 border-[#1a9bd7]'
                  : 'text-zinc-600 hover:bg-zinc-100'
              }`}
            >
              {it.icon}<span>{it.label}</span>
            </button>
          ))}
          {started && (
            <button
              onClick={() => setNavView('pipeline')}
              className={`w-full flex items-center gap-2 px-3 py-1.5 text-[13px] transition-colors cursor-pointer ${
                navView === 'pipeline'
                  ? 'bg-[#e0f0f8] text-[#1a9bd7] font-medium border-r-2 border-[#1a9bd7]'
                  : 'text-zinc-600 hover:bg-zinc-100'
              }`}
            >
              <FolderGit2 className="w-4 h-4 shrink-0" /><span className="truncate">sap-cts-pipeline</span>
            </button>
          )}
          <div className="mt-3 px-3">
            <div className="text-[10px] font-bold uppercase tracking-wide text-zinc-400 mb-1">Build Queue</div>
            <div className="text-[11px] text-zinc-400">No builds in the queue.</div>
          </div>
          <div className="mt-3 px-3">
            <div className="text-[10px] font-bold uppercase tracking-wide text-zinc-400 mb-1">Build Executor Status</div>
            <div className="text-[11px] text-zinc-500 flex items-center gap-1.5">
              <Circle className="w-2.5 h-2.5 text-emerald-500 fill-emerald-500" /> 1 Idle
            </div>
            {agentAdded && (
              <div className="text-[11px] text-zinc-500 flex items-center gap-1.5 mt-0.5">
                <Circle className="w-2.5 h-2.5 text-emerald-500 fill-emerald-500" /> {agentName || 'agent'} Idle
              </div>
            )}
          </div>
        </div>

        {/* Main + Build History */}
        <div className="flex-1 flex min-h-0">
          <div className="flex-1 overflow-auto p-5">
            {renderMain()}
          </div>
          <div className="w-52 border-l border-zinc-200 bg-white p-3 hidden lg:block overflow-auto shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-zinc-600">Build History</span>
              <WeatherIcon ok={builds[0]?.ball === 'red' ? 'rain' : 'sun'} />
            </div>
            <div className="space-y-1.5">
              {builds.map((b) => (
                <button
                  key={b.n}
                  onClick={() => setNavView('build-history')}
                  className="w-full flex items-center gap-2 text-[12px] text-zinc-600 hover:bg-zinc-50 rounded px-1 py-0.5 cursor-pointer transition-colors text-left"
                >
                  <BuildBall ball={b.ball} />
                  <span className="font-medium">#{b.n}</span>
                  <span className="text-zinc-400 truncate">{b.label.replace(`#${b.n} · `, '')}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className={`h-8 border-t flex items-center gap-2 px-3 text-xs shrink-0 transition-colors ${
        status.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' :
        status.type === 'error'   ? 'bg-red-50 border-red-200 text-red-700' :
                                    'bg-zinc-50 border-zinc-200 text-zinc-600'
      }`}>
        {status.type === 'success' && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
        {status.type === 'error'   && <XCircle className="w-3.5 h-3.5 shrink-0" />}
        {status.type === 'info'    && <Circle className="w-3.5 h-3.5 shrink-0" />}
        <span className="truncate">{status.text}</span>
      </div>
    </div>
  );
}
