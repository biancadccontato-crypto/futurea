import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { HighlightHeading } from './HighlightHeading';

export function AboutSection() {
  return (
    <section
      aria-labelledby="titulo-quem-faz"
      className="relative z-10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="panel-surface relative overflow-hidden p-7 sm:p-10 lg:p-14">
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, #bde4fd 0%, #8c7ae5 50%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          <div className="relative max-w-[68ch]">
            <div id="titulo-quem-faz">
              <HighlightHeading
                as="h2"
                text={SITE_CONFIG.about.title}
                className="text-[32px] leading-[1.16] tracking-[-0.02em] sm:text-[40px] lg:text-[44px]"
              />
            </div>

            <p className="mt-6 text-[18px] leading-[1.6] text-[#d8d2ec] sm:text-[19px]">
              {SITE_CONFIG.about.text}
            </p>

            <div className="mt-8">
              <a
                href={SITE_CONFIG.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-holo inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-[16px] whitespace-nowrap"
              >
                <span>{SITE_CONFIG.about.portfolioLinkLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#bde4fd]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
