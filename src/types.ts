export interface NewsItem {
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  summary: string;
  aiAnalysis?: string;
  isAnalyzing: boolean;
}

export interface AiAnalysisResponse {
  stockImpact: 'bullish' | 'bearish' | 'neutral';
  bondImpact: 'bullish' | 'bearish' | 'neutral';
  goldImpact: 'bullish' | 'bearish' | 'neutral';
  analysis: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
