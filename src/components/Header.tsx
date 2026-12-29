import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onRequestDiagnosis: () => void;
}

export function Header({ onRequestDiagnosis }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleCtaClick = () => {
    setMenuOpen(false);
    onRequestDiagnosis();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[rgba(216,210,236,0.14)] bg-[#080413]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-8 px-4 sm:px-6 md:h-18">
        {/* Zone 1: Brand mark */}
        <a
          href="#topo"
          className="inline-flex min-h-[44px] items-center rounded-[16px] whitespace-nowrap shrink-0"
          aria-label="futurea - voltar ao início"
        >
          <BrandMark symbolClassName="h-6 w-auto md:h-7" />
        </a>

        {/* Zone 2: Navigation links (desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8"
        >
          {SITE_CONFIG.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[16px] font-normal text-[#d8d2ec] transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA (desktop) / Menu toggle (mobile) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="btn-primary-holo hidden md:inline-flex min-h-[44px] items-center justify-center px-5 py-2.5 text-[15px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {SITE_CONFIG.nav.ctaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={
              menuOpen
                ? SITE_CONFIG.nav.closeMenuLabel
                : SITE_CONFIG.nav.openMenuLabel
            }
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-[16px] border border-[rgba(216,210,236,0.22)] bg-[#160f21] text-white transition-colors duration-150 hover:border-[rgba(208,190,253,0.5)] cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible mobile menu */}
      {menuOpen && (
        <div
          id="menu-mobile"
          className="md:hidden border-t border-[rgba(216,210,236,0.16)] bg-[#0c0618]/98 px-4 pb-6 pt-4 backdrop-blur-lg"
        >
          <nav
            aria-label="Menu mobile"
            className="flex flex-col gap-2"
          >
            {SITE_CONFIG.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[48px] items-center rounded-[16px] px-3 text-[18px] text-[#d8d2ec] transition-colors hover:bg-[#160f21] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="btn-primary-holo mt-3 flex min-h-[48px] w-full items-center justify-center px-5 py-3 text-[16px] cursor-pointer"
            >
              {SITE_CONFIG.nav.ctaLabel}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
