import React from 'react';
import { TUESPACIO_LINKS } from '../data/deckData';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * GSAP ScrollTrigger reveal wrapper (animated via gsap.fromTo so it never stays hidden).
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 24,
  className = '',
}) => {
  return (
    <div
      data-gsap-reveal="true"
      data-gsap-delay={delay}
      data-gsap-y={y}
      className={className}
    >
      {children}
    </div>
  );
};

interface HairlineRuleProps {
  theme: 'dark' | 'light';
  delay?: number;
  className?: string;
}

export const HairlineRule: React.FC<HairlineRuleProps> = ({
  theme,
  delay = 0,
  className = '',
}) => {
  return (
    <div
      data-gsap-line="true"
      data-gsap-delay={delay}
      className={`w-full h-[1px] ${
        theme === 'dark' ? 'bg-white/15' : 'bg-black/12'
      } ${className}`}
    />
  );
};

interface WebSectionProps {
  id: string;
  theme: 'dark' | 'light';
  slideNumber: number;
  totalSlides: number;
  sectionLabel?: string;
  hideHeader?: boolean;
  children: React.ReactNode;
}

export const WebSection: React.FC<WebSectionProps> = ({
  id,
  theme,
  slideNumber,
  totalSlides,
  sectionLabel,
  hideHeader = false,
  children,
}) => {
  const isDark = theme === 'dark';

  return (
    <section
      id={id}
      data-slide-index={slideNumber - 1}
      className={`web-slide-section relative w-full lg:min-h-[calc(100vh-3.5rem)] flex flex-col justify-between font-body transition-colors ${
        isDark ? 'bg-[#141414] text-[#F5F5F3]' : 'bg-[#FAFAFA] text-[#141414]'
      }`}
    >
      {/* Top quiet chapter bar */}
      <div className="w-full max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-16 pt-7 sm:pt-10">
        {!hideHeader && (
          <div
            className={`pb-3.5 flex items-center justify-between gap-4 font-geo text-[11px] font-medium tracking-[0.16em] uppercase border-b ${
              isDark ? 'border-white/12 text-neutral-300' : 'border-black/10 text-neutral-600'
            }`}
          >
            <div className="flex items-center gap-2.5 whitespace-nowrap">
              <span className={isDark ? 'text-white font-semibold' : 'text-[#141414] font-semibold'}>
                TUESPACIO
              </span>
              <span aria-hidden="true" className="text-[#B6955A]">
                ·
              </span>
              <span>Javier Esteban</span>
            </div>
            <div className="flex items-center gap-3 whitespace-nowrap">
              {sectionLabel && <span className="hidden sm:inline">{sectionLabel}</span>}
              <span className="tabular-nums text-[#B6955A] font-semibold">
                {String(slideNumber).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Main Content Container */}
      <div className="flex-1 w-full max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-16 py-9 sm:py-14 flex flex-col justify-center">
        {children}
      </div>

      {/* Clean Editorial Footer on Every Section (Responsive & Clickable Website Link) */}
      <div className="w-full max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-16 pb-6">
        <footer
          className={`pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 font-geo text-[11px] font-medium tracking-[0.04em] border-t ${
            isDark ? 'border-white/12 text-neutral-400' : 'border-black/10 text-neutral-600'
          }`}
        >
          <p className="leading-relaxed">
            <span>{TUESPACIO_LINKS.address}</span>
            <span className="mx-2 opacity-50">·</span>
            <a
              href={TUESPACIO_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline-offset-4 hover:underline transition-colors ${
                isDark ? 'text-neutral-200 hover:text-[#B6955A]' : 'text-[#141414] hover:text-[#9E1B24]'
              }`}
            >
              {TUESPACIO_LINKS.websiteLabel}
            </a>
            <span className="mx-2 opacity-50">·</span>
            <span>{TUESPACIO_LINKS.phoneDisplay}</span>
            <span className="hidden md:inline">
              <span className="mx-2 opacity-50">·</span>
              <span>{TUESPACIO_LINKS.email}</span>
            </span>
          </p>
          <span className="shrink-0 tabular-nums self-end sm:self-auto">
            <span className={isDark ? 'text-neutral-200' : 'text-[#141414]'}>
              {String(slideNumber).padStart(2, '0')}
            </span>{' '}
            / {String(totalSlides).padStart(2, '0')}
          </span>
        </footer>
      </div>
    </section>
  );
};
