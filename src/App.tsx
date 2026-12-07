/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Printer, Download } from 'lucide-react';
import {
  DEFAULT_LOGO_ASSETS,
  LogoAssetKey,
  PROPOSALS,
  ProposalData,
  RECOMMENDED_PROPOSAL_ID,
  SLIDES_META,
} from './data/deckData';
import {
  SlideCover,
  SlideAgency,
  SlidePreviousLogo,
} from './components/slides/EditorialIntroSlides';
import { ProposalViewMode, SlideProposal } from './components/slides/SlideProposal';
import {
  SlideMatrix,
  SlideRecommendation,
  SlidePricing,
  SlideNextSteps,
} from './components/slides/EditorialClosingSlides';
import { AssetManagerModal } from './components/AssetManagerModal';
import { LogoLightbox } from './components/LogoLightbox';
import { AgencyEmblem } from './components/ResilientLogo';
import { useAwwwardsAnimations } from './hooks/useAwwwardsAnimations';

const FAVORITE_STORAGE_KEY = 'tuespacio_je_selected_proposal_v2';

export default function App() {
  const assets = DEFAULT_LOGO_ASSETS;
  const rootRef = useRef<HTMLDivElement | null>(null);

  // Initialize CDN GSAP 3, ScrollTrigger & Lenis Smooth Scroll
  const { scrollToSection } = useAwwwardsAnimations(rootRef);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  // Color variant per proposal
  const [selectedVariants, setSelectedVariants] = useState<
    Record<ProposalData['id'], LogoAssetKey>
  >({
    p1: 'p1_dorado',
    p2: 'p2_azul',
    p3: 'p3_negro',
    p4: 'p4_blanco',
  });

  // View mode per proposal ('anatomy' | 'mockups')
  const [proposalModes, setProposalModes] = useState<
    Record<ProposalData['id'], ProposalViewMode>
  >({
    p1: 'anatomy',
    p2: 'anatomy',
    p3: 'anatomy',
    p4: 'anatomy',
  });

  // Active proposal on Recommendation section
  const [recSlideProposalId, setRecSlideProposalId] =
    useState<ProposalData['id']>(RECOMMENDED_PROPOSAL_ID);

  // Selected preference on Closing section
  const [favoriteId, setFavoriteId] = useState<ProposalData['id']>(() => {
    try {
      const saved = localStorage.getItem(FAVORITE_STORAGE_KEY);
      if (saved === 'p1' || saved === 'p2' || saved === 'p3' || saved === 'p4') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return RECOMMENDED_PROPOSAL_ID;
  });

  // Modals
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    proposalId: ProposalData['id'];
    variantId: LogoAssetKey;
  } | null>(null);

  // Track currently visible section for sticky nav & right chapter rail
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('.web-slide-section');
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const idx = Number(visible[0].target.getAttribute('data-slide-index') ?? '0');
          if (!Number.isNaN(idx)) {
            setActiveSlideIndex(idx);
          }
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.55],
      },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close overlays with Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxState) setLightboxState(null);
        else if (isAssetModalOpen) setIsAssetModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState, isAssetModalOpen]);

  const handleSelectFavorite = (proposalId: ProposalData['id']) => {
    setFavoriteId(proposalId);
    try {
      localStorage.setItem(FAVORITE_STORAGE_KEY, proposalId);
    } catch {
      // Ignore storage errors
    }
  };

  const handleExportPdf = useCallback(() => {
    window.print();
  }, []);

  const activeLightboxProposal = lightboxState
    ? PROPOSALS.find((p) => p.id === lightboxState.proposalId) ?? null
    : null;

  const isDarkActive = SLIDES_META[activeSlideIndex]?.theme === 'dark';

  return (
    <div
      ref={rootRef}
      className="min-h-screen w-full bg-[#141414] text-[#F5F5F3] font-body relative"
    >
      {/* STICKY 3-ZONE TOP BAR */}
      <header className="no-print sticky top-0 z-40 h-14 bg-[#111111]/95 backdrop-blur-md border-b border-white/10">
        <div className="h-full max-w-[1360px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Crisp Tuespacio Logo + Single-Line Title */}
          <button
            type="button"
            data-gsap-btn="true"
            onClick={() => scrollToSection('portada')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <AgencyEmblem src={assets.agency_emblem} variant="dark" sizeClass="w-8 h-8" />
            <span className="font-display text-[12px] font-medium tracking-[0.14em] uppercase text-white group-hover:text-[#B6955A] transition-colors">
              Javier Esteban
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Section Links */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-7 font-geo text-[10.5px] tracking-[0.14em] uppercase text-neutral-400"
          >
            {[
              { label: 'Diagnóstico', id: 'diagnostico', match: (i: number) => i === 2 },
              {
                label: 'Propuestas',
                id: 'propuesta-01',
                match: (i: number) => i >= 3 && i <= 6,
              },
              { label: 'Comparativa', id: 'comparativa', match: (i: number) => i === 7 },
              { label: 'Recomendación', id: 'recomendacion', match: (i: number) => i === 8 },
              { label: 'Cotización', id: 'cotizacion', match: (i: number) => i === 9 },
            ].map((link) => {
              const active = link.match(activeSlideIndex);
              return (
                <button
                  key={link.id}
                  type="button"
                  data-gsap-btn="true"
                  onClick={() => scrollToSection(link.id)}
                  className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white border-[#B6955A]'
                      : 'border-transparent hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Practical Actions (Download Logos & Export PDF) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              data-gsap-btn="true"
              onClick={() => setIsAssetModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-neutral-300 hover:text-white border border-white/15 hover:border-white/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Logos</span>
            </button>

            <button
              type="button"
              data-gsap-btn="true"
              onClick={handleExportPdf}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-display font-medium bg-[#9E1B24] hover:bg-[#B4222D] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Exportar PDF</span>
            </button>
          </div>
        </div>

        {/* Minimalist Scroll Progress Hairline driven by GSAP ScrollTrigger */}
        <div
          data-gsap-progress="true"
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B6955A]"
        />
      </header>

      {/* FLOATING RIGHT CHAPTER INDEX RAIL (DESKTOP) */}
      <aside
        aria-label="Índice lateral de secciones"
        className="no-print hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2"
      >
        {SLIDES_META.map((slide) => {
          const isActive = slide.index === activeSlideIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => scrollToSection(slide.id)}
              title={`${slide.code} · ${slide.title}`}
              className="group flex items-center gap-2 py-0.5 cursor-pointer"
            >
              <span
                className={`font-geo text-[9px] tracking-[0.14em] uppercase transition-opacity ${
                  isActive
                    ? isDarkActive
                      ? 'opacity-100 text-[#B6955A]'
                      : 'opacity-100 text-[#9E1B24]'
                    : 'opacity-0 group-hover:opacity-80 text-neutral-500'
                }`}
              >
                {slide.shortTitle}
              </span>
              <span
                className={`block transition-all ${
                  isActive
                    ? isDarkActive
                      ? 'w-5 h-[1.5px] bg-[#B6955A]'
                      : 'w-5 h-[1.5px] bg-[#9E1B24]'
                    : isDarkActive
                      ? 'w-2 h-[1px] bg-white/30 group-hover:w-3.5 group-hover:bg-white/70'
                      : 'w-2 h-[1px] bg-black/25 group-hover:w-3.5 group-hover:bg-black/65'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* FULL SCROLLING 11-CHAPTER EDITORIAL WEB EXPERIENCE */}
      <main className="w-full">
        <SlideCover emblemSrc={assets.agency_emblem} onJumpToSection={scrollToSection} />

        <SlideAgency emblemSrc={assets.agency_emblem} />

        <SlidePreviousLogo previousLogoSrc={assets.logo_anterior} />

        {PROPOSALS.map((proposal) => (
          <SlideProposal
            key={proposal.id}
            proposal={proposal}
            assets={assets}
            activeVariantId={selectedVariants[proposal.id]}
            viewMode={proposalModes[proposal.id]}
            onSelectVariant={(variantId) =>
              setSelectedVariants((prev) => ({ ...prev, [proposal.id]: variantId }))
            }
            onSelectViewMode={(mode) =>
              setProposalModes((prev) => ({ ...prev, [proposal.id]: mode }))
            }
            onOpenLightbox={(proposalId, variantId) =>
              setLightboxState({ proposalId, variantId })
            }
            onBackToTop={() => scrollToSection('portada')}
          />
        ))}

        <SlideMatrix assets={assets} onJumpToSection={scrollToSection} />

        <SlideRecommendation
          assets={assets}
          activeProposalId={recSlideProposalId}
          onSelectProposal={setRecSlideProposalId}
        />

        <SlidePricing />

        <SlideNextSteps
          signatureSrc={assets.signature_director}
          favoriteId={favoriteId}
          onSelectFavorite={handleSelectFavorite}
          onExportPdf={handleExportPdf}
        />
      </main>

      {/* LOGO DOWNLOAD MODAL */}
      <AssetManagerModal
        isOpen={isAssetModalOpen}
        onClose={() => setIsAssetModalOpen(false)}
        assets={assets}
      />

      {/* LOGO ZOOM LIGHTBOX */}
      <LogoLightbox
        proposal={activeLightboxProposal}
        variantId={lightboxState?.variantId ?? null}
        assets={assets}
        onSelectVariant={(variantId) => {
          if (!lightboxState) return;
          setLightboxState({ ...lightboxState, variantId });
          setSelectedVariants((prev) => ({
            ...prev,
            [lightboxState.proposalId]: variantId,
          }));
        }}
        onClose={() => setLightboxState(null)}
      />
    </div>
  );
}
