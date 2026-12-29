import { SITE_CONFIG } from '../config/siteConfig';

interface MobileStickyBarProps {
  visible: boolean;
  onRequestDiagnosis: () => void;
}

export function MobileStickyBar({
  visible,
  onRequestDiagnosis,
}: MobileStickyBarProps) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 md:hidden border-t border-[rgba(216,210,236,0.18)] bg-[#080413]/92 px-4 py-2 backdrop-blur-md transition-transform duration-200 ${
        visible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <button
        type="button"
        onClick={onRequestDiagnosis}
        tabIndex={visible ? 0 : -1}
        className="btn-primary-holo flex min-h-[44px] w-full items-center justify-center px-5 py-2.5 text-[16px] whitespace-nowrap cursor-pointer"
      >
        {SITE_CONFIG.mobileBar.ctaLabel}
      </button>
    </div>
  );
}
