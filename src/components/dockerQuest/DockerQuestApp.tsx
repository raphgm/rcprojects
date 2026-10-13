import React, { useState, useEffect } from 'react';
import { INITIAL_WORLDS, INITIAL_PLAYER_STATS, COSMETICS_CATALOG } from '../../data/dockerQuestData';
import { INITIAL_SIMULATOR_STATE, SimulatorState } from '../../utils/dockerSimulator';
import { WorldDistrict, ProductionIncident, PlayerStats, BossBattle, CosmeticItem } from '../../types/dockerQuest';
import { DockerQuestHud } from './DockerQuestHud';
import { DockerQuestCityCanvas } from './DockerQuestCityCanvas';
import { DockerQuestTerminal } from './DockerQuestTerminal';
import { DockerQuestAiMentor } from './DockerQuestAiMentor';
import { DockerQuestBossBattleModal } from './DockerQuestBossBattleModal';
import { DockerQuestSandbox } from './DockerQuestSandbox';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Award, Sparkles, X, Flame } from 'lucide-react';

interface DockerQuestAppProps {
  onClose?: () => void;
}

export const DockerQuestApp: React.FC<DockerQuestAppProps> = ({ onClose }) => {
  const [districts, setDistricts] = useState<WorldDistrict[]>(INITIAL_WORLDS);
  const [activeDistrictId, setActiveDistrictId] = useState<string>('world-1');
  const [activeIncidentId, setActiveIncidentId] = useState<string>('inc-101');
  const [playerStats, setPlayerStats] = useState<PlayerStats>(INITIAL_PLAYER_STATS);
  const [simulatorState, setSimulatorState] = useState<SimulatorState>(INITIAL_SIMULATOR_STATE);

  const [activeBoss, setActiveBoss] = useState<BossBattle | null>(null);
  const [isSandboxOpen, setIsSandboxOpen] = useState<boolean>(false);
  const [isCosmeticsOpen, setIsCosmeticsOpen] = useState<boolean>(false);
  const [cosmetics, setCosmetics] = useState<CosmeticItem[]>(COSMETICS_CATALOG);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const [victoryBanner, setVictoryBanner] = useState<string | null>(null);

  const activeDistrict = districts.find(d => d.id === activeDistrictId) || districts[0];
  const activeIncident = activeDistrict.incidents.find(i => i.id === activeIncidentId) || activeDistrict.incidents[0];

  // Play Web Audio sound effects
  const playSound = (type: 'cmd' | 'success' | 'error' | 'boss') => {
    if (isMuted) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'cmd') {
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'success') {
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'error') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      }
    } catch (e) {
      // Audio fallback silent
    }
  };

  // Evaluate objectives after command execution
  const handleCommandExecuted = (cmd: string, output: string, type: 'output' | 'error' | 'system', newState: SimulatorState) => {
    setSimulatorState(newState);

    if (type === 'error') {
      playSound('error');
      return;
    }

    playSound('cmd');
    const normCmd = cmd.trim().toLowerCase();

    // Check objectives for active incident
    if (activeIncident && !activeIncident.isCompleted) {
      let objectiveMet = false;

      const updatedDistricts = districts.map(d => {
        if (d.id !== activeDistrict.id) return d;

        const updatedIncidents = d.incidents.map(inc => {
          if (inc.id !== activeIncident.id) return inc;

          const updatedObjs = inc.objectives.map(obj => {
            const descLower = obj.description.toLowerCase();

            // Match commands to objectives
            let matched = false;
            if (descLower.includes('docker --version') && normCmd.includes('docker --version')) matched = true;
            if (descLower.includes('docker ps') && normCmd.includes('docker ps')) matched = true;
            if (descLower.includes('docker run hello-world') && normCmd.includes('run hello-world')) matched = true;
            if (descLower.includes('docker run -d --name web-port nginx') && normCmd.includes('web-port')) matched = true;
            if (descLower.includes('docker stop web-port') && normCmd.includes('stop web-port')) matched = true;
            if (descLower.includes('docker start web-port') && normCmd.includes('start web-port')) matched = true;
            if (descLower.includes('docker exec') && normCmd.includes('exec')) matched = true;
            if (descLower.includes('redis:alpine') && normCmd.includes('redis')) matched = true;
            if (descLower.includes('cache-1') && normCmd.includes('cache-1')) matched = true;
            if (descLower.includes('cache-2') && normCmd.includes('cache-2')) matched = true;
            if (descLower.includes('docker build') && normCmd.includes('build')) matched = true;
            if (descLower.includes('volume create') && normCmd.includes('volume create')) matched = true;
            if (descLower.includes('network create') && normCmd.includes('network create')) matched = true;
            if (descLower.includes('docker compose up') && normCmd.includes('compose up')) matched = true;
            if (descLower.includes('docker compose ps') && normCmd.includes('compose ps')) matched = true;
            if (descLower.includes('docker logs') && normCmd.includes('logs')) matched = true;

            if (matched && !obj.completed) {
              objectiveMet = true;
              return { ...obj, completed: true };
            }
            return obj;
          });

          const allDone = updatedObjs.every(o => o.completed);
          return {
            ...inc,
            objectives: updatedObjs,
            isCompleted: allDone
          };
        });

        const allIncidentsDone = updatedIncidents.every(i => i.isCompleted);
        return {
          ...d,
          incidents: updatedIncidents,
          isCompleted: allIncidentsDone
        };
      });

      setDistricts(updatedDistricts);

      if (objectiveMet) {
        playSound('success');

        // Check if incident fully completed
        const newlyCheckInc = updatedDistricts.find(d => d.id === activeDistrict.id)?.incidents.find(i => i.id === activeIncident.id);
        if (newlyCheckInc?.isCompleted) {
          // Award XP & Credits
          setPlayerStats(prev => {
            const newXp = prev.xp + newlyCheckInc.rewardXp;
            const newCredits = prev.cloudCredits + newlyCheckInc.rewardCredits;
            let rank = prev.rank;

            if (newXp >= 1500) rank = 'Legendary Container Master';
            else if (newXp >= 1200) rank = 'Principal Engineer';
            else if (newXp >= 900) rank = 'Cloud Architect';
            else if (newXp >= 700) rank = 'Platform Engineer';
            else if (newXp >= 500) rank = 'Senior Engineer';
            else if (newXp >= 350) rank = 'DevOps Engineer';
            else if (newXp >= 200) rank = 'Junior Engineer';

            return {
              ...prev,
              xp: newXp,
              cloudCredits: newCredits,
              rank,
              incidentsCompleted: prev.incidentsCompleted + 1
            };
          });

          setVictoryBanner(`🎉 INCIDENT #${newlyCheckInc.incidentNumber} RESOLVED! +${newlyCheckInc.rewardXp} XP & +${newlyCheckInc.rewardCredits} Credits Earned!`);
          setTimeout(() => setVictoryBanner(null), 4000);

          // Unlock next incident or district
          const currentDistrictIdx = districts.findIndex(d => d.id === activeDistrict.id);
          const nextDistrict = districts[currentDistrictIdx + 1];

          if (nextDistrict) {
            setDistricts(prev => prev.map((d, idx) => idx === currentDistrictIdx + 1 ? { ...d, isUnlocked: true } : d));
          }

          // Trigger boss battle if present
          if (newlyCheckInc.bossBattle) {
            setActiveBoss(newlyCheckInc.bossBattle);
          }
        }
      }
    }
  };

  const handleBossVictory = () => {
    if (!activeBoss) return;
    playSound('success');
    setPlayerStats(prev => ({
      ...prev,
      xp: prev.xp + activeBoss.rewardXp,
      cloudCredits: prev.cloudCredits + activeBoss.rewardCredits,
      bossesDefeated: prev.bossesDefeated + 1
    }));

    if (activeBoss.rewardCosmeticId) {
      setCosmetics(prev => prev.map(c => c.id === activeBoss.rewardCosmeticId ? { ...c, unlocked: true } : c));
    }

    setVictoryBanner(`⚔️ BOSS ${activeBoss.name} DEFEATED! +${activeBoss.rewardXp} XP & Cosmetic Unlocked!`);
    setActiveBoss(null);
    setTimeout(() => setVictoryBanner(null), 4000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none">
      {/* Top HUD */}
      <DockerQuestHud
        playerStats={playerStats}
        districts={districts}
        activeDistrict={activeDistrict}
        onSelectDistrict={(dId) => {
          setActiveDistrictId(dId);
          const d = districts.find(x => x.id === dId);
          if (d && d.incidents.length > 0) {
            setActiveIncidentId(d.incidents[0].id);
          }
        }}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted(!isMuted)}
        onOpenSandbox={() => setIsSandboxOpen(true)}
        onOpenCosmetics={() => setIsCosmeticsOpen(true)}
        onClose={onClose}
      />

      {/* Main Game Screen */}
      <div className="flex-1 p-6 max-w-7xl mx-auto w-full space-y-6">
        {/* Victory Notification Alert */}
        <AnimatePresence>
          {victoryBanner && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="p-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 text-slate-950 font-black text-sm text-center shadow-xl flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 animate-spin" />
              <span>{victoryBanner}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {isSandboxOpen ? (
          <DockerQuestSandbox
            simulatorState={simulatorState}
            onUpdateState={(st) => setSimulatorState(st)}
            onBackToStory={() => setIsSandboxOpen(false)}
          />
        ) : (
          <>
            {/* Cyberpunk Animated Visual City Canvas */}
            <DockerQuestCityCanvas
              simulatorState={simulatorState}
              activeDistrict={activeDistrict}
              activeIncident={activeIncident}
              onDistrictSelect={(dId) => {
                const targetD = districts.find(d => d.id === dId);
                if (targetD && targetD.isUnlocked) {
                  setActiveDistrictId(dId);
                  setActiveIncidentId(targetD.incidents[0].id);
                }
              }}
              allDistricts={districts}
            />

            {/* Middle Grid: Terminal CLI + Senior DevOps AI Mentor */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Terminal CLI Engine (2 Columns) */}
              <div className="lg:col-span-2">
                <DockerQuestTerminal
                  simulatorState={simulatorState}
                  onCommandExecuted={handleCommandExecuted}
                  solutionHint={activeIncident?.solutionCommandHelp}
                />
              </div>

              {/* AI Mentor Assistant (1 Column) */}
              <div className="lg:col-span-1">
                <DockerQuestAiMentor
                  activeIncident={activeIncident}
                  onUseHint={() => playSound('cmd')}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Boss Battle Modal */}
      {activeBoss && (
        <DockerQuestBossBattleModal
          boss={activeBoss}
          onClose={() => setActiveBoss(null)}
          onVictory={handleBossVictory}
        />
      )}

      {/* Cosmetics Modal */}
      {isCosmeticsOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-purple-500/40 rounded-3xl p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🐳</span>
                <div>
                  <div className="text-xs font-mono text-purple-400 font-bold uppercase">Cosmetic Vault</div>
                  <div className="text-xl font-bold text-white">Docker Whale Companions & Terminal Themes</div>
                </div>
              </div>
              <button onClick={() => setIsCosmeticsOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cosmetics.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border flex items-start justify-between ${
                    item.equipped
                      ? 'bg-purple-500/20 border-purple-400'
                      : item.unlocked
                      ? 'bg-slate-800 border-slate-700'
                      : 'bg-slate-950 border-slate-900 opacity-60'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="text-2xl">{item.icon}</div>
                    <div className="text-sm font-bold text-white">{item.name}</div>
                    <div className="text-xs text-slate-400">{item.description}</div>
                  </div>

                  <button
                    disabled={!item.unlocked && playerStats.cloudCredits < item.costCredits}
                    onClick={() => {
                      if (item.unlocked) {
                        setCosmetics(prev => prev.map(c => ({ ...c, equipped: c.id === item.id })));
                        setPlayerStats(prev => ({ ...prev, activeWhaleSkin: item.name }));
                      } else if (playerStats.cloudCredits >= item.costCredits) {
                        setPlayerStats(prev => ({ ...prev, cloudCredits: prev.cloudCredits - item.costCredits }));
                        setCosmetics(prev => prev.map(c => c.id === item.id ? { ...c, unlocked: true, equipped: true } : { ...c, equipped: false }));
                      }
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                      item.equipped
                        ? 'bg-emerald-500 text-slate-950 font-black'
                        : item.unlocked
                        ? 'bg-purple-500 hover:bg-purple-400 text-slate-950'
                        : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    }`}
                  >
                    {item.equipped ? 'Equipped' : item.unlocked ? 'Equip' : `${item.costCredits} Credits`}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
