import React, { useState } from 'react';
import { ArrowUpRight, Globe, MessageCircle, Printer } from 'lucide-react';
import { HairlineRule, Reveal, WebSection } from '../MinimalMotion';
import { DirectorSignature, ResilientLogo } from '../ResilientLogo';
import { ProposalMockups } from '../ProposalMockups';
import { SocialLinks } from '../SocialLinks';
import {
  getWhatsAppProposalUrl,
  LogoAssetKey,
  NEXT_STEPS,
  PRICING_ITEMS,
  PROPOSALS,
  ProposalData,
  RECOMMENDATION_REASONS,
  RECOMMENDED_PROPOSAL_ID,
  TOTAL_SLIDES,
  TUESPACIO_LINKS,
} from '../../data/deckData';

interface SlideMatrixProps {
  assets: Record<LogoAssetKey, string>;
  onJumpToSection: (sectionId: string) => void;
}

export const SlideMatrix: React.FC<SlideMatrixProps> = ({ assets, onJumpToSection }) => {
  const [previewTone, setPreviewTone] = useState<'dark' | 'light'>('dark');

  return (
    <WebSection
      id="comparativa"
      theme="light"
      slideNumber={8}
      totalSlides={TOTAL_SLIDES}
      sectionLabel="07 · Comparativa de Propuestas"
    >
      <div className="flex flex-col gap-9">
        {/* Minimal Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/12 pb-5">
          <div className="flex items-baseline gap-4 sm:gap-5">
            <span className="font-geo text-[44px] sm:text-[50px] leading-none font-semibold text-[#9E1B24]">
              07
            </span>
            <div>
              <p className="font-geo text-[11px] font-semibold tracking-[0.18em] uppercase text-neutral-600 mb-1">
                Comparativa Directa
              </p>
              <h2
                data-gsap-heading="true"
                className="font-display text-2xl sm:text-[36px] leading-tight font-semibold text-[#141414]"
              >
                Las 4 Rutas Lado a Lado
              </h2>
            </div>
          </div>

          <div className="no-print flex items-center gap-6">
            <button
              type="button"
              data-gsap-btn="true"
              onClick={() => setPreviewTone('dark')}
              className={`min-h-[44px] inline-flex items-center font-geo text-[11.5px] font-semibold tracking-[0.14em] uppercase border-b-2 transition-colors cursor-pointer ${
                previewTone === 'dark'
                  ? 'text-[#141414] border-[#9E1B24]'
                  : 'text-neutral-500 border-transparent hover:text-[#141414]'
              }`}
            >
              Versión oscura
            </button>
            <button
              type="button"
              data-gsap-btn="true"
              onClick={() => setPreviewTone('light')}
              className={`min-h-[44px] inline-flex items-center font-geo text-[11.5px] font-semibold tracking-[0.14em] uppercase border-b-2 transition-colors cursor-pointer ${
                previewTone === 'light'
                  ? 'text-[#141414] border-[#9E1B24]'
                  : 'text-neutral-500 border-transparent hover:text-[#141414]'
              }`}
            >
              Versión clara
            </button>
          </div>
        </div>

        {/* DESKTOP: Ultra-Clean Hairline Table (Zero Horizontal Scroll Needed) */}
        <div className="hidden md:block">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/15 font-geo text-[11px] font-semibold tracking-[0.16em] uppercase text-neutral-600">
                <th className="py-3.5 pr-4 w-[34%]">Propuesta</th>
                <th className="py-3.5 px-4 w-[22%]">Enfoque</th>
                <th className="py-3.5 px-4 w-[24%]">Escalabilidad</th>
                <th className="py-3.5 pl-4 w-[20%]">Versatilidad</th>
              </tr>
            </thead>
            <tbody data-gsap-stagger-group="true" className="divide-y divide-black/10 text-[14.5px]">
              {PROPOSALS.map((prop, idx) => {
                const thumbKey =
                  previewTone === 'dark' ? prop.darkAssetKey : prop.lightAssetKey;
                const isRec = prop.id === RECOMMENDED_PROPOSAL_ID;

                return (
                  <tr
                    key={prop.id}
                    data-gsap-stagger-item="true"
                    onClick={() => onJumpToSection(`propuesta-0${prop.slideNumber - 3}`)}
                    className={`group transition-colors cursor-pointer ${
                      isRec ? 'bg-[#9E1B24]/[0.04]' : 'hover:bg-black/[0.02]'
                    }`}
                  >
                    <td className="py-5 pr-4 align-middle">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-16 h-16 shrink-0 flex items-center justify-center p-1.5 ${
                            previewTone === 'dark'
                              ? 'bg-[#141414]'
                              : 'bg-white border border-black/12'
                          }`}
                        >
                          <ResilientLogo
                            src={assets[thumbKey]}
                            alt={prop.title}
                            isDarkSurface={previewTone === 'dark'}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-geo text-[11px] font-semibold tracking-[0.14em] uppercase text-neutral-600">
                              {prop.shortCode}
                            </span>
                            {isRec && (
                              <span className="font-geo text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#9E1B24]">
                                · Recomendada
                              </span>
                            )}
                          </div>
                          <p className="font-display text-[17px] font-semibold text-[#141414] flex items-center gap-1 mt-0.5">
                            <span>{prop.title}</span>
                            <ArrowUpRight className="w-4 h-4 text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity no-print" />
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-4 align-middle font-medium text-neutral-800">
                      {prop.matrix.visualFocus}
                    </td>
                    <td className="py-5 px-4 align-middle font-medium text-neutral-800">
                      {prop.matrix.scalability}
                    </td>
                    <td className="py-5 pl-4 align-middle">
                      <div className="flex items-center justify-between text-[12px] font-geo font-semibold text-[#141414] mb-1.5">
                        <span>{prop.matrix.personality}</span>
                      </div>
                      <div className="w-full h-[3px] bg-black/10 overflow-hidden">
                        <div
                          data-gsap-bar="true"
                          data-gsap-target={prop.matrix.score / 100}
                          data-gsap-delay={idx * 0.08}
                          className={`h-full w-full ${isRec ? 'bg-[#9E1B24]' : 'bg-[#141414]'}`}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* MOBILE: Dedicated Touch-First Stacked Comparison (Zero Horizontal Scroll) */}
        <div data-gsap-stagger-group="true" className="md:hidden divide-y divide-black/12 border-b border-black/12">
          {PROPOSALS.map((prop, idx) => {
            const thumbKey = previewTone === 'dark' ? prop.darkAssetKey : prop.lightAssetKey;
            const isRec = prop.id === RECOMMENDED_PROPOSAL_ID;

            return (
              <button
                key={prop.id}
                type="button"
                data-gsap-stagger-item="true"
                onClick={() => onJumpToSection(`propuesta-0${prop.slideNumber - 3}`)}
                className={`w-full py-5 text-left flex flex-col gap-3.5 cursor-pointer ${
                  isRec ? 'bg-[#9E1B24]/[0.04] px-3 -mx-3' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-16 h-16 shrink-0 flex items-center justify-center p-1.5 ${
                      previewTone === 'dark' ? 'bg-[#141414]' : 'bg-white border border-black/12'
                    }`}
                  >
                    <ResilientLogo
                      src={assets[thumbKey]}
                      alt={prop.title}
                      isDarkSurface={previewTone === 'dark'}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-geo text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-600">
                        {prop.shortCode}
                      </span>
                      {isRec && (
                        <span className="font-geo text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#9E1B24]">
                          · Recomendada
                        </span>
                      )}
                    </div>
                    <p className="font-display text-[17px] font-semibold text-[#141414] mt-0.5">
                      {prop.title}
                    </p>
                    <p className="text-[13.5px] font-medium text-neutral-700 mt-0.5">
                      {prop.matrix.visualFocus}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-neutral-500 shrink-0" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[13px] font-medium text-neutral-700">
                    <span>{prop.matrix.scalability}</span>
                    <span className="font-geo text-[11px] font-semibold text-[#141414]">
                      {prop.matrix.score}%
                    </span>
                  </div>
                  <div className="w-full h-[3px] bg-black/10 overflow-hidden">
                    <div
                      data-gsap-bar="true"
                      data-gsap-target={prop.matrix.score / 100}
                      data-gsap-delay={idx * 0.08}
                      className={`h-full w-full ${isRec ? 'bg-[#9E1B24]' : 'bg-[#141414]'}`}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </WebSection>
  );
};

interface SlideRecommendationProps {
  assets: Record<LogoAssetKey, string>;
  activeProposalId: ProposalData['id'];
  onSelectProposal: (id: ProposalData['id']) => void;
}

export const SlideRecommendation: React.FC<SlideRecommendationProps> = ({
  assets,
  activeProposalId,
  onSelectProposal,
}) => {
  const proposal = PROPOSALS.find((p) => p.id === activeProposalId) ?? PROPOSALS[3];
  const isOfficialRec = proposal.id === RECOMMENDED_PROPOSAL_ID;

  return (
    <WebSection
      id="recomendacion"
      theme="dark"
      slideNumber={9}
      totalSlides={TOTAL_SLIDES}
      sectionLabel="08 · Recomendación de Tuespacio"
    >
      <div className="flex flex-col gap-8">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="flex items-baseline gap-4 sm:gap-5">
            <span className="font-geo text-[44px] sm:text-[50px] leading-none font-semibold text-[#D4B883]">
              08
            </span>
            <div>
              <p className="font-geo text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E0434E] mb-1">
                {isOfficialRec ? 'Elección Recomendada por Tuespacio' : 'Vista en Contexto Real'}
              </p>
              <h2
                data-gsap-heading="true"
                className="font-display text-2xl sm:text-[36px] leading-tight font-semibold text-white"
              >
                {proposal.shortCode}: {proposal.title}
              </h2>
            </div>
          </div>

          <div className="no-print flex items-center gap-5 overflow-x-auto">
            {PROPOSALS.map((p) => {
              const selected = p.id === proposal.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  data-gsap-btn="true"
                  onClick={() => onSelectProposal(p.id)}
                  className={`min-h-[44px] inline-flex items-center font-geo text-[11.5px] font-semibold tracking-[0.14em] uppercase border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'text-white border-[#D4B883]'
                      : 'text-neutral-400 border-transparent hover:text-white'
                  }`}
                >
                  {p.id === RECOMMENDED_PROPOSAL_ID ? '04 · Top' : `0${p.slideNumber - 3}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Crisp 1-Sentence Reasons */}
        <div
          data-gsap-stagger-group="true"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 pb-6 border-b border-white/15"
        >
          {RECOMMENDATION_REASONS.map((item) => (
            <div key={item.num} data-gsap-stagger-item="true">
              <div className="flex items-baseline gap-2.5 mb-1.5">
                <span className="font-geo text-[11.5px] font-semibold text-[#D4B883]">
                  {item.num}
                </span>
                <h3 className="font-display text-[16px] font-semibold text-white">{item.title}</h3>
              </div>
              <p className="text-[14.5px] font-medium leading-[1.6] text-neutral-200">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Luxury Mockups */}
        <ProposalMockups proposal={proposal} assets={assets} theme="dark" compact />

        {/* Direct WhatsApp CTA */}
        <Reveal className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-5">
          <p className="text-[15px] font-medium text-neutral-200">
            ¿Avanzamos con{' '}
            <strong className="text-white font-semibold">
              {proposal.shortCode} · {proposal.title}
            </strong>
            ?
          </p>
          <a
            href={getWhatsAppProposalUrl(proposal)}
            target="_blank"
            rel="noopener noreferrer"
            data-gsap-magnetic="true"
            className="min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-[13px] font-semibold bg-[#9E1B24] hover:bg-[#B4222D] text-white transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Elegir {proposal.shortCode} por WhatsApp</span>
          </a>
        </Reveal>
      </div>
    </WebSection>
  );
};

export const SlidePricing: React.FC = () => {
  return (
    <WebSection
      id="cotizacion"
      theme="light"
      slideNumber={10}
      totalSlides={TOTAL_SLIDES}
      sectionLabel="09 · Cotización e Inversión"
    >
      <div className="flex flex-col gap-9">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/12 pb-5">
          <div className="flex items-baseline gap-4 sm:gap-5">
            <span className="font-geo text-[44px] sm:text-[50px] leading-none font-semibold text-[#9E1B24]">
              09
            </span>
            <div>
              <p className="font-geo text-[11px] font-semibold tracking-[0.18em] uppercase text-neutral-600 mb-1">
                Propuesta Económica
              </p>
              <h2
                data-gsap-heading="true"
                className="font-display text-2xl sm:text-[36px] leading-tight font-semibold text-[#141414]"
              >
                Cotización e Inversión
              </h2>
            </div>
          </div>

          <p className="font-geo text-[11px] font-semibold tracking-[0.16em] uppercase text-neutral-600">
            Pesos Mexicanos (MXN)
          </p>
        </div>

        {/* Ultra-Clean Minimalist Ledger Rows */}
        <div
          data-gsap-stagger-group="true"
          className="divide-y divide-black/12 border-b border-black/12"
        >
          {PRICING_ITEMS.map((item) => (
            <div
              key={item.code}
              data-gsap-stagger-item="true"
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-8 items-center"
            >
              <div className="md:col-span-1">
                <span className="font-geo text-[13px] font-semibold text-[#9E1B24]">
                  {item.code}
                </span>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display text-[20px] sm:text-[22px] font-semibold text-[#141414] leading-snug">
                  {item.concept}
                </h3>
                <p className="text-[14.5px] font-medium text-neutral-700 mt-2">
                  {item.deliverables}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <p
                  data-gsap-counter={item.numericAmount}
                  data-gsap-prefix="$"
                  data-gsap-commas="true"
                  className="font-display text-[38px] sm:text-[42px] leading-none font-semibold text-[#141414] tabular-nums"
                >
                  {item.amount}
                </p>
                <p className="font-geo text-[11px] font-semibold tracking-[0.18em] uppercase text-neutral-600 mt-1.5">
                  {item.currency}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Total Row */}
        <Reveal delay={0.12} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pt-1">
          <div className="md:col-span-8">
            <p className="font-geo text-[11px] font-semibold tracking-[0.16em] uppercase text-neutral-600 mb-1.5">
              Entrega al elegir logotipo
            </p>
            <p className="text-[15px] font-medium text-neutral-800">
              SVG para web · Vectorizado editable · PNG transparente · JPG alta resolución
            </p>
          </div>

          <div className="md:col-span-4 md:text-right">
            <p className="font-geo text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9E1B24] mb-1">
              Inversión total
            </p>
            <div className="flex items-baseline md:justify-end gap-2">
              <span
                data-gsap-counter="2000"
                data-gsap-prefix="$"
                data-gsap-commas="true"
                className="font-display text-[42px] leading-none font-bold text-[#141414] tabular-nums"
              >
                $2,000
              </span>
              <span className="font-geo text-[12px] font-semibold tracking-[0.16em] uppercase text-neutral-600">
                MXN
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </WebSection>
  );
};

interface SlideNextStepsProps {
  signatureSrc: string;
  favoriteId: ProposalData['id'];
  onSelectFavorite: (id: ProposalData['id']) => void;
  onExportPdf: () => void;
}

export const SlideNextSteps: React.FC<SlideNextStepsProps> = ({
  signatureSrc,
  favoriteId,
  onSelectFavorite,
  onExportPdf,
}) => {
  const selectedProposal = PROPOSALS.find((p) => p.id === favoriteId) ?? PROPOSALS[3];

  return (
    <WebSection
      id="cierre"
      theme="light"
      slideNumber={11}
      totalSlides={TOTAL_SLIDES}
      sectionLabel="10 · Siguientes Pasos y Cierre"
    >
      <div className="flex flex-col gap-10">
        {/* Heading */}
        <div className="flex items-baseline gap-4 sm:gap-5 border-b border-black/12 pb-5">
          <span className="font-geo text-[44px] sm:text-[50px] leading-none font-semibold text-[#9E1B24]">
            10
          </span>
          <div>
            <p className="font-geo text-[11px] font-semibold tracking-[0.18em] uppercase text-neutral-600 mb-1">
              Definición Final
            </p>
            <h2
              data-gsap-heading="true"
              className="font-display text-2xl sm:text-[36px] leading-tight font-semibold text-[#141414]"
            >
              Siguientes Pasos
            </h2>
          </div>
        </div>

        {/* Crisp 3-Step Timeline */}
        <div className="relative pt-1">
          <HairlineRule theme="light" className="hidden md:block mb-6" />
          <div
            data-gsap-stagger-group="true"
            className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-12"
          >
            {NEXT_STEPS.map((item) => (
              <div key={item.step} data-gsap-stagger-item="true">
                <span className="font-geo text-[12px] font-semibold tracking-[0.16em] text-[#9E1B24]">
                  {item.step}
                </span>
                <h3 className="font-display text-[20px] font-semibold text-[#141414] mt-1.5 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[15px] font-medium leading-[1.6] text-neutral-700">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Split: Proposal Selector + WhatsApp + Exclusive Director Signature & Official Social Icons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-t border-black/12 pt-8">
          <Reveal className="lg:col-span-6 space-y-5">
            <div>
              <p className="font-geo text-[11px] font-semibold tracking-[0.18em] uppercase text-neutral-600 mb-3">
                Confirma tu elección por WhatsApp
              </p>
              <div className="flex items-center gap-4 sm:gap-5 flex-wrap">
                {PROPOSALS.map((p) => {
                  const isSelected = favoriteId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      data-gsap-btn="true"
                      onClick={() => onSelectFavorite(p.id)}
                      className={`min-h-[44px] inline-flex items-center text-[14px] font-medium transition-colors border-b-2 cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'text-[#141414] border-[#9E1B24] font-semibold'
                          : 'text-neutral-500 border-transparent hover:text-[#141414]'
                      }`}
                    >
                      {p.shortCode} · {p.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="no-print flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <a
                href={getWhatsAppProposalUrl(selectedProposal)}
                target="_blank"
                rel="noopener noreferrer"
                data-gsap-magnetic="true"
                className="min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 font-display text-[13px] font-semibold bg-[#141414] hover:bg-[#9E1B24] text-white transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar {selectedProposal.shortCode} por WhatsApp</span>
              </a>

              <button
                type="button"
                data-gsap-btn="true"
                onClick={onExportPdf}
                className="min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 font-display text-[13px] font-semibold text-[#141414] border border-black/25 hover:border-[#141414] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                <span>Exportar PDF</span>
              </button>
            </div>
          </Reveal>

          {/* Exclusive Director Signature + Official Circular Social & Website Icons */}
          <Reveal delay={0.12} className="lg:col-span-6 flex flex-col items-center text-center">
            <DirectorSignature src={signatureSrc} />
            <div className="w-full max-w-[340px] h-[1px] bg-[#141414]/85 mb-3" />
            <p className="font-display text-[16px] font-semibold text-[#141414] tracking-[0.01em]">
              Saúl de la Cruz Guzmán
            </p>
            <p className="text-[14px] font-medium text-neutral-700 mt-0.5">
              Director General, Tuespacio
            </p>

            {/* Official Tuespacio Social & Direct Website Icons (matching agency signature) */}
            <div className="no-print mt-5 flex flex-col items-center gap-3">
              <SocialLinks theme="light" size="md" />
              <a
                href={TUESPACIO_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-geo text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#141414] hover:text-[#9E1B24] transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{TUESPACIO_LINKS.websiteLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </WebSection>
  );
};
