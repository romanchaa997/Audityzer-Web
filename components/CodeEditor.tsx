import React from 'react';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ value, onChange, disabled }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="bg-slate-800 text-slate-400 text-xs px-4 py-2 rounded-t-lg border border-slate-700 border-b-0 flex justify-between items-center">
        <span className="font-mono">Source Code</span>
        <span className="text-[10px] uppercase tracking-wider opacity-60">Solidity / Rust / Node.js</span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="flex-1 bg-slate-900 text-slate-100 font-mono text-sm p-4 rounded-b-lg border border-slate-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none h-[500px]"
        placeholder="// Paste your smart contract or Node.js integration code here..."
        spellCheck={false}
      />
    </div>
  );
};

export default CodeEditor;