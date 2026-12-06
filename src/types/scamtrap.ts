export type NavSection = 'home' | 'message-analysis' | 'url-analysis' | 'about';

export type DemoRiskLevel = 'high-caution' | 'review-needed' | 'looks-calm';

export interface SuspiciousIndicator {
  id: string;
  label: string;
  matchedText?: string;
  explanation: string;
  severity: 'caution' | 'warning' | 'info';
}

export interface ExtractedPhone {
  value: string;
  note: string;
}

export interface ExtractedUrl {
  value: string;
  domain: string;
  isShortener: boolean;
  isHttps: boolean;
  note: string;
}

export interface AnalyzeMessageRequest {
  message: string;
}

export interface AnalyzeMessageResponse {
  isDemoResult: false;
  analyzedAt: string;
  originalMessage: string;
  riskLevel: DemoRiskLevel;
  riskScore: number;
  reasons: string[];
  summaryTitle: string;
  summaryDescription: string;
  indicators: SuspiciousIndicator[];
  phoneNumbers: ExtractedPhone[];
  urls: ExtractedUrl[];
  dadiExplanation: string;
  nextSteps: string[];
}

export interface UrlCheckDetail {
  id: string;
  title: string;
  finding: string;
  status: 'warning' | 'caution' | 'safe-note';
}

export interface AnalyzeUrlRequest {
  url: string;
}

export interface AnalyzeUrlResponse {
  isDemoResult: false;
  analyzedAt: string;
  submittedUrl: string;
  normalizedDomain: string;
  riskLevel: DemoRiskLevel;
  riskScore: number;
  reasons: string[];
  summaryTitle: string;
  summaryDescription: string;
  checks: UrlCheckDetail[];
  dadiAdvice: string;
  safeHabits: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'dadi';
  text: string;
  timestamp: string;
  isDemoReply?: boolean;
}

export interface SampleSmsPreset {
  id: string;
  title: string;
  category: string;
  message: string;
}

export interface SampleUrlPreset {
  id: string;
  title: string;
  category: string;
  url: string;
}
