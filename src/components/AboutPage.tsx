import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { ABOUT_CONTENT, PageId, SITE_META, START_HERE_CARDS } from '../data/guidanceData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const guidanceCards = START_HERE_CARDS.filter((c) => c.id !== 'about');

  return (
    <div className="space-y-12">
      {/* Breadcrumb & Header */}
      <div className="max-w-3xl space-y-5">
        <nav aria-label="Breadcrumb" className="text-sm text-[#475569] dark:text-slate-400">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-[#2A6F68] dark:text-teal-300 hover:text-[#1F554F] dark:hover:text-teal-200 underline underline-offset-4 cursor-pointer font-medium"
          >
            Home
          </button>
          <span aria-hidden="true" className="mx-2">/</span>
          <span className="font-medium text-[#1E3A4C] dark:text-slate-200">About</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded border border-[#2A6F68]/30 dark:border-teal-400/30 bg-[#F0F7F4] dark:bg-teal-950/60 px-3 py-1.5 text-xs font-semibold text-[#1E3A4C] dark:text-teal-200">
            <CheckCircle2 className="h-4 w-4 text-[#2A6F68] dark:text-teal-300 shrink-0" aria-hidden="true" />
            <span>Last verified: {SITE_META.lastVerified}</span>
          </div>
          <span className="text-sm text-[#475569] dark:text-slate-400">
            Maintained independently by{' '}
            <a
              href="https://www.linkedin.com/in/emmahicks01"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#2A6F68] dark:text-teal-300 underline underline-offset-4 hover:text-[#1F554F] dark:hover:text-teal-200"
            >
              <span>{SITE_META.maintainer}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sr-only">(opens LinkedIn profile in a new tab)</span>
            </a>
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-[2.75rem] font-semibold leading-tight text-[#1E3A4C] dark:text-slate-50">
          {ABOUT_CONTENT.title}
        </h1>

        <p className="text-lg sm:text-xl font-medium text-[#1E293B] dark:text-slate-200">
          {ABOUT_CONTENT.lead}
        </p>
      </div>

      {/* Mission Statement */}
      <section aria-labelledby="mission-heading" className="max-w-3xl border-t border-[#E2E8F0] dark:border-slate-800 pt-8 space-y-5">
        <h2 id="mission-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A4C] dark:text-slate-50">
          Mission &amp; Purpose
        </h2>
        <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#1E293B] dark:text-slate-200">
          {ABOUT_CONTENT.missionParagraphs.map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>
      </section>

      {/* Editorial Standards & AI Transparency */}
      <section aria-labelledby="standards-heading" className="border-t border-[#E2E8F0] dark:border-slate-800 pt-8 space-y-6">
        <h2 id="standards-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A4C] dark:text-slate-50">
          How information is checked and presented
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ABOUT_CONTENT.editorialStandards.map((item) => (
            <div
              key={item.heading}
              className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 space-y-2.5"
            >
              <h3 className="font-display text-xl font-semibold text-[#1E3A4C] dark:text-slate-100">
                {item.heading}
              </h3>
              <p className="text-base leading-relaxed text-[#1E293B] dark:text-slate-300">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links to Core Guidance */}
      <section aria-labelledby="about-explore-heading" className="border-t border-[#E2E8F0] dark:border-slate-800 pt-8 space-y-5">
        <h2 id="about-explore-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A4C] dark:text-slate-50">
          Explore the five core guides
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guidanceCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="group flex items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 text-left hover:border-[#2A6F68] dark:hover:border-teal-400 transition-colors cursor-pointer min-h-[60px]"
            >
              <div>
                <span className="block font-semibold text-base text-[#1E3A4C] dark:text-slate-100 group-hover:text-[#2A6F68] dark:group-hover:text-teal-300">
                  {card.title}
                </span>
                <span className="text-xs text-[#475569] dark:text-slate-400">
                  {card.actionLabel}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-[#2A6F68] dark:text-teal-300 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
