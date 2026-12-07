import React, { useState } from 'react';
import { X, Download, Check, Image as ImageIcon } from 'lucide-react';
import { LogoAssetKey, PROPOSALS } from '../data/deckData';
import { ResilientLogo } from './ResilientLogo';

interface AssetManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  assets: Record<LogoAssetKey, string>;
}

export const AssetManagerModal: React.FC<AssetManagerModalProps> = ({
  isOpen,
  onClose,
  assets,
}) => {
  const [downloadedKey, setDownloadedKey] = useState<LogoAssetKey | null>(null);

  if (!isOpen) return null;

  const handleDownload = async (key: LogoAssetKey, fileName: string) => {
    const src = assets[key];
    if (!src) return;

    try {
      const response = await fetch(src);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    } catch {
      const link = document.createElement('a');
      link.href = src;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    setDownloadedKey(key);
    setTimeout(() => {
      setDownloadedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-6 font-body"
      role="dialog"
      aria-modal="true"
      aria-label="Descargar logotipos de la presentación"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[86vh] bg-[#FAFAFA] text-[#141414] border border-neutral-300 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-7 py-5 border-b border-black/10 flex items-center justify-between bg-white">
          <div>
            <p className="font-geo text-[10px] tracking-[0.2em] uppercase text-[#9E1B24]">
              Biblioteca de Logotipos
            </p>
            <h2 className="font-display text-[24px] leading-tight font-light text-[#141414] mt-0.5">
              Descargar Logotipos y Variantes
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            className="p-2 text-neutral-500 hover:text-[#141414] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Gallery */}
        <div className="flex-1 overflow-y-auto px-7 py-6 space-y-7">
          {/* Proposals Logo Variant Groups */}
          {PROPOSALS.map((proposal) => (
            <div key={proposal.id}>
              <div className="flex items-baseline justify-between mb-3 border-b border-black/10 pb-1.5">
                <div className="flex items-center gap-2.5">
                  <h3 className="font-display text-[17px] font-normal text-[#141414]">
                    {proposal.shortCode} · {proposal.title}
                  </h3>
                  {proposal.isRecommended && (
                    <span className="font-geo text-[9.5px] tracking-[0.14em] uppercase text-[#9E1B24] font-medium">
                      · Recomendada
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-neutral-500">{proposal.subtitle}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {proposal.variants.map((variant) => {
                  const isDone = downloadedKey === variant.id;
                  const downloadName = `Javier-Esteban-${variant.originalFileName.replace(/\s+/g, '-').replace(/\.jpg$/i, '.png')}`;

                  return (
                    <div
                      key={variant.id}
                      className="border border-black/10 bg-white flex flex-col justify-between"
                    >
                      <div
                        className={`h-32 flex items-center justify-center p-4 border-b border-black/10 ${
                          variant.isDarkStage ? 'bg-[#141414]' : 'bg-white'
                        }`}
                      >
                        <ResilientLogo
                          src={assets[variant.id]}
                          alt={variant.label}
                          isDarkSurface={variant.isDarkStage}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="p-3.5 flex flex-col gap-2.5">
                        <div>
                          <p className="font-display text-[12px] font-medium text-[#141414]">
                            {variant.label}
                          </p>
                          <p className="text-[11px] text-neutral-500 truncate mt-0.5 flex items-center gap-1">
                            <ImageIcon className="w-3 h-3 shrink-0" />
                            <span>{variant.originalFileName}</span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDownload(variant.id, downloadName)}
                          className={`w-full flex items-center justify-center gap-1.5 px-3 py-1.5 text-[11px] font-display font-medium transition-colors cursor-pointer ${
                            isDone
                              ? 'bg-[#9E1B24] text-white'
                              : 'bg-[#141414] text-white hover:bg-neutral-800'
                          }`}
                        >
                          {isDone ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>Descargado</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-3 h-3" />
                              <span>Descargar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Previous Logo Reference */}
          <div>
            <div className="flex items-baseline justify-between mb-3 border-b border-black/10 pb-1.5">
              <h3 className="font-display text-[17px] font-normal text-[#141414]">
                Identidad Anterior
              </h3>
              <span className="text-[11px] text-neutral-500">Referencia de diagnóstico</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border border-black/10 bg-white flex flex-col justify-between">
                <div className="h-32 bg-black flex items-center justify-center p-3 border-b border-black/10">
                  <ResilientLogo
                    src={assets.logo_anterior}
                    alt="Logotipo anterior"
                    isDarkSurface
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="p-3.5 space-y-2.5">
                  <p className="font-display text-[12px] font-medium">Logotipo anterior</p>
                  <button
                    type="button"
                    onClick={() =>
                      handleDownload('logo_anterior', 'Javier-Esteban-Logo-Anterior.jpeg')
                    }
                    className={`w-full flex items-center justify-center gap-1.5 px-3 py-1.5 text-[11px] font-display font-medium transition-colors cursor-pointer ${
                      downloadedKey === 'logo_anterior'
                        ? 'bg-[#9E1B24] text-white'
                        : 'bg-[#141414] text-white hover:bg-neutral-800'
                    }`}
                  >
                    {downloadedKey === 'logo_anterior' ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Descargado</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3 h-3" />
                        <span>Descargar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-7 py-4 border-t border-black/10 bg-white flex items-center justify-between text-xs text-neutral-500">
          <span>
            La entrega final del logotipo elegido incluye archivos SVG para web, vectorizado, PNG y
            JPG.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-display font-medium bg-[#141414] text-white hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
