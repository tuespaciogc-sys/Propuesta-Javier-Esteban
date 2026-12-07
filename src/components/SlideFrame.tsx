import React from 'react';
import { FOOTER_TEXT } from '../data/deckData';

interface SlideFrameProps {
  theme: 'light' | 'dark';
  slideNumber: number;
  totalSlides: number;
  sectionLabel?: string;
  hideHeader?: boolean;
  children: React.ReactNode;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({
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
      className={`relative w-[1280px] h-[720px] flex flex-col justify-between overflow-hidden select-none font-body ${
        isDark ? 'bg-[#141414] text-[#F5F5F3]' : 'bg-[#FAFAFA] text-[#141414]'
      }`}
    >
      {/* Ultra-fine top hairline */}
      <div
        className={`w-full h-[1px] shrink-0 ${
          isDark ? 'bg-[#9E1B24]/70' : 'bg-[#9E1B24]/55'
        }`}
      />

      {/* Quiet Minimal Running Header */}
      {!hideHeader ? (
        <header
          className={`px-16 pt-6 pb-3 flex items-center justify-between text-[10.5px] tracking-[0.18em] uppercase font-geo shrink-0 border-b ${
            isDark
              ? 'border-white/10 text-neutral-400'
              : 'border-black/8 text-neutral-500'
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
            {sectionLabel && <span>{sectionLabel}</span>}
          </div>
        </header>
      ) : (
        <div className="h-2 shrink-0" />
      )}

      {/* Slide Main Content Area */}
      <div className="flex-1 min-h-0 px-16 py-7 flex flex-col">{children}</div>

      {/* Mandatory Fixed Footer */}
      <footer
        className={`px-16 py-4 flex items-center justify-between text-[10px] tracking-[0.06em] font-geo shrink-0 border-t ${
          isDark
            ? 'border-white/10 text-neutral-500 bg-[#141414]'
            : 'border-black/8 text-neutral-500 bg-[#FAFAFA]'
        }`}
      >
        <p className="truncate pr-6">{FOOTER_TEXT}</p>
        <div className="flex items-center gap-2 shrink-0 tabular-nums">
          <span className={isDark ? 'text-neutral-300' : 'text-neutral-800'}>
            {String(slideNumber).padStart(2, '0')}
          </span>
          <span className={isDark ? 'text-neutral-600' : 'text-neutral-300'}>/</span>
          <span>{String(totalSlides).padStart(2, '0')}</span>
        </div>
      </footer>
    </section>
  );
};
