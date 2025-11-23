import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface Props {
  score: number;
  className?: string;
}

const SecurityScore: React.FC<Props> = ({ score, className = "" }) => {
  const data = [
    { value: score },
    { value: 100 - score },
  ];

  // Determine color schema based on score thresholds
  let color = '#ef4444'; // Red (Default/Critical)
  let label = 'Critical';
  let subText = 'Immediate Action Required';
  
  if (score >= 90) {
    color = '#10b981'; // Emerald
    label = 'Secure';
    subText = 'Excellent Security Posture';
  } else if (score >= 75) {
    color = '#3b82f6'; // Blue
    label = 'Good';
    subText = 'Safe with Minor Issues';
  } else if (score >= 50) {
    color = '#f59e0b'; // Amber
    label = 'Warning';
    subText = 'Significant Risks Detected';
  }

  return (
    <div className={`bg-surface p-6 rounded-lg border border-slate-700 flex flex-col items-center justify-center relative overflow-hidden ${className}`}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/30 pointer-events-none" />
        
        <div className="relative w-48 h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={80}
                        startAngle={90}
                        endAngle={-270}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={5}
                        paddingAngle={2}
                    >
                        <Cell fill={color} />
                        <Cell fill="#334155" />
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold text-white tracking-tighter drop-shadow-md">{score}</span>
                <span className="text-xs font-bold uppercase tracking-widest mt-2" style={{ color }}>{label}</span>
            </div>
        </div>
        
        <div className="mt-2 text-center z-10">
            <h3 className="text-slate-200 font-medium text-lg">Security Score</h3>
            <p className="text-slate-400 text-sm mt-1">{subText}</p>
        </div>
    </div>
  );
};

export default SecurityScore;