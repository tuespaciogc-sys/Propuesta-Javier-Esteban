import React from 'react';
import { X } from 'lucide-react';
import { LogoAssetKey, ProposalData } from '../data/deckData';
import { ResilientLogo } from './ResilientLogo';

interface LogoLightboxProps {
  proposal: ProposalData | null;
  variantId: LogoAssetKey | null;
  assets: Record<LogoAssetKey, string>;
  onSelectVariant: (variantId: LogoAssetKey) => void;
  onClose: () => void;
}

export const LogoLightbox: React.FC<LogoLightboxProps> = ({
  proposal,
  variantId,
  assets,
  onSelectVariant,
  onClose,
}) => {
  if (!proposal || !variantId) return null;

  const activeVariant =
    proposal.variants.find((v) => v.id === variantId) ?? proposal.variants[0];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-6 font-body"
      role="dialog"
      aria-modal="true"
      aria-label={`Vista ampliada de ${proposal.shortCode}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between text-white">
          <div>
            <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-[#B6955A]">
              {proposal.shortCode} · {proposal.subtitle}
            </p>
            <h3 className="font-display text-2xl font-light mt-0.5">{proposal.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista ampliada"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-neutral-300 hover:text-white border border-white/15 hover:border-white/40 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Cerrar</span>
          </button>
        </div>

        <div
          className={`w-full aspect-[16/10] border flex items-center justify-center p-12 transition-colors duration-200 ${
            activeVariant.isDarkStage
              ? 'bg-[#141414] border-white/12'
              : 'bg-white border-neutral-300'
          }`}
        >
          <ResilientLogo
            src={assets[activeVariant.id]}
            alt={`${proposal.title} — ${activeVariant.label}`}
            isDarkSurface={activeVariant.isDarkStage}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3">
          <span className="text-xs text-neutral-400">
            Variante activa: <strong className="text-white font-normal">{activeVariant.label}</strong>
          </span>
          <div className="flex items-center gap-5">
            {proposal.variants.map((variant) => {
              const selected = variant.id === activeVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => onSelectVariant(variant.id)}
                  className={`flex items-center gap-2 pb-1 text-xs border-b transition-colors cursor-pointer ${
                    selected
                      ? 'text-white border-[#B6955A] font-medium'
                      : 'text-neutral-400 border-transparent hover:text-white'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border"
                    style={{
                      backgroundColor: variant.swatchColor,
                      borderColor: variant.swatchBorder || 'rgba(128,128,128,0.5)',
                    }}
                  />
                  <span>{variant.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
