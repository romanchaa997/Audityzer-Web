import React, { useState, useCallback, useEffect } from 'react';
import Navbar from './components/Navbar';
import CodeEditor from './components/CodeEditor';
import VulnerabilityList from './components/VulnerabilityList';
import DevOpsAssets from './components/DevOpsAssets';
import SecurityScore from './components/SecurityScore';
import LoginScreen from './components/LoginScreen';
import ProjectHistory from './components/ProjectHistory';
import { auditContract, generateDevOpsFiles } from './services/geminiService';
import { AuditReport, DevOpsPackage, User, SavedProject } from './types';
import { SAMPLE_CONTRACT } from './constants';
import { Play, RefreshCw, Zap, ShieldAlert, FileJson } from 'lucide-react';

const App: React.FC = () => {
  // Auth State
  const [user, setUser] = useState<User | null>(null);
  
  // App Data State
  const [contractCode, setContractCode] = useState<string>(SAMPLE_CONTRACT);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditReport | null>(null);
  const [devOpsAssets, setDevOpsAssets] = useState<DevOpsPackage | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Project/History State
  const [projects, setProjects] = useState<SavedProject[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Load user and projects from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('audityzer_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      loadProjects(parsedUser.id);
    }
  }, []);

  const loadProjects = (userId: string) => {
    const storedProjects = localStorage.getItem(`audityzer_projects_${userId}`);
    if (storedProjects) {
      setProjects(JSON.parse(storedProjects));
    } else {
      setProjects([]);
    }
  };

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('audityzer_user', JSON.stringify(newUser));
    loadProjects(newUser.id);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('audityzer_user');
    setProjects([]);
    setAuditResult(null);
    setDevOpsAssets(null);
    setContractCode(SAMPLE_CONTRACT);
  };

  const handleSaveProject = (result: AuditReport, assets: DevOpsPackage, code: string) => {
    if (!user) return;

    const newProject: SavedProject = {
      id: crypto.randomUUID(),
      name: `Audit ${new Date().toLocaleString()}`,
      timestamp: Date.now(),
      contractCode: code,
      auditResult: result,
      devOpsAssets: assets
    };

    const updatedProjects = [newProject, ...projects];
    setProjects(updatedProjects);
    localStorage.setItem(`audityzer_projects_${user.id}`, JSON.stringify(updatedProjects));
  };

  const handleDeleteProject = (id: string) => {
    if (!user) return;
    const updatedProjects = projects.filter(p => p.id !== id);
    setProjects(updatedProjects);
    localStorage.setItem(`audityzer_projects_${user.id}`, JSON.stringify(updatedProjects));
  };

  const handleSelectProject = (project: SavedProject) => {
    setContractCode(project.contractCode);
    setAuditResult(project.auditResult);
    setDevOpsAssets(project.devOpsAssets);
    setIsHistoryOpen(false);
  };

  const handleAudit = useCallback(async () => {
    if (!contractCode.trim()) return;
    
    setIsAuditing(true);
    setError(null);
    setAuditResult(null);
    setDevOpsAssets(null);

    try {
      // Run both operations in parallel
      const auditPromise = auditContract(contractCode);
      const devOpsPromise = generateDevOpsFiles(contractCode);

      const [audit, assets] = await Promise.all([auditPromise, devOpsPromise]);

      setAuditResult(audit);
      setDevOpsAssets(assets);

      // Auto-save to history
      handleSaveProject(audit, assets, contractCode);

    } catch (err) {
      setError("Failed to process request. Please check your API Key and try again.");
      console.error(err);
    } finally {
      setIsAuditing(false);
    }
  }, [contractCode, user, projects]); // Added dependencies for save logic

  // Render Login Screen if not authenticated
  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-background text-slate-200 font-sans">
      <Navbar user={user} onLogout={handleLogout} onToggleHistory={() => setIsHistoryOpen(true)} />
      
      <ProjectHistory 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)}
        projects={projects}
        onSelect={handleSelectProject}
        onDelete={handleDeleteProject}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Actions */}
        <div className="flex justify-end mb-6">
          <button
            onClick={handleAudit}
            disabled={isAuditing || !contractCode}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-white shadow-lg transition-all transform hover:scale-105 active:scale-95 ${
              isAuditing 
                ? 'bg-slate-700 cursor-not-allowed' 
                : 'bg-gradient-to-r from-secondary to-primary hover:shadow-primary/25'
            }`}
          >
            {isAuditing ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Processing Contract...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Start Full Audit
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="mb-6 bg-red-900/20 border border-red-900/50 text-red-200 px-4 py-3 rounded-lg flex items-center gap-3">
            <ShieldAlert className="w-5 h-5" />
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Editor */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
            <CodeEditor value={contractCode} onChange={setContractCode} disabled={isAuditing} />
            
            {/* Quick Stats / Info Panel if no results yet */}
            {!auditResult && !isAuditing && (
              <div className="bg-surface p-6 rounded-lg border border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-2">Ready to Scan</h3>
                <p className="text-slate-400 text-sm mb-4">
                  Paste your Solidity or Rust smart contract above. The <strong>Audityzer</strong> engine will:
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400"/> Detect Vulnerabilities</li>
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400"/> Score Security Posture</li>
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400"/> Generate Dockerfile</li>
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400"/> Create Jest Tests</li>
                </ul>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Results */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            
            {/* 1. Score & Summary Dashboard */}
            {auditResult && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Score Component */}
                <SecurityScore score={auditResult.securityScore} className="md:col-span-1" />

                {/* Summary Card */}
                <div className="bg-surface p-6 rounded-lg border border-slate-700 md:col-span-2">
                  <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-primary" /> 
                    Executive Summary
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{auditResult.summary}</p>
                  
                  {/* Gas Optimizations */}
                  {auditResult.gasOptimizations.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-700">
                      <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Gas Optimizations</h4>
                      <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                        {auditResult.gasOptimizations.slice(0, 3).map((opt, i) => (
                          <li key={i}>{opt}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. Vulnerabilities Section */}
            {auditResult && (
              <div>
                 <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <ShieldAlert className="w-6 h-6 text-danger" />
                  Vulnerabilities Found
                  <span className="text-sm font-normal text-slate-500 ml-auto">
                    Total: {auditResult.vulnerabilities.length}
                  </span>
                </h2>
                <VulnerabilityList vulnerabilities={auditResult.vulnerabilities} />
              </div>
            )}

            {/* 3. Generated DevOps Assets */}
            {(devOpsAssets || isAuditing) && (
               <div>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <FileJson className="w-6 h-6 text-secondary" />
                  Generated Integration Assets
                </h2>
                <p className="text-slate-400 text-sm mb-4">
                   Based on your request, we have generated the necessary <code>Dockerfile</code> and <code>Jest</code> test suite to integrate this contract into a Node.js environment.
                </p>
                <DevOpsAssets assets={devOpsAssets} isLoading={isAuditing} />
               </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;