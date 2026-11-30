import { useState } from 'react';
import { SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import { QuickExitTarget } from './Header';

export type TextSizeOption = 'standard' | 'large' | 'xlarge';
export type ThemeOption = 'calm' | 'crisp' | 'dark';
export type FontStyleOption = 'editorial' | 'plain';
export type LineSpacingOption = 'standard' | 'relaxed';

interface AccessibilityBarProps {
  textSize: TextSizeOption;
  onTextSizeChange: (size: TextSizeOption) => void;
  theme: ThemeOption;
  onThemeChange: (theme: ThemeOption) => void;
  fontStyle: FontStyleOption;
  onFontStyleChange: (font: FontStyleOption) => void;
  lineSpacing: LineSpacingOption;
  onLineSpacingChange: (spacing: LineSpacingOption) => void;
  quickExitTarget: QuickExitTarget;
  onQuickExitTargetChange: (target: QuickExitTarget) => void;
  onResetAll: () => void;
}

export function AccessibilityBar({
  textSize,
  onTextSizeChange,
  theme,
  onThemeChange,
  fontStyle,
  onFontStyleChange,
  lineSpacing,
  onLineSpacingChange,
  quickExitTarget,
  onQuickExitTargetChange,
  onResetAll,
}: AccessibilityBarProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      aria-label="Accessibility and display preferences"
      className="border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F1F5F9] dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls="accessibility-controls-panel"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1E3A4C] dark:text-slate-200 hover:text-[#2A6F68] dark:hover:text-teal-300 min-h-[44px] cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#2A6F68] dark:text-teal-300" aria-hidden="true" />
            <span>Reading &amp; Accessibility Options</span>
            {expanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div className="hidden sm:flex items-center gap-3 text-xs text-[#475569] dark:text-slate-400">
            <span>
              Text:{' '}
              <strong className="font-medium text-[#1E293B] dark:text-slate-200 capitalize">
                {textSize === 'xlarge' ? 'Extra Large' : textSize}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Spacing:{' '}
              <strong className="font-medium text-[#1E293B] dark:text-slate-200 capitalize">
                {lineSpacing}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Contrast:{' '}
              <strong className="font-medium text-[#1E293B] dark:text-slate-200">
                {theme === 'calm' ? 'Soft Off-White' : theme === 'crisp' ? 'Crisp White' : 'High Contrast Dark'}
              </strong>
            </span>
          </div>
        </div>

        {expanded && (
          <div
            id="accessibility-controls-panel"
            className="mt-2 border-t border-[#E2E8F0] dark:border-slate-800 pt-4 pb-3 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {/* Text size */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1E3A4C] dark:text-slate-300">
                Text Size
              </p>
              <div className="inline-flex flex-wrap rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-950 p-0.5">
                {(
                  [
                    { id: 'standard', label: 'Standard' },
                    { id: 'large', label: 'Large' },
                    { id: 'xlarge', label: 'XL' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={textSize === opt.id}
                    onClick={() => onTextSizeChange(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors min-h-[36px] whitespace-nowrap shrink-0 cursor-pointer ${
                      textSize === opt.id
                        ? 'bg-[#2A6F68] dark:bg-teal-400 text-white dark:text-slate-950'
                        : 'text-[#1E293B] dark:text-slate-300 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Line spacing */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1E3A4C] dark:text-slate-300">
                Line Spacing
              </p>
              <div className="inline-flex flex-wrap rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-950 p-0.5">
                {(
                  [
                    { id: 'standard', label: 'Standard' },
                    { id: 'relaxed', label: 'Relaxed' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={lineSpacing === opt.id}
                    onClick={() => onLineSpacingChange(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors min-h-[36px] whitespace-nowrap shrink-0 cursor-pointer ${
                      lineSpacing === opt.id
                        ? 'bg-[#2A6F68] dark:bg-teal-400 text-white dark:text-slate-950'
                        : 'text-[#1E293B] dark:text-slate-300 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contrast / Theme */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1E3A4C] dark:text-slate-300">
                Display Contrast
              </p>
              <div className="inline-flex flex-wrap rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-950 p-0.5">
                {(
                  [
                    { id: 'calm', label: 'Calm' },
                    { id: 'crisp', label: 'White' },
                    { id: 'dark', label: 'Dark' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={theme === opt.id}
                    onClick={() => onThemeChange(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors min-h-[36px] whitespace-nowrap shrink-0 cursor-pointer ${
                      theme === opt.id
                        ? 'bg-[#2A6F68] dark:bg-teal-400 text-white dark:text-slate-950'
                        : 'text-[#1E293B] dark:text-slate-300 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Font style */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1E3A4C] dark:text-slate-300">
                Heading Typeface
              </p>
              <div className="inline-flex flex-wrap rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-950 p-0.5">
                {(
                  [
                    { id: 'plain', label: 'Plain Sans' },
                    { id: 'editorial', label: 'Editorial' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={fontStyle === opt.id}
                    onClick={() => onFontStyleChange(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors min-h-[36px] whitespace-nowrap shrink-0 cursor-pointer ${
                      fontStyle === opt.id
                        ? 'bg-[#2A6F68] dark:bg-teal-400 text-white dark:text-slate-950'
                        : 'text-[#1E293B] dark:text-slate-300 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Exit destination + Reset */}
            <div className="sm:col-span-2 flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#1E3A4C] dark:text-slate-300">
                  Quick Exit Goes To
                </p>
                <div className="inline-flex flex-wrap rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-950 p-0.5">
                  {(
                    [
                      { id: 'bbc', label: 'BBC News' },
                      { id: 'google', label: 'Google' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={quickExitTarget === opt.id}
                      onClick={() => onQuickExitTargetChange(opt.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors min-h-[36px] whitespace-nowrap shrink-0 cursor-pointer ${
                        quickExitTarget === opt.id
                          ? 'bg-[#2A6F68] dark:bg-teal-400 text-white dark:text-slate-950'
                          : 'text-[#1E293B] dark:text-slate-300 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={onResetAll}
                className="text-xs font-semibold text-[#2A6F68] dark:text-teal-300 underline underline-offset-4 hover:text-[#1F554F] dark:hover:text-teal-200 min-h-[36px] px-2 cursor-pointer whitespace-nowrap"
              >
                Reset to defaults
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
