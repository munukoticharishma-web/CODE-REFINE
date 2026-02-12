
import React, { useState } from 'react';
import { AnalysisResult } from '../types';

interface AnalysisViewProps {
  result: AnalysisResult;
  originalCode: string;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result, originalCode }) => {
  const [tab, setTab] = useState<'overview' | 'comparison'>('overview');

  const getSeverityColor = (sev: string) => {
    switch (sev.toLowerCase()) {
      case 'critical': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'high': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'medium': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      default: return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 overflow-hidden">
      <div className="flex items-center gap-1 border-b border-zinc-800 bg-zinc-950/50 p-1">
        <button
          onClick={() => setTab('overview')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === 'overview' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          Analysis Overview
        </button>
        <button
          onClick={() => setTab('comparison')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === 'comparison' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          Code Refactoring
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {tab === 'overview' ? (
          <div className="p-8 max-w-5xl mx-auto space-y-10 pb-20">
            {/* Summary */}
            <section>
              <h2 className="text-2xl font-bold text-zinc-100 mb-2">Analysis Summary</h2>
              <p className="text-zinc-400 leading-relaxed">{result.summary}</p>
            </section>

            {/* Bugs */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-lg font-semibold text-zinc-100">Issues & Bugs</h3>
                <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-xs">{result.bugs.length} found</span>
              </div>
              <div className="grid gap-3">
                {result.bugs.map((bug, i) => (
                  <div key={i} className={`p-4 rounded-xl border ${getSeverityColor(bug.severity)} flex flex-col gap-1`}>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm tracking-wide uppercase">{bug.issue}</span>
                      {bug.line && <span className="text-xs opacity-70">Line {bug.line}</span>}
                    </div>
                    <p className="text-sm opacity-90">{bug.description}</p>
                  </div>
                ))}
                {result.bugs.length === 0 && <p className="text-zinc-500 italic text-sm">No significant bugs detected.</p>}
              </div>
            </section>

            {/* Performance */}
            <section>
              <h3 className="text-lg font-semibold text-zinc-100 mb-4">Performance Insights</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {result.performance.map((perf, i) => (
                  <div key={i} className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/40">
                    <div className="text-sm font-bold text-indigo-400 mb-2 uppercase tracking-wider">{perf.metric}</div>
                    <div className="text-sm text-zinc-200 mb-3"><span className="text-zinc-500 mr-2 font-medium">Impact:</span> {perf.impact}</div>
                    <div className="text-sm p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-emerald-400/90 italic">
                      {perf.recommendation}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Security */}
            <section>
              <h3 className="text-lg font-semibold text-zinc-100 mb-4">Security Posture</h3>
              <div className="space-y-4">
                {result.security.map((sec, i) => (
                  <div key={i} className="flex gap-4 p-5 rounded-xl border border-zinc-800 bg-zinc-900/20">
                    <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v3m0-3h3m-3 0H9m12-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-zinc-100 mb-1">{sec.type}</div>
                      <div className="text-sm text-zinc-400 mb-3">{sec.risk}</div>
                      <div className="text-sm py-2 px-3 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-300">
                        <span className="font-semibold text-zinc-500 mr-2">Mitigation:</span> {sec.mitigation}
                      </div>
                    </div>
                  </div>
                ))}
                {result.security.length === 0 && <p className="text-zinc-500 italic text-sm">No security vulnerabilities found.</p>}
              </div>
            </section>
          </div>
        ) : (
          <div className="h-full flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-zinc-800">
            <div className="flex-1 flex flex-col min-h-0">
              <div className="p-3 bg-zinc-900/50 border-b border-zinc-800 flex justify-between items-center">
                <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">Original Code</span>
                <span className="text-[10px] text-zinc-600">READ-ONLY</span>
              </div>
              <pre className="flex-1 p-6 overflow-auto mono text-sm text-zinc-400 leading-relaxed">
                <code>{originalCode}</code>
              </pre>
            </div>
            <div className="flex-1 flex flex-col min-h-0">
              <div className="p-3 bg-zinc-900/50 border-b border-zinc-800 flex justify-between items-center">
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">Refactored Output</span>
                <button 
                  onClick={() => navigator.clipboard.writeText(result.refactoredCode)}
                  className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors uppercase font-bold"
                >
                  Copy Code
                </button>
              </div>
              <pre className="flex-1 p-6 overflow-auto mono text-sm text-zinc-200 leading-relaxed bg-zinc-950">
                <code>{result.refactoredCode}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisView;
