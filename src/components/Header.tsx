import { useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import { PageId } from '../data/guidanceData';

export type QuickExitTarget = 'bbc' | 'google';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  quickExitTarget: QuickExitTarget;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'myth-busting', label: 'Myth-busting' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'legal-rights', label: 'Legal Rights' },
  { id: 'change-names', label: 'Change Names' },
  { id: 'support', label: 'Support' },
];

export function Header({ currentPage, onNavigate, quickExitTarget }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleQuickExit = () => {
    const destination =
      quickExitTarget === 'google' ? 'https://www.google.co.uk' : 'https://www.bbc.co.uk/news';
    window.location.replace(destination);
  };

  const handleSelectPage = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const mainEl = document.getElementById('main-content');
          mainEl?.focus();
          mainEl?.scrollIntoView();
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-[#2A6F68] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 xl:gap-8">
        {/* Zone 1: Larger single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#1E3A4C] dark:text-slate-50 hover:text-[#2A6F68] dark:hover:text-teal-300 transition-colors whitespace-nowrap shrink-0 min-h-[44px] flex items-center cursor-pointer"
        >
          Trans Signpost UK
        </button>

        {/* Zone 2: Concise single-line desktop nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#2A6F68] dark:text-teal-300 font-semibold underline decoration-2 underline-offset-8'
                    : 'text-[#1E293B] dark:text-slate-200 hover:text-[#2A6F68] dark:hover:text-teal-200 hover:underline decoration-1 underline-offset-8'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Crimson Quick Exit button (+ drawer menu toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleQuickExit}
            title={`Quick Exit immediately to ${quickExitTarget === 'google' ? 'Google' : 'BBC News'}`}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#B91C1C] dark:bg-red-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#991B1B] dark:hover:bg-red-500 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Quick Exit</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center rounded-md border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 text-[#1E3A4C] dark:text-slate-100 min-h-[44px] min-w-[44px] cursor-pointer hover:bg-[#F8FAFC] dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive navigation drawer for mobile & tablet */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3"
        >
          <ul className="flex flex-col divide-y divide-[#E2E8F0] dark:divide-slate-800">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectPage(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left py-3 px-2 text-base flex items-center justify-between min-h-[44px] cursor-pointer ${
                      isActive
                        ? 'font-semibold text-[#2A6F68] dark:text-teal-300'
                        : 'text-[#1E293B] dark:text-slate-200 hover:text-[#2A6F68] dark:hover:text-teal-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs font-medium text-[#2A6F68] dark:text-teal-300">
                        Current
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
