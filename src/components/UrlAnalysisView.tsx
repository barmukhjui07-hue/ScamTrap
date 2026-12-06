import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eraser,
  Info,
  Link2,
  SearchCheck,
  ShieldAlert,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SAMPLE_URL_PRESETS, analyzeUrl } from '../services/scamDetectionApi';
import { AnalyzeUrlResponse } from '../types/scamtrap';
import { DadiMascotFrame } from './DadiMascotFrame';

interface UrlAnalysisViewProps {
  prefilledUrl?: string;
}

export function UrlAnalysisView({ prefilledUrl }: UrlAnalysisViewProps) {
  const [urlInput, setUrlInput] = useState(prefilledUrl || SAMPLE_URL_PRESETS[0].url);
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<AnalyzeUrlResponse | null>(null);

  useEffect(() => {
    if (prefilledUrl) {
      setUrlInput(prefilledUrl);
      void runCheck(prefilledUrl);
    }
  }, [prefilledUrl]);

  const runCheck = async (targetUrl: string) => {
    if (!targetUrl.trim()) return;
    setIsChecking(true);
    try {
      const response = await analyzeUrl({ url: targetUrl });
      setResult(response);
    } finally {
      setIsChecking(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isChecking) {
      void runCheck(urlInput);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#d6e4ff] bg-[#eef5ff] px-5 py-4 text-sm text-[#1e3a8a] dark:border-[#2c2559] dark:bg-[#141232] dark:text-[#c7c1e6]">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb] dark:text-[#38bdf8]" />
          <p className="leading-relaxed">
            <strong className="text-[#1a1829] dark:text-[#f5f3ff]">Demo Mode Notice:</strong> URL Analysis currently inspects only the text structure of a link for beginner education. It does not perform live website reputation scanning or claim to detect real phishing sites yet.
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-[#e5e0f5] bg-white p-6 shadow-[0_12px_36px_-20px_rgba(37,99,235,0.14)] dark:border-[#2a2457] dark:bg-[#110f26] dark:shadow-[0_16px_44px_-18px_rgba(56,189,248,0.18)] sm:p-7">
        <div className="flex items-center gap-3 border-b border-[#ece8f8] pb-4 dark:border-[#241f4b]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef5ff] text-[#2563eb] dark:bg-[#1a224a] dark:text-[#38bdf8]">
            <Link2 className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
              Inspect a Web Link Before Tapping
            </h2>
            <p className="text-xs text-[#6e6a86] dark:text-[#8e86b3]">
              Copy and paste any link text without opening it in your browser
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-[#6e6a86] dark:text-[#8e86b3]">
            Sample links:
          </span>
          {SAMPLE_URL_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setUrlInput(preset.url);
                setResult(null);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] dark:focus-visible:outline-[#38bdf8] ${
                urlInput === preset.url
                  ? 'border-[#bfd5ff] bg-[#eef5ff] text-[#1e3a8a] dark:border-[#3b5998] dark:bg-[#1c2852] dark:text-[#e0f2fe]'
                  : 'border-[#e5e0f5] bg-[#faf9fe] text-[#4e4a67] hover:bg-[#eef5ff] dark:border-[#2c2559] dark:bg-[#171433] dark:text-[#b8b2d8] dark:hover:bg-[#221c4a] dark:hover:text-[#f5f3ff]'
              }`}
            >
              {preset.title}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label htmlFor="url-analysis-input" className="sr-only">
              Paste web link URL
            </label>
            <input
              id="url-analysis-input"
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Paste a link such as http://bit.ly/example or https://example.com"
              className="min-h-[48px] w-full rounded-xl border border-[#e5e0f5] bg-[#faf9fe] px-4 py-3 font-mono text-sm text-[#1a1829] placeholder:font-sans placeholder:text-[#86819e] focus:border-[#2563eb] focus:bg-white focus:outline-none dark:border-[#2f2861] dark:bg-[#0d0b1e] dark:text-[#f5f3ff] dark:placeholder:text-[#7f77a6] dark:focus:border-[#38bdf8] dark:focus:bg-[#14112e]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setUrlInput('');
                setResult(null);
              }}
              disabled={!urlInput}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#e5e0f5] bg-white px-4 py-2.5 text-sm font-medium text-[#4e4a67] transition-colors hover:bg-[#f8f7fc] disabled:opacity-50 dark:border-[#2f2861] dark:bg-[#171433] dark:text-[#b8b2d8] dark:hover:bg-[#221c4a] dark:hover:text-[#f5f3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] dark:focus-visible:outline-[#38bdf8] whitespace-nowrap shrink-0"
            >
              <Eraser className="h-4 w-4" />
              <span>Clear</span>
            </button>
            <button
              type="submit"
              disabled={!urlInput.trim() || isChecking}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-[#1d4ed8] hover:to-[#4338ca] disabled:cursor-not-allowed disabled:opacity-50 dark:from-[#3b82f6] dark:to-[#6366f1] dark:shadow-[0_8px_24px_-6px_rgba(59,130,246,0.55)] dark:hover:from-[#60a5fa] dark:hover:to-[#7c5cff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] dark:focus-visible:outline-[#38bdf8] whitespace-nowrap shrink-0"
            >
              <SearchCheck className="h-4 w-4" />
              <span>{isChecking ? 'Inspecting Demo...' : 'Analyze Link'}</span>
            </button>
          </div>
        </form>
      </section>

      {result ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
          aria-live="polite"
        >
          <div
            className={`rounded-2xl border p-6 ${
              result.riskLevel === 'high-caution'
                ? 'border-[#f5d0d0] bg-[#fff8f8] dark:border-[#632939] dark:bg-gradient-to-br dark:from-[#261221] dark:to-[#1b1126]'
                : result.riskLevel === 'review-needed'
                ? 'border-[#fde68a] bg-[#fffbeb] dark:border-[#5e4621] dark:bg-gradient-to-br dark:from-[#251c16] dark:to-[#18142b]'
                : 'border-[#d6e4ff] bg-[#eef5ff] dark:border-[#2c3c6e] dark:bg-gradient-to-br dark:from-[#121a38] dark:to-[#13122b]'
            }`}
          >
            <div className="flex items-start gap-3.5">
              {result.riskLevel === 'high-caution' ? (
                <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#b91c1c] dark:text-[#fda4af]" />
              ) : result.riskLevel === 'review-needed' ? (
                <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-[#b45309] dark:text-[#fcd34d]" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#2563eb] dark:text-[#7dd3fc]" />
              )}
              <div>
                <p className="text-xs font-medium text-[#4e4a67] dark:text-[#c7c1e6]">
                  Demo Result · Domain: <span className="font-mono">{result.normalizedDomain}</span> ·{' '}
                  <span className="tabular-nums">{result.analyzedAt}</span>
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                  {result.summaryTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
                  {result.summaryDescription}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#e5e0f5] bg-white p-6 dark:border-[#2a2457] dark:bg-[#110f26] lg:col-span-7">
              <h4 className="font-display text-base font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                Demo Link Anatomy Breakdown
              </h4>
              <div className="mt-4 divide-y divide-[#ece8f8] dark:divide-[#241f4b]">
                {result.checks.map((check) => (
                  <div key={check.id} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                    {check.status === 'warning' ? (
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c] dark:text-[#fda4af]" />
                    ) : check.status === 'caution' ? (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309] dark:text-[#fcd34d]" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb] dark:text-[#7dd3fc]" />
                    )}
                    <div>
                      <p className="text-sm font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                        {check.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
                        {check.finding}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e5e0f5] bg-[#f6f3fe] p-6 dark:border-[#342a6b] dark:bg-gradient-to-br dark:from-[#1a153a] dark:to-[#131330] lg:col-span-5">
              <div className="flex items-center gap-3">
                <DadiMascotFrame variant="avatar" className="h-11 w-11" />
                <div>
                  <h4 className="font-display text-base font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                    AI Dadi’s Link Tip
                  </h4>
                  <p className="text-xs text-[#6e6a86] dark:text-[#9c94c2]">
                    Demo preview guidance
                  </p>
                </div>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-[#2d2942] dark:text-[#ddd6fe]">
                {result.dadiAdvice}
              </p>
              <div className="mt-4 border-t border-[#e5e0f5] pt-3.5 dark:border-[#2e265e]">
                <p className="text-xs font-semibold text-[#4d32d1] dark:text-[#c4b5fd]">
                  How to read a link safely
                </p>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
                  {result.safeHabits.map((habit) => (
                    <li key={habit} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5f42e8] dark:bg-[#a78bfa]" />
                      <span>{habit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#d6e4ff] bg-white/70 p-8 text-center dark:border-[#342c6b] dark:bg-[#110f26]/70">
          <p className="font-display text-base font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
            Paste any link above to inspect its parts
          </p>
          <p className="mt-1 text-sm text-[#6e6a86] dark:text-[#9c94c2]">
            You do not have to click a suspicious link to learn what is inside it.
          </p>
        </div>
      )}
    </div>
  );
}
