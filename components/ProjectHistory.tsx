import React from 'react';
import { SavedProject } from '../types';
import { X, Clock, Shield, FileCode, Trash2 } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  projects: SavedProject[];
  onSelect: (project: SavedProject) => void;
  onDelete: (id: string) => void;
}

const ProjectHistory: React.FC<Props> = ({ isOpen, onClose, projects, onSelect, onDelete }) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-80 sm:w-96 bg-surface border-l border-slate-700 z-50 shadow-2xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-4 border-b border-slate-700 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-secondary" />
              Audit History
            </h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-700 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {projects.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <FileCode className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No audits saved yet.</p>
                <p className="text-xs mt-1">Run an audit to save it to your history.</p>
              </div>
            ) : (
              projects.map((project) => (
                <div 
                  key={project.id} 
                  className="bg-slate-900/50 border border-slate-700 rounded-lg p-3 hover:border-slate-500 transition-all group relative"
                >
                  <div onClick={() => { onSelect(project); onClose(); }} className="cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-sm font-medium text-slate-200 truncate pr-6">{project.name}</h3>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                        project.auditResult.securityScore >= 90 ? 'bg-emerald-900/50 text-emerald-400' :
                        project.auditResult.securityScore >= 70 ? 'bg-blue-900/50 text-blue-400' :
                        project.auditResult.securityScore >= 50 ? 'bg-amber-900/50 text-amber-400' :
                        'bg-red-900/50 text-red-400'
                      }`}>
                        {project.auditResult.securityScore}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                            <Shield className="w-3 h-3" />
                            {project.auditResult.vulnerabilities.length} issues
                        </span>
                        <span>•</span>
                        <span>{new Date(project.timestamp).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <button 
                    onClick={(e) => { e.stopPropagation(); onDelete(project.id); }}
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 transition-opacity p-1"
                    title="Delete project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
          
          <div className="p-4 border-t border-slate-700 bg-slate-900/30">
            <p className="text-xs text-slate-500 text-center">Projects are saved locally in your browser.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectHistory;