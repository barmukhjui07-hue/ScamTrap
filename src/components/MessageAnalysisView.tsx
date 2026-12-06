import React, { useState } from 'react';
import { Eraser, Info, MessageSquareText, SearchCheck } from 'lucide-react';
import {
  SAMPLE_SMS_PRESETS,
  analyzeSmsMessage,
} from '../services/scamDetectionApi';
import { AnalyzeMessageResponse } from '../types/scamtrap';
import { AnalysisResultsSection } from './AnalysisResultsSection';
import { DadiChatPanel } from './DadiChatPanel';

interface MessageAnalysisViewProps {
  onInspectUrl: (url: string) => void;
}

export function MessageAnalysisView({ onInspectUrl }: MessageAnalysisViewProps) {
  const [messageText, setMessageText] = useState(SAMPLE_SMS_PRESETS[1].message);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalyzeMessageResponse | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || isAnalyzing) return;
    setIsAnalyzing(true);
    try {
      const response = await analyzeSmsMessage({ message: messageText });
      setResult(response);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#d6e4ff] bg-[#eef5ff] px-5 py-4 text-sm text-[#1e3a8a] dark:border-[#2c2559] dark:bg-[#141232] dark:text-[#c7c1e6]">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb] dark:text-[#38bdf8]" />
          <p className="leading-relaxed">
            <strong className="text-[#1a1829] dark:text-[#f5f3ff]">Demo Mode Notice:</strong> This Message Analysis page uses simulated beginner checks to show how suspicious indicators, phone numbers, and URLs will be displayed. It does not claim to detect real scams yet until connected to your Python Streamlit logic.
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-[#e5e0f5] bg-white p-6 shadow-[0_12px_36px_-20px_rgba(95,66,232,0.14)] dark:border-[#2a2457] dark:bg-[#110f26] dark:shadow-[0_16px_44px_-18px_rgba(124,92,255,0.22)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ece8f8] pb-4 dark:border-[#241f4b]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2eefc] text-[#5f42e8] dark:bg-[#221c4a] dark:text-[#c4b5fd]">
              <MessageSquareText className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                SMS &amp; Text Message Analyzer
              </h2>
              <p className="text-xs text-[#6e6a86] dark:text-[#8e86b3]">
                Paste the full SMS text below · Character count:{' '}
                <span className="tabular-nums">{messageText.length}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-[#6e6a86] dark:text-[#8e86b3]">
            Sample messages:
          </span>
          {SAMPLE_SMS_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setMessageText(preset.message);
                setResult(null);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] ${
                messageText === preset.message
                  ? 'border-[#cfc6f0] bg-[#f2eefc] text-[#4d32d1] dark:border-[#6d52e8] dark:bg-[#241d54] dark:text-[#e9e4ff]'
                  : 'border-[#e5e0f5] bg-[#faf9fe] text-[#4e4a67] hover:bg-[#f2eefc] dark:border-[#2c2559] dark:bg-[#171433] dark:text-[#b8b2d8] dark:hover:bg-[#221c4a] dark:hover:text-[#f5f3ff]'
              }`}
            >
              {preset.title}
            </button>
          ))}
        </div>

        <form onSubmit={handleAnalyze} className="mt-4 space-y-4">
          <label htmlFor="message-analysis-textarea" className="sr-only">
            Suspicious SMS message content
          </label>
          <textarea
            id="message-analysis-textarea"
            rows={6}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Paste an SMS, WhatsApp forward, or email text here..."
            className="w-full rounded-xl border border-[#e5e0f5] bg-[#faf9fe] p-4 text-sm leading-relaxed text-[#1a1829] placeholder:text-[#86819e] focus:border-[#5f42e8] focus:bg-white focus:outline-none dark:border-[#2f2861] dark:bg-[#0d0b1e] dark:text-[#f5f3ff] dark:placeholder:text-[#7f77a6] dark:focus:border-[#8b6eff] dark:focus:bg-[#14112e]"
          />

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setMessageText('');
                setResult(null);
              }}
              disabled={!messageText}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#e5e0f5] bg-white px-4 py-2.5 text-sm font-medium text-[#4e4a67] transition-colors hover:bg-[#f8f7fc] disabled:opacity-50 dark:border-[#2f2861] dark:bg-[#171433] dark:text-[#b8b2d8] dark:hover:bg-[#221c4a] dark:hover:text-[#f5f3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
            >
              <Eraser className="h-4 w-4" />
              <span>Clear Text</span>
            </button>

            <button
              type="submit"
              disabled={!messageText.trim() || isAnalyzing}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#5f42e8] to-[#4f46e5] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-[#4d32d1] hover:to-[#4338ca] disabled:cursor-not-allowed disabled:opacity-50 dark:from-[#7c5cff] dark:to-[#6366f1] dark:shadow-[0_8px_24px_-6px_rgba(124,92,255,0.65)] dark:hover:from-[#8b6eff] dark:hover:to-[#7074ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
            >
              <SearchCheck className="h-4 w-4" />
              <span>{isAnalyzing ? 'Running Demo Check...' : 'Analyze Message'}</span>
            </button>
          </div>
        </form>
      </section>

      {result ? (
        <AnalysisResultsSection result={result} onInspectUrl={onInspectUrl} />
      ) : (
        <div className="rounded-2xl border border-dashed border-[#d6cef2] bg-white/70 p-8 text-center dark:border-[#342c6b] dark:bg-[#110f26]/70">
          <p className="font-display text-base font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
            Ready when you are
          </p>
          <p className="mt-1 text-sm text-[#6e6a86] dark:text-[#9c94c2]">
            Select a sample message or paste your own text above, then click <strong>Analyze Message</strong> to view the demo breakdown.
          </p>
        </div>
      )}

      <DadiChatPanel
        contextMessage={messageText}
        initialPrompt="Paste any message above and click Analyze Message, or ask me directly what a phrase inside your text means!"
      />
    </div>
  );
}
