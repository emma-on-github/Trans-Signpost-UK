import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import {
  GUIDANCE_SECTIONS,
  KEY_UK_TERMS,
  MYTH_ITEMS,
  PageId,
  SITE_META,
  START_HERE_CARDS,
  SUPPORT_ORGANISATIONS,
} from '../data/guidanceData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

interface SearchResult {
  id: string;
  page: PageId;
  sectionLabel: string;
  title: string;
  snippet: string;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  const handleScrollToStartHere = () => {
    const el = document.getElementById('start-here');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const searchResults = useMemo<SearchResult[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];

    const results: SearchResult[] = [];

    Object.values(GUIDANCE_SECTIONS).forEach((sec) => {
      if (
        sec.title.toLowerCase().includes(q) ||
        sec.intro.toLowerCase().includes(q) ||
        sec.recentDevelopments.summary.toLowerCase().includes(q) ||
        sec.recentDevelopments.points.some((p) => p.toLowerCase().includes(q))
      ) {
        results.push({
          id: `sec-${sec.id}`,
          page: sec.id,
          sectionLabel: sec.title,
          title: `${sec.title} — Overview & Recent UK Developments`,
          snippet: sec.shortDescription,
        });
      }

      sec.blocks.forEach((blk) => {
        const textMatch =
          blk.heading.toLowerCase().includes(q) ||
          blk.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
          blk.bullets?.some((b) => b.toLowerCase().includes(q)) ||
          blk.steps?.some(
            (s) => s.title.toLowerCase().includes(q) || s.detail.toLowerCase().includes(q),
          );

        if (textMatch) {
          results.push({
            id: `blk-${sec.id}-${blk.id}`,
            page: sec.id,
            sectionLabel: sec.title,
            title: blk.heading,
            snippet: blk.paragraphs[0] ?? sec.shortDescription,
          });
        }
      });
    });

    MYTH_ITEMS.forEach((myth) => {
      if (
        myth.myth.toLowerCase().includes(q) ||
        myth.fact.toLowerCase().includes(q) ||
        myth.detail.toLowerCase().includes(q)
      ) {
        results.push({
          id: myth.id,
          page: 'myth-busting',
          sectionLabel: 'Myth-busting',
          title: myth.fact,
          snippet: myth.detail,
        });
      }
    });

    SUPPORT_ORGANISATIONS.forEach((org) => {
      if (
        org.name.toLowerCase().includes(q) ||
        org.region.toLowerCase().includes(q) ||
        org.description.toLowerCase().includes(q)
      ) {
        results.push({
          id: org.id,
          page: 'support',
          sectionLabel: `Support Organisations (${org.region})`,
          title: org.name,
          snippet: org.description,
        });
      }
    });

    KEY_UK_TERMS.forEach((item) => {
      if (item.term.toLowerCase().includes(q) || item.meaning.toLowerCase().includes(q)) {
        results.push({
          id: `term-${item.term}`,
          page: item.section,
          sectionLabel: GUIDANCE_SECTIONS[item.section].title,
          title: item.term,
          snippet: item.meaning,
        });
      }
    });

    return results.slice(0, 8);
  }, [searchQuery]);

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Hero Split */}
      <section aria-labelledby="home-hero-heading" className="pt-2 sm:pt-4">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 py-2">
            <p className="text-sm font-medium text-[#475569] dark:text-slate-400">
              <span>United Kingdom</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Independent Resource</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Last verified {SITE_META.lastVerified}</span>
            </p>

            <h1
              id="home-hero-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.12] tracking-tight text-[#1E3A4C] dark:text-slate-50"
            >
              {SITE_META.tagline}
            </h1>

            <p className="max-w-2xl text-lg sm:text-xl leading-relaxed text-[#1E293B] dark:text-slate-200">
              A calm and factual resource hub designed to support transgender people and allies across the United Kingdom.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleScrollToStartHere}
                className="inline-flex items-center gap-2 rounded-md bg-[#2A6F68] dark:bg-teal-400 px-5 py-3 text-base font-semibold text-white dark:text-slate-950 hover:bg-[#1F554F] dark:hover:bg-teal-300 transition-colors min-h-[48px] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore Guidance</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-base font-semibold text-[#1E3A4C] dark:text-slate-100 hover:border-[#2A6F68] hover:text-[#2A6F68] dark:hover:bg-slate-800 transition-colors min-h-[48px] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>About {SITE_META.name}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-64 sm:h-80 lg:h-full min-h-[280px] w-full overflow-hidden rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900">
              {!imageFailed ? (
                <img
                  src={SITE_META.heroImage}
                  alt={SITE_META.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F0F7F4] via-[#F8FAFC] to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6 text-center">
                  <BookOpen className="h-10 w-10 text-[#2A6F68] dark:text-teal-300" aria-hidden="true" />
                  <p className="font-display text-xl font-medium text-[#1E3A4C] dark:text-slate-200">
                    {SITE_META.name}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Start Here Cards */}
      <section id="start-here" aria-labelledby="start-here-heading" className="border-t border-[#E2E8F0] dark:border-slate-800 pt-10">
        <div className="mb-7 max-w-2xl space-y-2">
          <h2 id="start-here-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A4C] dark:text-slate-50">
            Start Here
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#1E293B] dark:text-slate-300">
            Choose a topic below to read plain-English guidance, quick summaries, and recent UK developments.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {START_HERE_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="group flex flex-col justify-between text-left rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 hover:border-[#2A6F68] dark:hover:border-teal-400 transition-colors cursor-pointer"
            >
              <div className="space-y-3">
                <span className="block text-xs font-semibold tabular-nums text-[#475569] dark:text-slate-400">
                  {card.index}.
                </span>
                <h3 className="font-display text-xl font-semibold text-[#1E3A4C] dark:text-slate-50 group-hover:text-[#2A6F68] dark:group-hover:text-teal-300 transition-colors">
                  {card.title}
                </h3>
                <p className="text-base leading-relaxed text-[#1E293B] dark:text-slate-300">
                  {card.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between gap-2 text-sm font-semibold text-[#2A6F68] dark:text-teal-300">
                <span>{card.actionLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Instant Local Search (placed below Start Here) */}
      <section aria-labelledby="quick-search-heading" className="border-t border-[#E2E8F0] dark:border-slate-800 pt-10">
        <div className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 sm:p-7 space-y-4">
          <div className="max-w-2xl space-y-1">
            <h2 id="quick-search-heading" className="font-display text-xl sm:text-2xl font-semibold text-[#1E3A4C] dark:text-slate-50">
              Find UK guidance quickly
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300">
              Search healthcare, legal rights, deed polls, statutory declarations, myth-busting, and UK charities.
            </p>
          </div>

          <div className="relative max-w-2xl">
            <label htmlFor="site-search-input" className="sr-only">
              Search UK guidance topics
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#475569] dark:text-slate-400"
              aria-hidden="true"
            />
            <input
              id="site-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Try: passport, GNRSS, statutory declaration, Scotland, Equality Act..."
              className="w-full rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-950 pl-11 pr-11 py-3 text-base text-[#1E293B] dark:text-slate-100 placeholder:text-[#64748B] focus:border-[#2A6F68] focus:bg-white dark:focus:bg-slate-900"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-2 text-[#475569] hover:text-[#1E3A4C] dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {searchQuery.trim().length >= 2 && (
            <div className="pt-2 space-y-3" aria-live="polite">
              {searchResults.length > 0 ? (
                <ul className="divide-y divide-[#E2E8F0] dark:divide-slate-800 rounded-md border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950">
                  {searchResults.map((res) => (
                    <li key={res.id}>
                      <button
                        type="button"
                        onClick={() => onNavigate(res.page)}
                        className="w-full text-left px-4 py-4 hover:bg-[#F0F7F4] dark:hover:bg-slate-900 transition-colors flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-1 min-w-0">
                          <span className="block text-xs font-semibold text-[#2A6F68] dark:text-teal-300">
                            {res.sectionLabel}
                          </span>
                          <span className="block font-semibold text-base text-[#1E3A4C] dark:text-slate-100">
                            {res.title}
                          </span>
                          <span className="block text-sm text-[#475569] dark:text-slate-300">
                            {res.snippet}
                          </span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#2A6F68] dark:text-teal-300 shrink-0 mt-1" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#475569] dark:text-slate-400">
                  No direct matches found for “{searchQuery.trim()}”. Try broader terms like “GP”, “passport”, “workplace”, or “Scotland”.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Collapsible Key UK Terms & Acronyms Glossary */}
      <section aria-labelledby="glossary-heading" className="border-t border-[#E2E8F0] dark:border-slate-800 pt-8">
        <div className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 id="glossary-heading" className="font-display text-xl sm:text-2xl font-semibold text-[#1E3A4C] dark:text-slate-50">
                Key UK Terms &amp; Acronyms
              </h2>
              <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300">
                Plain-English definitions for UK medical and legal abbreviations ({KEY_UK_TERMS.length} terms).
              </p>
            </div>

            <button
              type="button"
              aria-expanded={glossaryOpen}
              aria-controls="uk-glossary-list"
              onClick={() => setGlossaryOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-[#1E3A4C] dark:text-slate-100 hover:border-[#2A6F68] hover:text-[#2A6F68] transition-colors min-h-[44px] cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>{glossaryOpen ? 'Hide glossary' : 'Show glossary'}</span>
              {glossaryOpen ? (
                <ChevronUp className="h-4 w-4 text-[#2A6F68] dark:text-teal-300" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#2A6F68] dark:text-teal-300" aria-hidden="true" />
              )}
            </button>
          </div>

          {glossaryOpen && (
            <dl id="uk-glossary-list" className="mt-6 pt-6 border-t border-[#E2E8F0] dark:border-slate-800 grid grid-cols-1 gap-4 md:grid-cols-2">
              {KEY_UK_TERMS.map((item) => (
                <div
                  key={item.term}
                  className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <dt className="font-display text-lg font-semibold text-[#1E3A4C] dark:text-slate-100">
                      {item.term}
                    </dt>
                    <dd className="text-base leading-relaxed text-[#1E293B] dark:text-slate-300">
                      {item.meaning}
                    </dd>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.section)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#2A6F68] dark:text-teal-300 underline underline-offset-4 hover:text-[#1F554F] dark:hover:text-teal-200 cursor-pointer"
                    >
                      <span>Read {GUIDANCE_SECTIONS[item.section].title} guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>
    </div>
  );
}
