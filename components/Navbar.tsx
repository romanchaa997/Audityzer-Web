import React from 'react';
import { ShieldCheck, Terminal, Activity, FolderClock, LogOut } from 'lucide-react';
import { User } from '../types';

interface Props {
  user: User | null;
  onLogout: () => void;
  onToggleHistory: () => void;
}

const Navbar: React.FC<Props> = ({ user, onLogout, onToggleHistory }) => {
  return (
    <nav className="bg-surface border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 p-2 rounded-lg">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">Audityzer<span className="text-primary">Web</span></h1>
              <p className="text-xs text-slate-400">AI-Powered Contract Security & Integration</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4 mr-4 border-r border-slate-700 pr-4">
                <span className="flex items-center gap-1 text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">
                <Terminal className="w-3 h-3" />
                v1.0.0
                </span>
                <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-900/20 px-2 py-1 rounded">
                <Activity className="w-3 h-3" />
                System Online
                </span>
            </div>

            {user && (
                <div className="flex items-center gap-3">
                    <button 
                        onClick={onToggleHistory}
                        className="flex items-center gap-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-lg transition-colors"
                    >
                        <FolderClock className="w-4 h-4 text-secondary" />
                        <span className="hidden sm:inline">History</span>
                    </button>

                    <div className="h-6 w-px bg-slate-700 mx-1"></div>

                    <div className="flex items-center gap-3 group relative">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-white">{user.username}</p>
                            <p className="text-[10px] text-slate-400">Authenticated</p>
                        </div>
                        <img 
                            src={user.avatar} 
                            alt={user.username} 
                            className="w-9 h-9 rounded-full border border-slate-600"
                        />
                        <button 
                            onClick={onLogout}
                            className="absolute top-full right-0 mt-2 w-32 bg-surface border border-slate-700 rounded-lg shadow-xl py-2 px-3 text-sm text-slate-300 hover:text-white hover:bg-slate-800 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all flex items-center gap-2"
                        >
                            <LogOut className="w-3 h-3" />
                            Sign Out
                        </button>
                    </div>
                </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;