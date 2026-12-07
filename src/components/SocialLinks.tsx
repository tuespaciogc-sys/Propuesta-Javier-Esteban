import React from 'react';
import { Globe, MessageCircle } from 'lucide-react';
import { TUESPACIO_LINKS } from '../data/deckData';

interface SocialLinksProps {
  theme: 'dark' | 'light';
  size?: 'sm' | 'md';
  showWebsitePill?: boolean;
  className?: string;
}

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.6 5.8A4.8 4.8 0 0 1 15.2 3h-2.8v11.6a2.3 2.3 0 1 1-1.7-2.2V9.5a5.1 5.1 0 1 0 4.5 5.1V8.8a7.4 7.4 0 0 0 4.3 1.4V7.4a4.7 4.7 0 0 1-2.9-1.6z" />
  </svg>
);

export const SocialLinks: React.FC<SocialLinksProps> = ({
  theme,
  size = 'md',
  className = '',
}) => {
  const isDark = theme === 'dark';
  const dimClass = size === 'sm' ? 'w-10 h-10' : 'w-11 h-11';
  const iconClass = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';

  const circleStyle = isDark
    ? 'border-white/25 text-white hover:border-[#B6955A] hover:text-[#B6955A]'
    : 'border-[#141414]/35 text-[#141414] hover:border-[#9E1B24] hover:text-[#9E1B24]';

  const items = [
    {
      label: 'WhatsApp Tuespacio',
      href: TUESPACIO_LINKS.whatsapp,
      icon: <MessageCircle className={iconClass} />,
    },
    {
      label: 'Sitio web agenciatuespacio.com',
      href: TUESPACIO_LINKS.website,
      icon: <Globe className={iconClass} />,
    },
    {
      label: 'Facebook Tuespacio',
      href: TUESPACIO_LINKS.facebook,
      icon: <FacebookIcon className={iconClass} />,
    },
    {
      label: 'Instagram Tuespacio',
      href: TUESPACIO_LINKS.instagram,
      icon: <InstagramIcon className={iconClass} />,
    },
    {
      label: 'TikTok Tuespacio',
      href: TUESPACIO_LINKS.tiktok,
      icon: <TikTokIcon className={iconClass} />,
    },
  ];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          data-gsap-btn="true"
          className={`${dimClass} rounded-full border ${circleStyle} flex items-center justify-center transition-colors shrink-0`}
        >
          <span className="sr-only">{item.label}</span>
          {item.icon}
        </a>
      ))}
    </div>
  );
};
