import { SITE_CONFIG } from '../config/siteConfig';
import { HighlightHeading } from './HighlightHeading';

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="titulo-como-funciona"
      className="relative z-10 scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <div id="titulo-como-funciona">
            <HighlightHeading
              as="h2"
              text={SITE_CONFIG.howItWorks.title}
              className="text-[32px] leading-[1.16] tracking-[-0.02em] sm:text-[40px] lg:text-[44px]"
            />
          </div>
        </div>

        <ol className="relative mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {SITE_CONFIG.howItWorks.steps.map((step) => (
            <li
              key={step.number}
              className="card-surface flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[15px] tabular-nums text-[#bde4fd]">
                    {step.number}
                  </span>
                  <span
                    className="h-px flex-1 bg-gradient-to-r from-[rgba(208,190,253,0.45)] to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-[22px] leading-[1.25] text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-[18px] leading-[1.6] text-[#d8d2ec]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
