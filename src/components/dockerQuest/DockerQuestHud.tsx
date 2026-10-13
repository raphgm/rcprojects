import React from 'react';
import { PlayerStats, WorldDistrict } from '../../types/dockerQuest';
import { Trophy, Zap, Coins, Volume2, VolumeX, Shield, Play, LayoutGrid, Award, Box, X } from 'lucide-react';
import { motion } from 'motion/react';

interface HudProps {
  playerStats: PlayerStats;
  districts: WorldDistrict[];
  activeDistrict: WorldDistrict;
  onSelectDistrict: (dId: string) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenSandbox: () => void;
  onOpenCosmetics: () => void;
  onClose?: () => void;
}

export const DockerQuestHud: React.FC<HudProps> = ({
  playerStats,
  districts,
  activeDistrict,
  onSelectDistrict,
  isMuted,
  onToggleMute,
  onOpenSandbox,
  onOpenCosmetics,
  onClose,
}) => {
  const xpPercent = Math.min(100, Math.round((playerStats.xp / playerStats.nextRankXp) * 100));

  return (
    <div className="w-full bg-slate-900/90 backdrop-blur-lg border-b border-cyan-500/30 px-6 py-3 shadow-xl flex flex-wrap items-center justify-between gap-4">
      {/* Brand & Rank Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xl shadow-lg shadow-cyan-500/30">
            🐳
          </div>
          <div>
            <div className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">Docker Quest</div>
            <div className="text-sm font-extrabold text-white flex items-center gap-1.5">
              <span>{playerStats.rank}</span>
              <span className="text-xs font-normal px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Rank #{districts.findIndex(d => d.id === activeDistrict.id) + 1}
              </span>
            </div>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="hidden sm:flex flex-col gap-1 w-44">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> XP
            </span>
            <span className="text-cyan-300 font-bold">{playerStats.xp} / {playerStats.nextRankXp}</span>
          </div>
          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${xpPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      {/* District Navigator Pills */}
      <div className="flex items-center gap-1 overflow-x-auto py-1 max-w-xl no-scrollbar">
        {districts.map((d) => {
          const isActive = d.id === activeDistrict.id;
          return (
            <button
              key={d.id}
              onClick={() => onSelectDistrict(d.id)}
              disabled={!d.isUnlocked}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 border ${
                isActive
                  ? 'bg-cyan-500 text-slate-950 font-bold border-cyan-300 shadow-md shadow-cyan-500/30'
                  : d.isCompleted
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/20'
                  : d.isUnlocked
                  ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  : 'bg-slate-900/50 text-slate-600 border-slate-800 cursor-not-allowed'
              }`}
            >
              <span>W{d.worldNumber}</span>
              {d.isCompleted && <span className="text-emerald-400">✓</span>}
            </button>
          );
        })}
      </div>

      {/* Controls & Currency */}
      <div className="flex items-center gap-3">
        {/* Cloud Credits */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
          <Coins className="w-4 h-4 text-amber-400" />
          <span>{playerStats.cloudCredits} Credits</span>
        </div>

        {/* Cosmetics Button */}
        <button
          onClick={onOpenCosmetics}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 hover:bg-purple-500/30 transition text-xs font-semibold"
          title="Open Docker Whale Cosmetics Vault"
        >
          <span>{playerStats.activeWhaleSkin.includes('Whale') ? '🐳' : '🎨'} Vault</span>
        </button>

        {/* Sandbox Mode Button */}
        <button
          onClick={onOpenSandbox}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold transition shadow-lg shadow-cyan-500/20 text-xs"
        >
          <Box className="w-4 h-4" />
          <span>Sandbox Mode</span>
        </button>

        {/* Mute SFX Toggle */}
        <button
          onClick={onToggleMute}
          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition border border-slate-700"
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
        </button>

        {/* Exit Lab Button */}
        {onClose && (
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 transition text-xs font-bold"
            title="Exit Docker Quest and return to Labs"
          >
            <X className="w-4 h-4 text-rose-400" />
            <span>Exit Lab</span>
          </button>
        )}
      </div>
    </div>
  );
};
