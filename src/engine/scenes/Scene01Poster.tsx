import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {MEDIA_SLOTS} from '../../config/mediaSlots';
import {FONT_AR, FONT_DISPLAY, FONT_MONO, FONT_SERIF_AR} from '../fonts';

export const Scene01Poster: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const slam = spring({frame, fps, config: {damping: 14, stiffness: 160, mass: 0.9}});
  const cardTiltY = interpolate(frame, [0, durationInFrames], [9, -5]);
  const cardTiltX = interpolate(frame, [0, durationInFrames], [5, -2]);
  const cardScale = interpolate(slam, [0, 1], [1.14, 0.96]) + interpolate(frame, [0, durationInFrames], [0, 0.045]);

  const tapeLeftShift = interpolate(frame, [0, durationInFrames], [-30, 35]);
  const tapeRightShift = interpolate(frame, [0, durationInFrames], [35, -35]);

  return (
    <AbsoluteFill style={{backgroundColor: '#050507', overflow: 'hidden'}}>
      {/* IMAX Overheated Workstation Turbine Backdrop */}
      <Img
        src={staticFile(MEDIA_SLOTS.hotPcTurbine)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.34,
          filter: 'blur(3px) contrast(1.12)',
          transform: `scale(${interpolate(frame, [0, durationInFrames], [1.04, 1.12])})`,
        }}
      />
      {/* Ambient warm editorial studio glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 44%, rgba(217, 102, 47, 0.24) 0%, rgba(5,5,7,0.96) 68%)',
        }}
      />

      {/* 3D Floating Burnt-Orange Poster Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: 1400,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 880,
            height: 1520,
            borderRadius: 28,
            overflow: 'hidden',
            transform: `scale(${cardScale}) rotateY(${cardTiltY}deg) rotateX(${cardTiltX}deg) rotateZ(-2deg)`,
            boxShadow: '0 45px 110px rgba(0,0,0,0.88), 0 0 0 1px rgba(255,200,150,0.14)',
          }}
        >
          <Img
            src={staticFile(MEDIA_SLOTS.posterAiTrap)}
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
          />

          {/* Subtle ink vignette inside poster */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 50%, rgba(25,12,6,0.06) 20%, rgba(10,5,2,0.34) 100%)',
            }}
          />

          {/* Centered Arabic Editorial Typography strictly inside orange card safe bounds */}
          <div
            dir="rtl"
            style={{
              position: 'absolute',
              left: '18%',
              right: '18%',
              top: '26%',
              bottom: '26%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              fontFamily: FONT_AR,
            }}
          >
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: 0.5,
                color: '#1E1109',
                background: 'rgba(255,244,229,0.82)',
                padding: '8px 24px',
                borderRadius: 999,
                marginBottom: 30,
                border: '1.5px solid rgba(30,17,9,0.2)',
                opacity: interpolate(frame, [6, 22], [0, 1], {extrapolateRight: 'clamp'}),
              }}
            >
              {CONTENT.scene01.kicker}
            </div>

            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.24,
                color: '#170D07',
                textShadow: '0 1px 0 rgba(255,235,210,0.35)',
                marginBottom: 18,
              }}
            >
              {CONTENT.scene01.line1}
            </div>

            <div
              dir="ltr"
              style={{
                fontFamily: FONT_MONO,
                fontSize: 64,
                fontWeight: 800,
                color: '#FEF2F2',
                background: '#B91C1C',
                padding: '12px 30px',
                borderRadius: 18,
                boxShadow: '0 16px 36px rgba(127, 29, 29, 0.5)',
                transform: `scale(${spring({frame: Math.max(0, frame - 16), fps, config: {damping: 12, stiffness: 220}})}) rotate(-1.5deg)`,
                marginBottom: 24,
              }}
            >
              {CONTENT.scene01.heroPrice}
            </div>

            <div
              style={{
                fontFamily: FONT_SERIF_AR,
                fontSize: 48,
                fontWeight: 700,
                color: '#221208',
                opacity: interpolate(frame, [26, 42], [0, 1], {extrapolateRight: 'clamp'}),
              }}
            >
              {CONTENT.scene01.subLine}
            </div>

            {/* 3 Subscription Cost Pills inside lower orange poster */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 12,
                marginTop: 34,
              }}
            >
              {CONTENT.scene01.tags.map((t, idx) => {
                const p = spring({
                  frame: Math.max(0, frame - (48 + idx * 14)),
                  fps,
                  config: {damping: 14, stiffness: 200},
                });
                return (
                  <div
                    key={t.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      background: 'rgba(18, 12, 10, 0.88)',
                      color: '#FFF7ED',
                      padding: '10px 18px',
                      borderRadius: 14,
                      border: '1px solid rgba(248,113,113,0.45)',
                      fontSize: 22,
                      fontWeight: 700,
                      opacity: p,
                      transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
                    }}
                  >
                    <span>{t.label}</span>
                    <span dir="ltr" style={{color: '#F87171', fontFamily: FONT_MONO, fontWeight: 800}}>
                      {t.price}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Side Hazard Tape 1: TOP-LEFT CORNER ONLY (never covers center text) */}
      <Img
        src={staticFile(MEDIA_SLOTS.hazardTape)}
        style={{
          position: 'absolute',
          left: -260 + tapeLeftShift,
          top: -320,
          width: 680,
          height: 1180,
          objectFit: 'contain',
          transform: 'rotate(24deg)',
          filter: 'blur(5.5px) drop-shadow(0 18px 28px rgba(0,0,0,0.75))',
          opacity: 0.92,
          pointerEvents: 'none',
        }}
      />

      {/* Side Hazard Tape 2: BOTTOM-RIGHT CORNER ONLY (never covers center text) */}
      <Img
        src={staticFile(MEDIA_SLOTS.hazardTape)}
        style={{
          position: 'absolute',
          right: -250 + tapeRightShift,
          bottom: -360,
          width: 680,
          height: 1180,
          objectFit: 'contain',
          transform: 'rotate(20deg)',
          filter: 'blur(6px) drop-shadow(0 18px 28px rgba(0,0,0,0.75))',
          opacity: 0.9,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
