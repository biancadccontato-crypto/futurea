import { Instagram, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[rgba(216,210,236,0.16)] bg-[#080413]/90 py-10 pb-24 md:py-12 md:pb-12">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
        <a
          href="#topo"
          className="inline-flex min-h-[44px] items-center rounded-[16px]"
          aria-label="futurea - voltar ao início"
        >
          <BrandMark symbolClassName="h-6 w-auto" />
        </a>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 text-[16px] text-[#d8d2ec] transition-colors hover:text-white whitespace-nowrap"
          >
            <Instagram className="h-5 w-5 text-[#d0befd]" strokeWidth={2} aria-hidden="true" />
            <span>{SITE_CONFIG.footer.instagramLabel}</span>
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 text-[16px] text-[#d8d2ec] transition-colors hover:text-white whitespace-nowrap"
          >
            <MessageCircle className="h-5 w-5 text-[#bde4fd]" strokeWidth={2} aria-hidden="true" />
            <span>{SITE_CONFIG.footer.whatsappLabel}</span>
          </a>
        </div>

        <p className="text-[15px] text-[#d8d2ec]/75">
          {SITE_CONFIG.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
