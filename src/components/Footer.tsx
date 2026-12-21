import { ExternalLink } from 'lucide-react';
import { PageId, REQUIRED_DISCLAIMER_PARAGRAPHS, SITE_META } from '../data/guidanceData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'myth-busting', label: 'Myth-busting' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'legal-rights', label: 'Legal Rights' },
  { id: 'change-names', label: 'Change Names' },
  { id: 'support', label: 'Support Organisations' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E2E8F0] dark:border-slate-800 bg-[#F1F5F9] dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
        {/* Top Footer Row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2 max-w-md">
            <p className="font-display text-xl font-semibold text-[#1E3A4C] dark:text-slate-50">
              {SITE_META.name}
            </p>
            <p className="text-sm sm:text-base text-[#1E293B] dark:text-slate-300">
              {SITE_META.tagline}. An independent UK resource maintained by{' '}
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
              .
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#475569] dark:text-slate-400">
              Last verified: {SITE_META.lastVerified}
            </p>
            <p className="text-xs text-[#475569] dark:text-slate-400">
              Created using Google AI Studio.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm sm:text-base">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-[#2A6F68] dark:text-teal-300 hover:text-[#1F554F] dark:hover:text-teal-200 underline underline-offset-4 py-1 cursor-pointer font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Updated Legal, Independence & AI Transparency Disclaimer */}
        <div className="border-t border-[#E2E8F0] dark:border-slate-800 pt-8 space-y-3 text-xs sm:text-sm leading-relaxed text-[#1E293B] dark:text-slate-300 max-w-4xl">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1E3A4C] dark:text-slate-100">
            Legal, Independence &amp; Content Transparency Disclaimer
          </h2>
          {REQUIRED_DISCLAIMER_PARAGRAPHS.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </footer>
  );
}
