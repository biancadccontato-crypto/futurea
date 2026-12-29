import { useEffect, useState } from 'react';
import {
  ArrowDown,
  Cpu,
  Inbox,
  Send,
  TableProperties,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { HighlightHeading } from './HighlightHeading';
import { PerspectiveGrid } from './AmbientBackdrop';

interface HeroSectionProps {
  onRequestDiagnosis: () => void;
}

const FLOW_ICONS = [Inbox, Cpu, TableProperties, Send];

export function HeroSection({ onRequestDiagnosis }: HeroSectionProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % SITE_CONFIG.hero.flowSteps.length);
    }, 2200);

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.clearInterval(timer);
      }
    };
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      window.clearInterval(timer);
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return (
    <section
      id="topo"
      className="relative overflow-hidden pt-28 pb-24 sm:pt-32 sm:pb-28 lg:pt-40 lg:pb-36"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline, copy, CTAs */}
          <div className="lg:col-span-7">
            <HighlightHeading
              as="h1"
              text={SITE_CONFIG.hero.title}
              className="text-[36px] leading-[1.12] tracking-[-0.025em] sm:text-[48px] lg:text-[58px] lg:leading-[1.08]"
            />

            <p className="mt-6 max-w-[56ch] text-[18px] leading-[1.6] text-[#d8d2ec]">
              {SITE_CONFIG.hero.description}
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onRequestDiagnosis}
                className="btn-primary-holo inline-flex min-h-[52px] w-full items-center justify-center px-5 py-3.5 text-[16px] sm:w-auto sm:px-7 sm:text-[17px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {SITE_CONFIG.hero.primaryCta}
              </button>

              <a
                href="#servicos"
                className="btn-secondary-holo inline-flex min-h-[52px] w-full items-center justify-center gap-2 px-6 py-3.5 text-[17px] sm:w-auto whitespace-nowrap shrink-0"
              >
                <span>{SITE_CONFIG.hero.secondaryCta}</span>
                <ArrowDown className="h-4 w-4 text-[#d0befd]" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Animated 4-card flow connected by lines of light */}
          <div
            className="lg:col-span-5"
            aria-label="Fluxo ilustrativo de automação"
          >
            <div className="relative mx-auto max-w-[440px]">
              {/* Subtle radial glow behind flow */}
              <div
                className="pointer-events-none absolute -inset-6 rounded-[36px] opacity-60 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(140,122,229,0.28), rgba(189,228,253,0.12) 48%, transparent 72%)',
                }}
                aria-hidden="true"
              />

              <ol className="relative flex flex-col">
                {SITE_CONFIG.hero.flowSteps.map((step, index) => {
                  const Icon = FLOW_ICONS[index];
                  const isActive = activeStep === index;
                  const isLast = index === SITE_CONFIG.hero.flowSteps.length - 1;

                  return (
                    <li key={step.id} className="relative flex flex-col items-stretch">
                      <div
                        className={`relative flex items-center gap-4 rounded-[20px] border px-5 py-4 transition-all duration-300 ${
                          isActive
                            ? 'border-[rgba(189,228,253,0.58)] bg-[#1c132c]'
                            : 'border-[rgba(216,210,236,0.22)] bg-[#160f21]/95'
                        }`}
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] border transition-colors duration-300 ${
                            isActive
                              ? 'border-[rgba(189,228,253,0.55)] bg-[rgba(140,122,229,0.2)] text-[#bde4fd]'
                              : 'border-[rgba(216,210,236,0.2)] bg-[rgba(255,255,255,0.03)] text-[#d0befd]'
                          }`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <span className="block font-mono text-[13px] tabular-nums text-[#8c7ae5]">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <p className="text-[17px] font-medium leading-[1.35] text-white">
                            {step.label}
                          </p>
                        </div>
                      </div>

                      {/* Luminous connector line between cards */}
                      {!isLast && (
                        <div
                          className="relative mx-auto flex h-8 w-8 items-center justify-center"
                          aria-hidden="true"
                        >
                          <div className="relative h-full w-[2px] overflow-hidden rounded-full bg-[rgba(208,190,253,0.25)]">
                            <div
                              className="animate-flow-beam absolute inset-x-0 top-0 h-4 w-full rounded-full"
                              style={{
                                background:
                                  'linear-gradient(180deg, transparent 0%, #bde4fd 50%, #ffffff 100%)',
                                animationDelay: `${index * 0.55}s`,
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Perspective grid at hero base */}
      <PerspectiveGrid />
    </section>
  );
}
