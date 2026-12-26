import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {MEDIA_SLOTS} from '../../config/mediaSlots';
import {GeminiOriginalLogo} from '../components/OriginalLogos';
import {FONT_AR, FONT_DISPLAY, FONT_MONO, FONT_SERIF_AR} from '../fonts';

export const Scene06KineticWall: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const lines = CONTENT.scene06.lines;
  const activeIdx = Math.min(
    lines.length - 1,
    Math.floor(interpolate(frame, [10, durationInFrames - 25], [0, lines.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))
  );
  const bgScale = interpolate(frame, [0, durationInFrames], [1.02, 1.11]);
  const badgePop = spring({frame, fps, config: {damping: 15, stiffness: 170}});

  return (
    <AbsoluteFill style={{backgroundColor: '#06080F', overflow: 'hidden', fontFamily: FONT_AR}}>
      {/* Brutalist Concrete Gallery + Hovering Crystal Monolith Refracting Official Gemini Star */}
      <Img
        src={staticFile(MEDIA_SLOTS.geminiMonolith)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale})`,
          opacity: 0.56,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(6,8,15,0.82) 0%, rgba(6,8,15,0.45) 45%, rgba(6,8,15,0.88) 100%)',
        }}
      />

      {/* Editorial Header Badge with Official Gemini Logo */}
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          top: 150,
          left: 0,
          right: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          opacity: badgePop,
          transform: `translateY(${interpolate(badgePop, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '14px 28px',
            borderRadius: 999,
            background: 'rgba(10,14,26,0.72)',
            border: '1px solid rgba(148,163,184,0.28)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <GeminiOriginalLogo size={34} />
          <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: '#E2E8F0', letterSpacing: 1.5}}>
            GEMINI · TIMECODE ARCHITECT
          </span>
        </div>
      </div>

      {/* 3D Tilted Kinetic Editorial Wall — Safe Margins 100% */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: 1300,
        }}
      >
        <div
          dir="rtl"
          style={{
            width: 920,
            padding: '0 44px',
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
            transform: `rotateX(9deg) rotateY(-6deg) rotateZ(-1.5deg)`,
          }}
        >
          {lines.map((line, i) => {
            const isActive = i === activeIdx;
            const isLast = i === lines.length - 1;
            const dist = Math.abs(i - activeIdx);
            const blurVal = isActive ? 0 : Math.min(6, dist * 2.4);
            const alpha = isActive ? 1 : Math.max(0.22, 0.56 - dist * 0.14);

            return (
              <div
                key={line}
                style={{
                  fontFamily: isLast ? FONT_SERIF_AR : FONT_DISPLAY,
                  fontSize: isLast ? 76 : 60,
                  fontWeight: 700,
                  lineHeight: 1.24,
                  textAlign: 'center',
                  color: isActive ? (isLast ? '#60A5FA' : '#FFFFFF') : '#CBD5E1',
                  opacity: alpha,
                  filter: `blur(${blurVal}px)`,
                  transform: `scale(${isActive ? 1.04 : 0.96})`,
                  textShadow: isActive ? '0 12px 38px rgba(0,0,0,0.85)' : 'none',
                  letterSpacing: '-0.01em',
                }}
              >
                {line}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
