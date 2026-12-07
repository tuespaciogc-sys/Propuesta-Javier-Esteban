import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HairlineRule, Reveal, WebSection } from '../MinimalMotion';
import { AgencyEmblem, ResilientLogo } from '../ResilientLogo';
import {
  AGENCY_METRICS,
  DIAGNOSTIC_EVOLUTION,
  PREVIOUS_LOGO_OPPORTUNITIES,
  PREVIOUS_LOGO_STRENGTHS,
  PROPOSALS,
  TOTAL_SLIDES,
} from '../../data/deckData';

interface SlideCoverProps {
  emblemSrc: string;
  onJumpToSection: (sectionId: string) => void;
}

export const SlideCover: React.FC<SlideCoverProps> = ({ emblemSrc, onJumpToSection }) => {
  return (
    <WebSection id="portada" theme="dark" slideNumber={1} totalSlides={TOTAL_SLIDES} hideHeader>
      <div className="flex flex-col justify-between gap-12 lg:gap-16 py-4">
        {/* Minimal Top Line + Crisp White Tuespacio Logo */}
        <div
          data-hero-stagger="true"
          className="flex items-center justify-between border-b border-white/10 pb-5"
        >
          <p className="font-geo text-[10px] tracking-[0.22em] uppercase text-neutral-400">
            <span className="text-white font-medium">TUESPACIO</span>
            <span className="mx-2.5 text-[#9E1B24]">·</span>
            <span className="hidden sm:inline">
              PRODUCTORA DE MEDIOS Y AGENCIA DE MARKETING
              <span className="mx-2.5 text-[#B6955A]">·</span>
            </span>
            VILLAHERMOSA, TABASCO
          </p>
          <div data-hero-emblem="true">
            <AgencyEmblem src={emblemSrc} variant="dark" sizeClass="w-14 h-14" />
          </div>
        </div>

        {/* Main Asymmetric Hero with Staggered power4.out Entrance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end py-4 lg:py-8">
          <div className="lg:col-span-8">
            <p
              data-hero-stagger="true"
              className="font-geo text-[10.5px] tracking-[0.24em] uppercase text-[#B6955A] mb-6"
            >
              Identidad Visual · Diciembre 2026
            </p>

            <h1
              data-hero-stagger="true"
              className="font-display text-4xl sm:text-6xl lg:text-[64px] leading-[1.04] font-light tracking-[-0.02em] text-white text-balance"
            >
              Propuesta de
              <br />
              Identidad Visual
            </h1>

            <p
              data-hero-stagger="true"
              className="font-display text-xl sm:text-[24px] font-light tracking-[0.04em] text-neutral-300 mt-6"
            >
              Javier Esteban — Hairstyle &amp; Make Up
            </p>

            <p
              data-hero-stagger="true"
              className="text-[14.5px] leading-[1.75] text-neutral-400 max-w-[520px] mt-5"
            >
              Exploración conceptual de 4 rutas gráficas diseñadas para elevar, diferenciar y
              consolidar la marca personal.
            </p>

            <div data-hero-stagger="true" className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                data-gsap-btn="true"
                onClick={() => onJumpToSection('quienes-somos')}
                className="group inline-flex items-center gap-2.5 font-geo text-[10.5px] tracking-[0.2em] uppercase text-white pb-1.5 border-b border-[#B6955A] hover:text-[#B6955A] transition-colors cursor-pointer"
              >
                <span>Explorar presentación</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
              </button>
              <button
                type="button"
                data-gsap-btn="true"
                onClick={() => onJumpToSection('propuesta-04')}
                className="font-geo text-[10.5px] tracking-[0.18em] uppercase text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                Ir a recomendación
              </button>
            </div>
          </div>

          {/* Right Column: Clickable Route Index */}
          <div
            data-hero-stagger="true"
            className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-10"
          >
            <p className="font-geo text-[9.5px] tracking-[0.22em] uppercase text-neutral-500 mb-4">
              Rutas propuestas
            </p>
            <div className="flex flex-col divide-y divide-white/10">
              {PROPOSALS.map((prop) => (
                <button
                  key={prop.id}
                  type="button"
                  data-gsap-btn="true"
                  onClick={() => onJumpToSection(`propuesta-0${prop.slideNumber - 3}`)}
                  className="group py-3 flex items-center justify-between text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-geo text-[10.5px] text-[#B6955A]">
                      0{prop.slideNumber - 3}
                    </span>
                    <span className="text-[13.5px] text-neutral-300 group-hover:text-white transition-colors">
                      {prop.title}
                    </span>
                    {prop.isRecommended && (
                      <span className="font-geo text-[9px] tracking-[0.14em] uppercase text-[#C42B36]">
                        · Recomendada
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Metadata Row */}
        <div>
          <HairlineRule theme="dark" delay={0.2} className="mb-5" />
          <div
            data-hero-stagger="true"
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8"
          >
            <div>
              <p className="font-geo text-[9.5px] tracking-[0.2em] uppercase text-neutral-500 mb-1">
                Para
              </p>
              <p className="text-[13.5px] text-white">Javier Esteban</p>
            </div>
            <div>
              <p className="font-geo text-[9.5px] tracking-[0.2em] uppercase text-neutral-500 mb-1">
                Proyecto
              </p>
              <p className="text-[13.5px] text-white">Rediseño de Logotipo</p>
            </div>
            <div>
              <p className="font-geo text-[9.5px] tracking-[0.2em] uppercase text-neutral-500 mb-1">
                Fecha
              </p>
              <p className="text-[13.5px] text-white">Diciembre 2026</p>
            </div>
            <div>
              <p className="font-geo text-[9.5px] tracking-[0.2em] uppercase text-neutral-500 mb-1">
                Agencia
              </p>
              <p className="text-[13.5px] text-white">Tuespacio</p>
            </div>
          </div>
        </div>
      </div>
    </WebSection>
  );
};

interface SlideAgencyProps {
  emblemSrc: string;
}

const AGENCY_REACH_BARS = [
  { label: 'TikTok · Comunidad orgánica', value: '148 mil', pct: 0.92 },
  { label: 'Facebook · Audiencia regional', value: '132 mil', pct: 0.82 },
  { label: 'Podcast · Episodios publicados', value: '+170', pct: 0.74 },
  { label: 'Portafolio · Marcas atendidas', value: '+70', pct: 0.64 },
];

export const SlideAgency: React.FC<SlideAgencyProps> = ({ emblemSrc }) => {
  return (
    <WebSection
      id="quienes-somos"
      theme="light"
      slideNumber={2}
      totalSlides={TOTAL_SLIDES}
      sectionLabel="01 · Quiénes Somos"
    >
      <div className="flex flex-col gap-12 lg:gap-16">
        {/* Top Airy Editorial Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-2">
            <span className="font-geo text-[54px] leading-none font-light text-[#9E1B24]">01</span>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="font-geo text-[10px] tracking-[0.22em] uppercase text-neutral-500 mb-3">
              Tuespacio · Tabasco
            </p>
            <h2 className="font-display text-3xl sm:text-[40px] leading-[1.14] font-light tracking-[-0.015em] text-[#141414] text-balance">
              Primero la estrategia,
              <br />
              después la creatividad.
            </h2>
            <p className="text-[15px] leading-[1.78] text-neutral-600 mt-6 max-w-[540px]">
              Nacimos del podcast más visto de Tabasco con un propósito claro: construir marcas que
              importan mediante estrategia, branding y contenido con alcance real.
            </p>
            <p className="font-geo text-[10.5px] tracking-[0.18em] uppercase text-neutral-400 mt-6">
              Villahermosa · Cárdenas · Huimanguillo · Jalpa
            </p>
          </Reveal>

          {/* Improved Crisp Black-Ink Tuespacio Logo floating directly on Paper */}
          <Reveal delay={0.14} className="lg:col-span-3 flex lg:justify-end">
            <div className="transition-transform duration-500 hover:scale-105">
              <AgencyEmblem src={emblemSrc} variant="light" sizeClass="w-32 h-32" />
            </div>
          </Reveal>
        </div>

        {/* Minimalist Animated Reach Graphic + Unboxed Metrics */}
        <div className="space-y-10">
          <HairlineRule theme="light" />

          {/* 5 Unboxed Typographic Numbers */}
          <div
            data-gsap-stagger-group="true"
            className="grid grid-cols-2 sm:grid-cols-5 gap-y-8 sm:gap-y-0 sm:divide-x sm:divide-black/10"
          >
            {AGENCY_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                data-gsap-stagger-item="true"
                className={idx === 0 ? 'sm:pr-6' : 'sm:px-6'}
              >
                <p className="font-display text-3xl lg:text-[36px] leading-none font-light text-[#141414] tabular-nums">
                  {metric.value}
                </p>
                <p className="text-[12px] text-neutral-500 mt-2.5 leading-snug">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Minimalist Hairline Data Bars driven by ScrollTrigger + gsap.fromTo */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-5 pt-2">
            {AGENCY_REACH_BARS.map((bar, idx) => (
              <div key={bar.label}>
                <div className="flex items-baseline justify-between text-[11.5px] mb-2">
                  <span className="text-neutral-600">{bar.label}</span>
                  <span className="font-geo text-[#141414] font-medium tabular-nums">
                    {bar.value}
                  </span>
                </div>
                <div className="w-full h-[2px] bg-black/8 overflow-hidden">
                  <div
                    data-gsap-bar="true"
                    data-gsap-target={bar.pct}
                    data-gsap-delay={idx * 0.08}
                    className={`h-full w-full ${idx === 0 ? 'bg-[#9E1B24]' : 'bg-[#141414]'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </WebSection>
  );
};

interface SlidePreviousLogoProps {
  previousLogoSrc: string;
}

export const SlidePreviousLogo: React.FC<SlidePreviousLogoProps> = ({ previousLogoSrc }) => {
  return (
    <WebSection
      id="diagnostico"
      theme="dark"
      slideNumber={3}
      totalSlides={TOTAL_SLIDES}
      sectionLabel="02 · Punto de partida: Logotipo anterior"
    >
      <div className="flex flex-col gap-10">
        {/* Heading */}
        <Reveal className="flex items-baseline gap-6 border-b border-white/10 pb-5">
          <span className="font-geo text-[48px] leading-none font-light text-[#B6955A]">02</span>
          <div>
            <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-neutral-400 mb-1">
              Diagnóstico Inicial
            </p>
            <h2 className="font-display text-2xl sm:text-[34px] leading-tight font-light text-white">
              Punto de partida: Logotipo anterior
            </h2>
          </div>
        </Reveal>

        {/* Two Clean Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Old Logo + Subtle Architectural Framing */}
          <Reveal delay={0.08} className="lg:col-span-5 flex flex-col items-center">
            <div className="relative p-6">
              <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/25" />
              <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/25" />
              <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/25" />
              <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/25" />

              <div className="w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] bg-black flex items-center justify-center p-4">
                <ResilientLogo
                  src={previousLogoSrc}
                  alt="Logotipo anterior de Javier Esteban"
                  isDarkSurface
                  fallbackTitle="Logotipo anterior"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <p className="font-geo text-[10px] tracking-[0.24em] uppercase text-neutral-500 mt-4">
              IDENTIDAD ANTERIOR
            </p>
          </Reveal>

          {/* Right: Strengths & Opportunities */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <Reveal delay={0.12}>
              <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-[#B6955A] mb-3">
                Lo que funcionaba bien
              </p>
              <ul className="space-y-2.5 text-[13.5px] leading-[1.6] text-neutral-300">
                {PREVIOUS_LOGO_STRENGTHS.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="text-[#B6955A] shrink-0">—</span>
                    <span>
                      <strong className="font-display font-medium text-white">
                        {item.title}:
                      </strong>{' '}
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <HairlineRule theme="dark" delay={0.16} />

            <Reveal delay={0.18}>
              <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-[#C42B36] mb-3">
                Oportunidades de mejora
              </p>
              <ul className="space-y-2.5 text-[13.5px] leading-[1.6] text-neutral-300">
                {PREVIOUS_LOGO_OPPORTUNITIES.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="text-[#C42B36] shrink-0">—</span>
                    <span>
                      <strong className="font-display font-medium text-white">
                        {item.title}:
                      </strong>{' '}
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Minimalist Diagnostic Evolution Graphic (Before vs. Target) */}
        <div className="pt-2">
          <HairlineRule theme="dark" className="mb-6" />
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-neutral-400">
              Brecha de desempeño técnico · Actual vs. Rediseño
            </p>
            <div className="flex items-center gap-5 font-geo text-[9.5px] tracking-[0.14em] uppercase text-neutral-500">
              <span className="flex items-center gap-2">
                <span className="w-3 h-[2px] bg-neutral-500 inline-block" />
                Identidad anterior
              </span>
              <span className="flex items-center gap-2 text-[#B6955A]">
                <span className="w-3 h-[2px] bg-[#B6955A] inline-block" />
                Objetivo rediseño
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIAGNOSTIC_EVOLUTION.map((axis, idx) => (
              <div key={axis.label}>
                <p className="text-[12px] text-neutral-300 mb-2.5">{axis.label}</p>
                <div className="space-y-1.5">
                  <div className="w-full h-[2px] bg-white/10 overflow-hidden">
                    <div
                      data-gsap-bar="true"
                      data-gsap-target={axis.before / 100}
                      data-gsap-delay={idx * 0.08}
                      className="h-full w-full bg-neutral-500"
                    />
                  </div>
                  <div className="w-full h-[2px] bg-white/10 overflow-hidden">
                    <div
                      data-gsap-bar="true"
                      data-gsap-target={axis.target / 100}
                      data-gsap-delay={0.12 + idx * 0.08}
                      className="h-full w-full bg-[#B6955A]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Reveal delay={0.14} className="mt-7 pt-5 border-t border-white/10">
            <p className="text-[13.5px] text-neutral-300">
              «El objetivo del rediseño es conservar la elegancia y el reconocimiento de las
              iniciales JE, pero con una ejecución limpia, moderna y escalable.»
            </p>
          </Reveal>
        </div>
      </div>
    </WebSection>
  );
};
