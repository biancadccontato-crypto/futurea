import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      aria-labelledby="titulo-duvidas"
      className="relative z-10 scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="titulo-duvidas"
              className="text-[32px] leading-[1.16] tracking-[-0.02em] sm:text-[40px] lg:text-[44px]"
            >
              {SITE_CONFIG.faq.title}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-3.5">
              {SITE_CONFIG.faq.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `resposta-${item.id}`;
                const buttonId = `pergunta-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={`card-surface transition-colors duration-150 ${
                      isOpen
                        ? 'border-[rgba(208,190,253,0.45)]'
                        : 'border-[rgba(216,210,236,0.22)]'
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(item.id)}
                        className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-5 text-left text-[18px] font-medium leading-[1.4] text-white sm:px-7 cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#d0befd] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="border-t border-[rgba(216,210,236,0.14)] px-5 pb-6 pt-4 text-[18px] leading-[1.6] text-[#d8d2ec] sm:px-7"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
