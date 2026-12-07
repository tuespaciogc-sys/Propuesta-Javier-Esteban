import React, { useState, useEffect } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientLogoProps {
  src: string;
  alt: string;
  className?: string;
  isDarkSurface?: boolean;
  fallbackTitle?: string;
}

export const ResilientLogo: React.FC<ResilientLogoProps> = ({
  src,
  alt,
  className = '',
  isDarkSurface = true,
  fallbackTitle = 'Javier Esteban',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center ${
          isDarkSurface ? 'bg-[#1A1A1A] text-neutral-400' : 'bg-neutral-100 text-neutral-500'
        } ${className}`}
      >
        <ImageOff className="w-5 h-5 mb-2 opacity-60" strokeWidth={1.25} />
        <span className="font-display text-sm font-medium">{fallbackTitle}</span>
        <span className="text-[11px] mt-1 opacity-75">Imagen no disponible</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

interface AgencyEmblemProps {
  src: string;
  variant?: 'dark' | 'light';
  sizeClass?: string;
  className?: string;
}

/**
 * Renders the crisp high-resolution white-on-black Tuespacio logo seamlessly:
 * - On dark surfaces: mix-blend-screen floats the pure white mark borderlessly.
 * - On light surfaces: invert + mix-blend-multiply renders razor-sharp black ink directly on paper.
 */
export const AgencyEmblem: React.FC<AgencyEmblemProps> = ({
  src,
  variant = 'dark',
  sizeClass = 'w-14 h-14',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`${sizeClass} flex items-center justify-center ${
          variant === 'dark' ? 'text-white' : 'text-[#141414]'
        } ${className}`}
      >
        <span className="font-display text-lg font-medium tracking-wider">T</span>
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} relative flex items-center justify-center shrink-0 overflow-hidden ${className}`}
    >
      <img
        src={src}
        alt="Emblema oficial de Tuespacio"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-[125%] h-[125%] max-w-none object-contain transition-transform duration-500 ${
          variant === 'dark'
            ? 'mix-blend-screen brightness-105'
            : 'invert mix-blend-multiply contrast-125'
        }`}
      />
    </div>
  );
};

interface DirectorSignatureProps {
  src: string;
}

export const DirectorSignature: React.FC<DirectorSignatureProps> = ({ src }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return null;
  }

  return (
    <div className="w-44 h-[74px] relative overflow-hidden mx-auto mb-1.5">
      <img
        src={src}
        alt="Firma manuscrita de Saúl de la Cruz Guzmán"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-[340px] max-w-none absolute left-1/2 -translate-x-1/2 -top-[34px] mix-blend-multiply"
      />
    </div>
  );
};
