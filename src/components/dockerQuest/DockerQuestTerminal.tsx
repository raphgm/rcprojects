import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Play, Trash2, HelpCircle, Copy, Check } from 'lucide-react';
import { executeDockerCommand, SimulatorState } from '../../utils/dockerSimulator';

interface TerminalProps {
  simulatorState: SimulatorState;
  onCommandExecuted: (cmd: string, output: string, type: 'output' | 'error' | 'system', newState: SimulatorState) => void;
  activeTheme?: string;
  solutionHint?: string;
}

export const DockerQuestTerminal: React.FC<TerminalProps> = ({
  simulatorState,
  onCommandExecuted,
  activeTheme = 'matrix-neon',
  solutionHint,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<{ text: string; type: 'input' | 'output' | 'error' | 'system' }[]>([
    { text: '🐳 Docker Quest CLI Engine v2.5 initialized [Cyberpunk Node]', type: 'system' },
    { text: 'Type "docker --version" or "docker ps" to begin system diagnostic.', type: 'system' }
  ]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [commandList, setCommandList] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!inputVal.trim()) return;

      const fullCmd = inputVal.trim();
      const newHistory = [...history, { text: `$ ${fullCmd}`, type: 'input' as const }];

      const res = executeDockerCommand(fullCmd, simulatorState);

      if (res.output === '[[CLEAR]]') {
        setHistory([]);
      } else {
        setHistory([...newHistory, { text: res.output, type: res.type }]);
      }

      setCommandList(prev => [...prev, fullCmd]);
      setHistoryIdx(-1);
      setInputVal('');

      onCommandExecuted(fullCmd, res.output, res.type, res.updatedState);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandList.length === 0) return;
      const nextIdx = historyIdx === -1 ? commandList.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInputVal(commandList[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx === -1) return;
      const nextIdx = historyIdx + 1;
      if (nextIdx >= commandList.length) {
        setHistoryIdx(-1);
        setInputVal('');
      } else {
        setHistoryIdx(nextIdx);
        setInputVal(commandList[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Quick autocomplete suggestions for docker
      const opts = ['docker ps', 'docker run -d --name ', 'docker build -t ', 'docker volume create ', 'docker network create ', 'docker compose up -d'];
      const match = opts.find(o => o.startsWith(inputVal));
      if (match) {
        setInputVal(match);
      }
    }
  };

  const handleCopySolution = () => {
    if (solutionHint) {
      navigator.clipboard.writeText(solutionHint);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full bg-slate-950 rounded-2xl border border-cyan-500/30 shadow-2xl flex flex-col h-[380px] overflow-hidden font-mono">
      {/* Terminal Titlebar */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="ml-2 text-xs font-semibold text-cyan-400 flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
            zsh — docker-quest-shell@cyberpunk-node:~
          </span>
        </div>

        <div className="flex items-center gap-2">
          {solutionHint && (
            <button
              onClick={handleCopySolution}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 border border-slate-700 transition"
              title="Copy solution command hint"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-cyan-400" />}
              <span>{copied ? 'Copied Hint' : 'Copy Solution Hint'}</span>
            </button>
          )}

          <button
            onClick={() => setHistory([])}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition"
            title="Clear terminal"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Terminal History Display */}
      <div
        className="flex-1 p-4 overflow-y-auto space-y-1.5 text-xs font-mono leading-relaxed"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((item, idx) => (
          <div key={idx} className="whitespace-pre-wrap break-words">
            {item.type === 'input' && (
              <div className="text-cyan-400 font-bold flex items-center gap-1.5">
                <span className="text-pink-500">➜</span>
                <span>{item.text}</span>
              </div>
            )}
            {item.type === 'output' && <div className="text-slate-200 pl-4 border-l-2 border-cyan-500/30">{item.text}</div>}
            {item.type === 'error' && <div className="text-rose-400 pl-4 border-l-2 border-rose-500">{item.text}</div>}
            {item.type === 'system' && <div className="text-amber-300/80 italic">{item.text}</div>}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Terminal Interactive Input Line */}
      <div className="bg-slate-900/90 border-t border-slate-800 p-3 flex items-center gap-2">
        <span className="text-pink-500 font-bold">➜</span>
        <span className="text-cyan-400 font-semibold">cyber-node</span>
        <span className="text-slate-500">$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type Docker command (e.g., docker run -d --name web-port nginx)..."
          className="flex-1 bg-transparent text-slate-100 text-xs font-mono focus:outline-none placeholder-slate-600"
          autoFocus
        />
        <button
          onClick={() => {
            if (!inputVal.trim()) return;
            const fullCmd = inputVal.trim();
            const newHistory = [...history, { text: `$ ${fullCmd}`, type: 'input' as const }];
            const res = executeDockerCommand(fullCmd, simulatorState);
            setHistory([...newHistory, { text: res.output, type: res.type }]);
            setInputVal('');
            onCommandExecuted(fullCmd, res.output, res.type, res.updatedState);
          }}
          className="p-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition"
        >
          <Play className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
