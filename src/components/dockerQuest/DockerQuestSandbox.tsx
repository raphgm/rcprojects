import React, { useState } from 'react';
import { SimulatorState, executeDockerCommand } from '../../utils/dockerSimulator';
import { DockerQuestTerminal } from './DockerQuestTerminal';
import { Box, Play, Layers, RefreshCw, Terminal, CheckCircle2 } from 'lucide-react';

interface SandboxProps {
  simulatorState: SimulatorState;
  onUpdateState: (newState: SimulatorState) => void;
  onBackToStory: () => void;
}

export const DockerQuestSandbox: React.FC<SandboxProps> = ({
  simulatorState,
  onUpdateState,
  onBackToStory,
}) => {
  const [activeTab, setActiveTab] = useState<'cli' | 'dockerfile' | 'compose'>('cli');

  const [dockerfileContent, setDockerfileContent] = useState<string>(
    `FROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install --production\nCOPY . .\nEXPOSE 3000\nCMD ["node", "server.js"]`
  );

  const [composeContent, setComposeContent] = useState<string>(
    `version: '3.8'\nservices:\n  web:\n    image: nginx:alpine\n    ports:\n      - "80:80"\n  db:\n    image: postgres:15\n    volumes:\n      - db-data:/var/lib/postgresql/data\nvolumes:\n  db-data:`
  );

  const [buildLogs, setBuildLogs] = useState<string>('');

  const handleBuildDockerfile = () => {
    const res = executeDockerCommand('docker build -t sandbox-app:latest .', simulatorState);
    setBuildLogs(res.output);
    onUpdateState(res.updatedState);
  };

  const handleRunCompose = () => {
    const res = executeDockerCommand('docker compose up -d', simulatorState);
    setBuildLogs(res.output);
    onUpdateState(res.updatedState);
  };

  return (
    <div className="w-full bg-slate-900 rounded-3xl border border-cyan-500/30 p-6 shadow-2xl space-y-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 text-2xl">
            📦
          </div>
          <div>
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
              FREEFORM SANDBOX WORKSPACE
            </div>
            <div className="text-xl font-extrabold text-white">Docker Open Architecture Playground</div>
          </div>
        </div>

        <button
          onClick={onBackToStory}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition border border-slate-700"
        >
          ← Return to Campaign Story
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('cli')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition border ${
            activeTab === 'cli'
              ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/30'
              : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>Interactive CLI Shell</span>
        </button>

        <button
          onClick={() => setActiveTab('dockerfile')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition border ${
            activeTab === 'dockerfile'
              ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/30'
              : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
          }`}
        >
          <Box className="w-4 h-4" />
          <span>Dockerfile Architect</span>
        </button>

        <button
          onClick={() => setActiveTab('compose')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition border ${
            activeTab === 'compose'
              ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/30'
              : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Docker Compose YAML Studio</span>
        </button>
      </div>

      {/* Active Tab View */}
      {activeTab === 'cli' && (
        <DockerQuestTerminal
          simulatorState={simulatorState}
          onCommandExecuted={(_, __, ___, newState) => onUpdateState(newState)}
        />
      )}

      {activeTab === 'dockerfile' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="text-xs font-mono text-cyan-400 font-bold">Dockerfile Editor:</div>
            <textarea
              value={dockerfileContent}
              onChange={(e) => setDockerfileContent(e.target.value)}
              className="w-full h-[260px] bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500/50"
            />
            <button
              onClick={handleBuildDockerfile}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs transition"
            >
              <Play className="w-4 h-4" />
              <span>Execute "docker build -t sandbox-app:latest ."</span>
            </button>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono text-slate-400 font-bold">Assembly Build Output:</div>
            <div className="w-full h-[260px] bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-400 overflow-y-auto whitespace-pre-wrap">
              {buildLogs || '// Click Execute to trigger image layer assembly...'}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'compose' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="text-xs font-mono text-pink-400 font-bold">docker-compose.yml Manifest:</div>
            <textarea
              value={composeContent}
              onChange={(e) => setComposeContent(e.target.value)}
              className="w-full h-[260px] bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-pink-300 focus:outline-none focus:border-pink-500/50"
            />
            <button
              onClick={handleRunCompose}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-500 hover:bg-pink-400 text-slate-950 font-extrabold text-xs transition"
            >
              <Play className="w-4 h-4" />
              <span>Execute "docker compose up -d"</span>
            </button>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono text-slate-400 font-bold">Stack Orchestration Logs:</div>
            <div className="w-full h-[260px] bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-cyan-300 overflow-y-auto whitespace-pre-wrap">
              {buildLogs || '// Click Execute to orchestrate multi-service city stack...'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
