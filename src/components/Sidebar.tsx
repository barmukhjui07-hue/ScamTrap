import React from 'react';
import {
  Home,
  Info,
  Link2,
  Menu,
  MessageSquareText,
  Moon,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NavSection } from '../types/scamtrap';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'message-analysis', label: 'Message Analysis', icon: MessageSquareText },
  { id: 'url-analysis', label: 'URL Analysis', icon: Link2 },
  { id: 'about', label: 'About ScamTrap', icon: Info },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
  onOpenMobile,
}: SidebarProps) {
  const { isDark, toggleTheme } = useTheme();

  const handleSelect = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-6 dark:bg-[#0e0c21]">
      <div>
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#f8f7fc] dark:hover:bg-[#181536] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa]"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#5f42e8] to-[#2563eb] text-white shadow-sm dark:shadow-[0_0_20px_-4px_rgba(124,92,255,0.65)]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-[#1a1829] dark:text-[#f5f3ff] whitespace-nowrap">
            ScamTrap
          </span>
        </button>

        <nav aria-label="Main Navigation" className="mt-7 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap ${
                  isActive
                    ? 'bg-[#f2eefc] text-[#4d32d1] shadow-xs dark:bg-gradient-to-r dark:from-[#261f52] dark:to-[#1b173c] dark:text-[#e9e4ff] dark:shadow-[inset_0_0_0_1px_rgba(167,139,250,0.28)]'
                    : 'text-[#4e4a67] hover:bg-[#f8f7fc] hover:text-[#1a1829] dark:text-[#b8b2d8] dark:hover:bg-[#171433] dark:hover:text-[#f5f3ff]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive
                      ? 'text-[#5f42e8] dark:text-[#a78bfa]'
                      : 'text-[#6e6a86] dark:text-[#8e86b3]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="rounded-2xl border border-[#d6e4ff] bg-[#eef5ff] p-4 dark:border-[#2c2559] dark:bg-gradient-to-br dark:from-[#171435] dark:to-[#111530]">
        <p className="font-display text-xs font-semibold text-[#1e3a8a] dark:text-[#c4b5fd]">
          Interactive Demo Mode
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#3b5284] dark:text-[#b8b2d8]">
          Results shown here are simulated educational previews and do not perform live scam detection yet.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex lg:w-[260px] lg:flex-col lg:border-r lg:border-[#e5e0f5] lg:bg-white dark:lg:border-[#231e47] dark:lg:bg-[#0e0c21]">
        {navContent}
      </aside>

      {/* Mobile Sticky Top Header (<= 64px) */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#e5e0f5] bg-white/95 px-4 backdrop-blur dark:border-[#231e47] dark:bg-[#0e0c21]/95 lg:hidden">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#5f42e8] to-[#2563eb] text-white">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <span className="font-display text-base font-bold text-[#1a1829] dark:text-[#f5f3ff] whitespace-nowrap">
            ScamTrap
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#e5e0f5] bg-[#f8f7fc] px-3 text-xs font-medium text-[#1a1829] transition-colors hover:bg-[#f2eefc] dark:border-[#2c2559] dark:bg-[#171433] dark:text-[#e9e4ff] dark:hover:bg-[#221c4a] whitespace-nowrap shrink-0"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#fcd34d]" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#5f42e8]" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenMobile}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5e0f5] bg-white text-[#1a1829] hover:bg-[#f8f7fc] dark:border-[#2c2559] dark:bg-[#171433] dark:text-[#f5f3ff] dark:hover:bg-[#221c4a]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-[#090816]/50 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-50 flex w-[272px] max-w-[85vw] flex-col border-r border-[#e5e0f5] bg-white dark:border-[#231e47] dark:bg-[#0e0c21]">
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="absolute right-3 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#4e4a67] hover:bg-[#f8f7fc] dark:text-[#b8b2d8] dark:hover:bg-[#171433]"
            >
              <X className="h-5 w-5" />
            </button>
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
