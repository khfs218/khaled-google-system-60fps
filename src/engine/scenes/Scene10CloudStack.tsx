import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {GoogleAntigravityOriginalLogo} from '../components/OriginalLogos';
import {FONT_AR, FONT_DISPLAY, FONT_MONO} from '../fonts';

export const Scene10CloudStack: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const pct = Math.min(
    100,
    Math.round(interpolate(frame, [20, durationInFrames * 0.82], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))
  );
  const radius = 104;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ * (1 - pct / 100);

  return (
    <AbsoluteFill style={{backgroundColor: '#060912', overflow: 'hidden', fontFamily: FONT_AR}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 28%, rgba(56,189,248,0.22) 0%, rgba(6,9,18,0.98) 65%)',
        }}
      />

      {/* Top Cloud Progress Ring */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          dir="ltr"
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 800,
            color: '#94A3B8',
            letterSpacing: 2,
            marginBottom: 24,
          }}
        >
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}><GoogleAntigravityOriginalLogo size={30} />{CONTENT.scene10.badge}</span>
        </div>

        <div style={{position: 'relative', width: 248, height: 248}}>
          <svg width="248" height="248" viewBox="0 0 248 248">
            <circle cx="124" cy="124" r={radius} stroke="rgba(255,255,255,0.09)" strokeWidth="14" fill="none" />
            <circle
              cx="124"
              cy="124"
              r={radius}
              stroke="url(#cloudGrad)"
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 124 124)"
            />
            <defs>
              <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
            </defs>
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div dir="ltr" style={{fontFamily: FONT_MONO, fontSize: 60, fontWeight: 800, color: '#F8FAFC'}}>
              {pct}%
            </div>
            <div style={{fontSize: 20, fontWeight: 700, color: '#34D399'}}>CLOUD RENDER</div>
          </div>
        </div>
      </div>

      {/* 3D Isometric Stacked Broadcast Layers */}
      <div
        style={{
          position: 'absolute',
          top: 520,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          perspective: 1100,
        }}
      >
        <div
          dir="rtl"
          style={{
            width: 820,
            display: 'flex',
            flexDirection: 'column-reverse',
            gap: 24,
            transform: 'rotateX(22deg) rotateY(-8deg)',
          }}
        >
          {CONTENT.scene10.layers.map((layer, idx) => {
            const p = spring({
              frame: Math.max(0, frame - (16 + idx * 44)),
              fps,
              config: {damping: 14, stiffness: 170},
            });
            return (
              <div
                key={layer.title}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '28px 36px',
                  borderRadius: 24,
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: `2px solid ${layer.color}`,
                  boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 28px ${layer.color}33`,
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [-80, 0])}px)`,
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                  <div
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      background: layer.color,
                      boxShadow: `0 0 18px ${layer.color}`,
                    }}
                  />
                  <span style={{fontFamily: FONT_DISPLAY, fontSize: 33, fontWeight: 700, color: '#F8FAFC'}}>
                    {layer.title}
                  </span>
                </div>
                <span dir="ltr" style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: layer.color}}>
                  LAYER 0{idx + 1}
                </span>
              </div>
            );
          })}
        </div>

        {/* Footer 60FPS Ready Badge */}
        <div
          dir="rtl"
          style={{
            marginTop: 58,
            padding: '16px 34px',
            borderRadius: 999,
            background: 'rgba(16, 185, 129, 0.16)',
            border: '1.5px solid rgba(52, 211, 153, 0.55)',
            color: '#6EE7B7',
            fontSize: 30,
            fontWeight: 900,
            opacity: pct >= 98 ? 1 : 0.35,
          }}
        >
          ✓ {CONTENT.scene10.footerBadge}
        </div>
      </div>
    </AbsoluteFill>
  );
};
