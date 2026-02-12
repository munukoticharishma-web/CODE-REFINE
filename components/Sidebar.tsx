
import React from 'react';
import { HistoryItem } from '../types';

interface SidebarProps {
  history: HistoryItem[];
  activeId: string | null;
  onSelect: (item: HistoryItem) => void;
  onNew: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ history, activeId, onSelect, onNew }) => {
  return (
    <aside className="w-64 border-r border-zinc-800 flex flex-col h-full bg-zinc-950">
      <div className="p-4 border-b border-zinc-800">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
            CR
          </div>
          <span className="font-bold text-zinc-100 tracking-tight">CodeRefine AI</span>
        </div>
        
        <button
          onClick={onNew}
          className="w-full py-2 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 rounded-md text-sm font-medium transition-colors border border-zinc-700 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Scan
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider px-3 mb-2">History</h3>
        {history.length === 0 ? (
          <p className="text-xs text-zinc-600 px-3 italic">No past scans</p>
        ) : (
          <div className="space-y-1">
            {history.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelect(item)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-all truncate ${
                  activeId === item.id 
                    ? 'bg-zinc-800 text-zinc-100 border border-zinc-700' 
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 border border-transparent'
                }`}
              >
                <div className="font-medium truncate">{item.result.summary}</div>
                <div className="text-[10px] text-zinc-600 mt-0.5">
                  {new Date(item.timestamp).toLocaleTimeString()} • {new Date(item.timestamp).toLocaleDateString()}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-zinc-800 text-[10px] text-zinc-600">
        Powered by Gemini 3 Pro
      </div>
    </aside>
  );
};

export default Sidebar;
