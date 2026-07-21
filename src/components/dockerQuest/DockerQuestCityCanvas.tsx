import React, { useId } from 'react';
import { SimulatorState } from '../../utils/dockerSimulator';
import { WorldDistrict, ProductionIncident } from '../../types/dockerQuest';
import { motion } from 'motion/react';
import { Cpu, Server, ShieldAlert, Sparkles, Flame, CheckCircle, Database, Layers, Radio } from 'lucide-react';

interface CityCanvasProps {
  simulatorState: SimulatorState;
  activeDistrict: WorldDistrict;
  activeIncident?: ProductionIncident;
  onDistrictSelect: (districtId: string) => void;
  allDistricts: WorldDistrict[];
}

export const DockerQuestCityCanvas: React.FC<CityCanvasProps> = ({
  simulatorState,
  activeDistrict,
  activeIncident,
  onDistrictSelect,
  allDistricts,
}) => {
  const gradient1 = useId();
  const gradient2 = useId();
  const gradient3 = useId();
  const gridPattern = useId();

  const runningContainers = simulatorState.containers.filter(c => c.status === 'running');
  const stoppedContainers = simulatorState.containers.filter(c => c.status === 'stopped');

  return (
    <div className="relative w-full h-[460px] bg-slate-950 rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl shadow-cyan-950/40 select-none">
      {/* Dynamic Cyberpunk Grid & Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/30 via-slate-950 to-slate-950 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#082f4915_1px,transparent_1px),linear-gradient(to_bottom,#082f4915_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Header Bar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3 bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-xl border border-cyan-500/40 pointer-events-auto">
          <Server className="w-5 h-5 text-cyan-400 animate-pulse" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Cyberpunk Cloud District</div>
            <div className="text-sm font-bold text-white flex items-center gap-2">
              {activeDistrict.name}
            </div>
          </div>
        </div>

        {/* Quick Stats Widget */}
        <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-800 pointer-events-auto">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Pods: {runningContainers.length} Active</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono">
            <Database className="w-3.5 h-3.5" />
            <span>Vols: {simulatorState.volumes.length}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Radio className="w-3.5 h-3.5" />
            <span>Nets: {simulatorState.networks.length}</span>
          </div>
        </div>
      </div>

      {/* Interactive Cyber City SVG Canvas */}
      <svg className="w-full h-full" viewBox="0 0 1000 460" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={gradient1} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id={gradient2} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={gradient3} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
          </linearGradient>
          <pattern id={gridPattern} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(6, 182, 212, 0.1)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Floor Grid */}
        <rect width="1000" height="460" fill={`url(#${gridPattern})`} />

        {/* Floating Cyber Data Highways (Networks) */}
        {simulatorState.networks.map((net, idx) => {
          const yPos = 120 + idx * 70;
          return (
            <g key={net.id || idx}>
              <line x1="50" y1={yPos} x2="950" y2={yPos} stroke="#06b6d4" strokeWidth="2" strokeDasharray="8 6" opacity="0.5">
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="4s" repeatCount="indefinite" />
              </line>
              <text x="60" y={yPos - 8} fill="#22d3ee" fontSize="10" fontFamily="monospace" fontWeight="bold">
                HIGHWAY: [{net.name.toUpperCase()}] ({net.driver})
              </text>
            </g>
          );
        })}

        {/* District Skyscrapers / Towers */}
        {allDistricts.map((d, index) => {
          const x = 70 + index * 90;
          const isCurrent = d.id === activeDistrict.id;
          const isUnlocked = d.isUnlocked;
          const isDone = d.isCompleted;

          return (
            <g key={d.id} className="cursor-pointer" onClick={() => onDistrictSelect(d.id)}>
              {/* Tower Body */}
              <rect
                x={x}
                y={180 - (isCurrent ? 25 : 0)}
                width="64"
                height={210 + (isCurrent ? 25 : 0)}
                rx="8"
                fill={isCurrent ? '#0f172a' : isUnlocked ? '#1e293b' : '#090d16'}
                stroke={isCurrent ? '#06b6d4' : isDone ? '#10b981' : isUnlocked ? '#3b82f6' : '#334155'}
                strokeWidth={isCurrent ? 3 : 1.5}
              />

              {/* Tower Windows / LED Nodes */}
              {Array.from({ length: 5 }).map((_, wIdx) => (
                <rect
                  key={wIdx}
                  x={x + 12 + (wIdx % 2) * 24}
                  y={210 + Math.floor(wIdx / 2) * 35}
                  width="16"
                  height="20"
                  rx="3"
                  fill={isCurrent ? '#22d3ee' : isDone ? '#34d399' : isUnlocked ? '#60a5fa' : '#1e293b'}
                  opacity={isUnlocked ? (0.4 + (wIdx % 3) * 0.3) : 0.2}
                />
              ))}

              {/* Roof Antenna Signal */}
              <line x1={x + 32} y1={180 - (isCurrent ? 25 : 0)} x2={x + 32} y2={140 - (isCurrent ? 25 : 0)} stroke={isCurrent ? '#06b6d4' : '#475569'} strokeWidth="2" />
              <circle cx={x + 32} cy={140 - (isCurrent ? 25 : 0)} r="4" fill={isCurrent ? '#22d3ee' : isUnlocked ? '#3b82f6' : '#475569'}>
                {isCurrent && <animate attributeName="r" values="3;6;3" dur="1.5s" repeatCount="indefinite" />}
              </circle>

              {/* Tower Label */}
              <text x={x + 32} y="415" fill={isCurrent ? '#06b6d4' : isUnlocked ? '#cbd5e1' : '#64748b'} fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                W{d.worldNumber}
              </text>
            </g>
          );
        })}

        {/* Active Containers (Rendered as Glowing Cyber-Pods on the floor) */}
        {runningContainers.map((container, index) => {
          const posX = 120 + (index % 6) * 140;
          const posY = 310 + Math.floor(index / 6) * 60;

          return (
            <g key={container.id}>
              {/* Pod Shadow */}
              <ellipse cx={posX + 45} cy={posY + 45} rx="45" ry="12" fill="#06b6d4" opacity="0.15" />

              {/* Pod Body */}
              <rect x={posX} y={posY} width="90" height="40" rx="8" fill="#0369a1" stroke="#38bdf8" strokeWidth="2" />

              {/* Glowing Core */}
              <rect x={posX + 10} y={posY + 10} width="70" height="20" rx="4" fill="#0c4a6e" />

              {/* Pod Label */}
              <text x={posX + 45} y={posY + 24} fill="#e0f2fe" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                📦 {container.name.length > 10 ? container.name.substring(0, 8) + '..' : container.name}
              </text>

              {/* Status Light */}
              <circle cx={posX + 78} cy={posY + 10} r="4" fill="#4ade80" />
            </g>
          );
        })}

        {/* Stopped Containers (Sparking/Inactive Pods) */}
        {stoppedContainers.map((container, index) => {
          const posX = 120 + (index % 6) * 140;
          const posY = 380;

          return (
            <g key={container.id}>
              <rect x={posX} y={posY} width="90" height="36" rx="8" fill="#1e1b4b" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x={posX + 45} y={posY + 22} fill="#fda4af" fontSize="9" fontFamily="monospace" textAnchor="middle">
                ⚠️ {container.name} [OFF]
              </text>
            </g>
          );
        })}

        {/* Subterranean Vaults (Docker Volumes) */}
        {simulatorState.volumes.map((vol, vIdx) => {
          const vx = 750 - vIdx * 110;
          return (
            <g key={vol.name || vIdx}>
              <rect x={vx} y="410" width="95" height="35" rx="6" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.5" />
              <text x={vx + 47} y="432" fill="#c084fc" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                💾 {vol.name}
              </text>
            </g>
          );
        })}

        {/* Incident Alert Spark/Fire Effect if Active Incident */}
        {activeIncident && !activeIncident.isCompleted && (
          <g>
            <circle cx="500" cy="180" r="40" fill="#ef4444" opacity="0.2">
              <animate attributeName="r" values="30;50;30" dur="1s" repeatCount="indefinite" />
            </circle>
            <text x="500" y="185" fill="#f87171" fontSize="14" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
              🔥 ALERT: INCIDENT #{activeIncident.incidentNumber} IN PROGRESS
            </text>
          </g>
        )}
      </svg>

      {/* Floating Incident Briefing Overlay (Bottom Banner) */}
      {activeIncident && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-3 left-4 right-4 z-20 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-cyan-500/40 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <ShieldAlert className="w-5 h-5 animate-bounce text-amber-400" />
            </div>
            <div>
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wide">
                Current Production Task #{activeIncident.incidentNumber}
              </div>
              <div className="text-sm font-semibold text-white">
                {activeIncident.title} - <span className="text-cyan-300 font-normal">{activeIncident.briefing}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeIncident.objectives.map((obj, i) => (
              <div
                key={obj.id}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${
                  obj.completed
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {obj.completed ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />}
                <span>Obj {i + 1}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};
