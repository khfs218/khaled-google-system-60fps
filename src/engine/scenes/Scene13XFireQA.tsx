import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {MEDIA_SLOTS} from '../../config/mediaSlots';
import {GeminiOriginalLogo} from '../components/OriginalLogos';
import {FONT_AR, FONT_DISPLAY, FONT_MONO} from '../fonts';

const EMBERS = Array.from({length: 24}, (_, i) => ({
  x: ((i * 41 + 17) % 92) + 4,
  speed: 0.7 + (i % 5) * 0.28,
  size: 4 + (i % 4) * 2.2,
  phase: i * 19,
}));

export const Scene13XFireQA: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const cardIn = spring({frame, fps, config: {damping: 15, stiffness: 160}});
  const flicker = 0.92 + Math.sin(frame * 0.42) * 0.08;
  const flameZoom = interpolate(frame, [0, durationInFrames], [1.04, 1.15]);

  const typedLen = Math.min(
    CONTENT.scene13.composeText.length,
    Math.floor(interpolate(frame, [10, 145], [0, CONTENT.scene13.composeText.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050507',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: FONT_AR,
      }}
    >
      {/* Anamorphic Cinema QA Lens Atmospheric Backdrop */}
      <Img
        src={staticFile(MEDIA_SLOTS.geminiQaLens)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.28,
          filter: 'blur(4px)',
        }}
      />
      {/* Warm Fire Ambient Aura Behind X Compose Card */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 56%, rgba(249, 115, 22, 0.34) 0%, rgba(220, 38, 38, 0.14) 36%, #050507 72%)',
          opacity: flicker,
        }}
      />

      {/* Dark X Compose / Draft Window */}
      <div
        dir="rtl"
        style={{
          width: 920,
          background: '#0C0E12',
          borderRadius: 34,
          border: '1.5px solid rgba(255,255,255,0.12)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.85), 0 0 70px rgba(249,115,22,0.22)',
          padding: '32px 36px 38px',
          transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1])})`,
          opacity: cardIn,
        }}
      >
        {/* Top Compose Bar (Cancel | Drafts | Post) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: 22,
            marginBottom: 24,
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span style={{fontSize: 24, color: '#94A3B8', fontWeight: 700}}>إلغاء</span>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{fontSize: 22, color: '#38BDF8', fontWeight: 700}}><span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}><GeminiOriginalLogo size={24} />Gemini Visual QA</span></span>
            <span
              style={{
                background: '#1D9BF0',
                color: '#FFFFFF',
                fontSize: 22,
                fontWeight: 900,
                padding: '10px 26px',
                borderRadius: 999,
              }}
            >
              نشر
            </span>
          </div>
        </div>

        {/* Author + Live Typed Post */}
        <div style={{display: 'flex', gap: 20, marginBottom: 26}}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F97316, #EF4444)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_MONO,
              fontWeight: 800,
              fontSize: 22,
              color: '#FFF',
              flexShrink: 0,
            }}
          >
            KT
          </div>
          <div style={{flex: 1}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8}}>
              <span style={{fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 700, color: '#F8FAFC'}}>{CONTENT.brandName}</span>
              <span dir="ltr" style={{fontSize: 20, color: '#64748B', fontFamily: FONT_MONO}}>
                {CONTENT.handle}
              </span>
            </div>
            <div style={{fontSize: 31, fontWeight: 700, color: '#F1F5F9', lineHeight: 1.5, minHeight: 145}}>
              {CONTENT.scene13.composeText.slice(0, typedLen)}
              <span
                style={{
                  display: 'inline-block',
                  width: 4,
                  height: 30,
                  background: '#1D9BF0',
                  marginRight: 4,
                  verticalAlign: 'middle',
                  opacity: Math.floor(frame / 14) % 2 === 0 ? 1 : 0,
                }}
              />
            </div>
          </div>
        </div>

        {/* Roaring Fire Media Container */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 450,
            borderRadius: 24,
            overflow: 'hidden',
            border: '1px solid rgba(251, 146, 60, 0.35)',
            marginBottom: 26,
          }}
        >
          {MEDIA_SLOTS.useFireVideo ? (
            <OffthreadVideo
              src={staticFile(MEDIA_SLOTS.fireVideoPath)}
              muted
              style={{width: '100%', height: '100%', objectFit: 'cover'}}
            />
          ) : (
            <Img
              src={staticFile(MEDIA_SLOTS.legendaryPhoenix)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${flameZoom})`,
                filter: `brightness(${flicker}) contrast(1.08)`,
              }}
            />
          )}

          {/* Deterministic Rising Sparks */}
          {EMBERS.map((e, idx) => {
            const yPos = 100 - (((frame * e.speed + e.phase) % 115));
            const driftX = Math.sin((frame + e.phase) * 0.08) * 14;
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: `calc(${e.x}% + ${driftX}px)`,
                  top: `${yPos}%`,
                  width: e.size,
                  height: e.size,
                  borderRadius: '50%',
                  background: '#FEF08A',
                  boxShadow: '0 0 12px #F97316',
                  opacity: yPos > 0 && yPos < 96 ? 0.9 : 0,
                }}
              />
            );
          })}
        </div>

        {/* Gemini Visual QA Check Pills */}
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center'}}>
          {CONTENT.scene13.checks.map((chk, idx) => {
            const c = spring({frame: Math.max(0, frame - (135 + idx * 24)), fps, config: {damping: 14, stiffness: 200}});
            return (
              <div
                key={chk}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  background: 'rgba(16, 185, 129, 0.14)',
                  border: '1.5px solid rgba(52, 211, 153, 0.5)',
                  color: '#A7F3D0',
                  padding: '10px 20px',
                  borderRadius: 999,
                  fontSize: 22,
                  fontWeight: 800,
                  opacity: c,
                  transform: `scale(${interpolate(c, [0, 1], [0.85, 1])})`,
                }}
              >
                <span style={{color: '#34D399'}}>✓</span>
                <span>{chk}</span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
