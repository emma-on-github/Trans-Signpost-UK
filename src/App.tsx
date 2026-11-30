import { useEffect, useState } from 'react';
import {
  AccessibilityBar,
  FontStyleOption,
  LineSpacingOption,
  TextSizeOption,
  ThemeOption,
} from './components/AccessibilityBar';
import { AboutPage } from './components/AboutPage';
import { Footer } from './components/Footer';
import { GuidanceSectionPage } from './components/GuidanceSectionPage';
import { Header, QuickExitTarget } from './components/Header';
import { HomePage } from './components/HomePage';
import { UrgentSupportBanner } from './components/UrgentSupportBanner';
import { PageId } from './data/guidanceData';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'myth-busting',
  'healthcare',
  'legal-rights',
  'change-names',
  'support',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);

  const [textSize, setTextSize] = useState<TextSizeOption>(() => {
    try {
      const saved = localStorage.getItem('tguk-text-size') as TextSizeOption | null;
      return saved && ['standard', 'large', 'xlarge'].includes(saved) ? saved : 'standard';
    } catch {
      return 'standard';
    }
  });

  const [theme, setTheme] = useState<ThemeOption>(() => {
    try {
      const saved = localStorage.getItem('tguk-theme') as ThemeOption | null;
      return saved && ['calm', 'crisp', 'dark'].includes(saved) ? saved : 'calm';
    } catch {
      return 'calm';
    }
  });

  const [fontStyle, setFontStyle] = useState<FontStyleOption>(() => {
    try {
      const saved = localStorage.getItem('tguk-font-style') as FontStyleOption | null;
      return saved && ['editorial', 'plain'].includes(saved) ? saved : 'plain';
    } catch {
      return 'plain';
    }
  });

  const [lineSpacing, setLineSpacing] = useState<LineSpacingOption>(() => {
    try {
      const saved = localStorage.getItem('tguk-line-spacing') as LineSpacingOption | null;
      return saved && ['standard', 'relaxed'].includes(saved) ? saved : 'standard';
    } catch {
      return 'standard';
    }
  });

  const [quickExitTarget, setQuickExitTarget] = useState<QuickExitTarget>(() => {
    try {
      const saved = localStorage.getItem('tguk-quick-exit') as QuickExitTarget | null;
      return saved === 'google' ? 'google' : 'bbc';
    } catch {
      return 'bbc';
    }
  });

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-text-size', textSize);
    root.setAttribute('data-font-style', fontStyle);
    root.setAttribute('data-line-spacing', lineSpacing);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      localStorage.setItem('tguk-text-size', textSize);
      localStorage.setItem('tguk-theme', theme);
      localStorage.setItem('tguk-font-style', fontStyle);
      localStorage.setItem('tguk-line-spacing', lineSpacing);
      localStorage.setItem('tguk-quick-exit', quickExitTarget);
    } catch {
      // Ignore storage errors
    }
  }, [textSize, theme, fontStyle, lineSpacing, quickExitTarget]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.history.replaceState(null, '', page === 'home' ? '#home' : `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAccessibility = () => {
    setTextSize('standard');
    setTheme('calm');
    setFontStyle('plain');
    setLineSpacing('standard');
    setQuickExitTarget('bbc');
  };

  const canvasBg =
    theme === 'dark'
      ? 'bg-slate-950 text-slate-100'
      : theme === 'crisp'
        ? 'bg-white text-[#1E293B]'
        : 'bg-[#F8FAFC] text-[#1E293B]';

  return (
    <div className={`min-h-screen flex flex-col transition-colors ${canvasBg}`}>
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        quickExitTarget={quickExitTarget}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="reading-prose flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 focus:outline-none"
      >
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage !== 'home' && currentPage !== 'about' && (
          <GuidanceSectionPage sectionId={currentPage} onNavigate={handleNavigate} />
        )}
      </main>

      <div className="no-print mt-12">
        <UrgentSupportBanner />

        <AccessibilityBar
          textSize={textSize}
          onTextSizeChange={setTextSize}
          theme={theme}
          onThemeChange={setTheme}
          fontStyle={fontStyle}
          onFontStyleChange={setFontStyle}
          lineSpacing={lineSpacing}
          onLineSpacingChange={setLineSpacing}
          quickExitTarget={quickExitTarget}
          onQuickExitTargetChange={setQuickExitTarget}
          onResetAll={handleResetAccessibility}
        />
      </div>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
