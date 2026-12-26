import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {MEDIA_SLOTS} from '../../config/mediaSlots';
import {
  GeminiOriginalLogo,
  GoogleAIStudioOriginalLogo,
  GoogleAntigravityOriginalLogo,
} from '../components/OriginalLogos';
import {FONT_AR, FONT_DISPLAY, FONT_MONO, FONT_SERIF_EN} from '../fonts';

const LOGO_MAP = [GeminiOriginalLogo, GoogleAIStudioOriginalLogo, GoogleAntigravityOriginalLogo];

export const Scene14GoldenSystem: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const heroZero = spring({frame: Math.max(0, frame - 125), fps, config: {damping: 12, stiffness: 190}});
  const stageZoom = interpolate(frame, [0, durationInFrames], [1.0, 1.09]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#04060B',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: FONT_AR,
      }}
    >
      {/* Epic Obsidian Launch Stage with 3 Converging Volumetric Light Shafts */}
      {MEDIA_SLOTS.useCloudVideo ? (
        <OffthreadVideo
          src={staticFile(MEDIA_SLOTS.cloudVideoPath)}
          muted
          style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.65}}
        />
      ) : (
        <Img
          src={staticFile(MEDIA_SLOTS.obsidianStageFinale)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${stageZoom})`,
            opacity: 0.86,
          }}
        />
      )}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(4,6,11,0.52) 0%, rgba(4,6,11,0.34) 48%, rgba(4,6,11,0.82) 100%)',
        }}
      />

      <div
        dir="rtl"
        style={{
          width: 920,
          padding: '50px 42px',
          borderRadius: 36,
          background: 'rgba(8, 12, 22, 0.72)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 45px 120px rgba(0,0,0,0.88)',
          backdropFilter: 'blur(24px)',
          textAlign: 'center',
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 48,
            fontWeight: 700,
            color: '#F8FAFC',
            marginBottom: 10,
            letterSpacing: '-0.02em',
          }}
        >
          {CONTENT.scene14.title}
        </div>
        <div style={{fontSize: 26, fontWeight: 500, color: '#94A3B8', marginBottom: 40}}>
          {CONTENT.scene14.subtitle}
        </div>

        {/* 3 Official Google Pillars */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 42}}>
          {CONTENT.scene14.tools.map((tool, idx) => {
            const p = spring({
              frame: Math.max(0, frame - (12 + idx * 30)),
              fps,
              config: {damping: 14, stiffness: 180},
            });
            const LogoComp = LOGO_MAP[idx] || GeminiOriginalLogo;
            return (
              <div
                key={tool.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '22px 28px',
                  borderRadius: 22,
                  background: 'rgba(255,255,255,0.045)',
                  border: `1px solid ${tool.color}55`,
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                  <LogoComp size={46} />
                  <div style={{textAlign: 'right'}}>
                    <div
                      dir="ltr"
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 26,
                        fontWeight: 700,
                        color: '#F8FAFC',
                        textAlign: 'right',
                      }}
                    >
                      {tool.name}
                    </div>
                    <div style={{fontSize: 22, fontWeight: 500, color: '#CBD5E1', marginTop: 4}}>
                      {tool.role}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    backgroundColor: tool.color,
                    boxShadow: `0 0 18px ${tool.color}`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Monumental $0 Reveal in Luxury A24 Instrument Serif */}
        <div
          dir="ltr"
          style={{
            display: 'inline-flex',
            alignItems: 'baseline',
            gap: 18,
            padding: '16px 46px',
            borderRadius: 999,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.22)',
            transform: `scale(${interpolate(heroZero, [0, 1], [0.65, 1])})`,
            opacity: heroZero,
          }}
        >
          <span
            style={{
              fontFamily: FONT_SERIF_EN,
              fontStyle: 'italic',
              fontSize: 108,
              lineHeight: 0.9,
              color: '#FFFFFF',
            }}
          >
            $0
          </span>
          <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: '#38BDF8', letterSpacing: 2}}>
            MOBILE ONLY · 60FPS
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
