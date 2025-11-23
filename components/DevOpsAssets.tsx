import React, { useState } from 'react';
import { DevOpsPackage } from '../types';
import { FileCode, Copy, Check } from 'lucide-react';

interface Props {
  assets: DevOpsPackage | null;
  isLoading: boolean;
}

const CodeBlock: React.FC<{ code: string; language: string }> = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 bg-slate-700 text-slate-300 rounded hover:bg-slate-600 opacity-0 group-hover:opacity-100 transition-opacity"
        title="Copy code"
      >
        {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
      </button>
      <pre className="bg-slate-900 p-4 rounded-lg border border-slate-700 overflow-x-auto text-sm font-mono text-slate-300 leading-normal min-h-[200px]">
        {code}
      </pre>
    </div>
  );
};

const DevOpsAssets: React.FC<Props> = ({ assets, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'docker' | 'test' | 'ci'>('docker');

  if (isLoading) {
    return (
      <div className="h-64 flex items-center justify-center bg-surface rounded-lg border border-slate-700 animate-pulse">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-secondary font-medium">Generating DevOps Environment...</p>
          <p className="text-slate-500 text-sm">Writing tests, Dockerfile, and CI pipelines</p>
        </div>
      </div>
    );
  }

  if (!assets) {
    return (
      <div className="h-64 flex items-center justify-center bg-surface rounded-lg border border-slate-700 border-dashed">
        <div className="text-center">
          <FileCode className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-500">Run an audit to generate DevOps assets.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg border border-slate-700 overflow-hidden">
      <div className="border-b border-slate-700 px-4 flex gap-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab('docker')}
          className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'docker'
              ? 'border-secondary text-secondary'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Dockerfile
        </button>
        <button
          onClick={() => setActiveTab('test')}
          className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'test'
              ? 'border-secondary text-secondary'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          test/audit.test.js
        </button>
        <button
          onClick={() => setActiveTab('ci')}
          className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'ci'
              ? 'border-secondary text-secondary'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          .github/workflows/ci.yml
        </button>
      </div>

      <div className="p-6">
        {activeTab === 'docker' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-white font-medium mb-1">Container Configuration</h3>
              <p className="text-slate-400 text-sm">{assets.dockerfile.description}</p>
            </div>
            <CodeBlock code={assets.dockerfile.content} language="dockerfile" />
          </div>
        )}

        {activeTab === 'test' && (
          <div className="space-y-4">
             <div>
              <h3 className="text-white font-medium mb-1">Unit Tests (Jest)</h3>
              <p className="text-slate-400 text-sm">{assets.testFile.description}</p>
            </div>
            <CodeBlock code={assets.testFile.content} language="javascript" />
          </div>
        )}

        {activeTab === 'ci' && (
          <div className="space-y-4">
             <div>
              <h3 className="text-white font-medium mb-1">GitHub Actions Workflow</h3>
              <p className="text-slate-400 text-sm">{assets.ciWorkflow.description}</p>
            </div>
            <CodeBlock code={assets.ciWorkflow.content} language="yaml" />
          </div>
        )}
      </div>
    </div>
  );
};

export default DevOpsAssets;