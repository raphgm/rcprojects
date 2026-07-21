import React from 'react';
import { BossBattle } from '../../types/dockerQuest';
import { motion } from 'motion/react';
import { ShieldAlert, Zap, Award, Flame, XCircle } from 'lucide-react';

interface BossModalProps {
  boss: BossBattle;
  onClose: () => void;
  onVictory: () => void;
}

export const DockerQuestBossBattleModal: React.FC<BossModalProps> = ({ boss, onClose, onVictory }) => {
  const hpPercent = Math.max(0, Math.round((boss.currentHp / boss.maxHp) * 100));

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-xl bg-slate-900 rounded-3xl border-2 border-rose-500/50 shadow-2xl p-6 relative overflow-hidden font-sans"
      >
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-rose-950/40 via-transparent to-slate-950 pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-rose-500/30 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/40 text-2xl">
              {boss.avatar}
            </div>
            <div>
              <div className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider">
                PRODUCTION BOSS BATTLE
              </div>
              <div className="text-xl font-extrabold text-white">{boss.title}</div>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition">
            <XCircle className="w-5 h-5" />
          </button>
        </div>

        {/* Boss HP Bar */}
        <div className="relative z-10 space-y-2 mb-6">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-rose-400 font-bold flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-rose-500 animate-pulse" /> BOSS VITALITY
            </span>
            <span className="text-white font-extrabold">{boss.currentHp} / {boss.maxHp} HP</span>
          </div>

          <div className="w-full h-4 bg-slate-950 rounded-full overflow-hidden border border-rose-500/40">
            <motion.div
              className="h-full bg-gradient-to-r from-rose-600 to-amber-500 rounded-full"
              initial={{ width: '100%' }}
              animate={{ width: `${hpPercent}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Boss Information */}
        <div className="relative z-10 space-y-4 mb-6">
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
            <div className="text-slate-300 font-medium">{boss.description}</div>
            <div className="text-rose-300 font-mono">
              <span className="font-bold text-rose-400">Attack Pattern: </span>
              {boss.attackPattern}
            </div>
            <div className="text-amber-300 font-mono">
              <span className="font-bold text-amber-400">Weakness Hint: </span>
              {boss.weaknessHint}
            </div>
          </div>

          {/* Rewards */}
          <div className="flex items-center justify-around p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>+{boss.rewardXp} XP</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-400" />
              <span>+{boss.rewardCredits} Cloud Credits</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="relative z-10 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
          >
            Retreat & Inspect CLI
          </button>
          <button
            onClick={onVictory}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-slate-950 text-xs font-extrabold transition shadow-lg shadow-rose-500/30"
          >
            Execute Boss Counter-Attack
          </button>
        </div>
      </motion.div>
    </div>
  );
};
