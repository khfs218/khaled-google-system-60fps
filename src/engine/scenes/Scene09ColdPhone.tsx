import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {MEDIA_SLOTS} from '../../config/mediaSlots';
import {GoogleAntigravityOriginalLogo} from '../components/OriginalLogos';
import {FONT_AR, FONT_DISPLAY, FONT_MONO} from '../fonts';

export const Scene09ColdPhone: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const slam = spring({frame, fps, config: {damping: 12, stiffness: 210, mass: 0.85}});
  const bgScale = interpolate(frame, [0, durationInFrames], [1.02, 1.09]);

  return (
    <AbsoluteFill style={{backgroundColor: '#0A0F14', overflow: 'hidden', fontFamily: FONT_AR}}>
      <Img
        src={staticFile(MEDIA_SLOTS.antigravityPhone)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale})`,
        }}
      />

      {/* Cool Icy Cyan Center Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 48%, rgba(14,165,233,0.16) 0%, rgba(6,10,16,0.72) 82%)',
        }}
      />

      {/* Centered High-Impact Typography */}
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 72px',
          textAlign: 'center',
        }}
      >
        <div
          dir="ltr"
          style={{
            fontFamily: FONT_MONO,
            fontSize: 26,
            fontWeight: 800,
            color: '#7DD3FC',
            background: 'rgba(14,165,233,0.16)',
            border: '1.5px solid rgba(56,189,248,0.48)',
            padding: '12px 30px',
            borderRadius: 999,
            marginBottom: 34,
            opacity: slam,
          }}
        >
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}><GoogleAntigravityOriginalLogo size={32} />{CONTENT.scene09.badge}</span>
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 72,
            fontWeight: 700,
            color: '#F8FAFC',
            lineHeight: 1.2,
            marginBottom: 20,
            transform: `scale(${interpolate(slam, [0, 1], [1.28, 1])})`,
            opacity: slam,
            textShadow: '0 14px 40px rgba(0,0,0,0.75)',
          }}
        >
          {CONTENT.scene09.headline}
        </div>

        <div
          style={{
            fontSize: 66,
            fontWeight: 900,
            color: '#38BDF8',
            textShadow: '0 0 38px rgba(56, 189, 248, 0.72)',
            marginBottom: 52,
            opacity: spring({frame: Math.max(0, frame - 24), fps, config: {damping: 14, stiffness: 180}}),
          }}
        >
          {CONTENT.scene09.accent}
        </div>

        {/* Identity Chips */}
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16}}>
          {CONTENT.scene09.chips.map((chip, idx) => {
            const c = spring({frame: Math.max(0, frame - (60 + idx * 16)), fps, config: {damping: 13, stiffness: 200}});
            return (
              <div
                key={chip}
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: '#E0F2FE',
                  background: 'rgba(15, 23, 42, 0.84)',
                  border: '1.5px solid rgba(125, 211, 252, 0.35)',
                  padding: '14px 26px',
                  borderRadius: 18,
                  opacity: c,
                  transform: `translateY(${interpolate(c, [0, 1], [24, 0])}px)`,
                }}
              >
                {chip}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
