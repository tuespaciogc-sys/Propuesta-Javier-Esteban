import React from 'react';
import { FOOTER_TEXT } from '../data/deckData';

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
  y = 26,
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
        theme === 'dark' ? 'bg-white/12' : 'bg-black/10'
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
      className={`web-slide-section relative w-full min-h-[calc(100vh-3.5rem)] flex flex-col justify-between font-body transition-colors ${
        isDark ? 'bg-[#141414] text-[#F5F5F3]' : 'bg-[#FAFAFA] text-[#141414]'
      }`}
    >
      {/* Top quiet chapter bar */}
      <div className="w-full max-w-[1260px] mx-auto px-6 sm:px-12 lg:px-16 pt-8 sm:pt-10">
        {!hideHeader && (
          <div
            className={`pb-4 flex items-center justify-between font-geo text-[10px] tracking-[0.2em] uppercase border-b ${
              isDark ? 'border-white/10 text-neutral-400' : 'border-black/8 text-neutral-500'
            }`}
          >
            <div className="flex items-center gap-3 whitespace-nowrap">
              <span className={isDark ? 'text-white font-medium' : 'text-[#141414] font-medium'}>
                TUESPACIO
              </span>
              <span aria-hidden="true" className="text-[#B6955A]">
                ·
              </span>
              <span>Javier Esteban</span>
            </div>
            <div className="flex items-center gap-3 whitespace-nowrap">
              {sectionLabel && <span className="hidden sm:inline">{sectionLabel}</span>}
              <span className="tabular-nums text-[#B6955A]">
                {String(slideNumber).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Main Content Container */}
      <div className="flex-1 w-full max-w-[1260px] mx-auto px-6 sm:px-12 lg:px-16 py-10 sm:py-14 flex flex-col justify-center">
        {children}
      </div>

      {/* Quiet Fixed Editorial Footer on Every Section */}
      <div className="w-full max-w-[1260px] mx-auto px-6 sm:px-12 lg:px-16 pb-6">
        <footer
          className={`pt-4 flex items-center justify-between gap-4 font-geo text-[9.5px] tracking-[0.06em] border-t ${
            isDark ? 'border-white/10 text-neutral-500' : 'border-black/8 text-neutral-500'
          }`}
        >
          <p className="truncate">{FOOTER_TEXT}</p>
          <span className="shrink-0 tabular-nums">
            <span className={isDark ? 'text-neutral-300' : 'text-neutral-800'}>
              {String(slideNumber).padStart(2, '0')}
            </span>{' '}
            / {String(totalSlides).padStart(2, '0')}
          </span>
        </footer>
      </div>
    </section>
  );
};
