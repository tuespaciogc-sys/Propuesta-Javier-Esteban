import React from 'react';
import { ArrowDown, ArrowUpRight, Globe } from 'lucide-react';
import { HairlineRule, Reveal, WebSection } from '../MinimalMotion';
import { AgencyEmblem, ResilientLogo } from '../ResilientLogo';
import { SocialLinks } from '../SocialLinks';
import {
  AGENCY_METRICS,
  PREVIOUS_LOGO_OPPORTUNITIES,
  PREVIOUS_LOGO_STRENGTHS,
  PROPOSALS,
  TOTAL_SLIDES,
  TUESPACIO_LINKS,
} from '../../data/deckData';

interface SlideCoverProps {
  emblemSrc: string;
  onJumpToSection: (sectionId: string) => void;
}

export const SlideCover: React.FC<SlideCoverProps> = ({ emblemSrc, onJumpToSection }) => {
  return (
    <WebSection id="portada" theme="dark" slideNumber={1} totalSlides={TOTAL_SLIDES} hideHeader>
      <div className="flex flex-col justify-between gap-10 lg:gap-16 py-2 sm:py-4">
        {/* Minimal Top Line + Crisp White Tuespacio Logo */}
        <div
          data-hero-stagger="true"
          className="flex items-center justify-between gap-4 border-b border-white/15 pb-5"
        >
          <p className="font-geo text-[11px] font-semibold tracking-[0.18em] uppercase text-neutral-300">
            <span className="text-white">TUESPACIO</span>
            <span className="mx-2.5 text-[#9E1B24]">·</span>
            <span className="hidden sm:inline">VILLAHERMOSA, TABASCO</span>
            <span className="sm:hidden">TABASCO</span>
          </p>
          <div data-hero-emblem="true">
            <AgencyEmblem src={emblemSrc} variant="dark" sizeClass="w-12 h-12 sm:w-14 sm:h-14" />
          </div>
        </div>

        {/* Main Asymmetric Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end py-2 lg:py-8">
          <div className="lg:col-span-8">
            <p
              data-hero-stagger="true"
              className="font-geo text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#D4B883] mb-5"
            >
              Identidad Visual · Diciembre 2026
            </p>

            <h1
              data-hero-stagger="true"
              className="font-display text-4xl sm:text-6xl lg:text-[64px] leading-[1.06] font-semibold tracking-[-0.02em] text-white text-balance"
            >
              Propuesta de
              <br />
              Identidad Visual
            </h1>

            <p
              data-hero-stagger="true"
              className="font-display text-xl sm:text-[26px] font-medium tracking-[0.01em] text-neutral-200 mt-5"
            >
              Javier Esteban — Hairstyle &amp; Make Up
            </p>

            <div data-hero-stagger="true" className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
              <button
                type="button"
                data-gsap-magnetic="true"
                onClick={() => onJumpToSection('quienes-somos')}
                className="group min-h-[46px] inline-flex items-center justify-center sm:justify-start gap-2.5 px-6 py-3 bg-white text-[#141414] hover:bg-[#D4B883] font-display text-[13px] font-semibold tracking-[0.04em] transition-colors cursor-pointer"
              >
                <span>Explorar presentación</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                data-gsap-btn="true"
                onClick={() => onJumpToSection('propuesta-04')}
                className="min-h-[44px] inline-flex items-center justify-center sm:justify-start font-geo text-[11.5px] font-semibold tracking-[0.16em] uppercase text-neutral-200 hover:text-[#D4B883] border-b border-white/25 hover:border-[#D4B883] pb-1 transition-colors cursor-pointer"
              >
                Ver recomendada (04)
              </button>
            </div>
          </div>

          {/* Right Column: Clean Clickable Route Index */}
          <div
            data-hero-stagger="true"
            className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-10"
          >
            <p className="font-geo text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-400 mb-3">
              4 Rutas Gráficas
            </p>
            <div className="flex flex-col divide-y divide-white/12">
              {PROPOSALS.map((prop) => (
                <button
                  key={prop.id}
                  type="button"
                  data-gsap-btn="true"
                  onClick={() => onJumpToSection(`propuesta-0${prop.slideNumber - 3}`)}
                  className="group min-h-[48px] py-3 flex items-center justify-between text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-geo text-[12px] font-semibold text-[#D4B883]">
                      0{prop.slideNumber - 3}
                    </span>
                    <span className="text-[15px] font-medium text-neutral-100 group-hover:text-white transition-colors">
                      {prop.title}
                    </span>
                    {prop.isRecommended && (
                      <span className="font-geo text-[10px] font-semibold tracking-[0.12em] uppercase text-[#E0434E]">
                        · Top
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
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
            className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-8"
          >
            <div>
              <p className="font-geo text-[10.5px] font-semibold tracking-[0.16em] uppercase text-neutral-400 mb-1">
                Para
              </p>
              <p className="text-[15px] font-medium text-white">Javier Esteban</p>
            </div>
            <div>
              <p className="font-geo text-[10.5px] font-semibold tracking-[0.16em] uppercase text-neutral-400 mb-1">
                Proyecto
              </p>
              <p className="text-[15px] font-medium text-white">Rediseño de Logotipo</p>
            </div>
            <div>
              <p className="font-geo text-[10.5px] font-semibold tracking-[0.16em] uppercase text-neutral-400 mb-1">
                Agencia
              </p>
              <p className="text-[15px] font-medium text-white">Tuespacio</p>
            </div>
            <div>
              <p className="font-geo text-[10.5px] font-semibold tracking-[0.16em] uppercase text-neutral-400 mb-1">
                Sitio Web
              </p>
              <a
                href={TUESPACIO_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#D4B883] hover:text-white transition-colors"
              >
                <span>agenciatuespacio.com</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-2">
            <span className="font-geo text-[52px] sm:text-[58px] leading-none font-semibold text-[#9E1B24]">
              01
            </span>
          </Reveal>

          <div className="lg:col-span-7">
            <p className="font-geo text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-600 mb-3">
              Tuespacio · Villahermosa, Tabasco
            </p>
            <h2
              data-gsap-heading="true"
              className="font-display text-3xl sm:text-[42px] leading-[1.12] font-semibold tracking-[-0.015em] text-[#141414] text-balance"
            >
              Primero la estrategia,
              <br />
              después la creatividad.
            </h2>
            <p
              data-gsap-reveal="true"
              className="text-[16px] leading-[1.7] font-medium text-neutral-700 mt-5 max-w-[520px]"
            >
              Construimos marcas con identidad sólida y alcance real en Tabasco.
            </p>

            {/* Direct Website Link & Official Social Profiles */}
            <Reveal delay={0.12} className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href={TUESPACIO_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                data-gsap-magnetic="true"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#141414] text-white hover:bg-[#9E1B24] font-display text-[13px] font-semibold transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>Visitar agenciatuespacio.com</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <SocialLinks theme="light" size="sm" />
            </Reveal>
          </div>

          {/* Crisp Black-Ink Tuespacio Logo floating directly on Paper */}
          <Reveal delay={0.14} className="lg:col-span-3 flex lg:justify-end">
            <div data-gsap-parallax="14" className="transition-transform duration-500 hover:scale-105">
              <AgencyEmblem src={emblemSrc} variant="light" sizeClass="w-28 h-28 sm:w-36 sm:h-36" />
            </div>
          </Reveal>
        </div>

        {/* 5 Clean Bold Typographic Metrics with Animated Counters */}
        <div className="space-y-8">
          <HairlineRule theme="light" />

          <div
            data-gsap-stagger-group="true"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-6 lg:gap-x-0 lg:divide-x lg:divide-black/12"
          >
            {AGENCY_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                data-gsap-stagger-item="true"
                className={idx === 0 ? 'lg:pr-6' : 'lg:px-6'}
              >
                <p
                  data-gsap-counter={metric.countTo}
                  data-gsap-prefix={metric.prefix ?? ''}
                  data-gsap-suffix={metric.suffix ?? ''}
                  data-gsap-decimals={metric.decimals ?? 0}
                  className="font-display text-3xl sm:text-[38px] leading-none font-semibold text-[#141414] tabular-nums"
                >
                  {metric.value}
                </p>
                <p className="text-[13.5px] font-medium text-neutral-700 mt-2.5 leading-snug">
                  {metric.label}
                </p>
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
      <div className="flex flex-col gap-9">
        {/* Heading */}
        <div className="flex items-baseline gap-4 sm:gap-6 border-b border-white/15 pb-5">
          <span className="font-geo text-[44px] sm:text-[50px] leading-none font-semibold text-[#D4B883]">
            02
          </span>
          <div>
            <p className="font-geo text-[11px] font-semibold tracking-[0.18em] uppercase text-neutral-300 mb-1">
              Diagnóstico Inicial
            </p>
            <h2
              data-gsap-heading="true"
              className="font-display text-2xl sm:text-[36px] leading-tight font-semibold text-white"
            >
              Punto de partida: Logotipo anterior
            </h2>
          </div>
        </div>

        {/* Two Clean Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Old Logo with Generous Breathing Room */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div data-gsap-curtain="true" className="relative p-5 sm:p-6">
              <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/30" />
              <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/30" />
              <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/30" />
              <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/30" />

              <div className="w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] bg-black flex items-center justify-center p-4">
                <ResilientLogo
                  src={previousLogoSrc}
                  alt="Logotipo anterior de Javier Esteban"
                  isDarkSurface
                  fallbackTitle="Logotipo anterior"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <p className="font-geo text-[11px] font-semibold tracking-[0.22em] uppercase text-neutral-300 mt-4">
              IDENTIDAD ANTERIOR
            </p>
          </div>

          {/* Right: Concise Strengths & Opportunities */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <Reveal delay={0.08}>
              <p className="font-geo text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#D4B883] mb-3.5">
                Lo que funcionaba bien
              </p>
              <ul className="space-y-3 text-[15px] leading-[1.6] text-neutral-200">
                {PREVIOUS_LOGO_STRENGTHS.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="text-[#D4B883] font-bold shrink-0">—</span>
                    <span>
                      <strong className="font-display font-semibold text-white">
                        {item.title}:
                      </strong>{' '}
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <HairlineRule theme="dark" delay={0.14} />

            <Reveal delay={0.16}>
              <p className="font-geo text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#E0434E] mb-3.5">
                Oportunidades de mejora
              </p>
              <ul className="space-y-3 text-[15px] leading-[1.6] text-neutral-200">
                {PREVIOUS_LOGO_OPPORTUNITIES.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="text-[#E0434E] font-bold shrink-0">—</span>
                    <span>
                      <strong className="font-display font-semibold text-white">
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

        {/* Clean Objective Quote */}
        <Reveal delay={0.16} className="pt-6 border-t border-white/15">
          <p className="font-display text-[15.5px] sm:text-[17px] font-medium leading-[1.65] text-neutral-100 max-w-[820px]">
            «El objetivo del rediseño es conservar la elegancia y el reconocimiento de las iniciales
            JE, pero con una ejecución limpia, moderna y escalable.»
          </p>
        </Reveal>
      </div>
    </WebSection>
  );
};
