import React, { useState, useEffect } from 'react';
import { Play, X, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ResumeLabWidgetProps {
  completedLabs: string[];
  onStartLab: (projectId: string, projectTitle: string) => void;
}

export function ResumeLabWidget({ completedLabs, onStartLab }: ResumeLabWidgetProps) {
  const [lastLab, setLastLab] = useState<{ id: string; title: string; step: number } | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const checkLastLab = () => {
      const lastLabId = localStorage.getItem('last_lab_id');
      const lastLabTitle = localStorage.getItem('last_lab_title');
      if (lastLabId && lastLabTitle && !completedLabs.includes(lastLabId)) {
        const savedStep = localStorage.getItem(`lab_progress_${lastLabId}`);
        const stepIndex = savedStep ? parseInt(savedStep, 10) : 0;
        setLastLab({
          id: lastLabId,
          title: lastLabTitle,
          step: stepIndex
        });
      } else {
        setLastLab(null);
      }
    };

    checkLastLab();

    // Check periodically or listen to storage events
    const interval = setInterval(checkLastLab, 2000);
    return () => clearInterval(interval);
  }, [completedLabs]);

  if (!lastLab || !isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 max-w-sm w-full bg-slate-950/90 hover:bg-slate-950 backdrop-blur-md border border-slate-800 hover:border-blue-500/50 rounded-2xl p-4 shadow-[0_10px_30px_rgba(0,0,0,0.6)] transition-all duration-300 group overflow-hidden"
      >
        {/* Subtle top glow line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500" />
        
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <span className="text-[10px] text-blue-400 font-extrabold uppercase tracking-widest block mb-1">
              PAUSED LAB SESSION
            </span>
            <h4 className="text-white font-extrabold text-sm leading-snug group-hover:text-blue-200 transition-colors">
              {lastLab.title}
            </h4>
            <p className="text-[11px] text-slate-400 mt-1 font-medium">
              You left off on <span className="text-white font-semibold">Step {lastLab.step + 1}</span>. Click below to continue.
            </p>
          </div>
          
          <button 
            onClick={() => setIsVisible(false)}
            className="text-slate-500 hover:text-white p-1 rounded-full hover:bg-slate-900 transition-colors shrink-0 cursor-pointer"
            title="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 mt-4">
          <button
            onClick={() => {
              localStorage.removeItem(`lab_progress_${lastLab.id}`);
              onStartLab(lastLab.id, lastLab.title);
            }}
            className="text-[10px] text-slate-500 hover:text-white font-bold transition-colors flex items-center gap-1 cursor-pointer"
            title="Restart Lab"
          >
            <RefreshCw className="w-3 h-3" /> Restart
          </button>
          
          <button
            onClick={() => onStartLab(lastLab.id, lastLab.title)}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl text-xs font-extrabold transition-all active:scale-[0.98] shadow-md shadow-blue-500/20 flex items-center gap-1.5 cursor-pointer"
          >
            Continue Lab <Play className="w-3.5 h-3.5 fill-white text-white" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
