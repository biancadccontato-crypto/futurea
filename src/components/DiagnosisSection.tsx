import { type FormEvent, type RefObject, useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check } from 'lucide-react';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  SITE_CONFIG,
  type ServiceOption,
} from '../config/siteConfig';
import { HighlightHeading } from './HighlightHeading';
import { PerspectiveGrid } from './AmbientBackdrop';

interface DiagnosisSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  selectedService: ServiceOption | '';
  serviceSelectionKey: number;
  onChangeService: (service: ServiceOption | '') => void;
}

interface FormErrors {
  name?: string;
  service?: string;
  description?: string;
}

export function DiagnosisSection({
  sectionRef,
  selectedService,
  serviceSelectionKey,
  onChangeService,
}: DiagnosisSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const nameInputRef = useRef<HTMLInputElement>(null);
  const firstServiceRadioRef = useRef<HTMLInputElement>(null);
  const descriptionInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (serviceSelectionKey > 0) {
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [serviceSelectionKey, selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = SITE_CONFIG.diagnosis.fields.name.error;
    }
    if (!selectedService) {
      nextErrors.service = SITE_CONFIG.diagnosis.fields.service.error;
    }
    if (!description.trim()) {
      nextErrors.description = SITE_CONFIG.diagnosis.fields.description.error;
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (validationErrors.name) {
      nameInputRef.current?.focus();
      return;
    }
    if (validationErrors.service) {
      firstServiceRadioRef.current?.focus();
      return;
    }
    if (validationErrors.description) {
      descriptionInputRef.current?.focus();
      return;
    }

    const message = buildWhatsAppMessage({
      name,
      company,
      service: selectedService,
      description,
    });
    const url = buildWhatsAppUrl(message);

    // Open WhatsApp link safely without window.open
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <section
      id="diagnostico"
      ref={sectionRef}
      aria-labelledby="titulo-diagnostico"
      className="relative overflow-hidden scroll-mt-20 pt-20 pb-28 sm:pt-24 sm:pb-36 lg:pt-28 lg:pb-40"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="mx-auto max-w-[760px]">
          <div id="titulo-diagnostico" className="text-left sm:text-center">
            <HighlightHeading
              as="h2"
              text={SITE_CONFIG.diagnosis.title}
              className="text-[32px] leading-[1.16] tracking-[-0.02em] sm:text-[42px] lg:text-[48px]"
            />
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="panel-surface mt-9 p-6 sm:mt-11 sm:p-9 lg:p-11"
          >
            <div className="space-y-6">
              {/* Name field */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="campo-nome"
                    className="text-[16px] font-medium text-white"
                  >
                    {SITE_CONFIG.diagnosis.fields.name.label}
                  </label>
                  {errors.name && (
                    <span
                      id="erro-nome"
                      role="alert"
                      className="inline-flex items-center gap-1.5 text-[14px] text-[#ffb4c8]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>{errors.name}</span>
                    </span>
                  )}
                </div>
                <input
                  ref={nameInputRef}
                  id="campo-nome"
                  name="nome"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name && e.target.value.trim()) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder={SITE_CONFIG.diagnosis.fields.name.placeholder}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'erro-nome' : undefined}
                  className={`mt-2.5 block min-h-[52px] w-full rounded-[20px] border bg-[#0d0818] px-4 py-3 text-[18px] text-white placeholder:text-[#d8d2ec]/45 transition-colors focus:outline-none ${
                    errors.name
                      ? 'border-[#ffb4c8]'
                      : 'border-[rgba(216,210,236,0.26)] focus:border-[#bde4fd]'
                  }`}
                />
              </div>

              {/* Company (optional) */}
              <div>
                <label
                  htmlFor="campo-empresa"
                  className="block text-[16px] font-medium text-white"
                >
                  {SITE_CONFIG.diagnosis.fields.company.label}
                </label>
                <input
                  id="campo-empresa"
                  name="empresa"
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={SITE_CONFIG.diagnosis.fields.company.placeholder}
                  className="mt-2.5 block min-h-[52px] w-full rounded-[20px] border border-[rgba(216,210,236,0.26)] bg-[#0d0818] px-4 py-3 text-[18px] text-white placeholder:text-[#d8d2ec]/45 transition-colors focus:border-[#bde4fd] focus:outline-none"
                />
              </div>

              {/* Service radio group */}
              <fieldset
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'erro-servico' : undefined}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <legend className="text-[16px] font-medium text-white">
                    {SITE_CONFIG.diagnosis.fields.service.label}
                  </legend>
                  {errors.service && (
                    <span
                      id="erro-servico"
                      role="alert"
                      className="inline-flex items-center gap-1.5 text-[14px] text-[#ffb4c8]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>{errors.service}</span>
                    </span>
                  )}
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SITE_CONFIG.diagnosis.fields.service.options.map(
                    (option, idx) => {
                      const isSelected = selectedService === option;
                      const inputId = `servico-opcao-${idx}`;

                      return (
                        <label
                          key={option}
                          htmlFor={inputId}
                          className={`relative flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-[20px] border px-4 py-3 text-[16px] transition-all duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#bde4fd] ${
                            isSelected
                              ? 'border-[rgba(189,228,253,0.72)] bg-[#201635] text-white'
                              : errors.service
                              ? 'border-[#ffb4c8]/70 bg-[#0d0818] text-[#d8d2ec] hover:border-[rgba(208,190,253,0.5)]'
                              : 'border-[rgba(216,210,236,0.24)] bg-[#0d0818] text-[#d8d2ec] hover:border-[rgba(208,190,253,0.5)]'
                          }`}
                        >
                          <input
                            ref={idx === 0 ? firstServiceRadioRef : undefined}
                            id={inputId}
                            type="radio"
                            name="servico"
                            value={option}
                            checked={isSelected}
                            onChange={() => {
                              onChangeService(option);
                              setErrors((prev) => ({
                                ...prev,
                                service: undefined,
                              }));
                            }}
                            className="sr-only"
                          />
                          <span className="leading-[1.35]">{option}</span>
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isSelected
                                ? 'border-transparent text-[#160f21]'
                                : 'border-[rgba(216,210,236,0.36)] text-transparent'
                            }`}
                            style={
                              isSelected
                                ? {
                                    backgroundImage:
                                      'linear-gradient(100deg, #ffffff 0%, #d0befd 55%, #bde4fd 100%)',
                                  }
                                : undefined
                            }
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          </span>
                        </label>
                      );
                    }
                  )}
                </div>
              </fieldset>

              {/* Description field */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="campo-descricao"
                    className="text-[16px] font-medium text-white"
                  >
                    {SITE_CONFIG.diagnosis.fields.description.label}
                  </label>
                  {errors.description && (
                    <span
                      id="erro-descricao"
                      role="alert"
                      className="inline-flex items-center gap-1.5 text-[14px] text-[#ffb4c8]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>{errors.description}</span>
                    </span>
                  )}
                </div>
                <textarea
                  ref={descriptionInputRef}
                  id="campo-descricao"
                  name="descricao"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errors.description && e.target.value.trim()) {
                      setErrors((prev) => ({
                        ...prev,
                        description: undefined,
                      }));
                    }
                  }}
                  placeholder={
                    SITE_CONFIG.diagnosis.fields.description.placeholder
                  }
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={
                    errors.description ? 'erro-descricao' : undefined
                  }
                  className={`mt-2.5 block w-full resize-y rounded-[20px] border bg-[#0d0818] px-4 py-3.5 text-[18px] leading-[1.6] text-white placeholder:text-[#d8d2ec]/45 transition-colors focus:outline-none ${
                    errors.description
                      ? 'border-[#ffb4c8]'
                      : 'border-[rgba(216,210,236,0.26)] focus:border-[#bde4fd]'
                  }`}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-primary-holo inline-flex min-h-[54px] w-full items-center justify-center gap-2 px-7 py-3.5 text-[17px] cursor-pointer"
                >
                  <span>{SITE_CONFIG.diagnosis.submitLabel}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>

                <p className="mt-4 text-center text-[14px] leading-[1.55] text-[#d8d2ec]/80">
                  {SITE_CONFIG.diagnosis.privacyNote}
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Perspective grid at final CTA base */}
      <PerspectiveGrid />
    </section>
  );
}
