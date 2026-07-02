import React, { useState } from 'react';
import {
  Search, Sun, CloudSun, CloudRain, Circle, CheckCircle2, Play, Settings,
  Users, ListTree, Server, Plus, KeyRound, HardDrive, ChevronRight, Bell,
  HelpCircle, LogOut, FolderGit2, XCircle
} from 'lucide-react';

interface JenkinsSandboxProps {
  currentStepIndex: number;
  onVerifyStep: (action: string, inputs: { [key: string]: string }) => boolean;
  onStepSuccess: () => void;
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

export function JenkinsSandbox({ currentStepIndex, onVerifyStep, onStepSuccess }: JenkinsSandboxProps) {
  const [status, setStatus] = useState<{ type: 'info' | 'success' | 'error'; text: string }>({
    type: 'info',
    text: 'Jenkins 2.x is up. Controller online at :8080.',
  });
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

  const flash = (type: 'success' | 'error', text: string) => setStatus({ type, text });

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

  const navItems = [
    { icon: <Plus className="w-4 h-4" />, label: 'New Item' },
    { icon: <Users className="w-4 h-4" />, label: 'People' },
    { icon: <ListTree className="w-4 h-4" />, label: 'Build History' },
    { icon: <Settings className="w-4 h-4" />, label: 'Manage Jenkins' },
    { icon: <Server className="w-4 h-4" />, label: 'Nodes' },
  ];

  // ── Main content per step ──────────────────────────────────────────────
  const renderMain = () => {
    // Step 1 — Getting started / start Jenkins
    if (currentStepIndex === 0) {
      return (
        <div className="max-w-xl">
          <h2 className="text-lg font-semibold text-zinc-800 mb-1">Getting Started</h2>
          <p className="text-sm text-zinc-500 mb-5">Jenkins is ready. Start the controller to begin building your first pipeline job.</p>
          {!started ? (
            <button
              onClick={() => {
                setStarted(true);
                verify('start_jenkins', {}, 'Jenkins controller started. Dashboard ready.', 'Could not start Jenkins.');
              }}
              className="px-5 py-2.5 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] text-white text-sm font-semibold shadow-sm"
            >
              Start using Jenkins
            </button>
          ) : (
            <div className="flex items-center gap-2 text-sm text-emerald-700 font-medium">
              <CheckCircle2 className="w-4 h-4" /> Jenkins controller online — job <span className="font-mono">sap-cts-pipeline</span> created.
            </div>
          )}
        </div>
      );
    }

    // Step 2 — Pipeline as Code
    if (currentStepIndex === 1) {
      return (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <FolderGit2 className="w-4 h-4 text-zinc-500" />
            <h2 className="text-base font-semibold text-zinc-800">Pipeline · Configure</h2>
          </div>
          <label className="block text-xs font-semibold text-zinc-500 mb-1">Pipeline script (Jenkinsfile)</label>
          <textarea
            value={jenkinsfile}
            onChange={(e) => setJenkinsfile(e.target.value)}
            spellCheck={false}
            className="w-full h-56 font-mono text-[12px] leading-relaxed text-zinc-800 bg-[#fbfbfb] border border-zinc-300 rounded-[3px] p-3 focus:outline-none focus:border-[#1a9bd7]"
          />
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => {
                const ok = verify('save_pipeline', { script: jenkinsfile }, 'Pipeline saved. Stage View generated.', 'Pipeline needs Build, Test and Deploy stages.');
                if (ok) setPipelineSaved(true);
              }}
              className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] text-white text-xs font-semibold"
            >
              Save
            </button>
            <button
              onClick={() => runBuild('blue')}
              disabled={!pipelineSaved}
              className="px-4 py-2 rounded-[3px] border border-zinc-300 text-zinc-700 text-xs font-semibold hover:bg-zinc-50 disabled:opacity-40 flex items-center gap-1.5"
            >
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

    // Step 3 — Credentials
    if (currentStepIndex === 2) {
      return (
        <div className="max-w-lg">
          <div className="flex items-center gap-2 mb-3">
            <KeyRound className="w-4 h-4 text-zinc-500" />
            <h2 className="text-base font-semibold text-zinc-800">Credentials · System · Global</h2>
          </div>
          <div className="space-y-3 border border-zinc-200 rounded-[3px] p-4 bg-[#fbfbfb]">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-1">Kind</label>
              <select value={credKind} onChange={(e) => setCredKind(e.target.value)}
                className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm bg-white">
                <option>Secret text</option>
                <option>Username with password</option>
                <option>SSH Username with private key</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-1">ID</label>
              <input value={credId} onChange={(e) => setCredId(e.target.value)} placeholder="e.g. sap-api-key"
                className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm font-mono" />
            </div>
            <button
              onClick={() => {
                const ok = verify('add_credential', { credId, credKind }, `Credential '${credId}' stored (encrypted).`, 'Give the credential an ID before saving.');
                if (ok) setCredAdded(true);
              }}
              className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] text-white text-xs font-semibold"
            >
              Create
            </button>
          </div>
          {credAdded && (
            <div className="mt-3 flex items-center gap-2 text-sm text-emerald-700"><CheckCircle2 className="w-4 h-4" /> Stored in the Jenkins Credentials Store.</div>
          )}
        </div>
      );
    }

    // Step 4 — Agent / Node
    if (currentStepIndex === 3) {
      return (
        <div className="max-w-lg">
          <div className="flex items-center gap-2 mb-3">
            <HardDrive className="w-4 h-4 text-zinc-500" />
            <h2 className="text-base font-semibold text-zinc-800">Manage Nodes and Clouds · New Node</h2>
          </div>
          <div className="space-y-3 border border-zinc-200 rounded-[3px] p-4 bg-[#fbfbfb]">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-1">Node name</label>
              <input value={agentName} onChange={(e) => setAgentName(e.target.value)} placeholder="e.g. build-agent-01"
                className="w-full border border-zinc-300 rounded-[3px] px-2 py-1.5 text-sm font-mono" />
            </div>
            <div className="text-xs text-zinc-500">Type: <span className="font-medium text-zinc-700">Permanent Agent</span> · Launch method: <span className="font-medium text-zinc-700">Launch agents via SSH</span></div>
            <button
              onClick={() => {
                const ok = verify('add_agent', { agentName }, `Agent '${agentName}' connected via SSH.`, 'Name the build agent before creating it.');
                if (ok) setAgentAdded(true);
              }}
              className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] text-white text-xs font-semibold"
            >
              Create Agent
            </button>
          </div>
          {agentAdded && (
            <div className="mt-3 flex items-center gap-2 text-sm text-emerald-700"><CheckCircle2 className="w-4 h-4" /> Agent online — 1 executor idle.</div>
          )}
        </div>
      );
    }

