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
      { opacity: 0, y: 16 },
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
            duration: 0.75,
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
      { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform' },
    );
  }, [currentVariant.id]);

  const mutedText = isDark ? 'text-neutral-400' : 'text-neutral-500';
  const hairline = isDark ? 'border-white/10' : 'border-black/10';
  const arrowStroke = '#B6955A';
  const sectionId = `propuesta-0${proposal.slideNumber - 3}`;

  return (
    <WebSection
      id={sectionId}
      theme={proposal.theme}
      slideNumber={proposal.slideNumber}
      totalSlides={TOTAL_SLIDES}
      sectionLabel={`${proposal.sectionCode} · ${proposal.shortCode}: ${proposal.title}`}
    >
      <div className="flex flex-col gap-8">
        {/* Top Minimal Title & Mode Switcher */}
        <Reveal className={`flex flex-wrap items-end justify-between gap-4 border-b ${hairline} pb-5`}>
          <div className="flex items-baseline gap-5">
            <span
              className={`font-geo text-[46px] leading-none font-light ${
                isDark ? 'text-[#B6955A]' : 'text-[#9E1B24]'
              }`}
            >
              {proposal.sectionCode}
            </span>
            <div>
              <div className="flex items-center flex-wrap gap-2.5 mb-1">
                <p className={`font-geo text-[10px] tracking-[0.2em] uppercase ${mutedText}`}>
                  {proposal.shortCode} · {proposal.subtitle}
                </p>
                {proposal.isRecommended && (
                  <>
                    <span className="text-neutral-600">·</span>
                    <span className="font-geo text-[10px] tracking-[0.18em] uppercase text-[#C42B36] font-medium">
                      Recomendación de Tuespacio
                    </span>
                  </>
                )}
              </div>
              <h2
                className={`font-display text-2xl sm:text-[34px] leading-none font-light ${
                  isDark ? 'text-white' : 'text-[#141414]'
                }`}
              >
                {proposal.title}
              </h2>
            </div>
          </div>

          {/* Interactive Anatomía / Mockups Switcher */}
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
                  className={`pb-2 font-geo text-[10.5px] tracking-[0.16em] uppercase transition-colors border-b cursor-pointer whitespace-nowrap ${
                    active
                      ? isDark
                        ? 'text-white border-[#B6955A] font-medium'
                        : 'text-[#141414] border-[#9E1B24] font-medium'
                      : `${mutedText} border-transparent hover:text-current`
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Main Interactive Content Stage */}
        <div ref={stageWrapRef}>
          {viewMode === 'anatomy' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-2">
              {/* Left/Center Hero Logo + Self-Drawing GSAP SVG Leader Arrows */}
              <div className="lg:col-span-8 flex flex-col items-center justify-center">
                {/* Desktop Annotated SVG Stage */}
                <div
                  data-gsap-anatomy="true"
                  className="hidden md:block relative w-full max-w-[740px] aspect-[740/450]"
                >
                  {/* Centered Large Logo Surface */}
                  <div
                    data-gsap-reveal="true"
                    className={`absolute left-[27.03%] top-[12.22%] w-[45.95%] h-[75.56%] flex items-center justify-center transition-colors duration-300 ${
                      currentVariant.isDarkStage ? 'bg-[#141414]' : 'bg-white'
                    } ${
                      currentVariant.isDarkStage !== isDark
                        ? isDark
                          ? 'border border-white/12'
                          : 'border border-black/8'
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
                        markerWidth="5.5"
                        markerHeight="5.5"
                        orient="auto-start-reverse"
                      >
                        <path
                          d="M 1 1.5 L 8.5 5 L 1 8.5"
                          fill="none"
                          stroke={arrowStroke}
                          strokeWidth="1.35"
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
                            r="2.2"
                            fill={arrowStroke}
                          />
                          <path
                            data-gsap-arrow-path="true"
                            d={d}
                            fill="none"
                            stroke={arrowStroke}
                            strokeWidth="1"
                            markerEnd={`url(#arrow-${proposal.id})`}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Unboxed Callout Labels */}
                  {proposal.anatomy.map((callout) => {
                    const isLeft = callout.side === 'left';
                    return (
                      <div
                        key={callout.id}
                        data-gsap-arrow-label="true"
                        style={{ top: `${((callout.labelY - 26) / 450) * 100}%` }}
                        className={`absolute w-[24%] ${
                          isLeft ? 'left-0 text-right pr-2' : 'right-0 text-left pl-2'
                        }`}
                      >
                        <p
                          className={`font-display text-[11.5px] font-medium leading-tight ${
                            isDark ? 'text-white' : 'text-[#141414]'
                          }`}
                        >
                          {callout.title}
                        </p>
                        <p className={`text-[10.5px] leading-[1.45] mt-1 ${mutedText}`}>
                          {callout.reason}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Mobile Clean Fallback Layout */}
                <div className="md:hidden w-full flex flex-col items-center gap-6">
                  <div
                    className={`w-full max-w-[300px] aspect-square flex items-center justify-center p-4 ${
                      currentVariant.isDarkStage ? 'bg-[#141414]' : 'bg-white border border-black/10'
                    }`}
                  >
                    <ResilientLogo
                      src={activeSrc}
                      alt={`${proposal.shortCode} — ${proposal.title}`}
                      isDarkSurface={currentVariant.isDarkStage}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                    {proposal.anatomy.map((callout) => (
                      <div key={callout.id} className={`pt-2 border-t ${hairline}`}>
                        <p
                          className={`font-display text-[12px] font-medium ${
                            isDark ? 'text-white' : 'text-[#141414]'
                          }`}
                        >
                          {callout.title}
                        </p>
                        <p className={`text-[11.5px] mt-0.5 ${mutedText}`}>{callout.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Minimal Editorial Summary Column (4 cols) */}
              <div className={`lg:col-span-4 lg:border-l ${hairline} lg:pl-10 flex flex-col gap-6`}>
                <Reveal delay={0.08}>
                  <p className="font-geo text-[9.5px] tracking-[0.2em] uppercase text-[#B6955A] mb-2">
                    Concepto
                  </p>
                  <p
                    className={`text-[13.5px] leading-[1.72] ${
                      isDark ? 'text-neutral-300' : 'text-neutral-700'
                    }`}
                  >
                    {proposal.summary}
                  </p>
                </Reveal>

                <HairlineRule theme={proposal.theme} delay={0.12} />

                <Reveal delay={0.16}>
                  <p className="font-geo text-[9.5px] tracking-[0.2em] uppercase text-[#B6955A] mb-2">
                    Por qué funciona
                  </p>
                  <p
                    className={`text-[13.5px] leading-[1.72] ${
                      isDark ? 'text-neutral-300' : 'text-neutral-700'
                    }`}
                  >
                    {proposal.whyItWorks}
                  </p>
                </Reveal>

                <HairlineRule theme={proposal.theme} delay={0.2} />

                <Reveal delay={0.22}>
                  <p
                    className={`font-geo text-[9.5px] tracking-[0.2em] uppercase mb-1 ${mutedText}`}
                  >
                    Enfoque
                  </p>
                  <p
                    className={`font-display text-[14.5px] font-normal ${
                      isDark ? 'text-white' : 'text-[#141414]'
                    }`}
                  >
                    {proposal.approach}
                  </p>
                </Reveal>
              </div>
            </div>
          ) : (
            <div className="py-6">
              <ProposalMockups proposal={proposal} assets={assets} theme={proposal.theme} />
            </div>
          )}
        </div>

        {/* Bottom Quiet Control Strip: Color Variants + Zoom + WhatsApp Selection */}
        <div className={`border-t ${hairline} pt-4 flex flex-wrap items-center justify-between gap-4`}>
          <div className="flex items-center flex-wrap gap-5">
            <span className={`font-geo text-[9.5px] tracking-[0.2em] uppercase ${mutedText}`}>
              Variante
            </span>
            <div className="flex items-center flex-wrap gap-5">
              {proposal.variants.map((variant) => {
                const isSelected = variant.id === currentVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    data-gsap-btn="true"
                    onClick={() => onSelectVariant(variant.id)}
                    className={`flex items-center gap-2 pb-1 text-[12px] transition-colors border-b cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? isDark
                          ? 'text-white border-[#B6955A] font-medium'
                          : 'text-[#141414] border-[#9E1B24] font-medium'
                        : `${mutedText} border-transparent hover:text-current`
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 border"
                      style={{
                        backgroundColor: variant.swatchColor,
                        borderColor: variant.swatchBorder || 'rgba(128,128,128,0.45)',
                      }}
                    />
                    <span>{variant.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="no-print flex items-center flex-wrap gap-4">
            <button
              type="button"
              data-gsap-btn="true"
              onClick={onBackToTop}
              className={`flex items-center gap-1.5 font-geo text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer whitespace-nowrap ${mutedText} hover:text-current`}
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Volver al inicio</span>
            </button>

            <span
              aria-hidden="true"
              className={`hidden sm:inline-block w-[1px] h-3.5 ${
                isDark ? 'bg-white/15' : 'bg-black/15'
              }`}
            />

            <button
              type="button"
              data-gsap-btn="true"
              onClick={() => onOpenLightbox(proposal.id, currentVariant.id)}
              className={`flex items-center gap-1.5 font-geo text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer whitespace-nowrap ${mutedText} hover:text-current`}
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Ampliar</span>
            </button>

            <a
              href={getWhatsAppProposalUrl(proposal)}
              target="_blank"
              rel="noopener noreferrer"
              data-gsap-btn="true"
              className={`inline-flex items-center gap-2 px-4 py-2 font-display text-[11.5px] font-medium transition-colors whitespace-nowrap ${
                proposal.isRecommended
                  ? 'bg-[#9E1B24] text-white hover:bg-[#B4222D]'
                  : isDark
                    ? 'bg-white text-[#141414] hover:bg-neutral-200'
                    : 'bg-[#141414] text-white hover:bg-neutral-800'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Elegir esta propuesta</span>
            </a>
          </div>
        </div>
      </div>
    </WebSection>
  );
};
