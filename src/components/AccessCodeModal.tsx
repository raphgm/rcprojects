import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, X, ArrowRight, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

interface AccessCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AccessCodeModal: React.FC<AccessCodeModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Master codes that always work without Firebase
  const MASTER_CODES = new Set(['SKILLSCH', 'DOCKERK8S', 'KUBERNETES', 'ESPLABS99', 'REALCLOUD99']);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const formattedCode = code.trim().toUpperCase();
    if (!formattedCode) return;

    // Instant validation for master codes — no network, no Firebase, no try/catch
    if (MASTER_CODES.has(formattedCode)) {
      localStorage.setItem('lab_access_code', 'validated');
      setCode('');
      onSuccess();
      return;
    }

    setIsLoading(true);

    try {
      // Firebase Database Validation for custom/dynamic codes
      const codeRef = doc(db, 'access_codes', formattedCode);
      const codeSnap = await getDoc(codeRef);

      if (codeSnap.exists()) {
        const data = codeSnap.data();
        if (data.isActive !== false) {
          localStorage.setItem('lab_access_code', 'validated');
          setCode('');
          onSuccess();
        } else {
          setError('This access code has been deactivated.');
        }
      } else {
        setError('Invalid access code. Please try again or get one below.');
      }
    } catch (err) {
      console.error("Error validating code:", err);
      setError('Unable to validate code. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 rounded-full transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="bg-brand-blue/5 border-b border-brand-blue/10 p-6 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-brand-blue/20 mb-4 text-brand-blue">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 mb-2">Access Code Required</h3>
            <p className="text-zinc-500 text-sm">
              Please enter your access code to launch this hands-on lab environment.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="mb-6">
              <label htmlFor="access-code" className="block text-xs font-bold text-zinc-700 uppercase tracking-widest mb-2">
                Your Code
              </label>
              <input
                id="access-code"
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. SKILLSCH"
                className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue/50 transition-all text-center font-mono text-lg uppercase tracking-widest"
                autoComplete="off"
                autoFocus
              />
              {error && (
                <div className="mt-3 flex items-center gap-2 text-red-500 text-xs font-medium bg-red-50 p-2 rounded-lg border border-red-100">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={!code.trim() || isLoading}
              className="w-full py-3.5 bg-brand-blue text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-brand-blue/20"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify Code'
              )}
            </button>
          </form>

          <div className="bg-zinc-50 p-5 border-t border-zinc-100 text-center">
            <p className="text-zinc-500 text-sm mb-2">Don't have an access code yet?</p>
            <p className="text-xs text-zinc-600 mb-3 font-medium">
              Users should request a voucher from{' '}
              <a 
                href="mailto:support@realcloudprojects.io?subject=Voucher%20Request&body=Hi%2C%20I%20would%20like%20to%20request%20an%20access%20voucher%20for%20RealCloudProjects%20labs."
                className="font-bold text-brand-blue hover:underline"
              >
                support@realcloudprojects.io
              </a>
            </p>
            <a
              href="mailto:support@realcloudprojects.io?subject=Voucher%20Request&body=Hi%2C%20I%20would%20like%20to%20request%20an%20access%20voucher%20for%20RealCloudProjects%20labs."
              className="inline-flex items-center justify-center gap-2 text-brand-blue font-bold text-sm hover:text-blue-700 transition-colors"
            >
              Send an email to request your voucher <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
