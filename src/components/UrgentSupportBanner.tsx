import { PhoneCall } from 'lucide-react';
import { CRISIS_HELPLINES } from '../data/guidanceData';

export function UrgentSupportBanner() {
  return (
    <section
      aria-label="Urgent Support and Crisis Helplines"
      className="border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F0F7F4] dark:bg-slate-900/90"
    >
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1E3A4C] dark:text-teal-200 shrink-0">
            <PhoneCall className="h-4 w-4 text-[#2A6F68] dark:text-teal-300 shrink-0" aria-hidden="true" />
            <span>Urgent Support &amp; Crisis Helplines (UK):</span>
          </div>

          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:gap-x-5 lg:gap-y-1.5 text-xs sm:text-sm">
            {CRISIS_HELPLINES.map((line) => (
              <li key={line.name} className="flex items-baseline gap-1.5 text-[#1E293B] dark:text-slate-200">
                <span className="font-semibold text-[#1E3A4C] dark:text-slate-100">
                  {line.name}:
                </span>
                <a
                  href={line.telHref}
                  className="font-semibold tabular-nums text-[#2A6F68] dark:text-teal-300 underline decoration-[#2A6F68]/50 underline-offset-2 hover:text-[#1F554F] dark:hover:text-teal-200 py-0.5"
                >
                  {line.number}
                </a>
                <span className="text-[#475569] dark:text-slate-400 text-xs">
                  ({line.availability})
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
