import React, { useState } from 'react';
import { MessageSquareText, Moon, Sun } from 'lucide-react';
import { AboutView } from './components/AboutView';
import { HomeView } from './components/HomeView';
import { MessageAnalysisView } from './components/MessageAnalysisView';
import { Sidebar } from './components/Sidebar';
import { UrlAnalysisView } from './components/UrlAnalysisView';
import { DadiMascotProvider } from './context/DadiMascotContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { NavSection } from './types/scamtrap';

const SECTION_TITLES: Record<NavSection, { title: string }> = {
  home: { title: 'Home' },
  'message-analysis': { title: 'Message Analysis' },
  'url-analysis': { title: 'URL Analysis' },
  about: { title: 'About ScamTrap' },
};

function ScamTrapShell() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prefilledUrl, setPrefilledUrl] = useState<string | undefined>(undefined);
  const { isDark, setTheme } = useTheme();

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectUrl = (url: string) => {
    setPrefilledUrl(url);
    handleNavigate('url-analysis');
  };

  const headerMeta = SECTION_TITLES[activeSection];

  return (
    <div className="relative min-h-screen bg-[#f8f7fc] text-[#1a1829] transition-colors duration-200 dark:bg-[#090816] dark:text-[#f5f3ff]">
      {/* Subtle atmospheric glow in dark mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 62% 0%, rgba(124, 92, 255, 0.16), transparent 70%), radial-gradient(ellipse 45% 40% at 95% 25%, rgba(56, 189, 248, 0.08), transparent 70%)',
        }}
      />

      <Sidebar
        activeSection={activeSection}
        onSelectSection={handleNavigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onOpenMobile={() => setMobileOpen(true)}
      />

      <div className="relative z-10 flex min-h-screen flex-col lg:pl-[260px]">
        <header className="border-b border-[#e5e0f5] bg-white/85 backdrop-blur-md dark:border-[#231e47] dark:bg-[#0e0c21]/80">
          <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#6e6a86] dark:text-[#8e86b3] truncate">
                ScamTrap / {headerMeta.title}
              </p>
              <h1 className="font-display text-lg font-bold text-[#1a1829] dark:text-[#f5f3ff] truncate sm:text-xl">
                {headerMeta.title}
              </h1>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {/* Clearly visible Dark / Light mode toggle in top-right */}
              <div
                role="group"
                aria-label="Color theme switch"
                className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-[#e5e0f5] bg-[#f8f7fc] p-1 dark:border-[#2c2559] dark:bg-[#171433]"
              >
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  aria-pressed={!isDark}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] ${
                    !isDark
                      ? 'bg-white text-[#1a1829] shadow-xs'
                      : 'text-[#b8b2d8] hover:text-[#f5f3ff]'
                  }`}
                >
                  <Sun className={`h-3.5 w-3.5 ${!isDark ? 'text-[#d97706]' : ''}`} />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  aria-pressed={isDark}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa] ${
                    isDark
                      ? 'bg-[#2a225a] text-[#f5f3ff] shadow-xs'
                      : 'text-[#4e4a67] hover:text-[#1a1829]'
                  }`}
                >
                  <Moon className={`h-3.5 w-3.5 ${isDark ? 'text-[#c4b5fd]' : ''}`} />
                  <span>Dark</span>
                </button>
              </div>

              {activeSection !== 'message-analysis' && (
                <button
                  type="button"
                  onClick={() => handleNavigate('message-analysis')}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#5f42e8] to-[#4f46e5] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-150 hover:from-[#4d32d1] hover:to-[#4338ca] dark:from-[#7c5cff] dark:to-[#6366f1] dark:shadow-[0_6px_22px_-4px_rgba(124,92,255,0.55)] dark:hover:from-[#8b6eff] dark:hover:to-[#7074ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0 sm:text-sm"
                >
                  <MessageSquareText className="h-4 w-4" />
                  <span>Check an SMS</span>
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1160px] flex-1 px-5 py-7 sm:px-8 sm:py-8">
          {activeSection === 'home' && (
            <HomeView
              onNavigate={handleNavigate}
              onInspectUrl={handleInspectUrl}
            />
          )}
          {activeSection === 'message-analysis' && (
            <MessageAnalysisView onInspectUrl={handleInspectUrl} />
          )}
          {activeSection === 'url-analysis' && (
            <UrlAnalysisView prefilledUrl={prefilledUrl} />
          )}
          {activeSection === 'about' && (
            <AboutView onNavigate={handleNavigate} />
          )}
        </main>

        <footer className="border-t border-[#e5e0f5] bg-white/60 dark:border-[#231e47] dark:bg-[#0e0c21]/70">
          <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-[#6e6a86] dark:text-[#8e86b3] sm:px-8">
            <span>ScamTrap · Scam awareness web application for beginners</span>
            <span>Demo preview mode · Not live scam detection</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DadiMascotProvider>
        <ScamTrapShell />
      </DadiMascotProvider>
    </ThemeProvider>
  );
}
