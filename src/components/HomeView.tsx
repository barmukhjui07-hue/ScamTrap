import React, { useState } from 'react';
import {
  ArrowRight,
  Eraser,
  Link2,
  LockKeyhole,
  MessageSquareText,
  Radar,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  SAMPLE_SMS_PRESETS,
  analyzeSmsMessage,
} from '../services/scamDetectionApi';
import { AnalyzeMessageResponse, NavSection } from '../types/scamtrap';
import { AnalysisResultsSection } from './AnalysisResultsSection';
import { DadiChatPanel } from './DadiChatPanel';
import { DadiMascotFrame } from './DadiMascotFrame';

interface HomeViewProps {
  onNavigate: (section: NavSection) => void;
  onInspectUrl: (url: string) => void;
}

export function HomeView({ onNavigate, onInspectUrl }: HomeViewProps) {
  const [smsText, setSmsText] = useState(SAMPLE_SMS_PRESETS[0].message);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalyzeMessageResponse | null>(null);

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!smsText.trim() || isAnalyzing) return;
    setIsAnalyzing(true);
    try {
      const response = await analyzeSmsMessage({ message: smsText });
      setResult(response);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Prominent AI Dadi Mascot & Cyber-Awareness Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between rounded-2xl border border-[#e5e0f5] bg-gradient-to-br from-white via-[#faf8ff] to-[#eef5ff] p-7 shadow-[0_12px_36px_-20px_rgba(95,66,232,0.16)] dark:border-[#2e2760] dark:bg-gradient-to-br dark:from-[#161235] dark:via-[#110f26] dark:to-[#0f1733] dark:shadow-[0_18px_48px_-18px_rgba(124,92,255,0.3)] lg:col-span-6">
          <div>
            <p className="text-xs font-medium text-[#5f42e8] dark:text-[#c4b5fd]">
              ScamTrap · AI-Powered Scam Awareness (Demo Preview)
            </p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-bold leading-tight tracking-tight text-[#1a1829] dark:text-[#f5f3ff] text-balance sm:text-4xl">
              Spot suspicious messages calmly and stay safe with AI Dadi.
            </h2>
            <p className="mt-3.5 max-w-xl text-base leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
              Got an urgent bank alert, unknown delivery fee, or strange link? Paste it below to explore common red flags, hidden URLs, and caring step-by-step advice crafted for everyday beginners.
            </p>
          </div>

          <div className="mt-7 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('message-analysis')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#5f42e8] to-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-[#4d32d1] hover:to-[#4338ca] dark:from-[#7c5cff] dark:to-[#6366f1] dark:shadow-[0_8px_24px_-6px_rgba(124,92,255,0.65)] dark:hover:from-[#8b6eff] dark:hover:to-[#7074ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
              >
                <MessageSquareText className="h-4 w-4" />
                <span>Open Message Analysis</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('url-analysis')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#d6e4ff] bg-white px-5 py-2.5 text-sm font-medium text-[#1e3a8a] transition-colors hover:bg-[#eef5ff] dark:border-[#342c6b] dark:bg-[#171433] dark:text-[#e0e7ff] dark:hover:border-[#4c4099] dark:hover:bg-[#221c4a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
              >
                <Link2 className="h-4 w-4 text-[#2563eb] dark:text-[#38bdf8]" />
                <span>Inspect a Web Link</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-[#e5e0f5] pt-5 sm:grid-cols-3 dark:border-[#272152]">
              <div className="flex items-start gap-2.5">
                <Radar className="mt-0.5 h-4 w-4 shrink-0 text-[#5f42e8] dark:text-[#a78bfa]" />
                <div>
                  <p className="text-xs font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                    Clue Detection
                  </p>
                  <p className="mt-0.5 text-xs text-[#6e6a86] dark:text-[#9c94c2]">
                    Highlights urgency &amp; OTP traps
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb] dark:text-[#38bdf8]" />
                <div>
                  <p className="text-xs font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                    Safe Link Preview
                  </p>
                  <p className="mt-0.5 text-xs text-[#6e6a86] dark:text-[#9c94c2]">
                    Inspects domains without opening
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#5f42e8] dark:text-[#c4b5fd]" />
                <div>
                  <p className="text-xs font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                    Demo Transparency
                  </p>
                  <p className="mt-0.5 text-xs text-[#6e6a86] dark:text-[#9c94c2]">
                    Clearly labeled preview results
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prominent, naturally blended AI Dadi Mascot Showcase on the right */}
        <div className="lg:col-span-6">
          <DadiMascotFrame variant="homepage" />
        </div>
      </motion.section>

      {/* Large SMS Paste Box + Analyze Button */}
      <section
        aria-label="Quick SMS Message Checker"
        className="rounded-2xl border border-[#e5e0f5] bg-white p-6 shadow-[0_12px_36px_-20px_rgba(95,66,232,0.14)] dark:border-[#2a2457] dark:bg-[#110f26] dark:shadow-[0_16px_44px_-18px_rgba(124,92,255,0.22)] sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ece8f8] pb-4 dark:border-[#241f4b]">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
              Paste a Suspicious SMS Message
            </h2>
            <p className="mt-1 text-sm text-[#4e4a67] dark:text-[#b8b2d8]">
              Try one of the beginner examples below or paste any text message to preview suspicious indicators, phone numbers, and URLs.
            </p>
          </div>
          <span className="text-xs font-medium text-[#5f42e8] dark:text-[#c4b5fd]">
            Demo Preview · Simulated educational check
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-[#6e6a86] dark:text-[#8e86b3]">
            Try sample:
          </span>
          {SAMPLE_SMS_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setSmsText(preset.message);
                setResult(null);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] ${
                smsText === preset.message
                  ? 'border-[#cfc6f0] bg-[#f2eefc] text-[#4d32d1] dark:border-[#6d52e8] dark:bg-[#241d54] dark:text-[#e9e4ff]'
                  : 'border-[#e5e0f5] bg-[#faf9fe] text-[#4e4a67] hover:bg-[#f2eefc] dark:border-[#2c2559] dark:bg-[#171433] dark:text-[#b8b2d8] dark:hover:bg-[#221c4a] dark:hover:text-[#f5f3ff]'
              }`}
            >
              {preset.title}
            </button>
          ))}
        </div>

        <form onSubmit={handleAnalyze} className="mt-4 space-y-4">
          <div>
            <label htmlFor="home-sms-input" className="sr-only">
              Paste suspicious SMS message text
            </label>
            <textarea
              id="home-sms-input"
              rows={5}
              value={smsText}
              onChange={(e) => setSmsText(e.target.value)}
              placeholder="Paste the SMS text you received here (for example: 'URGENT: Your bank account will be blocked...')"
              className="w-full rounded-xl border border-[#e5e0f5] bg-[#faf9fe] p-4 text-sm leading-relaxed text-[#1a1829] placeholder:text-[#86819e] focus:border-[#5f42e8] focus:bg-white focus:outline-none dark:border-[#2f2861] dark:bg-[#0d0b1e] dark:text-[#f5f3ff] dark:placeholder:text-[#7f77a6] dark:focus:border-[#8b6eff] dark:focus:bg-[#14112e]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#6e6a86] dark:text-[#8e86b3]">
              Tip: Never tap links inside an unfamiliar text before checking them.
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSmsText('');
                  setResult(null);
                }}
                disabled={!smsText}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#e5e0f5] bg-white px-4 py-2.5 text-sm font-medium text-[#4e4a67] transition-colors hover:bg-[#f8f7fc] disabled:opacity-50 dark:border-[#2f2861] dark:bg-[#171433] dark:text-[#b8b2d8] dark:hover:bg-[#221c4a] dark:hover:text-[#f5f3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
              >
                <Eraser className="h-4 w-4" />
                <span>Clear</span>
              </button>
              <button
                type="submit"
                disabled={!smsText.trim() || isAnalyzing}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#5f42e8] to-[#4f46e5] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-[#4d32d1] hover:to-[#4338ca] disabled:cursor-not-allowed disabled:opacity-50 dark:from-[#7c5cff] dark:to-[#6366f1] dark:shadow-[0_8px_24px_-6px_rgba(124,92,255,0.65)] dark:hover:from-[#8b6eff] dark:hover:to-[#7074ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
              >
                <SearchCheck className="h-4 w-4" />
                <span>{isAnalyzing ? 'Checking Demo...' : 'Analyze Message'}</span>
              </button>
            </div>
          </div>
        </form>

        {result && (
          <div className="mt-7 border-t border-[#ece8f8] pt-7 dark:border-[#241f4b]">
            <AnalysisResultsSection result={result} onInspectUrl={onInspectUrl} />
          </div>
        )}
      </section>

      {/* Friendly AI Dadi Chat + Beginner Safety Habits */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <DadiChatPanel contextMessage={smsText} />
        </div>

        <aside className="flex flex-col justify-between rounded-2xl border border-[#d6e4ff] bg-[#eef5ff] p-6 dark:border-[#2c2559] dark:bg-gradient-to-br dark:from-[#161336] dark:to-[#101633] xl:col-span-5">
          <div>
            <div className="flex items-center gap-2.5 text-[#1e3a8a] dark:text-[#c4b5fd]">
              <ShieldCheck className="h-5 w-5 text-[#2563eb] dark:text-[#38bdf8]" />
              <h3 className="font-display text-lg font-semibold text-[#1e3a8a] dark:text-[#f5f3ff]">
                Three Gentle Habits for Beginners
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#3b5284] dark:text-[#b8b2d8]">
              You do not need technical knowledge to stay safe online. Remember these three calm checks before reacting to any message.
            </p>

            <div className="mt-5 divide-y divide-[#d6e4ff] dark:divide-[#272252]">
              <div className="py-3.5 first:pt-0">
                <p className="font-display text-sm font-semibold text-[#1e3a8a] dark:text-[#e9e4ff]">
                  01. Never rush for an “urgent” countdown
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#3b5284] dark:text-[#b8b2d8]">
                  Messages threatening account suspension in 12 or 24 hours are designed to make you act before thinking.
                </p>
              </div>
              <div className="py-3.5">
                <p className="font-display text-sm font-semibold text-[#1e3a8a] dark:text-[#e9e4ff]">
                  02. Keep OTPs and PINs completely private
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#3b5284] dark:text-[#b8b2d8]">
                  No bank officer, courier agent, or prize helpline ever needs your OTP to help you.
                </p>
              </div>
              <div className="py-3.5 last:pb-0">
                <p className="font-display text-sm font-semibold text-[#1e3a8a] dark:text-[#e9e4ff]">
                  03. Open official apps directly yourself
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#3b5284] dark:text-[#b8b2d8]">
                  Instead of tapping links in SMS alerts, open your real banking or delivery app from your phone home screen.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#bfd5ff] bg-white px-4 py-2.5 text-sm font-medium text-[#1e3a8a] transition-colors hover:bg-[#f8fbff] dark:border-[#342c6b] dark:bg-[#1a163b] dark:text-[#e9e4ff] dark:hover:bg-[#251f54] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] dark:focus-visible:outline-[#a78bfa]"
          >
            <span>Learn more about ScamTrap</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </aside>
      </div>
    </div>
  );
}
