import { PhoneCall } from 'lucide-react';
import { CRISIS_HELPLINES } from '../data/guidanceData';

export function UrgentSupportBanner() {
  return (
    <section
      aria-labelledby="urgent-support-heading"
      className="border-t border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F0F7F4] dark:bg-slate-900/90"
    >
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-6 space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div className="flex items-center gap-2 text-[#1E3A4C] dark:text-teal-200">
            <PhoneCall className="h-4 w-4 text-[#2A6F68] dark:text-teal-300 shrink-0" aria-hidden="true" />
            <h2
              id="urgent-support-heading"
              className="font-display text-lg sm:text-xl font-semibold text-[#1E3A4C] dark:text-slate-50"
            >
              Urgent Support &amp; Crisis Helplines (UK)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400">
            Free, confidential UK support if you need urgent help.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CRISIS_HELPLINES.map((line) => (
            <li
              key={line.name}
              className="flex flex-col justify-between gap-1.5 rounded-lg border border-[#D4E6DF] dark:border-slate-800 bg-white dark:bg-slate-950/70 px-4 py-3"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-semibold text-sm sm:text-base text-[#1E3A4C] dark:text-slate-100">
                  {line.name}
                </span>
                <a
                  href={line.telHref}
                  className="inline-flex items-center gap-1.5 text-base font-bold tabular-nums text-[#2A6F68] dark:text-teal-300 underline decoration-[#2A6F68]/50 underline-offset-4 hover:text-[#1F554F] dark:hover:text-teal-200 py-0.5 shrink-0"
                >
                  {line.number}
                </a>
              </div>
              <p className="text-xs leading-snug text-[#475569] dark:text-slate-400">
                <span className="font-medium text-[#1E293B] dark:text-slate-300">{line.availability}</span>
                <span aria-hidden="true"> · </span>
                <span>{line.note}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
