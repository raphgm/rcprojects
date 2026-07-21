import React, { useState } from 'react';
import { Bot, Sparkles, ChevronRight, HelpCircle, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductionIncident } from '../../types/dockerQuest';

interface AiMentorProps {
  activeIncident?: ProductionIncident;
  onUseHint: () => void;
}

export const DockerQuestAiMentor: React.FC<AiMentorProps> = ({ activeIncident, onUseHint }) => {
  const [hintLevel, setHintLevel] = useState<number>(0);
  const [isOpen, setIsOpen] = useState<boolean>(true);

  if (!activeIncident) return null;

  const currentHint = activeIncident.hintTree[hintLevel] || activeIncident.hintTree[activeIncident.hintTree.length - 1];

  const handleNextHint = () => {
    if (hintLevel < activeIncident.hintTree.length - 1) {
      setHintLevel(prev => prev + 1);
    }
    onUseHint();
  };

  return (
    <div className="w-full bg-slate-900/90 rounded-2xl border border-cyan-500/30 p-4 shadow-xl font-sans">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-900" />
          </div>
          <div>
            <div className="text-xs font-mono text-cyan-400 uppercase font-bold">Zia — Senior DevOps AI Mentor</div>
            <div className="text-xs text-slate-400">Guiding your cloud container journey</div>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold underline"
        >
          {isOpen ? 'Collapse Assistant' : 'Expand Assistant'}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            {/* Visual Metaphor Explanation */}
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-200 flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-300">Visual Metaphor: </span>
                {activeIncident.visualMetaphor}
              </div>
            </div>

            {/* Socratic Hint Box */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono">
              <div className="text-cyan-400 font-bold mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Mentor Guidance (Hint #{hintLevel + 1} of {activeIncident.hintTree.length}):</span>
              </div>
              <p className="text-slate-200">{currentHint}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-1">
              <button
                onClick={handleNextHint}
                disabled={hintLevel >= activeIncident.hintTree.length - 1}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  hintLevel < activeIncident.hintTree.length - 1
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30'
                    : 'bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed'
                }`}
              >
                <span>Request Deeper Hint</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <div className="text-[11px] font-mono text-slate-400">
                Solution Format: <code className="text-cyan-300 font-bold">{activeIncident.solutionCommandHelp}</code>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
