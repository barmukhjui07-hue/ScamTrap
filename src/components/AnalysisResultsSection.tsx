import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Link2,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AnalyzeMessageResponse } from '../types/scamtrap';
import { DadiMascotFrame } from './DadiMascotFrame';

interface AnalysisResultsSectionProps {
  result: AnalyzeMessageResponse;
  onInspectUrl?: (url: string) => void;
}

export function AnalysisResultsSection({ result, onInspectUrl }: AnalysisResultsSectionProps) {
  const riskMeta = {
    'high-caution': {
      surface:
        'border-[#f5d0d0] bg-[#fff8f8] dark:border-[#632939] dark:bg-gradient-to-br dark:from-[#261221] dark:to-[#1b1126]',
      iconColor: 'text-[#b91c1c] dark:text-[#fda4af]',
      label: 'High Risk · Multiple warning clues',
      Icon: ShieldAlert,
    },
    'review-needed': {
      surface:
        'border-[#fde68a] bg-[#fffbeb] dark:border-[#5e4621] dark:bg-gradient-to-br dark:from-[#251c16] dark:to-[#18142b]',
      iconColor: 'text-[#b45309] dark:text-[#fcd34d]',
      label: 'Demo Review · Worth double-checking',
      Icon: AlertTriangle,
    },
    'looks-calm': {
      surface:
        'border-[#d6e4ff] bg-[#eef5ff] dark:border-[#2c3c6e] dark:bg-gradient-to-br dark:from-[#121a38] dark:to-[#13122b]',
      iconColor: 'text-[#2563eb] dark:text-[#7dd3fc]',
      label: 'Low Risk · No common warning clues',
      Icon: CheckCircle2,
    },
  }[result.riskLevel];

  const StatusIcon = riskMeta.Icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
      aria-live="polite"
    >
      {/* Honest Demo Banner + Overall Summary */}
      <div className={`rounded-2xl border p-6 ${riskMeta.surface}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <StatusIcon className={`mt-0.5 h-6 w-6 shrink-0 ${riskMeta.iconColor}`} />
            <div>
              <p className="text-xs font-medium text-[#4e4a67] dark:text-[#c7c1e6]">
                {riskMeta.label} · Analyzed at{' '}
                <span className="tabular-nums">{result.analyzedAt}</span>
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                {result.summaryTitle}
              </h3>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
                {result.summaryDescription}
              </p>
            </div>
          </div>
        </div>

        
      </div>

      {/* AI Dadi Gentle Explanation */}
      <div className="rounded-2xl border border-[#e5e0f5] bg-[#f6f3fe] p-6 dark:border-[#342a6b] dark:bg-gradient-to-br dark:from-[#1a153a] dark:to-[#131330]">
        <div className="flex items-start gap-4">
          <DadiMascotFrame variant="avatar" className="h-12 w-12" />
          <div className="flex-1">
            <h4 className="font-display text-base font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
              AI Dadi’s Simple Explanation
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#2d2942] dark:text-[#ddd6fe]">
              {result.dadiExplanation}
            </p>
            <div className="mt-4 border-t border-[#e5e0f5] pt-3.5 dark:border-[#2e265e]">
              <p className="text-xs font-semibold text-[#4d32d1] dark:text-[#c4b5fd]">
                What you can do calmly right now
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#4e4a67] dark:text-[#b8b2d8]">
                {result.nextSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5f42e8] dark:bg-[#a78bfa]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Three Clean Result Cards: Suspicious Indicators, Phone Numbers, URLs */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* 1. Suspicious Indicators */}
        <div className="rounded-2xl border border-[#e5e0f5] bg-white p-5 dark:border-[#2a2457] dark:bg-[#13112b]">
          <div className="flex items-center justify-between gap-2 border-b border-[#ece8f8] pb-3 dark:border-[#241f4b]">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#5f42e8] dark:text-[#a78bfa]" />
              <h4 className="font-display text-sm font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                Suspicious Indicators
              </h4>
            </div>
            <span className="text-xs font-medium text-[#6e6a86] dark:text-[#8e86b3] tabular-nums">
              {result.indicators.length} found
            </span>
          </div>

          {result.indicators.length === 0 ? (
            <p className="mt-4 text-sm leading-relaxed text-[#6e6a86] dark:text-[#9c94c2]">
              No common urgency, OTP, or prize phrases from the demo checklist were spotted in this message.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#ece8f8] dark:divide-[#241f4b]">
              {result.indicators.map((ind) => (
                <div key={ind.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                    {ind.label}
                  </p>
                  {ind.matchedText && (
                    <p className="mt-1 font-mono text-xs text-[#5f42e8] dark:text-[#c4b5fd]">
                      Matched clue: “{ind.matchedText}”
                    </p>
                  )}
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
                    {ind.explanation}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 2. Phone Numbers */}
        <div className="rounded-2xl border border-[#e5e0f5] bg-white p-5 dark:border-[#2a2457] dark:bg-[#13112b]">
          <div className="flex items-center justify-between gap-2 border-b border-[#ece8f8] pb-3 dark:border-[#241f4b]">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#2563eb] dark:text-[#60a5fa]" />
              <h4 className="font-display text-sm font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                Phone Numbers
              </h4>
            </div>
            <span className="text-xs font-medium text-[#6e6a86] dark:text-[#8e86b3] tabular-nums">
              {result.phoneNumbers.length} found
            </span>
          </div>

          {result.phoneNumbers.length === 0 ? (
            <p className="mt-4 text-sm leading-relaxed text-[#6e6a86] dark:text-[#9c94c2]">
              No phone numbers were detected inside the pasted message text.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#ece8f8] dark:divide-[#241f4b]">
              {result.phoneNumbers.map((phone) => (
                <div key={phone.value} className="py-3 first:pt-0 last:pb-0">
                  <p className="font-mono text-sm font-semibold text-[#1a1829] dark:text-[#f5f3ff] tabular-nums">
                    {phone.value}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
                    {phone.note}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 3. URLs */}
        <div className="rounded-2xl border border-[#e5e0f5] bg-white p-5 dark:border-[#2a2457] dark:bg-[#13112b]">
          <div className="flex items-center justify-between gap-2 border-b border-[#ece8f8] pb-3 dark:border-[#241f4b]">
            <div className="flex items-center gap-2">
              <Link2 className="h-4 w-4 text-[#2563eb] dark:text-[#38bdf8]" />
              <h4 className="font-display text-sm font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                Web Links (URLs)
              </h4>
            </div>
            <span className="text-xs font-medium text-[#6e6a86] dark:text-[#8e86b3] tabular-nums">
              {result.urls.length} found
            </span>
          </div>

          {result.urls.length === 0 ? (
            <p className="mt-4 text-sm leading-relaxed text-[#6e6a86] dark:text-[#9c94c2]">
              No clickable web links or URLs were found in this text.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#ece8f8] dark:divide-[#241f4b]">
              {result.urls.map((urlItem) => (
                <div key={urlItem.value} className="py-3 first:pt-0 last:pb-0">
                  <p className="break-all font-mono text-xs font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
                    {urlItem.value}
                  </p>
                  <p className="mt-1 text-xs text-[#6e6a86] dark:text-[#9c94c2]">
                    Domain: {urlItem.domain} · {urlItem.isHttps ? 'HTTPS' : 'Unencrypted HTTP'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
                    {urlItem.note}
                  </p>
                  {onInspectUrl && (
                    <button
                      type="button"
                      onClick={() => onInspectUrl(urlItem.value)}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#5f42e8] hover:text-[#4d32d1] dark:text-[#a78bfa] dark:hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Inspect in URL Analysis</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
