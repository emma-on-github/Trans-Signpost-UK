import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Info,
  Phone,
  Printer,
  RotateCcw,
  Square,
} from 'lucide-react';
import {
  GP_REFERRAL_LETTER_TEMPLATE,
  GUIDANCE_SECTIONS,
  GuidanceSection,
  MYTH_ITEMS,
  NAME_CHANGE_CHECKLIST_ITEMS,
  PageId,
  SUPPORT_ORGANISATIONS,
  UNENROLLED_DEED_POLL_TEMPLATE,
} from '../data/guidanceData';

interface GuidanceSectionPageProps {
  sectionId: Exclude<PageId, 'home' | 'about'>;
  onNavigate: (page: PageId) => void;
}

const SECTION_ORDER: Exclude<PageId, 'home' | 'about'>[] = [
  'myth-busting',
  'healthcare',
  'legal-rights',
  'change-names',
  'support',
];

const CHECKLIST_STORAGE_KEY = 'trans-signpost-uk-name-checklist-v1';

export function GuidanceSectionPage({ sectionId, onNavigate }: GuidanceSectionPageProps) {
  const section: GuidanceSection = GUIDANCE_SECTIONS[sectionId];

  const [mythFilter, setMythFilter] = useState<'All' | 'Law & Rights' | 'Healthcare' | 'Identification'>('All');

  const [regionFilter, setRegionFilter] = useState<
    'All' | 'National' | 'England' | 'Scotland' | 'Wales' | 'Northern Ireland'
  >('All');

  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [copiedGpLetter, setCopiedGpLetter] = useState(false);

  // Progressive disclosure state for guidance blocks & letter templates
  const [openBlocks, setOpenBlocks] = useState<Record<string, boolean>>({});

  // Reset open blocks whenever the user switches to a different guide section
  useEffect(() => {
    const initial: Record<string, boolean> = {};
    section.blocks.forEach((blk, idx) => {
      initial[blk.id] = idx === 0; // First core section open by default for calm reading
    });
    initial['gp-referral-template'] = false;
    initial['deed-poll-template'] = false;
    initial['record-checklist'] = true;
    setOpenBlocks(initial);
  }, [sectionId, section.blocks]);

  // Expand all sections automatically if the user triggers browser print
  useEffect(() => {
    const handleBeforePrint = () => {
      const allOpen: Record<string, boolean> = {};
      section.blocks.forEach((blk) => {
        allOpen[blk.id] = true;
      });
      allOpen['gp-referral-template'] = true;
      allOpen['deed-poll-template'] = true;
      allOpen['record-checklist'] = true;
      setOpenBlocks(allOpen);
    };
    window.addEventListener('beforeprint', handleBeforePrint);
    return () => window.removeEventListener('beforeprint', handleBeforePrint);
  }, [section.blocks]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedSteps));
    } catch {
      // Ignore storage errors if private browsing blocks localStorage
    }
  }, [checkedSteps]);

  const toggleBlock = (id: string) => {
    setOpenBlocks((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const jumpToAndOpen = (id: string) => {
    setOpenBlocks((prev) => ({ ...prev, [id]: true }));
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const expandAllBlocks = () => {
    const allOpen: Record<string, boolean> = {};
    section.blocks.forEach((blk) => {
      allOpen[blk.id] = true;
    });
    allOpen['gp-referral-template'] = true;
    allOpen['deed-poll-template'] = true;
    allOpen['record-checklist'] = true;
    setOpenBlocks(allOpen);
  };

  const collapseAllBlocks = () => {
    const allClosed: Record<string, boolean> = {};
    section.blocks.forEach((blk) => {
      allClosed[blk.id] = false;
    });
    allClosed['gp-referral-template'] = false;
    allClosed['deed-poll-template'] = false;
    allClosed['record-checklist'] = false;
    setOpenBlocks(allClosed);
  };

  const toggleChecklistItem = (id: string) => {
    setCheckedSteps((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetChecklist = () => {
    setCheckedSteps({});
  };

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(UNENROLLED_DEED_POLL_TEMPLATE);
      setCopiedTemplate(true);
      setTimeout(() => setCopiedTemplate(false), 2500);
    } catch {
      setCopiedTemplate(false);
    }
  };

  const handleCopyGpLetter = async () => {
    try {
      await navigator.clipboard.writeText(GP_REFERRAL_LETTER_TEMPLATE);
      setCopiedGpLetter(true);
      setTimeout(() => setCopiedGpLetter(false), 2500);
    } catch {
      setCopiedGpLetter(false);
    }
  };

  const currentIdx = SECTION_ORDER.indexOf(sectionId);
  const prevSectionId = currentIdx > 0 ? SECTION_ORDER[currentIdx - 1] : null;
  const nextSectionId = currentIdx < SECTION_ORDER.length - 1 ? SECTION_ORDER[currentIdx + 1] : null;

  const filteredMyths =
    mythFilter === 'All'
      ? MYTH_ITEMS
      : MYTH_ITEMS.filter((item) => item.category === mythFilter);

  const filteredOrgs =
    regionFilter === 'All'
      ? SUPPORT_ORGANISATIONS
      : SUPPORT_ORGANISATIONS.filter((org) => org.region === regionFilter);

  const completedCount = NAME_CHANGE_CHECKLIST_ITEMS.filter((i) => checkedSteps[i.id]).length;
  const anyBlockOpen =
    section.blocks.some((b) => openBlocks[b.id]) ||
    (sectionId === 'healthcare' && openBlocks['gp-referral-template']) ||
    (sectionId === 'change-names' &&
      (openBlocks['deed-poll-template'] || openBlocks['record-checklist']));

  return (
    <article className="space-y-10">
      {/* Breadcrumb & Page Header */}
      <header className="max-w-3xl space-y-4">
        <nav aria-label="Breadcrumb" className="no-print text-sm text-[#475569] dark:text-slate-400">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-[#2A6F68] dark:text-teal-300 hover:text-[#1F554F] dark:hover:text-teal-200 underline underline-offset-4 cursor-pointer font-medium"
          >
            Home
          </button>
          <span aria-hidden="true" className="mx-2">/</span>
          <span className="font-medium text-[#1E3A4C] dark:text-slate-200">{section.title}</span>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-[#475569] dark:text-slate-400">
            <span>UK Guidance</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>Last verified {section.lastVerified}</span>
          </p>

          <button
            type="button"
            onClick={() => {
              expandAllBlocks();
              setTimeout(() => window.print(), 100);
            }}
            className="no-print inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-[#1E3A4C] dark:text-slate-100 hover:border-[#2A6F68] hover:text-[#2A6F68] dark:hover:bg-slate-800 transition-colors min-h-[38px] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5 text-[#2A6F68] dark:text-teal-300" aria-hidden="true" />
            <span>Print or Save PDF</span>
          </button>
        </div>

        <h1 className="font-display text-4xl sm:text-[2.75rem] font-semibold leading-tight text-[#1E3A4C] dark:text-slate-50">
          {section.title}
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed text-[#1E293B] dark:text-slate-200">
          {section.intro}
        </p>
      </header>

      {/* Main Content + Sidebar Table of Contents on Desktop */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Table of Contents (On-page anchor navigation) */}
        <aside className="no-print lg:col-span-3 lg:sticky lg:top-20 rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-slate-400 mb-3">
            On this page
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                type="button"
                onClick={() => jumpToAndOpen('in-brief')}
                className="block w-full text-left py-1 text-[#1E293B] dark:text-slate-300 hover:text-[#2A6F68] dark:hover:text-teal-300 hover:underline underline-offset-4 cursor-pointer font-medium"
              >
                In brief
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToAndOpen('recent-developments')}
                className="block w-full text-left py-1 text-[#2A6F68] dark:text-teal-300 font-semibold hover:underline underline-offset-4 cursor-pointer"
              >
                Recent UK Developments
              </button>
            </li>
            {sectionId === 'myth-busting' && (
              <li>
                <button
                  type="button"
                  onClick={() => jumpToAndOpen('myth-vs-fact')}
                  className="block w-full text-left py-1 text-[#1E293B] dark:text-slate-300 hover:text-[#2A6F68] dark:hover:text-teal-300 hover:underline underline-offset-4 cursor-pointer"
                >
                  Common Myths &amp; Facts
                </button>
              </li>
            )}
            {sectionId === 'support' && (
              <li>
                <button
                  type="button"
                  onClick={() => jumpToAndOpen('organisation-directory')}
                  className="block w-full text-left py-1 text-[#1E293B] dark:text-slate-300 hover:text-[#2A6F68] dark:hover:text-teal-300 hover:underline underline-offset-4 cursor-pointer"
                >
                  UK Organisations Directory
                </button>
              </li>
            )}
            {section.blocks.map((block) => (
              <li key={block.id}>
                <button
                  type="button"
                  onClick={() => jumpToAndOpen(block.id)}
                  className="block w-full text-left py-1 text-[#1E293B] dark:text-slate-300 hover:text-[#2A6F68] dark:hover:text-teal-300 hover:underline underline-offset-4 cursor-pointer"
                >
                  {block.heading}
                </button>
              </li>
            ))}
            {sectionId === 'healthcare' && (
              <li>
                <button
                  type="button"
                  onClick={() => jumpToAndOpen('gp-referral-template')}
                  className="block w-full text-left py-1 text-[#1E293B] dark:text-slate-300 hover:text-[#2A6F68] dark:hover:text-teal-300 hover:underline underline-offset-4 cursor-pointer"
                >
                  Simple GP Referral Letter
                </button>
              </li>
            )}
            {sectionId === 'change-names' && (
              <>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToAndOpen('deed-poll-template')}
                    className="block w-full text-left py-1 text-[#1E293B] dark:text-slate-300 hover:text-[#2A6F68] dark:hover:text-teal-300 hover:underline underline-offset-4 cursor-pointer"
                  >
                    Unenrolled Deed Poll Wording
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToAndOpen('record-checklist')}
                    className="block w-full text-left py-1 text-[#1E293B] dark:text-slate-300 hover:text-[#2A6F68] dark:hover:text-teal-300 hover:underline underline-offset-4 cursor-pointer"
                  >
                    Record Update Checklist
                  </button>
                </li>
              </>
            )}
          </ul>
        </aside>

        {/* Guidance Reading Column */}
        <div className="lg:col-span-9 space-y-8 max-w-3xl">
          {/* Quick "In brief" 15-second summary box */}
          <section
            id="in-brief"
            aria-labelledby="in-brief-heading"
            className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 space-y-3"
          >
            <h2 id="in-brief-heading" className="font-display text-lg font-semibold text-[#1E3A4C] dark:text-slate-100">
              In brief (key points)
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-base text-[#1E293B] dark:text-slate-200">
              {section.inBrief.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </section>

          {/* Highlighted Recent UK Developments Callout Box (#F0F7F4 Soft Sage tint with #2A6F68 left border) */}
          <section
            id="recent-developments"
            aria-labelledby="recent-dev-heading"
            className="rounded-r-lg border border-[#D4E6DF] dark:border-teal-400/30 border-l-4 border-l-[#2A6F68] dark:border-l-teal-400 bg-[#F0F7F4] dark:bg-teal-950/40 p-6 sm:p-7 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#1E3A4C] dark:text-teal-200">
                <Info className="h-5 w-5 text-[#2A6F68] dark:text-teal-300 shrink-0" aria-hidden="true" />
                <h2 id="recent-dev-heading" className="font-display text-xl sm:text-2xl font-semibold text-[#1E3A4C] dark:text-teal-100">
                  {section.recentDevelopments.title}
                </h2>
              </div>
              <span className="text-xs font-semibold tabular-nums text-[#2A6F68] dark:text-teal-300">
                {section.recentDevelopments.date}
              </span>
            </div>

            <p className="text-base leading-relaxed text-[#1E293B] dark:text-slate-200">
              {section.recentDevelopments.summary}
            </p>

            <ul className="list-disc pl-5 space-y-2 text-base leading-relaxed text-[#1E293B] dark:text-slate-200">
              {section.recentDevelopments.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>

            <div className="pt-2 border-t border-[#D4E6DF] dark:border-teal-400/20 flex flex-wrap gap-x-5 gap-y-2">
              {section.recentDevelopments.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A6F68] dark:text-teal-300 underline underline-offset-4 hover:text-[#1F554F] dark:hover:text-teal-100 py-1"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          {/* Interactive Module 1: Myth-busting filter + cards */}
          {sectionId === 'myth-busting' && (
            <section id="myth-vs-fact" aria-labelledby="myth-vs-fact-heading" className="space-y-6 pt-2">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 id="myth-vs-fact-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A4C] dark:text-slate-50">
                  Common Myths &amp; Evidence-Based Facts
                </h2>

                <div
                  role="group"
                  aria-label="Filter myths by topic"
                  className="no-print inline-flex flex-wrap gap-1 rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F1F5F9] dark:bg-slate-900 p-1"
                >
                  {(['All', 'Law & Rights', 'Healthcare', 'Identification'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={mythFilter === cat}
                      onClick={() => setMythFilter(cat)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors min-h-[36px] whitespace-nowrap shrink-0 cursor-pointer ${
                        mythFilter === cat
                          ? 'bg-[#2A6F68] dark:bg-teal-400 text-white dark:text-slate-950'
                          : 'text-[#1E293B] dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                {filteredMyths.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 space-y-4"
                  >
                    <p className="text-xs font-medium text-[#475569] dark:text-slate-400">
                      Topic: {item.category}
                    </p>

                    <div className="space-y-1.5">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                        Common Misconception
                      </h3>
                      <p className="font-display text-lg sm:text-xl font-medium text-[#1E3A4C] dark:text-slate-100">
                        “{item.myth}”
                      </p>
                    </div>

                    <div className="border-t border-[#E2E8F0] dark:border-slate-800 pt-4 space-y-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2A6F68] dark:text-teal-300">
                        Verified UK Fact
                      </h4>
                      <p className="text-base sm:text-lg font-semibold text-[#1E3A4C] dark:text-slate-50">
                        {item.fact}
                      </p>
                      <p className="text-base leading-relaxed text-[#1E293B] dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>

                    <div className="pt-1">
                      <a
                        href={item.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A6F68] dark:text-teal-300 underline underline-offset-4 hover:text-[#1F554F] dark:hover:text-teal-200 py-1"
                      >
                        <span>Source: {item.source.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Interactive Module 2: Support Organisations Directory */}
          {sectionId === 'support' && (
            <section id="organisation-directory" aria-labelledby="org-dir-heading" className="space-y-6 pt-2">
              <div className="space-y-4">
                <h2 id="org-dir-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A4C] dark:text-slate-50">
                  Vetted UK Organisations &amp; Helplines
                </h2>

                <div
                  role="group"
                  aria-label="Filter support organisations by UK nation"
                  className="no-print inline-flex flex-wrap gap-1 rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F1F5F9] dark:bg-slate-900 p-1"
                >
                  {(
                    ['All', 'National', 'England', 'Scotland', 'Wales', 'Northern Ireland'] as const
                  ).map((region) => (
                    <button
                      key={region}
                      type="button"
                      aria-pressed={regionFilter === region}
                      onClick={() => setRegionFilter(region)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors min-h-[36px] whitespace-nowrap shrink-0 cursor-pointer ${
                        regionFilter === region
                          ? 'bg-[#2A6F68] dark:bg-teal-400 text-white dark:text-slate-950'
                          : 'text-[#1E293B] dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800'
                      }`}
                    >
                      {region === 'All' ? 'All UK' : region}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredOrgs.map((org) => (
                  <div
                    key={org.id}
                    className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 space-y-4"
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-[#475569] dark:text-slate-400">
                        <span>{org.region}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{org.focus}</span>
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#1E3A4C] dark:text-slate-50">
                        {org.name}
                      </h3>
                      <p className="text-base leading-relaxed text-[#1E293B] dark:text-slate-300">
                        {org.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-[#E2E8F0] dark:border-slate-800 text-sm">
                      {org.phone && (
                        <div className="flex flex-wrap items-center gap-2 text-[#1E293B] dark:text-slate-200">
                          <Phone className="h-4 w-4 text-[#2A6F68] dark:text-teal-300 shrink-0" aria-hidden="true" />
                          <a
                            href={`tel:${org.phone.replace(/\s+/g, '')}`}
                            className="font-semibold tabular-nums text-[#2A6F68] dark:text-teal-300 underline underline-offset-2"
                          >
                            {org.phone}
                          </a>
                          {org.hours && (
                            <span className="text-xs text-[#475569] dark:text-slate-400">
                              ({org.hours})
                            </span>
                          )}
                        </div>
                      )}

                      <div>
                        <a
                          href={org.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-[#2A6F68] dark:text-teal-300 underline underline-offset-4 hover:text-[#1F554F] dark:hover:text-teal-200 py-1"
                        >
                          <span>Visit {org.websiteLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Expand / Collapse all guidance controls */}
          <div className="no-print flex items-center justify-between border-t border-[#E2E8F0] dark:border-slate-800 pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#475569] dark:text-slate-400">
              Detailed Guidance
            </h2>
            <button
              type="button"
              onClick={anyBlockOpen ? collapseAllBlocks : expandAllBlocks}
              className="text-sm font-semibold text-[#2A6F68] dark:text-teal-300 underline underline-offset-4 hover:text-[#1F554F] dark:hover:text-teal-200 min-h-[40px] px-2 cursor-pointer"
            >
              {anyBlockOpen ? 'Collapse all sections' : 'Expand all sections'}
            </button>
          </div>

          {/* Progressive Disclosure Guidance Accordions */}
          <div className="space-y-4">
            {section.blocks.map((block) => {
              const isOpen = Boolean(openBlocks[block.id]);
              return (
                <section
                  key={block.id}
                  id={block.id}
                  aria-labelledby={`${block.id}-heading`}
                  className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/75"
                >
                  <button
                    type="button"
                    onClick={() => toggleBlock(block.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${block.id}-panel`}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left hover:bg-[#F8FAFC] dark:hover:bg-slate-900 rounded-lg transition-colors cursor-pointer min-h-[60px]"
                  >
                    <h2
                      id={`${block.id}-heading`}
                      className="font-display text-xl sm:text-2xl font-semibold text-[#1E3A4C] dark:text-slate-50"
                    >
                      {block.heading}
                    </h2>
                    <span className="no-print inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A6F68] dark:text-teal-300 shrink-0">
                      <span className="hidden sm:inline">{isOpen ? 'Hide' : 'Show'}</span>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`${block.id}-panel`}
                      className="border-t border-[#E2E8F0] dark:border-slate-800 px-5 py-5 sm:px-6 sm:py-6 space-y-5"
                    >
                      <div className="space-y-4 text-base sm:text-[1.05rem] text-[#1E293B] dark:text-slate-200">
                        {block.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>

                      {block.bullets && (
                        <ul className="list-disc pl-5 space-y-2.5 text-base sm:text-[1.05rem] text-[#1E293B] dark:text-slate-200">
                          {block.bullets.map((b, idx) => (
                            <li key={idx}>{b}</li>
                          ))}
                        </ul>
                      )}

                      {block.steps && (
                        <ol className="space-y-4 pt-1">
                          {block.steps.map((step, idx) => (
                            <li
                              key={idx}
                              className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-5 space-y-1.5"
                            >
                              <h3 className="font-display text-lg font-semibold text-[#1E3A4C] dark:text-slate-50">
                                {step.title}
                              </h3>
                              <p className="text-base text-[#1E293B] dark:text-slate-300">
                                {step.detail}
                              </p>
                            </li>
                          ))}
                        </ol>
                      )}

                      {block.comparison && (
                        <>
                          {/* Mobile stacked cards (no horizontal scroll) */}
                          <div className="md:hidden space-y-3">
                            {block.comparison.rows.map((row, rIdx) => (
                              <div
                                key={rIdx}
                                className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-4 space-y-2.5"
                              >
                                <h3 className="font-display text-base font-semibold text-[#1E3A4C] dark:text-slate-100">
                                  {row[0]}
                                </h3>
                                {row.slice(1).map((cell, cOffset) => (
                                  <div key={cOffset} className="space-y-0.5 text-sm">
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                                      {block.comparison?.headers[cOffset + 1]}
                                    </span>
                                    <p className="text-base text-[#1E293B] dark:text-slate-300">
                                      {cell}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>

                          {/* Desktop comparison table */}
                          <div className="hidden md:block overflow-x-auto rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/70">
                            <table className="w-full text-left text-sm sm:text-base border-collapse">
                              <thead className="border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F1F5F9] dark:bg-slate-900">
                                <tr>
                                  {block.comparison.headers.map((header) => (
                                    <th
                                      key={header}
                                      scope="col"
                                      className="px-4 py-3 font-semibold text-[#1E3A4C] dark:text-slate-100"
                                    >
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800">
                                {block.comparison.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`px-4 py-3.5 align-top leading-relaxed ${
                                          cIdx === 0
                                            ? 'font-semibold text-[#1E3A4C] dark:text-slate-100 min-w-[140px] max-w-[220px]'
                                            : 'text-[#1E293B] dark:text-slate-300'
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </>
                      )}

                      {block.links && block.links.length > 0 && (
                        <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2">
                          {block.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A6F68] dark:text-teal-300 underline underline-offset-4 hover:text-[#1F554F] dark:hover:text-teal-200 py-1"
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </section>
              );
            })}

            {/* Healthcare Helper: Expandable Copyable GP Referral Letter Template */}
            {sectionId === 'healthcare' && (
              <section
                id="gp-referral-template"
                aria-labelledby="gp-referral-template-heading"
                className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/75"
              >
                <button
                  type="button"
                  onClick={() => toggleBlock('gp-referral-template')}
                  aria-expanded={Boolean(openBlocks['gp-referral-template'])}
                  aria-controls="gp-referral-template-panel"
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left hover:bg-[#F8FAFC] dark:hover:bg-slate-900 rounded-lg transition-colors cursor-pointer min-h-[60px]"
                >
                  <h2
                    id="gp-referral-template-heading"
                    className="font-display text-xl sm:text-2xl font-semibold text-[#1E3A4C] dark:text-slate-50"
                  >
                    Simple GP Referral Request Letter
                  </h2>
                  <span className="no-print inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A6F68] dark:text-teal-300 shrink-0">
                    <span className="hidden sm:inline">
                      {openBlocks['gp-referral-template'] ? 'Hide' : 'Show'}
                    </span>
                    {openBlocks['gp-referral-template'] ? (
                      <ChevronUp className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {openBlocks['gp-referral-template'] && (
                  <div
                    id="gp-referral-template-panel"
                    className="border-t border-[#E2E8F0] dark:border-slate-800 px-5 py-5 sm:px-6 sm:py-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-base text-[#1E293B] dark:text-slate-300 max-w-xl">
                        A short, simple template you can adapt and send to your GP surgery when asking for an adult NHS gender service referral. (Drafted with AI assistance—fill in the bracketed details before sending.)
                      </p>

                      <button
                        type="button"
                        onClick={handleCopyGpLetter}
                        className="no-print inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-[#1E3A4C] dark:text-slate-100 hover:border-[#2A6F68] hover:text-[#2A6F68] dark:hover:bg-slate-800 transition-colors min-h-[40px] cursor-pointer whitespace-nowrap"
                      >
                        {copiedGpLetter ? (
                          <>
                            <Check className="h-4 w-4 text-[#2A6F68] dark:text-teal-300" aria-hidden="true" />
                            <span>Copied letter</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 text-[#2A6F68] dark:text-teal-300" aria-hidden="true" />
                            <span>Copy letter</span>
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="overflow-x-auto rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-5 text-sm leading-relaxed text-[#1E293B] dark:text-slate-200 whitespace-pre-wrap font-sans">
                      {GP_REFERRAL_LETTER_TEMPLATE}
                    </pre>
                  </div>
                )}
              </section>
            )}

            {/* Change Names Helpers: Expandable Deed Poll Template + Interactive Checklist */}
            {sectionId === 'change-names' && (
              <>
                <section
                  id="deed-poll-template"
                  aria-labelledby="deed-poll-template-heading"
                  className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/75"
                >
                  <button
                    type="button"
                    onClick={() => toggleBlock('deed-poll-template')}
                    aria-expanded={Boolean(openBlocks['deed-poll-template'])}
                    aria-controls="deed-poll-template-panel"
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left hover:bg-[#F8FAFC] dark:hover:bg-slate-900 rounded-lg transition-colors cursor-pointer min-h-[60px]"
                  >
                    <h2
                      id="deed-poll-template-heading"
                      className="font-display text-xl sm:text-2xl font-semibold text-[#1E3A4C] dark:text-slate-50"
                    >
                      Standard Unenrolled Deed Poll Wording (England &amp; Wales / NI)
                    </h2>
                    <span className="no-print inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A6F68] dark:text-teal-300 shrink-0">
                      <span className="hidden sm:inline">
                        {openBlocks['deed-poll-template'] ? 'Hide' : 'Show'}
                      </span>
                      {openBlocks['deed-poll-template'] ? (
                        <ChevronUp className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {openBlocks['deed-poll-template'] && (
                    <div
                      id="deed-poll-template-panel"
                      className="border-t border-[#E2E8F0] dark:border-slate-800 px-5 py-5 sm:px-6 sm:py-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-base text-[#1E293B] dark:text-slate-300 max-w-xl">
                          If you are using an unenrolled deed poll in England, Wales, or Northern Ireland, copy and paste this wording, replace the bracketed details, print 3–5 copies, and sign in front of two independent adult witnesses (aged 18+, not close family living at your address). Alternatively, a Statutory Declaration signed before a solicitor, commissioner for oaths, or magistrate is also legally valid in England &amp; Wales (and standard in Scotland)—note that the standard statutory fee covers witnessing only, whereas asking them to draft, check, or print the document incurs separate legal fees (often £50–£150+).
                        </p>

                        <button
                          type="button"
                          onClick={handleCopyTemplate}
                          className="no-print inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-[#1E3A4C] dark:text-slate-100 hover:border-[#2A6F68] hover:text-[#2A6F68] dark:hover:bg-slate-800 transition-colors min-h-[40px] cursor-pointer whitespace-nowrap"
                        >
                          {copiedTemplate ? (
                            <>
                              <Check className="h-4 w-4 text-[#2A6F68] dark:text-teal-300" aria-hidden="true" />
                              <span>Copied wording</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4 text-[#2A6F68] dark:text-teal-300" aria-hidden="true" />
                              <span>Copy wording</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="overflow-x-auto rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-5 text-sm leading-relaxed text-[#1E293B] dark:text-slate-200 whitespace-pre-wrap font-sans">
                        {UNENROLLED_DEED_POLL_TEMPLATE}
                      </pre>
                    </div>
                  )}
                </section>

                <section
                  id="record-checklist"
                  aria-labelledby="record-checklist-heading"
                  className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900/75"
                >
                  <button
                    type="button"
                    onClick={() => toggleBlock('record-checklist')}
                    aria-expanded={Boolean(openBlocks['record-checklist'])}
                    aria-controls="record-checklist-panel"
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left hover:bg-[#F8FAFC] dark:hover:bg-slate-900 rounded-lg transition-colors cursor-pointer min-h-[60px]"
                  >
                    <div>
                      <h2
                        id="record-checklist-heading"
                        className="font-display text-xl sm:text-2xl font-semibold text-[#1E3A4C] dark:text-slate-50"
                      >
                        Interactive Record Update Checklist
                      </h2>
                      <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 tabular-nums mt-0.5">
                        {completedCount} of {NAME_CHANGE_CHECKLIST_ITEMS.length} steps ticked (saved only in this browser)
                      </p>
                    </div>
                    <span className="no-print inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A6F68] dark:text-teal-300 shrink-0">
                      <span className="hidden sm:inline">
                        {openBlocks['record-checklist'] ? 'Hide' : 'Show'}
                      </span>
                      {openBlocks['record-checklist'] ? (
                        <ChevronUp className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {openBlocks['record-checklist'] && (
                    <div
                      id="record-checklist-panel"
                      className="border-t border-[#E2E8F0] dark:border-slate-800 px-5 py-5 sm:px-6 sm:py-6 space-y-4"
                    >
                      {completedCount > 0 && (
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={resetChecklist}
                            className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-[#2A6F68] dark:text-teal-300 underline underline-offset-4 hover:text-[#1F554F] dark:hover:text-teal-200 min-h-[36px] px-2 cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Reset checklist</span>
                          </button>
                        </div>
                      )}

                      <ul className="divide-y divide-[#E2E8F0] dark:divide-slate-800 rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950">
                        {NAME_CHANGE_CHECKLIST_ITEMS.map((item) => {
                          const checked = Boolean(checkedSteps[item.id]);
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onClick={() => toggleChecklistItem(item.id)}
                                aria-pressed={checked}
                                className="w-full flex items-start gap-3.5 px-4 py-4 text-left hover:bg-white dark:hover:bg-slate-800/60 transition-colors cursor-pointer min-h-[52px]"
                              >
                                {checked ? (
                                  <CheckSquare
                                    className="h-5 w-5 text-[#2A6F68] dark:text-teal-300 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Square
                                    className="h-5 w-5 text-[#475569] dark:text-slate-500 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                )}
                                <span
                                  className={`text-base ${
                                    checked
                                      ? 'line-through text-[#475569] dark:text-slate-400'
                                      : 'text-[#1E293B] dark:text-slate-100'
                                  }`}
                                >
                                  {item.label}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </section>
              </>
            )}
          </div>

          {/* Prev / Next Section Navigation */}
          <nav
            aria-label="Section pagination"
            className="no-print border-t border-[#E2E8F0] dark:border-slate-800 pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            {prevSectionId ? (
              <button
                type="button"
                onClick={() => onNavigate(prevSectionId)}
                className="inline-flex items-center gap-2 text-left rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 hover:border-[#2A6F68] dark:hover:border-teal-400 transition-colors cursor-pointer min-h-[48px]"
              >
                <ArrowLeft className="h-4 w-4 text-[#2A6F68] dark:text-teal-300 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#475569] dark:text-slate-400">Previous guide</span>
                  <span className="font-semibold text-base text-[#1E3A4C] dark:text-slate-100">
                    {GUIDANCE_SECTIONS[prevSectionId].title}
                  </span>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextSectionId && (
              <button
                type="button"
                onClick={() => onNavigate(nextSectionId)}
                className="inline-flex items-center justify-end gap-2 text-right rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 hover:border-[#2A6F68] dark:hover:border-teal-400 transition-colors cursor-pointer min-h-[48px]"
              >
                <div>
                  <span className="block text-xs text-[#475569] dark:text-slate-400">Next guide</span>
                  <span className="font-semibold text-base text-[#1E3A4C] dark:text-slate-100">
                    {GUIDANCE_SECTIONS[nextSectionId].title}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-[#2A6F68] dark:text-teal-300 shrink-0" aria-hidden="true" />
              </button>
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
