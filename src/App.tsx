/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Printer, Download, Menu, X, Globe, ArrowUpRight } from 'lucide-react';
import {
  DEFAULT_LOGO_ASSETS,
  LogoAssetKey,
  PROPOSALS,
  ProposalData,
  RECOMMENDED_PROPOSAL_ID,
  SLIDES_META,
  TUESPACIO_LINKS,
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
import { SocialLinks } from './components/SocialLinks';
import { useAwwwardsAnimations } from './hooks/useAwwwardsAnimations';

const FAVORITE_STORAGE_KEY = 'tuespacio_je_selected_proposal_v2';

export default function App() {
  const assets = DEFAULT_LOGO_ASSETS;
  const rootRef = useRef<HTMLDivElement | null>(null);

  // Initialize CDN GSAP 3, ScrollTrigger & Lenis Smooth Scroll
  const { scrollToSection, refreshScrollTrigger } = useAwwwardsAnimations(rootRef);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
        else if (isMobileMenuOpen) setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState, isAssetModalOpen, isMobileMenuOpen]);

  const handleSelectFavorite = (proposalId: ProposalData['id']) => {
    setFavoriteId(proposalId);
    try {
      localStorage.setItem(FAVORITE_STORAGE_KEY, proposalId);
    } catch {
      // Ignore storage errors
    }
  };

  const handleExportPdf = useCallback(() => {
    setIsMobileMenuOpen(false);
    window.print();
  }, []);

  const handleMobileJump = useCallback(
    (sectionId: string) => {
      setIsMobileMenuOpen(false);
      window.setTimeout(() => scrollToSection(sectionId), 80);
    },
    [scrollToSection],
  );

  const activeLightboxProposal = lightboxState
    ? PROPOSALS.find((p) => p.id === lightboxState.proposalId) ?? null
    : null;

  const isDarkActive = SLIDES_META[activeSlideIndex]?.theme === 'dark';

  return (
    <div
      ref={rootRef}
      className="min-h-screen w-full bg-[#141414] text-[#F5F5F3] font-body relative"
    >
      {/* STICKY 3-ZONE TOP BAR (Compact 56px — mobile-friendly) */}
      <header className="no-print sticky top-0 z-40 h-14 bg-[#111111]/95 backdrop-blur-md border-b border-white/12">
        <div className="h-full max-w-[1360px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Crisp Tuespacio Logo + Single-Line Title */}
          <button
            type="button"
            data-gsap-btn="true"
            onClick={() => scrollToSection('portada')}
            className="min-h-[44px] flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <AgencyEmblem src={assets.agency_emblem} variant="dark" sizeClass="w-8 h-8" />
            <span className="font-display text-[13px] font-semibold tracking-[0.12em] uppercase text-white group-hover:text-[#D4B883] transition-colors">
              Javier Esteban
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Section Links (Desktop) */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-7 font-geo text-[11px] font-semibold tracking-[0.14em] uppercase text-neutral-300"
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
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white border-[#D4B883]'
                      : 'border-transparent hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Practical Actions + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={TUESPACIO_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              data-gsap-btn="true"
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 font-geo text-[11px] font-semibold text-neutral-300 hover:text-[#D4B883] transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Web</span>
            </a>

            <button
              type="button"
              data-gsap-btn="true"
              onClick={() => setIsAssetModalOpen(true)}
              className="hidden sm:flex min-h-[38px] items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-semibold text-neutral-200 hover:text-white border border-white/20 hover:border-white/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Logos</span>
            </button>

            <button
              type="button"
              data-gsap-btn="true"
              onClick={handleExportPdf}
              className="min-h-[38px] flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-display font-semibold bg-[#9E1B24] hover:bg-[#B4222D] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exportar PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>

            {/* Mobile Menu Button (44x44 touch target) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden w-11 h-11 flex items-center justify-center text-white hover:text-[#D4B883] transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Minimalist Scroll Progress Hairline driven by GSAP ScrollTrigger */}
        <div
          data-gsap-progress="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4B883]"
        />
      </header>

      {/* MOBILE FULL-HEIGHT NAVIGATION DRAWER */}
      {isMobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          className="no-print lg:hidden fixed inset-0 top-14 z-50 bg-[#141414]/98 backdrop-blur-md overflow-y-auto px-6 py-7 flex flex-col justify-between gap-8"
          data-lenis-prevent
        >
          <div>
            <p className="font-geo text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D4B883] mb-4">
              Índice de Presentación
            </p>
            <nav className="flex flex-col divide-y divide-white/12">
              {SLIDES_META.map((slide) => {
                const isActive = slide.index === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => handleMobileJump(slide.id)}
                    className={`min-h-[48px] py-3 flex items-center justify-between text-left cursor-pointer ${
                      isActive ? 'text-[#D4B883]' : 'text-neutral-100'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-geo text-[11px] font-semibold text-[#D4B883]">
                        {slide.code}
                      </span>
                      <span className="font-display text-[15.5px] font-medium">{slide.title}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 opacity-60 shrink-0" />
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-5 border-t border-white/15 pt-6">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsAssetModalOpen(true);
                }}
                className="min-h-[46px] flex items-center justify-center gap-2 border border-white/25 text-white font-display text-[13px] font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Logos</span>
              </button>
              <button
                type="button"
                onClick={handleExportPdf}
                className="min-h-[46px] flex items-center justify-center gap-2 bg-[#9E1B24] text-white font-display text-[13px] font-semibold cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>PDF</span>
              </button>
            </div>

            <a
              href={TUESPACIO_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] w-full flex items-center justify-center gap-2 border border-[#D4B883]/50 text-[#D4B883] font-display text-[13px] font-semibold"
            >
              <Globe className="w-4 h-4" />
              <span>Visitar agenciatuespacio.com</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="flex justify-center pt-1">
              <SocialLinks theme="dark" size="md" />
            </div>
          </div>
        </div>
      )}

      {/* FLOATING RIGHT CHAPTER INDEX RAIL (DESKTOP) */}
      <aside
        aria-label="Índice lateral de secciones"
        className="no-print hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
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
                className={`font-geo text-[10px] font-semibold tracking-[0.14em] uppercase transition-opacity ${
                  isActive
                    ? isDarkActive
                      ? 'opacity-100 text-[#D4B883]'
                      : 'opacity-100 text-[#9E1B24]'
                    : 'opacity-0 group-hover:opacity-90 text-neutral-500'
                }`}
              >
                {slide.shortTitle}
              </span>
              <span
                className={`block transition-all ${
                  isActive
                    ? isDarkActive
                      ? 'w-6 h-[2px] bg-[#D4B883]'
                      : 'w-6 h-[2px] bg-[#9E1B24]'
                    : isDarkActive
                      ? 'w-2.5 h-[1.5px] bg-white/35 group-hover:w-4 group-hover:bg-white/80'
                      : 'w-2.5 h-[1.5px] bg-black/30 group-hover:w-4 group-hover:bg-black/75'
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
            onSelectViewMode={(mode) => {
              setProposalModes((prev) => ({ ...prev, [proposal.id]: mode }));
              refreshScrollTrigger();
            }}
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
