import React from 'react';
import {Img, staticFile} from 'remotion';
import {MEDIA_SLOTS} from '../../config/mediaSlots';

interface LogoProps {
  size?: number;
  style?: React.CSSProperties;
}

/**
 * Official-geometry 4-pointed curved Gemini star mark
 */
export const GeminiOriginalLogo: React.FC<LogoProps> = ({size = 56, style}) => {
  if (MEDIA_SLOTS.usePngLogos) {
    return (
      <Img
        src={staticFile(MEDIA_SLOTS.logoGeminiPng)}
        style={{width: size, height: size, objectFit: 'contain', ...style}}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={style}>
      <defs>
        <linearGradient id="geminiOfficialGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1C7CF7" />
          <stop offset="48%" stopColor="#7B61FF" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        d="M32 3C33.4 18.8 45.2 30.6 61 32C45.2 33.4 33.4 45.2 32 61C30.6 45.2 18.8 33.4 3 32C18.8 30.6 30.6 18.8 32 3Z"
        fill="url(#geminiOfficialGrad)"
      />
    </svg>
  );
};

/**
 * Official-style Google AI Studio emblem (Precision Google Blue architectural frame + spark pulse)
 */
export const GoogleAIStudioOriginalLogo: React.FC<LogoProps> = ({size = 56, style}) => {
  if (MEDIA_SLOTS.usePngLogos) {
    return (
      <Img
        src={staticFile(MEDIA_SLOTS.logoAiStudioPng)}
        style={{width: size, height: size, objectFit: 'contain', ...style}}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={style}>
      <defs>
        <linearGradient id="aiStudioOfficialGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="55%" stopColor="#1A73E8" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="16" fill="rgba(26,115,232,0.14)" stroke="url(#aiStudioOfficialGrad)" strokeWidth="2.5" />
      <path
        d="M17 36V28M23 41V23M29 46V18M35 42V22M41 37V27"
        stroke="url(#aiStudioOfficialGrad)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M48.5 14C49 18.2 51.8 21 56 21.5C51.8 22 49 24.8 48.5 29C48 24.8 45.2 22 41 21.5C45.2 21 48 18.2 48.5 14Z"
        fill="#60A5FA"
      />
    </svg>
  );
};

/**
 * Official-style Google Antigravity emblem (Levitating sculpted A-arch floating above horizon)
 */
export const GoogleAntigravityOriginalLogo: React.FC<LogoProps> = ({size = 56, style}) => {
  if (MEDIA_SLOTS.usePngLogos) {
    return (
      <Img
        src={staticFile(MEDIA_SLOTS.logoAntigravityPng)}
        style={{width: size, height: size, objectFit: 'contain', ...style}}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={style}>
      <defs>
        <linearGradient id="antigravityOfficialGrad" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="45%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <path
        d="M14 50C20.5 34 26 14 32 14C38 14 43.5 34 50 50C44.8 45.2 38.6 42.6 32 42.6C25.4 42.6 19.2 45.2 14 50Z"
        fill="url(#antigravityOfficialGrad)"
      />
      <ellipse cx="32" cy="55.5" rx="14" ry="2.6" fill="rgba(56,189,248,0.42)" />
    </svg>
  );
};

/**
 * Khaled Tech clean architectural K-Monogram (Zero AI artifacts)
 */
export const KhaledTechOriginalLogo: React.FC<LogoProps> = ({size = 56, style}) => {
  if (MEDIA_SLOTS.usePngLogos) {
    return (
      <Img
        src={staticFile(MEDIA_SLOTS.logoKhaledTechPng)}
        style={{width: size, height: size, objectFit: 'contain', ...style}}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={style}>
      <defs>
        <linearGradient id="khaledTechGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#090C14" stroke="url(#khaledTechGrad)" strokeWidth="2.4" />
      <path
        d="M21 17V47M21 33L42 17M29.5 27.5L44 47"
        stroke="url(#khaledTechGrad)"
        strokeWidth="5.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
};
