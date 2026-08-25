import React from 'react';
import { Layers, Cpu, Brain } from 'lucide-react';

const BranchFilter = ({ activeBranch, onBranchChange, totalCount }) => {
  const tabs = [
    { id: 'ALL', label: 'All Branches', icon: Layers, color: 'hover:text-amber-400' },
    { id: 'CSE', label: 'Computer Science (CSE)', icon: Cpu, color: 'hover:text-blue-400' },
    { id: 'AIML', label: 'AI & Machine Learning (AIML)', icon: Brain, color: 'hover:text-purple-400' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl glass-panel border border-slate-800">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeBranch === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onBranchChange(tab.id)}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-bold scale-[1.02]'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default BranchFilter;
