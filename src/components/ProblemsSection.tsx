import { useState } from 'react';
import { Check } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { HighlightHeading } from './HighlightHeading';

export function ProblemsSection() {
  const [marked, setMarked] = useState<Record<string, boolean>>({});

  const toggleItem = (number: string) => {
    setMarked((prev) => ({
      ...prev,
      [number]: !prev[number],
    }));
  };

  const hasAnyMarked = Object.values(marked).some(Boolean);

  return (
    <section
      aria-labelledby="titulo-problemas"
      className="relative z-10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <div id="titulo-problemas">
            <HighlightHeading
              as="h2"
              text={SITE_CONFIG.problems.title}
              className="text-[32px] leading-[1.16] tracking-[-0.02em] sm:text-[40px] lg:text-[44px]"
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-6">
          {SITE_CONFIG.problems.items.map((item) => {
            const isMarked = Boolean(marked[item.number]);

            return (
              <button
                key={item.number}
                type="button"
                aria-pressed={isMarked}
                onClick={() => toggleItem(item.number)}
                className={`group flex min-h-[168px] w-full flex-col justify-between rounded-[20px] border p-6 text-left transition-all duration-200 sm:p-7 cursor-pointer ${
                  isMarked
                    ? 'border-[rgba(208,190,253,0.72)] bg-[#1f1533]'
                    : 'border-[rgba(216,210,236,0.22)] bg-[#160f21] hover:border-[rgba(208,190,253,0.45)]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-4">
                  <span
                    className={`font-mono text-[15px] tabular-nums transition-colors duration-150 ${
                      isMarked ? 'text-[#bde4fd]' : 'text-[#8c7ae5]'
                    }`}
                  >
                    {item.number}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] border transition-all duration-150 ${
                      isMarked
                        ? 'border-transparent text-[#160f21]'
                        : 'border-[rgba(216,210,236,0.34)] bg-transparent text-transparent group-hover:border-[rgba(208,190,253,0.6)]'
                    }`}
                    style={
                      isMarked
                        ? {
                            backgroundImage:
                              'linear-gradient(110deg, #ffffff 0%, #d0befd 55%, #bde4fd 100%)',
                          }
                        : undefined
                    }
                  >
                    <Check className="h-4 w-4" strokeWidth={2} />
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-[21px] leading-[1.28] text-white sm:text-[22px]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[18px] leading-[1.6] text-[#d8d2ec]">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <p
          className={`mt-9 text-[18px] leading-[1.6] transition-colors duration-200 ${
            hasAnyMarked ? 'text-[#bde4fd] font-medium' : 'text-[#d8d2ec]'
          }`}
        >
          {SITE_CONFIG.problems.closingLine}
        </p>
      </div>
    </section>
  );
}
