import React, { useEffect, useRef } from 'react';
import { ZoomIn, MessageCircle, ArrowUp } from 'lucide-react';
import { HairlineRule, Reveal, WebSection } from '../MinimalMotion';
import { ResilientLogo } from '../ResilientLogo';
import { ProposalMockups } from '../ProposalMockups';
import {
  getWhatsAppProposalUrl,
  LogoAssetKey,
  ProposalData,
  TOTAL_SLIDES,
} from '../../data/deckData';

export type ProposalViewMode = 'anatomy' | 'mockups';

interface SlideProposalProps {
  proposal: ProposalData;
  assets: Record<LogoAssetKey, string>;
  activeVariantId: LogoAssetKey;
  viewMode: ProposalViewMode;
  onSelectVariant: (variantId: LogoAssetKey) => void;
  onSelectViewMode: (mode: ProposalViewMode) => void;
  onOpenLightbox: (proposalId: ProposalData['id'], variantId: LogoAssetKey) => void;
  onBackToTop: () => void;
}

export const SlideProposal: React.FC<SlideProposalProps> = ({
  proposal,
  assets,
  activeVariantId,
  viewMode,
  onSelectVariant,
  onSelectViewMode,
  onOpenLightbox,
  onBackToTop,
}) => {
  const isDark = proposal.theme === 'dark';
  const currentVariant =
    proposal.variants.find((v) => v.id === activeVariantId) ?? proposal.variants[0];
  const activeSrc = assets[currentVariant.id];

  const stageWrapRef = useRef<HTMLDivElement | null>(null);
  const logoImgWrapRef = useRef<HTMLDivElement | null>(null);
  const isFirstModeRender = useRef(true);
  const isFirstVariantRender = useRef(true);

  // Smooth gsap.fromTo transition when switching between Anatomía & Mockups
  useEffect(() => {
    if (isFirstModeRender.current) {
      isFirstModeRender.current = false;
      return;
    }
    const gsap = window.gsap;
    const el = stageWrapRef.current;
    if (!gsap || !el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.55, ease: 'power4.out', clearProps: 'transform' },
    );

    if (viewMode === 'anatomy') {
      const paths = el.querySelectorAll<SVGPathElement>('[data-gsap-arrow-path]');
      paths.forEach((path, idx) => {
        const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 260;
        gsap.fromTo(
          path,
          { strokeDasharray: len, strokeDashoffset: len, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.72,
            delay: 0.08 + idx * 0.08,
            ease: 'power3.out',
          },
        );
      });
    }
  }, [viewMode]);

  // Smooth gsap.fromTo crossfade when switching color variants
  useEffect(() => {
    if (isFirstVariantRender.current) {
      isFirstVariantRender.current = false;
      return;
    }
    const gsap = window.gsap;
    const el = logoImgWrapRef.current;
    if (!gsap || !el) return;

    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.96 },
      { opacity: 1, scale: 1, duration: 0.42, ease: 'power3.out', clearProps: 'transform' },
    );
  }, [currentVariant.id]);

  const mutedText = isDark ? 'text-neutral-300' : 'text-neutral-600';
  const bodyText = isDark ? 'text-neutral-100' : 'text-neutral-800';
  const hairline = isDark ? 'border-white/15' : 'border-black/12';
  const arrowStroke = isDark ? '#D4B883' : '#9E1B24';
  const sectionId = `propuesta-0${proposal.slideNumber - 3}`;

  return (
    <WebSection
      id={sectionId}
      theme={proposal.theme}
      slideNumber={proposal.slideNumber}
      totalSlides={TOTAL_SLIDES}
      sectionLabel={`${proposal.sectionCode} · ${proposal.shortCode}: ${proposal.title}`}
    >
      <div className="flex flex-col gap-7 sm:gap-8">
        {/* Top Minimal Title & Touch-Friendly Mode Switcher */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-5 border-b ${hairline} pb-5`}>
          <div className="flex items-baseline gap-4 sm:gap-5">
            <span
              className={`font-geo text-[44px] sm:text-[50px] leading-none font-semibold ${
                isDark ? 'text-[#D4B883]' : 'text-[#9E1B24]'
              }`}
            >
              {proposal.sectionCode}
            </span>
            <div>
              <div className="flex items-center flex-wrap gap-2 mb-1">
                <p className={`font-geo text-[11px] font-semibold tracking-[0.16em] uppercase ${mutedText}`}>
                  {proposal.shortCode} · {proposal.subtitle}
                </p>
                {proposal.isRecommended && (
                  <>
                    <span className="text-neutral-500">·</span>
                    <span className="font-geo text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E0434E]">
                      Recomendación Tuespacio
                    </span>
                  </>
                )}
              </div>
              <h2
                data-gsap-heading="true"
                className={`font-display text-2xl sm:text-[36px] leading-tight font-semibold ${
                  isDark ? 'text-white' : 'text-[#141414]'
                }`}
              >
                {proposal.title}
              </h2>
            </div>
          </div>

          {/* Interactive Anatomía / Mockups Switcher (44px touch targets) */}
          <div className="no-print flex items-center gap-6">
            {(['anatomy', 'mockups'] as const).map((mode) => {
              const active = viewMode === mode;
              const label = mode === 'anatomy' ? 'Anatomía con flechas' : 'Mockups';
              return (
                <button
                  key={mode}
                  type="button"
                  data-gsap-btn="true"
                  onClick={() => onSelectViewMode(mode)}
                  className={`min-h-[44px] inline-flex items-center font-geo text-[11.5px] font-semibold tracking-[0.14em] uppercase transition-colors border-b-2 cursor-pointer whitespace-nowrap ${
                    active
                      ? isDark
                        ? 'text-white border-[#D4B883]'
                        : 'text-[#141414] border-[#9E1B24]'
                      : `${mutedText} border-transparent hover:text-current`
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Content Stage */}
        <div ref={stageWrapRef}>
          {viewMode === 'anatomy' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-2">
              {/* Left/Center Hero Logo + Self-Drawing GSAP SVG Leader Arrows */}
              <div className="lg:col-span-9 flex flex-col items-center justify-center">
                {/* Desktop Annotated SVG Stage */}
                <div
                  data-gsap-anatomy="true"
                  className="hidden md:block relative w-full max-w-[780px] aspect-[740/450]"
                >
                  {/* Centered Large Logo Surface */}
                  <div
                    data-gsap-curtain="true"
                    className={`absolute left-[26.5%] top-[10%] w-[47%] h-[80%] flex items-center justify-center transition-colors duration-300 ${
                      currentVariant.isDarkStage ? 'bg-[#141414]' : 'bg-white'
                    } ${
                      currentVariant.isDarkStage !== isDark
                        ? isDark
                          ? 'border border-white/15'
                          : 'border border-black/10'
                        : ''
                    }`}
                  >
                    <div
                      ref={logoImgWrapRef}
                      className="w-[92%] h-[92%] flex items-center justify-center"
                    >
                      <ResilientLogo
                        src={activeSrc}
                        alt={`${proposal.shortCode} — ${proposal.title} (${currentVariant.label})`}
                        isDarkSurface={currentVariant.isDarkStage}
                        fallbackTitle={proposal.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Self-Drawing Hairline SVG Arrows via GSAP ScrollTrigger */}
                  <svg
                    viewBox="0 0 740 450"
                    className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <marker
                        id={`arrow-${proposal.id}`}
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto-start-reverse"
                      >
                        <path
                          d="M 1 1.5 L 8.5 5 L 1 8.5"
                          fill="none"
                          stroke={arrowStroke}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </marker>
                    </defs>

                    {proposal.anatomy.map((callout) => {
                      const startX = callout.side === 'left' ? 186 : 554;
                      const y = callout.labelY - 10;
                      const ty = callout.targetY - 10;
                      const d = `M ${startX} ${y} L ${callout.elbowX} ${y} L ${callout.targetX} ${ty}`;

                      return (
                        <g key={callout.id}>
                          <circle
                            data-gsap-arrow-dot="true"
                            cx={startX}
                            cy={y}
                            r="2.6"
                            fill={arrowStroke}
                          />
                          <path
                            data-gsap-arrow-path="true"
                            d={d}
                            fill="none"
                            stroke={arrowStroke}
                            strokeWidth="1.25"
                            markerEnd={`url(#arrow-${proposal.id})`}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Crisp High-Contrast Callout Labels */}
                  {proposal.anatomy.map((callout) => {
                    const isLeft = callout.side === 'left';
                    return (
                      <div
                        key={callout.id}
                        data-gsap-arrow-label="true"
                        style={{ top: `${((callout.labelY - 26) / 450) * 100}%` }}
                        className={`absolute w-[24.5%] ${
                          isLeft ? 'left-0 text-right pr-2.5' : 'right-0 text-left pl-2.5'
                        }`}
                      >
                        <p
                          className={`font-display text-[13px] font-semibold leading-tight ${
                            isDark ? 'text-white' : 'text-[#141414]'
                          }`}
                        >
                          {callout.title}
                        </p>
                        <p className={`text-[12px] font-medium leading-[1.45] mt-1 ${mutedText}`}>
                          {callout.reason}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Mobile Touch-First Showcase & Numbered Anatomy Callouts */}
                <div className="md:hidden w-full flex flex-col items-center gap-6">
                  <div
                    data-gsap-curtain="true"
                    className={`w-full max-w-[320px] aspect-square flex items-center justify-center p-5 ${
                      currentVariant.isDarkStage
                        ? 'bg-[#141414] border border-white/15'
                        : 'bg-white border border-black/12'
                    }`}
                  >
                    <ResilientLogo
                      src={activeSrc}
                      alt={`${proposal.shortCode} — ${proposal.title}`}
                      isDarkSurface={currentVariant.isDarkStage}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div
                    data-gsap-stagger-group="true"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
                  >
                    {proposal.anatomy.map((callout, idx) => (
                      <div
                        key={callout.id}
                        data-gsap-stagger-item="true"
                        className={`pt-3 border-t ${hairline} flex gap-3`}
                      >
                        <span
                          className={`font-geo text-[11px] font-semibold shrink-0 mt-0.5 ${
                            isDark ? 'text-[#D4B883]' : 'text-[#9E1B24]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <p
                            className={`font-display text-[14px] font-semibold ${
                              isDark ? 'text-white' : 'text-[#141414]'
                            }`}
                          >
                            {callout.title}
                          </p>
                          <p className={`text-[13.5px] font-medium leading-snug mt-0.5 ${mutedText}`}>
                            {callout.reason}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Ultra-Minimalist Summary Column (3 cols — minimal copy, high legibility) */}
              <div className={`lg:col-span-3 lg:border-l ${hairline} lg:pl-8 flex flex-col gap-6`}>
                <Reveal delay={0.08}>
                  <p
                    className={`font-geo text-[11px] font-semibold tracking-[0.18em] uppercase mb-2 ${
                      isDark ? 'text-[#D4B883]' : 'text-[#9E1B24]'
                    }`}
                  >
                    Concepto
                  </p>
                  <p className={`text-[15.5px] font-medium leading-[1.65] ${bodyText}`}>
                    {proposal.summary}
                  </p>
                </Reveal>

                <HairlineRule theme={proposal.theme} delay={0.14} />

                <Reveal delay={0.18}>
                  <p
                    className={`font-geo text-[11px] font-semibold tracking-[0.18em] uppercase mb-1.5 ${mutedText}`}
                  >
                    Carácter
                  </p>
                  <p
                    className={`font-display text-[15px] font-semibold leading-snug ${
                      isDark ? 'text-white' : 'text-[#141414]'
                    }`}
                  >
                    {proposal.approach}
                  </p>
                </Reveal>
              </div>
            </div>
          ) : (
            <div className="py-4 sm:py-6">
              <ProposalMockups proposal={proposal} assets={assets} theme={proposal.theme} />
            </div>
          )}
        </div>

        {/* Bottom Control Strip: Touch-Friendly Variants + Back to Top + Zoom + WhatsApp */}
        <div
          className={`border-t ${hairline} pt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4`}
        >
          <div className="flex items-center flex-wrap gap-4 sm:gap-5">
            <span className={`font-geo text-[11px] font-semibold tracking-[0.18em] uppercase ${mutedText}`}>
              Color
            </span>
            <div className="flex items-center flex-wrap gap-3 sm:gap-5">
              {proposal.variants.map((variant) => {
                const isSelected = variant.id === currentVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    data-gsap-btn="true"
                    onClick={() => onSelectVariant(variant.id)}
                    className={`min-h-[44px] flex items-center gap-2 px-1 text-[13.5px] font-medium transition-colors border-b-2 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? isDark
                          ? 'text-white border-[#D4B883] font-semibold'
                          : 'text-[#141414] border-[#9E1B24] font-semibold'
                        : `${mutedText} border-transparent hover:text-current`
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0 border"
                      style={{
                        backgroundColor: variant.swatchColor,
                        borderColor: variant.swatchBorder || 'rgba(128,128,128,0.55)',
                      }}
                    />
                    <span>{variant.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="no-print flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <div className="flex items-center justify-between sm:justify-start gap-5">
              <button
                type="button"
                data-gsap-btn="true"
                onClick={onBackToTop}
                className={`min-h-[44px] flex items-center gap-1.5 font-geo text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap ${mutedText} hover:text-current`}
              >
                <ArrowUp className="w-4 h-4" />
                <span>Volver al inicio</span>
              </button>

              <span
                aria-hidden="true"
                className={`hidden sm:inline-block w-[1px] h-4 ${
                  isDark ? 'bg-white/20' : 'bg-black/15'
                }`}
              />

              <button
                type="button"
                data-gsap-btn="true"
                onClick={() => onOpenLightbox(proposal.id, currentVariant.id)}
                className={`min-h-[44px] flex items-center gap-1.5 font-geo text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap ${mutedText} hover:text-current`}
              >
                <ZoomIn className="w-4 h-4" />
                <span>Ampliar</span>
              </button>
            </div>

            <a
              href={getWhatsAppProposalUrl(proposal)}
              target="_blank"
              rel="noopener noreferrer"
              data-gsap-magnetic="true"
              className={`min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 font-display text-[13px] font-semibold transition-colors whitespace-nowrap ${
                proposal.isRecommended
                  ? 'bg-[#9E1B24] text-white hover:bg-[#B4222D]'
                  : isDark
                    ? 'bg-white text-[#141414] hover:bg-[#D4B883]'
                    : 'bg-[#141414] text-white hover:bg-[#9E1B24]'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              <span>Elegir esta propuesta</span>
            </a>
          </div>
        </div>
      </div>
    </WebSection>
  );
};
