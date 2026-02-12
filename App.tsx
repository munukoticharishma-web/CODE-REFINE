
import React, { useState, useCallback, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import AnalysisView from './components/AnalysisView';
import { analyzeCode } from './services/geminiService';
import { AnalysisResult, HistoryItem } from './types';

const App: React.FC = () => {
  const [code, setCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeItem, setActiveItem] = useState<HistoryItem | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('code_refine_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history");
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('code_refine_history', JSON.stringify(history));
  }, [history]);

  const handleAnalyze = async () => {
    if (!code.trim() || isAnalyzing) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await analyzeCode(code);
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        codeSnippet: code,
        result,
      };
      setHistory(prev => [newItem, ...prev]);
      setActiveItem(newItem);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNewScan = () => {
    setActiveItem(null);
    setCode('');
    setError(null);
  };

  const handleSelectHistory = (item: HistoryItem) => {
    setActiveItem(item);
    setCode(item.codeSnippet);
    setError(null);
  };

  return (
    <div className="flex h-screen w-full bg-zinc-950 overflow-hidden selection:bg-indigo-500/30">
      <Sidebar 
        history={history} 
        activeId={activeItem?.id || null} 
        onSelect={handleSelectHistory}
        onNew={handleNewScan}
      />

      <main className="flex-1 flex flex-col min-w-0 h-full relative">
        {!activeItem ? (
          <div className="flex-1 flex flex-col p-8 max-w-6xl mx-auto w-full">
            <div className="mb-10 text-center md:text-left">
              <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Code Intelligence Engine</h1>
              <p className="text-zinc-500 text-lg">Paste your source code below to perform a deep structural scan.</p>
            </div>

            <div className="flex-1 flex flex-col bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden focus-within:border-indigo-500/50 transition-colors">
              <div className="px-4 py-2 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-zinc-800"></div>
                  <div className="w-3 h-3 rounded-full bg-zinc-800"></div>
                  <div className="w-3 h-3 rounded-full bg-zinc-800"></div>
                </div>
                <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Main Editor</span>
              </div>
              <textarea
                className="flex-1 w-full bg-transparent p-6 mono text-sm text-zinc-300 focus:outline-none resize-none leading-relaxed placeholder:text-zinc-700"
                placeholder="// Paste code snippet here (TypeScript, Python, C++, Go...)"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex justify-between items-center">
                <div className="text-xs text-zinc-500">
                  {code.length} characters • {code.split('\n').length} lines
                </div>
                <button
                  onClick={handleAnalyze}
                  disabled={!code.trim() || isAnalyzing}
                  className={`px-8 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center gap-3 ${
                    !code.trim() || isAnalyzing
                      ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-500/20 active:scale-95'
                  }`}
                >
                  {isAnalyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      Scan Code
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm flex items-center gap-3">
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}
          </div>
        ) : (
          <AnalysisView result={activeItem.result} originalCode={activeItem.codeSnippet} />
        )}
      </main>
    </div>
  );
};

export default App;
