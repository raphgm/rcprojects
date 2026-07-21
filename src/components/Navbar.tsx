import React, { useState } from 'react';
import { Search, Bell, User, Menu, LogOut, Sparkle, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { FooterTab } from './Footer';

interface NavbarProps {
  activeTab: FooterTab;
  onTabChange: (tab: FooterTab) => void;
  xp?: number;
  onSignInClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange, onSignInClick }) => {
  const { user, xp, logout, loginRedirect } = useAuth();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center gap-1 cursor-pointer shrink-0"
            onClick={() => onTabChange('projects')}
          >
            <div className="bg-zinc-900 w-[26px] h-[26px] rounded-[7px] flex items-center justify-center relative shadow-[0_2px_6px_rgba(0,0,0,0.12)] border border-zinc-800">
              <Sparkle className="absolute -top-1 -left-1 w-3 h-3 text-brand-blue fill-brand-blue" />
              <span className="text-white font-black text-xs leading-none">R</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-900">
              ealcloud<span className="text-zinc-500 font-mono font-medium tracking-tight">projects</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 ml-12">
            <button
              onClick={() => onTabChange('docker-quest')}
              className={`text-sm font-extrabold transition-all px-3 py-1 rounded-lg flex items-center gap-1.5 shadow-sm ${
                activeTab === 'docker-quest'
                  ? 'bg-cyan-500 text-slate-950 shadow-cyan-500/20'
                  : 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100 border border-cyan-200'
              }`}
            >
              <span>🐳</span>
              <span>Docker Quest</span>
              <span className="text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded bg-cyan-900 text-cyan-200 font-mono">AAA Game</span>
            </button>
            <button
              onClick={() => onTabChange('learn')}
              className={`text-sm font-bold transition-colors ${activeTab === 'learn' ? 'text-zinc-900' : 'text-zinc-500 hover:text-zinc-900'}`}
            >
              Skill Trees
            </button>
            <button
              onClick={() => onTabChange('projects')}
              className={`text-sm font-bold transition-colors ${activeTab === 'projects' ? 'text-zinc-900' : 'text-zinc-500 hover:text-zinc-900'}`}
            >
              Labs
            </button>
            {user?.email === 'raphdafemomoh@gmail.com' && (
              <button
                onClick={() => onTabChange('admin')}
                className={`text-sm font-bold transition-colors flex items-center gap-1 ${activeTab === 'admin' ? 'text-zinc-950 font-black' : 'text-zinc-500 hover:text-zinc-900'}`}
              >
                <Shield className="w-3.5 h-3.5 text-brand-blue" />
                Admin
              </button>
            )}
            <a
              href="#about"
              onClick={() => onTabChange('projects')}
              className="text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              About
            </a>
            <a
              href="#blog"
              onClick={() => onTabChange('projects')}
              className="text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              Blog
            </a>
          </div>

          <div className="hidden lg:flex items-center flex-1 max-w-sm mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-zinc-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-1.5 border border-zinc-200 rounded-lg bg-zinc-50 text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all"
                placeholder="Search labs..."
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {xp > 0 && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-full border border-amber-200">
                <span className="text-xs leading-none">{xp >= 12000 ? '👑' : xp >= 8000 ? '💎' : xp >= 5000 ? '🏛️' : xp >= 3000 ? '🚀' : xp >= 1500 ? '🔧' : xp >= 750 ? '⚡' : xp >= 250 ? '🌱' : '🎓'}</span>
                <span className="text-[10px] font-black text-amber-600 uppercase tracking-wider">{xp} XP</span>
              </div>
            )}
            {user && (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 p-1 rounded-full hover:bg-zinc-100 transition-colors"
                >
                  {user?.avatar ? (
                    <img src={user?.avatar} alt={user?.name || 'User'} className="w-8 h-8 rounded-full border border-zinc-200" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center border border-zinc-200">
                      <User className="w-4 h-4 text-zinc-500" />
                    </div>
                  )}
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-zinc-200 rounded-2xl shadow-2xl py-2 z-[60]">
                    <div className="px-4 py-2 border-b border-zinc-100 mb-2">
                      <p className="text-xs font-bold text-zinc-900 truncate">{user?.name || 'User'}</p>
                      <p className="text-[10px] text-zinc-400 truncate">{user?.email}</p>
                    </div>
                    <button
                      onClick={() => { logout(); setIsUserMenuOpen(false); }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition-colors font-bold"
                    >
                      <LogOut className="w-4 h-4" />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            )}
            {!user && (
              <button
                onClick={onSignInClick || loginRedirect}
                className="flex items-center gap-1.5 px-4.5 py-2 bg-gradient-to-r from-brand-blue to-blue-600 hover:from-blue-600 hover:to-brand-blue text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-brand-blue/15 hover:shadow-brand-blue/25 cursor-pointer active:scale-[0.98]"
              >
                Sign In
              </button>
            )}
            <button className="md:hidden p-2 text-zinc-500 hover:text-zinc-900 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

    </nav>
  );
};
