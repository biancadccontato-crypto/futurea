import { useCallback, useEffect, useRef, useState } from 'react';
import type { ServiceOption } from './config/siteConfig';
import { TopAmbientGlow } from './components/AmbientBackdrop';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemsSection } from './components/ProblemsSection';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { DiagnosisSection } from './components/DiagnosisSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption | ''>('');
  const [serviceSelectionKey, setServiceSelectionKey] = useState(0);
  const [isDiagnosisVisible, setIsDiagnosisVisible] = useState(false);

  const diagnosisSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const target = diagnosisSectionRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsDiagnosisVisible(entry.isIntersecting);
      },
      {
        threshold: 0.08,
      }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const scrollToDiagnosis = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    diagnosisSectionRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const handleGeneralDiagnosis = useCallback(() => {
    setSelectedService('');
    setServiceSelectionKey((prev) => prev + 1);
    scrollToDiagnosis();
  }, [scrollToDiagnosis]);

  const handleSelectService = useCallback(
    (service: ServiceOption) => {
      setSelectedService(service);
      setServiceSelectionKey((prev) => prev + 1);
      scrollToDiagnosis();
    },
    [scrollToDiagnosis]
  );

  return (
    <div className="relative min-h-screen text-[#d8d2ec]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[16px] focus:bg-white focus:px-4 focus:py-2.5 focus:text-[15px] focus:font-medium focus:text-[#160f21]"
      >
        Pular para o conteúdo
      </a>

      <TopAmbientGlow />

      <Header onRequestDiagnosis={handleGeneralDiagnosis} />

      <main id="conteudo-principal" className="relative z-10">
        <HeroSection onRequestDiagnosis={handleGeneralDiagnosis} />
        <ProblemsSection />
        <ServicesSection onSelectService={handleSelectService} />
        <BeforeAfterSection />
        <HowItWorksSection />
        <AboutSection />
        <FaqSection />
        <DiagnosisSection
          sectionRef={diagnosisSectionRef}
          selectedService={selectedService}
          serviceSelectionKey={serviceSelectionKey}
          onChangeService={setSelectedService}
        />
      </main>

      <Footer />

      <MobileStickyBar
        visible={!isDiagnosisVisible}
        onRequestDiagnosis={handleGeneralDiagnosis}
      />
    </div>
  );
}
