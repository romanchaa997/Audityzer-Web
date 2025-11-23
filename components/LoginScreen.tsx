import React, { useState } from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { User } from '../types';

interface Props {
  onLogin: (user: User) => void;
}

const LoginScreen: React.FC<Props> = ({ onLogin }) => {
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    const mockUser: User = {
      id: `user-${Date.now()}`,
      username: username,
      avatar: `https://ui-avatars.com/api/?name=${username}&background=10b981&color=fff`
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-md w-full bg-surface border border-slate-700 rounded-2xl p-8 shadow-2xl z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-primary/20 p-4 rounded-2xl mb-4">
            <ShieldCheck className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Welcome to Audityzer</h1>
          <p className="text-slate-400 text-center mt-2 text-sm">
            AI-Powered Security Audits & DevOps Integration
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-xs font-medium text-slate-300 mb-1.5 uppercase tracking-wider">
              Username / ID
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 text-white text-sm rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent block p-3 outline-none transition-all"
              placeholder="Enter your name"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-secondary to-primary hover:shadow-lg hover:shadow-primary/25 text-white font-bold py-3 px-4 rounded-lg transition-all transform active:scale-95 flex items-center justify-center gap-2"
          >
            Access Dashboard
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-700/50 text-center">
          <p className="text-xs text-slate-500">
            Secure Session • Local Storage Persistence
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;