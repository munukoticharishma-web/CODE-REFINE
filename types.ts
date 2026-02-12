
export interface BugReport {
  issue: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  line?: number;
  description: string;
}

export interface PerformanceMetric {
  metric: string;
  impact: string;
  recommendation: string;
}

export interface SecurityVulnerability {
  type: string;
  risk: string;
  mitigation: string;
}

export interface AnalysisResult {
  bugs: BugReport[];
  performance: PerformanceMetric[];
  security: SecurityVulnerability[];
  refactoredCode: string;
  summary: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  codeSnippet: string;
  result: AnalysisResult;
}
