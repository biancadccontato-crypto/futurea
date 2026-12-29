import { useState } from 'react';
import { Check, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { HighlightHeading } from './HighlightHeading';

type ComparisonMode = 'before' | 'after';

export function BeforeAfterSection() {
  const [mode, setMode] = useState<ComparisonMode>('before');

  const steps =
    mode === 'before'
      ? SITE_CONFIG.beforeAfter.beforeSteps
      : SITE_CONFIG.beforeAfter.afterSteps;

  return (
    <section
      aria-labelledby="titulo-antes-depois"
      className="relative z-10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div id="titulo-antes-depois" className="max-w-2xl">
            <HighlightHeading
              as="h2"
              text={SITE_CONFIG.beforeAfter.title}
              className="text-[32px] leading-[1.16] tracking-[-0.02em] sm:text-[40px] lg:text-[44px]"
            />
          </div>

          {/* Toggle switch between Hoje and Com automação */}
          <div
            role="tablist"
            aria-label="Comparação de rotina"
            className="inline-grid w-full grid-cols-2 rounded-[20px] border border-[rgba(216,210,236,0.22)] bg-[#160f21] p-1.5 sm:w-auto sm:inline-flex"
          >
            <button
              type="button"
              role="tab"
              id="tab-hoje"
              aria-selected={mode === 'before'}
              aria-controls="painel-comparacao"
              onClick={() => setMode('before')}
              className={`min-h-[44px] rounded-[16px] px-3 py-2 text-[15px] font-medium transition-all duration-150 sm:px-5 sm:text-[16px] whitespace-nowrap cursor-pointer ${
                mode === 'before'
                  ? 'text-[#160f21]'
                  : 'text-[#d8d2ec] hover:text-white'
              }`}
              style={
                mode === 'before'
                  ? {
                      backgroundImage:
                        'linear-gradient(90deg, #ffffff 0%, #ffffff 14%, #d0befd 55%, #8c7ae5 100%)',
                    }
                  : undefined
              }
            >
              {SITE_CONFIG.beforeAfter.toggleLabels.before}
            </button>

            <button
              type="button"
              role="tab"
              id="tab-automacao"
              aria-selected={mode === 'after'}
              aria-controls="painel-comparacao"
              onClick={() => setMode('after')}
              className={`min-h-[44px] rounded-[16px] px-3 py-2 text-[15px] font-medium transition-all duration-150 sm:px-5 sm:text-[16px] whitespace-nowrap cursor-pointer ${
                mode === 'after'
                  ? 'text-[#160f21]'
                  : 'text-[#d8d2ec] hover:text-white'
              }`}
              style={
                mode === 'after'
                  ? {
                      backgroundImage:
                        'linear-gradient(90deg, #ffffff 0%, #ffffff 14%, #d0befd 55%, #8c7ae5 100%)',
                    }
                  : undefined
              }
            >
              {SITE_CONFIG.beforeAfter.toggleLabels.after}
            </button>
          </div>
        </div>

        <div
          id="painel-comparacao"
          role="tabpanel"
          aria-labelledby={mode === 'before' ? 'tab-hoje' : 'tab-automacao'}
          className={`panel-surface mt-8 p-6 transition-colors duration-200 sm:p-9 lg:mt-10 lg:p-10 ${
            mode === 'after'
              ? 'border-[rgba(189,228,253,0.34)]'
              : 'border-[rgba(216,210,236,0.22)]'
          }`}
        >
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((stepText, index) => (
              <li
                key={`${mode}-${index}`}
                className="flex flex-col justify-between gap-4 border-b border-[rgba(216,210,236,0.14)] pb-6 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-mono text-[15px] tabular-nums ${
                      mode === 'after' ? 'text-[#bde4fd]' : 'text-[#8c7ae5]'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-[16px] border ${
                      mode === 'after'
                        ? 'border-[rgba(189,228,253,0.4)] bg-[rgba(189,228,253,0.1)] text-[#bde4fd]'
                        : 'border-[rgba(216,210,236,0.22)] bg-[rgba(255,255,255,0.03)] text-[#d8d2ec]'
                    }`}
                    aria-hidden="true"
                  >
                    {mode === 'after' ? (
                      <Check className="h-4 w-4" strokeWidth={2} />
                    ) : (
                      <Clock className="h-4 w-4" strokeWidth={2} />
                    )}
                  </span>
                </div>

                <p className="text-[18px] leading-[1.55] text-white">
                  {stepText}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-4 text-[15px] leading-[1.5] text-[#d8d2ec]/80">
          {SITE_CONFIG.beforeAfter.caption}
        </p>
      </div>
    </section>
  );
}
