import React from 'react';
import { ShieldCheck, Terminal, Activity } from 'lucide-react';

const Navbar: React.FC = () => {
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
            <span className="flex items-center gap-1 text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">
              <Terminal className="w-3 h-3" />
              v1.0.0
            </span>
            <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-900/20 px-2 py-1 rounded">
              <Activity className="w-3 h-3" />
              System Online
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;