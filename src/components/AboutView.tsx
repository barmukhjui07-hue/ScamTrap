import React from 'react';
import { Code2, HeartHandshake, Info, ShieldCheck } from 'lucide-react';
import { NavSection } from '../types/scamtrap';
import { DadiMascotFrame } from './DadiMascotFrame';

interface AboutViewProps {
  onNavigate: (section: NavSection) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-[#e5e0f5] bg-white p-7 shadow-[0_12px_36px_-20px_rgba(95,66,232,0.14)] dark:border-[#2e2760] dark:bg-gradient-to-br dark:from-[#161235] dark:via-[#110f26] dark:to-[#0f1733] lg:col-span-7">
          <div>
            <p className="text-xs font-medium text-[#5f42e8] dark:text-[#c4b5fd]">
              About ScamTrap · Built for Everyday Beginners
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#1a1829] dark:text-[#f5f3ff] sm:text-3xl text-balance">
              Calm, jargon-free scam awareness powered by AI Dadi.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
              Most cybersecurity tools feel overwhelming for parents, grandparents, and first-time smartphone users. ScamTrap was created to replace scary technical warnings with gentle, step-by-step guidance from AI Dadi.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
              Instead of rushing or guessing, beginners can paste an unfamiliar SMS or web link, inspect any phone numbers or URLs safely, and ask AI Dadi why a message might be trying to pressure them.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('message-analysis')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#5f42e8] to-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:from-[#4d32d1] hover:to-[#4338ca] dark:from-[#7c5cff] dark:to-[#6366f1] dark:shadow-[0_8px_24px_-6px_rgba(124,92,255,0.65)] dark:hover:from-[#8b6eff] dark:hover:to-[#7074ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
            >
              Try Message Analysis Demo
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#e5e0f5] bg-white px-5 py-2.5 text-sm font-medium text-[#1a1829] transition-colors hover:bg-[#f8f7fc] dark:border-[#342c6b] dark:bg-[#171433] dark:text-[#e9e4ff] dark:hover:bg-[#221c4a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
            >
              Return Home
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <DadiMascotFrame variant="hero" className="h-full" />
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[#e5e0f5] bg-white p-6 dark:border-[#2a2457] dark:bg-[#110f26]">
          <ShieldCheck className="h-5 w-5 text-[#5f42e8] dark:text-[#a78bfa]" />
          <h3 className="mt-3 font-display text-base font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
            Made for Beginners
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
            Clear typography, gentle colors, and everyday words help anyone recognize urgency traps, fake KYC requests, and shortened links.
          </p>
        </div>

        <div className="rounded-2xl border border-[#d6e4ff] bg-[#eef5ff] p-6 dark:border-[#2c2559] dark:bg-gradient-to-br dark:from-[#161336] dark:to-[#101633]">
          <HeartHandshake className="h-5 w-5 text-[#2563eb] dark:text-[#38bdf8]" />
          <h3 className="mt-3 font-display text-base font-semibold text-[#1e3a8a] dark:text-[#f5f3ff]">
            Caring AI Dadi Voice
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#3b5284] dark:text-[#b8b2d8]">
            AI Dadi explains every warning sign like a patient family elder — encouraging calm verification without fear or shame.
          </p>
        </div>

        <div className="rounded-2xl border border-[#e5e0f5] bg-white p-6 dark:border-[#2a2457] dark:bg-[#110f26]">
          <Info className="h-5 w-5 text-[#5f42e8] dark:text-[#c4b5fd]" />
          <h3 className="mt-3 font-display text-base font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
            Honest Demo Boundaries
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
            This web preview shows clearly labeled demo results for learning and interface testing. It does not claim live real-world scam detection yet.
          </p>
        </div>
      </div>

      {/* Clean Backend Integration Notes for connecting Python Streamlit logic */}
      <section className="rounded-2xl border border-[#e5e0f5] bg-white p-6 dark:border-[#2a2457] dark:bg-[#110f26] sm:p-7">
        <div className="flex items-center gap-2.5 border-b border-[#ece8f8] pb-4 dark:border-[#241f4b]">
          <Code2 className="h-5 w-5 text-[#5f42e8] dark:text-[#a78bfa]" />
          <div>
            <h3 className="font-display text-base font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
              Ready for Python Backend Connection
            </h3>
            <p className="text-xs text-[#6e6a86] dark:text-[#8e86b3]">
              Modular service adapter prepared for your existing Python / Streamlit detection logic
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
          All demo checks live inside a single service module (<code className="rounded bg-[#f2eefc] px-1.5 py-0.5 text-xs text-[#4d32d1] dark:bg-[#221c4a] dark:text-[#c4b5fd]">src/services/scamDetectionApi.ts</code>) with typed request and response contracts in <code className="rounded bg-[#f2eefc] px-1.5 py-0.5 text-xs text-[#4d32d1] dark:bg-[#221c4a] dark:text-[#c4b5fd]">src/types/scamtrap.ts</code>. When you expose your Python detection logic via an HTTP endpoint (such as FastAPI or Flask), you only need to update those adapter functions to call your live API.
        </p>
      </section>
    </div>
  );
}
