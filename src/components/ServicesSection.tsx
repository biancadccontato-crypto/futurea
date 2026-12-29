import { ArrowUpRight, Check, Globe, Layers, Workflow } from 'lucide-react';
import { SITE_CONFIG, type ServiceOption } from '../config/siteConfig';
import { HighlightHeading } from './HighlightHeading';

interface ServicesSectionProps {
  onSelectService: (service: ServiceOption) => void;
}

const SERVICE_ICONS: Record<string, typeof Workflow> = {
  'ia-automacoes': Workflow,
  'site-vendas': Globe,
  'app-sistema': Layers,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [featuredService, ...secondaryServices] = SITE_CONFIG.services.items;
  const FeaturedIcon = SERVICE_ICONS[featuredService.id] ?? Workflow;

  return (
    <section
      id="servicos"
      aria-labelledby="titulo-servicos"
      className="relative z-10 scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <div id="titulo-servicos">
            <HighlightHeading
              as="h2"
              text={SITE_CONFIG.services.title}
              className="text-[32px] leading-[1.16] tracking-[-0.02em] sm:text-[40px] lg:text-[44px]"
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-2">
          {/* Featured primary service card: IA e automações */}
          <article className="card-featured relative overflow-hidden p-6 sm:p-9 lg:col-span-2 lg:p-11">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, #8c7ae5 0%, #bde4fd 45%, transparent 72%)',
              }}
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[16px] border border-[rgba(208,190,253,0.4)] bg-[rgba(140,122,229,0.16)] text-[#bde4fd]">
                  <FeaturedIcon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-[28px] leading-[1.2] tracking-[-0.015em] text-white sm:text-[32px]">
                  {featuredService.title}
                </h3>

                <p className="mt-4 text-[18px] leading-[1.6] text-[#d8d2ec]">
                  {featuredService.description}
                </p>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(featuredService.formServiceValue)
                    }
                    className="btn-primary-holo inline-flex min-h-[50px] w-full items-center justify-center gap-2 px-7 py-3 text-[17px] sm:w-auto whitespace-nowrap cursor-pointer"
                  >
                    <span>{featuredService.buttonLabel}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 lg:border-l lg:border-[rgba(216,210,236,0.16)] lg:pl-10">
                <ul className="space-y-4">
                  {featuredService.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3.5 text-[18px] leading-[1.55] text-[#ffffff]"
                    >
                      <span
                        className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-[16px] border border-[rgba(189,228,253,0.42)] bg-[rgba(189,228,253,0.1)] text-[#bde4fd]"
                        aria-hidden="true"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* Secondary service cards */}
          {secondaryServices.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Layers;
            return (
              <article
                key={service.id}
                className="card-surface flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-[16px] border border-[rgba(216,210,236,0.24)] bg-[rgba(255,255,255,0.03)] text-[#d0befd]">
                    <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-[24px] leading-[1.24] text-white sm:text-[26px]">
                    {service.title}
                  </h3>

                  <p className="mt-3.5 text-[18px] leading-[1.6] text-[#d8d2ec]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[rgba(216,210,236,0.14)] pt-6">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[18px] leading-[1.55] text-[#d8d2ec]"
                      >
                        <Check
                          className="mt-1.5 h-4 w-4 shrink-0 text-[#d0befd]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.formServiceValue)}
                    className="btn-secondary-holo inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-6 py-3 text-[16px] sm:w-auto whitespace-nowrap cursor-pointer"
                  >
                    <span>{service.buttonLabel}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#d0befd]" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