    // Step 5 — Artifact archiving
    if (currentStepIndex === 4) {
      return (
        <div className="max-w-xl">
          <h2 className="text-base font-semibold text-zinc-800 mb-3">Post-build · Archive Artifacts</h2>
          <p className="text-sm text-zinc-500 mb-3">Add a post section so built binaries are preserved with each run.</p>
          <div className="font-mono text-[12px] bg-[#fbfbfb] border border-zinc-300 rounded-[3px] p-3 text-zinc-700 mb-3">
            {archived ? (
              <span>{'post { success { archiveArtifacts artifacts: \'**/*.jar\', fingerprint: true } }'}</span>
            ) : (
              <span className="text-zinc-400">// no post-build actions defined</span>
            )}
          </div>
          <button
            onClick={() => {
              setArchived(true);
              verify('add_archive', {}, 'archiveArtifacts stage added. Binaries fingerprinted.', 'Could not archive artifacts.');
              runBuild('blue');
            }}
            className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] text-white text-xs font-semibold"
          >
            Apply archiveArtifacts
          </button>
        </div>
      );
    }

    // Step 6 — Parallel execution
    return (
      <div className="max-w-2xl">
        <h2 className="text-base font-semibold text-zinc-800 mb-3">Optimize · Parallel Stages</h2>
        <p className="text-sm text-zinc-500 mb-3">Run Lint and Test at the same time to cut cycle time.</p>
        <button
          onClick={() => {
            setParallel(true);
            verify('add_parallel', {}, 'Lint and Test now run in parallel. Feedback time reduced.', 'Could not parallelize stages.');
            runBuild('blue');
          }}
          className="px-4 py-2 rounded-[3px] bg-[#1a9bd7] hover:bg-[#1789c0] text-white text-xs font-semibold mb-4"
        >
          Convert to parallel
        </button>
        <div className="text-[11px] font-semibold text-zinc-500 mb-1">Stage View</div>
        <StageView stages={parallel ? ['Build', 'Analysis', 'Deploy'] : ['Build', 'Test', 'Deploy']} parallel={parallel} />
      </div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-sm">
      {/* Jenkins top header */}
      <div className="h-12 bg-[#333333] flex items-center px-3 gap-3 shrink-0">
        <div className="flex items-center gap-2">
          <JenkinsLogo size={26} />
          <span className="text-white font-semibold tracking-tight">Jenkins</span>
        </div>
        <div className="flex-1 max-w-md ml-2">
          <div className="flex items-center bg-white rounded-[3px] px-2 h-7">
            <Search className="w-3.5 h-3.5 text-zinc-400" />
            <input placeholder="Search (CTRL+K)" className="flex-1 text-xs px-2 outline-none bg-transparent" />
          </div>
        </div>
        <div className="ml-auto flex items-center gap-3 text-zinc-300">
          <Bell className="w-4 h-4" />
          <HelpCircle className="w-4 h-4" />
          <span className="text-xs text-zinc-200">admin</span>
          <LogOut className="w-4 h-4" />
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="h-8 bg-white border-b border-zinc-200 flex items-center px-3 text-xs text-zinc-500 gap-1 shrink-0">
        <span className="hover:underline cursor-default">Dashboard</span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-zinc-700 font-medium">sap-cts-pipeline</span>
      </div>

      <div className="flex-1 flex min-h-0">
        {/* Sidebar */}
        <div className="w-44 bg-[#f8f8f8] border-r border-zinc-200 py-2 shrink-0 hidden md:block">
          {navItems.map((it) => (
            <div key={it.label} className="flex items-center gap-2 px-3 py-1.5 text-[13px] text-zinc-600 hover:bg-zinc-100 cursor-default">
              {it.icon}<span>{it.label}</span>
            </div>
          ))}
          <div className="mt-3 px-3">
            <div className="text-[10px] font-bold uppercase tracking-wide text-zinc-400 mb-1">Build Queue</div>
            <div className="text-[11px] text-zinc-400">No builds in the queue.</div>
          </div>
          <div className="mt-3 px-3">
            <div className="text-[10px] font-bold uppercase tracking-wide text-zinc-400 mb-1">Build Executor Status</div>
            <div className="text-[11px] text-zinc-500 flex items-center gap-1.5"><Circle className="w-2.5 h-2.5 text-emerald-500 fill-emerald-500" /> 1 Idle</div>
            {agentAdded && <div className="text-[11px] text-zinc-500 flex items-center gap-1.5 mt-0.5"><Circle className="w-2.5 h-2.5 text-emerald-500 fill-emerald-500" /> {agentName || 'agent'} Idle</div>}
          </div>
        </div>

        {/* Main + right build history */}
        <div className="flex-1 flex min-h-0">
          <div className="flex-1 overflow-auto p-5">
            {renderMain()}
          </div>
          <div className="w-52 border-l border-zinc-200 bg-white p-3 hidden lg:block overflow-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-zinc-600">Build History</span>
              <WeatherIcon ok={builds[0]?.ball === 'red' ? 'rain' : 'sun'} />
            </div>
            <div className="space-y-1.5">
              {builds.map((b) => (
                <div key={b.n} className="flex items-center gap-2 text-[12px] text-zinc-600 hover:bg-zinc-50 rounded px-1 py-0.5 cursor-default">
                  <BuildBall ball={b.ball} />
                  <span className="font-medium">#{b.n}</span>
                  <span className="text-zinc-400 truncate">{b.label.replace(`#${b.n} · `, '')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className={`h-9 shrink-0 flex items-center px-3 text-xs font-medium border-t ${
        status.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
        : status.type === 'error' ? 'bg-red-50 border-red-200 text-red-700'
        : 'bg-zinc-50 border-zinc-200 text-zinc-500'
      }`}>
        {status.type === 'error' ? <XCircle className="w-3.5 h-3.5 mr-1.5" /> : status.type === 'success' ? <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> : <Circle className="w-2.5 h-2.5 mr-1.5 fill-current" />}
        {status.text}
      </div>
    </div>
  );
}
