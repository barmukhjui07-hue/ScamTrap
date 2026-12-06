import React, { useState } from 'react';
import { HeartHandshake, Send, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { askAiDadi } from '../services/scamDetectionApi';
import { ChatMessage } from '../types/scamtrap';
import { DadiMascotFrame } from './DadiMascotFrame';

interface DadiChatPanelProps {
  contextMessage?: string;
  initialPrompt?: string;
  compact?: boolean;
}

const SUGGESTED_QUESTIONS = [
  'Why do scammers create fake urgency?',
  'What if I already clicked a link?',
  'Should I ever share an OTP?',
  'How do I check a bank KYC SMS?',
];

export function DadiChatPanel({
  contextMessage,
  initialPrompt,
  compact = false,
}: DadiChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'dadi-welcome',
      sender: 'dadi',
      text: initialPrompt
        ? initialPrompt
        : 'Namaste, beta! I am AI Dadi. Whenever a message or link feels confusing or rushes you, paste it here or ask me a question. We will check it calmly together, step by step.',
      timestamp: 'Now',
      isDemoReply: true,
    },
  ]);
  const [input, setInput] = useState('');
  const [isReplying, setIsReplying] = useState(false);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isReplying) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsReplying(true);

    try {
      const reply = await askAiDadi(trimmed, contextMessage);
      const dadiMsg: ChatMessage = {
        id: `dadi-${Date.now()}`,
        sender: 'dadi',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isDemoReply: true,
      };
      setMessages((prev) => [...prev, dadiMsg]);
    } finally {
      setIsReplying(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };
    const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Sorry, voice output is not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 1.05;
    utterance.pitch = 1.2;
    utterance.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const femaleVoice =
      voices.find(
        (voice) =>
          voice.lang === 'en-IN' &&
          /female|woman|zira|heera/i.test(voice.name)
      ) ||
      voices.find(
        (voice) =>
          voice.lang.startsWith('en') &&
          /female|woman|zira|heera|jenny|samantha/i.test(voice.name)
      ) ||
      voices.find((voice) => voice.lang === 'en-IN') ||
      voices.find((voice) => voice.lang.startsWith('en'));

    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }

    window.speechSynthesis.speak(utterance);
  };

  return (
    <section
      aria-label="AI Dadi Friendly Chat"
      className="flex flex-col rounded-2xl border border-[#e5e0f5] bg-white shadow-[0_12px_36px_-20px_rgba(95,66,232,0.16)] dark:border-[#2a2457] dark:bg-[#110f26] dark:shadow-[0_16px_44px_-18px_rgba(124,92,255,0.22)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ece8f8] px-6 py-4 dark:border-[#241f4b]">
        <div className="flex items-center gap-3.5">
          <DadiMascotFrame variant="avatar" className="h-11 w-11" />
          <div>
            <h3 className="font-display text-base font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
              Ask AI Dadi
            </h3>
            <p className="text-xs text-[#6e6a86] dark:text-[#8e86b3]">
              Simple, caring guidance · Demo preview responses
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#5f42e8] dark:text-[#c4b5fd]">
          <HeartHandshake className="h-4 w-4" />
          <span>Beginner-friendly support</span>
        </div>
      </div>

      <div
        className={`flex-1 space-y-4 overflow-y-auto px-6 py-5 ${
          compact ? 'max-h-[300px]' : 'max-h-[380px]'
        }`}
      >
        {messages.map((msg) => {
          const isDadi = msg.sender === 'dadi';
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className={`flex items-start gap-3 ${isDadi ? '' : 'justify-end'}`}
            >
              {isDadi && <DadiMascotFrame variant="avatar" className="mt-0.5" />}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed ${
                  isDadi
                    ? 'bg-[#f4f1fd] text-[#1a1829] dark:border dark:border-[#2e2760] dark:bg-[#191638] dark:text-[#ede9fe]'
                    : 'bg-[#eef5ff] text-[#1e3a8a] dark:border dark:border-[#27386b] dark:bg-gradient-to-br dark:from-[#241d54] dark:to-[#1a224a] dark:text-[#e0e7ff]'
                }`}
              >
                <p>{msg.text}</p>
                                
                <p className="mt-1.5 text-[11px] text-[#6e6a86] dark:text-[#9c94c2] tabular-nums">
                  {isDadi ? 'AI Dadi · Demo guide' : 'You'} · {msg.timestamp}
                </p>

                {isDadi && (
                  <button
                    type="button"
                    onClick={() => speakText(msg.text)}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-[#5f42e8] hover:bg-[#e8e1fb] dark:text-[#c4b5fd] dark:hover:bg-[#2a2457]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Listen
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}

        {isReplying && (
          <div className="flex items-center gap-3">
            <DadiMascotFrame variant="avatar" />
            <div className="rounded-2xl bg-[#f4f1fd] px-4 py-3 text-sm text-[#4e4a67] dark:border dark:border-[#2e2760] dark:bg-[#191638] dark:text-[#b8b2d8]">
              AI Dadi is writing a gentle reply...
            </div>
          </div>
        )}
      </div>

      <div className="rounded-b-2xl border-t border-[#ece8f8] bg-[#faf9fe] px-6 py-4 dark:border-[#241f4b] dark:bg-[#0d0b1e]">
        <div className="mb-3.5 flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => void sendQuestion(question)}
              className="rounded-lg border border-[#e5e0f5] bg-white px-3 py-1.5 text-xs font-medium text-[#4e4a67] transition-colors hover:border-[#cfc6f0] hover:bg-[#f2eefc] hover:text-[#4d32d1] dark:border-[#2c2559] dark:bg-[#171433] dark:text-[#c7c1e6] dark:hover:border-[#4b3fa0] dark:hover:bg-[#221c4a] dark:hover:text-[#f5f3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa]"
            >
              {question}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
          <label htmlFor="dadi-chat-input" className="sr-only">
            Ask AI Dadi a question about a suspicious message
          </label>
          <input
            id="dadi-chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI Dadi anything in simple words..."
            className="min-h-[44px] flex-1 rounded-xl border border-[#e5e0f5] bg-white px-4 py-2.5 text-sm text-[#1a1829] placeholder:text-[#86819e] focus:border-[#5f42e8] focus:outline-none dark:border-[#2f2861] dark:bg-[#151230] dark:text-[#f5f3ff] dark:placeholder:text-[#7f77a6] dark:focus:border-[#8b6eff]"
          />
          <button
            type="submit"
            disabled={!input.trim() || isReplying}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#5f42e8] to-[#4f46e5] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:from-[#4d32d1] hover:to-[#4338ca] disabled:cursor-not-allowed disabled:opacity-50 dark:from-[#7c5cff] dark:to-[#6366f1] dark:shadow-[0_6px_20px_-4px_rgba(124,92,255,0.55)] dark:hover:from-[#8b6eff] dark:hover:to-[#7074ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
          >
            <Send className="h-4 w-4" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </section>
  );
}
