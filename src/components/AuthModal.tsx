import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Chrome, Github, Shield } from 'lucide-react';
import { signInWithGoogle } from '../firebase';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'login' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, mode }) => {
  const { loginWithEmailAndPassword, signUpWithEmailAndPassword } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [modalMode, setModalMode] = useState<'login' | 'signup'>(mode);

  // Sync prop changes
  useEffect(() => {
    if (isOpen) {
      setModalMode(mode);
      setEmail('');
      setPassword('');
      setError(null);
    }
  }, [isOpen, mode]);

  const handleGoogleSignIn = async () => {
    setError(null);
    try {
      await signInWithGoogle();
      onClose();
    } catch (err: any) {
      console.error("Failed to sign in with Google", err);
      setError("Google authentication failed.");
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (modalMode === 'login') {
        await loginWithEmailAndPassword(email, password);
      } else {
        await signUpWithEmailAndPassword(email, password);
      }
      onClose();
    } catch (err: any) {
      console.error("Authentication error:", err);
      let msg = err.message || "Authentication failed. Please check your credentials.";
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        msg = "Invalid email or password.";
      } else if (err.code === 'auth/email-already-in-use') {
        msg = "This email is already registered.";
      } else if (err.code === 'auth/weak-password') {
        msg = "Password should be at least 6 characters.";
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl relative border border-zinc-150"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-zinc-100 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-zinc-400" />
            </button>

            <div className="p-8 pt-10 text-center font-sans">
              <div className="bg-zinc-900 w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-5 shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
                <span className="text-white font-black text-xl">R</span>
              </div>
              <h2 className="text-2xl font-black text-zinc-900 tracking-tight mb-1.5">
                {modalMode === 'login' ? 'Welcome Back' : 'Get Started'}
              </h2>
              <p className="text-zinc-500 text-xs mb-6">
                {modalMode === 'login' 
                  ? 'Sign in to access your cloud operational environments.' 
                  : 'Join modern cloud engineers mastering interactive sandboxes.'}
              </p>

              {/* Email/Password Form */}
              <form onSubmit={handleEmailAuth} className="space-y-4 text-left">
                {error && (
                  <div className="bg-amber-50 border border-amber-200 text-amber-900 px-4 py-2.5 rounded-2xl text-xs font-semibold leading-normal">
                    ⚠️ {error}
                  </div>
                )}
                <div>
                  <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5 ml-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-2xl bg-zinc-50 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:bg-white transition-all text-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5 ml-1">Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-2xl bg-zinc-50 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:bg-white transition-all text-zinc-900"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-zinc-950 hover:bg-zinc-800 text-white rounded-2xl text-xs font-black uppercase tracking-wider shadow-lg shadow-zinc-900/10 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 hover:scale-[1.01]"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    modalMode === 'login' ? 'Sign In' : 'Create Account'
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-[1px] bg-zinc-150" />
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-450">or continue with</span>
                <div className="flex-1 h-[1px] bg-zinc-150" />
              </div>

              {/* SSO Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button 
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-zinc-200 rounded-2xl font-bold text-xs text-zinc-700 hover:bg-zinc-50 transition-all shadow-sm cursor-pointer hover:scale-[1.01]"
                >
                  <Chrome className="w-4 h-4 text-rose-500" />
                  Google
                </button>
                <button 
                  type="button"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-zinc-200 rounded-2xl font-bold text-xs text-zinc-700 hover:bg-zinc-50 transition-all shadow-sm cursor-pointer hover:scale-[1.01]"
                >
                  <Github className="w-4 h-4 text-zinc-900" />
                  GitHub
                </button>
              </div>

              {/* Mode Switcher */}
              <div className="mt-8 pt-6 border-t border-zinc-100 text-center">
                <button
                  type="button"
                  onClick={() => setModalMode(modalMode === 'login' ? 'signup' : 'login')}
                  className="text-xs font-bold text-brand-blue hover:text-blue-700 transition-colors cursor-pointer"
                >
                  {modalMode === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
