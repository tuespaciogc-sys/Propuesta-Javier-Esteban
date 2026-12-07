import React, { useState } from 'react';
import { ArrowUpRight, MessageCircle, Printer } from 'lucide-react';
import { HairlineRule, Reveal, WebSection } from '../MinimalMotion';
import { DirectorSignature, ResilientLogo } from '../ResilientLogo';
import { ProposalMockups } from '../ProposalMockups';
import {
  getWhatsAppProposalUrl,
  LogoAssetKey,
  NEXT_STEPS,
  PRICING_ITEMS,
  PROPOSAL_VISUAL_PROFILE,
  PROPOSALS,
  ProposalData,
  RECOMMENDATION_REASONS,
  RECOMMENDED_PROPOSAL_ID,
  TOTAL_SLIDES,
} from '../../data/deckData';

interface SlideMatrixProps {
  assets: Record<LogoAssetKey, string>;
  onJumpToSection: (sectionId: string) => void;
}

const PROFILE_AXES: Array<{
  key: keyof (typeof PROPOSAL_VISUAL_PROFILE)['p1'];
  label: string;
}> = [
  { key: 'scalability', label: 'Escalabilidad' },
  { key: 'versatility', label: 'Proyección' },
  { key: 'differentiation', label: 'Diferenciación' },
  { key: 'personalBrand', label: 'Marca personal' },
];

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
      <div className="flex flex-col gap-10">
        {/* Minimal Header */}
        <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-5">
          <div className="flex items-baseline gap-5">
            <span className="font-geo text-[46px] leading-none font-light text-[#9E1B24]">07</span>
            <div>
              <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1">
                Síntesis Comparativa
              </p>
              <h2 className="font-display text-2xl sm:text-[34px] leading-none font-light text-[#141414]">
                Las 4 Rutas Lado a Lado
              </h2>
            </div>
          </div>

          <div className="no-print flex items-center gap-5">
            <button
              type="button"
              data-gsap-btn="true"
              onClick={() => setPreviewTone('dark')}
              className={`pb-1 font-geo text-[10px] tracking-[0.16em] uppercase border-b transition-colors cursor-pointer ${
                previewTone === 'dark'
                  ? 'text-[#141414] border-[#9E1B24] font-medium'
                  : 'text-neutral-400 border-transparent hover:text-[#141414]'
              }`}
            >
              Versión oscura
            </button>
            <button
              type="button"
              data-gsap-btn="true"
              onClick={() => setPreviewTone('light')}
              className={`pb-1 font-geo text-[10px] tracking-[0.16em] uppercase border-b transition-colors cursor-pointer ${
                previewTone === 'light'
                  ? 'text-[#141414] border-[#9E1B24] font-medium'
                  : 'text-neutral-400 border-transparent hover:text-[#141414]'
              }`}
            >
              Versión clara
            </button>
          </div>
        </Reveal>

        {/* Hairline Table */}
        <Reveal delay={0.08} className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="border-b border-black/15 font-geo text-[9.5px] tracking-[0.18em] uppercase text-neutral-500">
                <th className="py-3 pr-4 font-medium w-[28%]">Propuesta</th>
                <th className="py-3 px-4 font-medium w-[22%]">Enfoque</th>
                <th className="py-3 px-4 font-medium w-[17%]">Escalabilidad</th>
                <th className="py-3 px-4 font-medium w-[17%]">Proyección</th>
                <th className="py-3 pl-4 font-medium w-[16%]">Personalidad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/8 text-[12.5px]">
              {PROPOSALS.map((prop) => {
                const thumbKey =
                  previewTone === 'dark' ? prop.darkAssetKey : prop.lightAssetKey;
                const isRec = prop.id === RECOMMENDED_PROPOSAL_ID;

                return (
                  <tr
                    key={prop.id}
                    onClick={() => onJumpToSection(`propuesta-0${prop.slideNumber - 3}`)}
                    className={`group transition-colors cursor-pointer ${
                      isRec ? 'bg-[#9E1B24]/[0.03]' : 'hover:bg-black/[0.015]'
                    }`}
                  >
                    <td className="py-4 pr-4 align-middle">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-16 h-16 shrink-0 flex items-center justify-center p-1.5 ${
                            previewTone === 'dark'
                              ? 'bg-[#141414]'
                              : 'bg-white border border-black/8'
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
                            <span className="font-geo text-[10px] tracking-[0.14em] uppercase text-neutral-500">
                              {prop.shortCode}
                            </span>
                            {isRec && (
                              <span className="font-geo text-[9.5px] tracking-[0.14em] uppercase text-[#9E1B24] font-medium">
                                · Recomendada
                              </span>
                            )}
                          </div>
                          <p className="font-display text-[16px] font-medium text-[#141414] flex items-center gap-1 mt-0.5">
                            <span>{prop.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity no-print" />
                          </p>
                          <p className="text-[11px] text-neutral-500">{prop.subtitle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 align-middle text-neutral-700 leading-snug">
                      {prop.matrix.visualFocus}
                    </td>
                    <td className="py-4 px-4 align-middle text-neutral-700 leading-snug">
                      {prop.matrix.scalability}
                    </td>
                    <td className="py-4 px-4 align-middle text-neutral-700 leading-snug">
                      {prop.matrix.versatility}
                    </td>
                    <td className="py-4 pl-4 align-middle text-[#141414] leading-snug">
                      {prop.matrix.personality}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Reveal>

        {/* Minimalist 4-Axis Animated Visual Profile Graphic via GSAP ScrollTrigger */}
        <div>
          <HairlineRule theme="light" className="mb-6" />
          <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-5">
            Perfil comparativo visual · Criterios estratégicos
          </p>
          <div
            data-gsap-stagger-group="true"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {PROPOSALS.map((prop, pIdx) => {
              const profile = PROPOSAL_VISUAL_PROFILE[prop.id];
              const isRec = prop.id === RECOMMENDED_PROPOSAL_ID;
              return (
                <div key={prop.id} data-gsap-stagger-item="true" className="space-y-3">
                  <div className="flex items-baseline justify-between">
                    <p className="font-display text-[13px] font-medium text-[#141414]">
                      {prop.shortCode} · {prop.title}
                    </p>
                    {isRec && (
                      <span className="font-geo text-[9px] uppercase tracking-wider text-[#9E1B24]">
                        Top
                      </span>
                    )}
                  </div>
                  <div className="space-y-2.5">
                    {PROFILE_AXES.map((axis, aIdx) => (
                      <div key={axis.key}>
                        <div className="flex justify-between text-[10.5px] text-neutral-500 mb-1">
                          <span>{axis.label}</span>
                        </div>
                        <div className="w-full h-[2px] bg-black/8 overflow-hidden">
                          <div
                            data-gsap-bar="true"
                            data-gsap-target={profile[axis.key] / 100}
                            data-gsap-delay={pIdx * 0.06 + aIdx * 0.05}
                            className={`h-full w-full ${isRec ? 'bg-[#9E1B24]' : 'bg-[#141414]/75'}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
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
      <div className="flex flex-col gap-9">
        {/* Top Row */}
        <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-baseline gap-5">
            <span className="font-geo text-[46px] leading-none font-light text-[#B6955A]">08</span>
            <div>
              <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-[#C42B36] mb-1">
                {isOfficialRec
                  ? 'Elección Recomendada por Tuespacio'
                  : 'Comparativa en Contexto Real'}
              </p>
              <h2 className="font-display text-2xl sm:text-[34px] leading-none font-light text-white">
                {proposal.shortCode}: {proposal.title}
              </h2>
            </div>
          </div>

          <div className="no-print flex items-center gap-5">
            {PROPOSALS.map((p) => {
              const selected = p.id === proposal.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  data-gsap-btn="true"
                  onClick={() => onSelectProposal(p.id)}
                  className={`pb-1 font-geo text-[10px] tracking-[0.16em] uppercase border-b transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'text-white border-[#B6955A] font-medium'
                      : 'text-neutral-500 border-transparent hover:text-neutral-200'
                  }`}
                >
                  {p.id === RECOMMENDED_PROPOSAL_ID ? '04 · Recomendada' : `0${p.slideNumber - 3}`}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 3 Clean Reasons */}
        <div
          data-gsap-stagger-group="true"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pb-6 border-b border-white/10"
        >
          {RECOMMENDATION_REASONS.map((item) => (
            <div key={item.num} data-gsap-stagger-item="true">
              <div className="flex items-baseline gap-2.5 mb-2">
                <span className="font-geo text-[10.5px] text-[#B6955A]">{item.num}</span>
                <h3 className="font-display text-[14.5px] font-medium text-white">{item.title}</h3>
              </div>
              <p className="text-[12.5px] leading-[1.68] text-neutral-400">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* 3 Luxury Mockups */}
        <ProposalMockups proposal={proposal} assets={assets} theme="dark" compact />

        {/* Direct WhatsApp CTA */}
        <Reveal className="no-print flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <p className="text-[12.5px] text-neutral-400">
            ¿Te gustaría avanzar con{' '}
            <strong className="text-white font-normal">
              {proposal.shortCode} · {proposal.title}
            </strong>
            ?
          </p>
          <a
            href={getWhatsAppProposalUrl(proposal)}
            target="_blank"
            rel="noopener noreferrer"
            data-gsap-btn="true"
            className="inline-flex items-center gap-2 px-5 py-2.5 font-display text-[12px] font-medium bg-[#9E1B24] hover:bg-[#B4222D] text-white transition-colors whitespace-nowrap"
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
      <div className="flex flex-col gap-10">
        {/* Header */}
        <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-5">
          <div className="flex items-baseline gap-5">
            <span className="font-geo text-[46px] leading-none font-light text-[#9E1B24]">09</span>
            <div>
              <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1">
                Propuesta Económica
              </p>
              <h2 className="font-display text-2xl sm:text-[34px] leading-none font-light text-[#141414]">
                Cotización e Inversión
              </h2>
            </div>
          </div>

          <p className="font-geo text-[10px] tracking-[0.18em] uppercase text-neutral-500">
            Precios en Pesos Mexicanos (MXN)
          </p>
        </Reveal>

        {/* Minimalist Ledger Rows */}
        <div
          data-gsap-stagger-group="true"
          className="divide-y divide-black/10 border-b border-black/10"
        >
          {PRICING_ITEMS.map((item) => (
            <div
              key={item.code}
              data-gsap-stagger-item="true"
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-8 items-start"
            >
              <div className="md:col-span-1 pt-1">
                <span className="font-geo text-[12px] text-[#9E1B24]">{item.code}</span>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display text-[21px] font-normal text-[#141414] leading-snug">
                  {item.concept}
                </h3>
                <p className="text-[14px] leading-[1.72] text-neutral-600 mt-2.5 max-w-[640px]">
                  {item.description}
                </p>
                <p className="font-geo text-[10px] tracking-[0.14em] uppercase text-neutral-500 mt-4">
                  {item.deliverables}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right pt-0.5">
                <p className="font-display text-[40px] leading-none font-light text-[#141414] tabular-nums">
                  {item.amount}
                </p>
                <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-neutral-400 mt-1.5">
                  {item.currency}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Total Row */}
        <Reveal delay={0.12} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-2">
          <div className="md:col-span-8">
            <p className="font-geo text-[10px] tracking-[0.18em] uppercase text-neutral-500 mb-1.5">
              Formatos incluidos al elegir un logotipo
            </p>
            <p className="text-[13.5px] text-neutral-700 leading-relaxed">
              SVG optimizado para web · Archivo vectorizado editable · PNG con fondo transparente ·
              JPG en alta resolución
            </p>
          </div>

          <div className="md:col-span-4 md:text-right">
            <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-[#9E1B24] mb-1">
              Inversión total del proyecto
            </p>
            <div className="flex items-baseline md:justify-end gap-2">
              <span className="font-display text-[40px] leading-none font-medium text-[#141414] tabular-nums">
                $2,000
              </span>
              <span className="font-geo text-[11px] tracking-[0.16em] uppercase text-neutral-500">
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
      <div className="flex flex-col gap-12">
        {/* Heading */}
        <Reveal className="flex items-baseline gap-5 border-b border-black/10 pb-5">
          <span className="font-geo text-[46px] leading-none font-light text-[#9E1B24]">10</span>
          <div>
            <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1">
              Definición Final
            </p>
            <h2 className="font-display text-2xl sm:text-[34px] leading-none font-light text-[#141414]">
              Siguientes Pasos
            </h2>
          </div>
        </Reveal>

        {/* Animated Minimalist 3-Step Horizontal Timeline */}
        <div className="relative pt-2">
          <HairlineRule theme="light" className="hidden md:block mb-7" />
          <div
            data-gsap-stagger-group="true"
            className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12"
          >
            {NEXT_STEPS.map((item) => (
              <div key={item.step} data-gsap-stagger-item="true">
                <span className="font-geo text-[11px] tracking-[0.18em] text-[#9E1B24]">
                  {item.step}
                </span>
                <h3 className="font-display text-[19px] font-normal text-[#141414] mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-[1.7] text-neutral-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Split: Proposal Selector + WhatsApp Confirm + Exclusive Signature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end border-t border-black/10 pt-8">
          <Reveal className="lg:col-span-6 space-y-5">
            <div>
              <p className="font-geo text-[9.5px] tracking-[0.2em] uppercase text-neutral-500 mb-3">
                Selecciona tu propuesta y confírmala por WhatsApp
              </p>
              <div className="flex items-center gap-5 flex-wrap">
                {PROPOSALS.map((p) => {
                  const isSelected = favoriteId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      data-gsap-btn="true"
                      onClick={() => onSelectFavorite(p.id)}
                      className={`pb-1 text-[12.5px] transition-colors border-b cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'text-[#141414] border-[#9E1B24] font-medium'
                          : 'text-neutral-400 border-transparent hover:text-[#141414]'
                      }`}
                    >
                      {p.shortCode} · {p.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="no-print flex flex-wrap items-center gap-3 pt-1">
              <a
                href={getWhatsAppProposalUrl(selectedProposal)}
                target="_blank"
                rel="noopener noreferrer"
                data-gsap-btn="true"
                className="inline-flex items-center gap-2 px-5 py-2.5 font-display text-[12px] font-medium bg-[#141414] hover:bg-neutral-800 text-white transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar elección ({selectedProposal.shortCode}) por WhatsApp</span>
              </a>

              <button
                type="button"
                data-gsap-btn="true"
                onClick={onExportPdf}
                className="inline-flex items-center gap-2 px-4 py-2.5 font-display text-[12px] text-[#141414] border border-black/15 hover:border-[#141414] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Exportar PDF</span>
              </button>
            </div>
          </Reveal>

          {/* Exclusive Director Signature */}
          <Reveal delay={0.12} className="lg:col-span-6 flex flex-col items-center text-center">
            <DirectorSignature src={signatureSrc} />
            <div className="w-full max-w-[340px] h-[1px] bg-[#141414]/80 mb-3" />
            <p className="font-display text-[15px] font-medium text-[#141414] tracking-[0.01em]">
              Saúl de la Cruz Guzmán
            </p>
            <p className="text-[12.5px] text-neutral-500 mt-0.5">Director General, Tuespacio</p>
          </Reveal>
        </div>
      </div>
    </WebSection>
  );
};
