import React from 'react';
import { LogoAssetKey, ProposalData } from '../data/deckData';
import { ResilientLogo } from './ResilientLogo';

interface ProposalMockupsProps {
  proposal: ProposalData;
  assets: Record<LogoAssetKey, string>;
  theme: 'light' | 'dark';
  compact?: boolean;
}

export const ProposalMockups: React.FC<ProposalMockupsProps> = ({
  proposal,
  assets,
  theme,
  compact = false,
}) => {
  const isDark = theme === 'dark';
  const darkLogo = assets[proposal.darkAssetKey];
  const lightLogo = assets[proposal.lightAssetKey];

  const labelColor = isDark ? 'text-neutral-300' : 'text-neutral-700';
  const hairline = isDark ? 'border-white/15' : 'border-black/12';

  return (
    <div
      data-gsap-stagger-group="true"
      className={`grid grid-cols-1 md:grid-cols-3 ${compact ? 'gap-7' : 'gap-9'} items-end w-full`}
    >
      {/* 1. Tarjeta de Lujo */}
      <div data-gsap-stagger-item="true" className="flex flex-col">
        <div
          data-gsap-curtain="true"
          className={`${
            compact ? 'min-h-[225px]' : 'min-h-[270px]'
          } flex flex-col justify-center gap-3 px-0.5`}
        >
          <div className="w-full aspect-[1.82/1] bg-[#141414] border border-white/15 flex items-center justify-center p-4 transition-transform duration-300 hover:-translate-y-1">
            <ResilientLogo
              src={darkLogo}
              alt={`Tarjeta frente — ${proposal.title}`}
              isDarkSurface
              className="h-[80%] w-auto max-w-[82%] object-contain"
            />
          </div>
          <div className="w-full bg-white text-[#141414] border border-neutral-300 px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-display text-[12.5px] font-semibold tracking-[0.04em] leading-none">
                JAVIER ESTEBAN
              </p>
              <p className="text-[10.5px] font-medium tracking-[0.12em] uppercase text-neutral-600 mt-1">
                Hairstyle &amp; Make Up
              </p>
            </div>
            <div className="text-right font-geo text-[10px] font-semibold text-neutral-600 leading-tight">
              <p>Villahermosa, Tab.</p>
              <p>Citas privadas</p>
            </div>
          </div>
        </div>
        <div className={`pt-3 mt-2 border-t ${hairline} flex items-baseline justify-between`}>
          <span className={`font-geo text-[11px] font-semibold tracking-[0.14em] uppercase ${labelColor}`}>
            01 · Tarjeta de lujo
          </span>
          <span className={`text-[12.5px] font-medium ${labelColor}`}>Algodón 450g</span>
        </div>
      </div>

      {/* 2. Espejo de Estudio */}
      <div data-gsap-stagger-item="true" className="flex flex-col">
        <div
          data-gsap-curtain="true"
          className={`${
            compact ? 'min-h-[225px]' : 'min-h-[270px]'
          } flex items-center justify-center px-2`}
        >
          <div
            className={`relative w-[205px] ${
              compact ? 'h-[218px]' : 'h-[260px]'
            } rounded-t-full border flex flex-col items-center justify-center p-6 overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
              isDark
                ? 'border-[#D4B883]/55 bg-gradient-to-b from-[#1F1F1F] via-[#141414] to-[#111111]'
                : 'border-neutral-400 bg-gradient-to-b from-[#202020] via-[#141414] to-[#121212]'
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-10 w-36 h-[150%] rotate-[22deg] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent"
            />
            <ResilientLogo
              src={darkLogo}
              alt={`Espejo de estudio — ${proposal.title}`}
              isDarkSurface
              className="w-[82%] h-[68%] object-contain relative z-10 opacity-95"
            />
            <span className="relative z-10 font-geo text-[9.5px] font-semibold tracking-[0.24em] uppercase text-neutral-400 mt-2">
              STUDIO
            </span>
          </div>
        </div>
        <div className={`pt-3 mt-2 border-t ${hairline} flex items-baseline justify-between`}>
          <span className={`font-geo text-[11px] font-semibold tracking-[0.14em] uppercase ${labelColor}`}>
            02 · Espejo de estudio
          </span>
          <span className={`text-[12.5px] font-medium ${labelColor}`}>Vinil esmerilado</span>
        </div>
      </div>

      {/* 3. Perfil Social */}
      <div data-gsap-stagger-item="true" className="flex flex-col">
        <div
          data-gsap-curtain="true"
          className={`${
            compact ? 'min-h-[225px]' : 'min-h-[270px]'
          } flex items-center justify-center px-0.5`}
        >
          <div
            className={`w-full border p-5 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
              isDark
                ? 'bg-[#191919] border-white/15 text-white'
                : 'bg-white border-neutral-300 text-[#141414]'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-[68px] h-[68px] rounded-full bg-[#141414] border border-[#D4B883]/60 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                <ResilientLogo
                  src={darkLogo}
                  alt={`Perfil social — ${proposal.title}`}
                  isDarkSurface
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-[13.5px] font-semibold truncate">
                  javieresteban.studio
                </p>
                <p className={`text-[12px] font-medium mt-0.5 ${labelColor}`}>
                  Hairstyle &amp; Make Up
                </p>
                <p className="font-geo text-[10.5px] font-semibold tracking-[0.1em] uppercase text-[#D4B883] mt-1">
                  Villahermosa, Tab.
                </p>
              </div>
            </div>

            <div
              className={`mt-5 pt-3.5 border-t ${hairline} flex items-center justify-between text-center`}
            >
              <div>
                <p className="font-geo text-[13px] font-semibold">184</p>
                <p className={`text-[10px] font-medium uppercase tracking-wider ${labelColor}`}>
                  Posts
                </p>
              </div>
              <div className="w-9 h-9 border border-neutral-300 bg-white p-1 flex items-center justify-center">
                <ResilientLogo
                  src={lightLogo}
                  alt={`Miniatura clara — ${proposal.title}`}
                  isDarkSurface={false}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-geo text-[13px] font-semibold">Agenda</p>
                <p className={`text-[10px] font-medium uppercase tracking-wider ${labelColor}`}>
                  Activa
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={`pt-3 mt-2 border-t ${hairline} flex items-baseline justify-between`}>
          <span className={`font-geo text-[11px] font-semibold tracking-[0.14em] uppercase ${labelColor}`}>
            03 · Perfil social
          </span>
          <span className={`text-[12.5px] font-medium ${labelColor}`}>Lectura en avatar</span>
        </div>
      </div>
    </div>
  );
};
