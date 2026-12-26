import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {MEDIA_SLOTS} from '../../config/mediaSlots';
import {GoogleAIStudioOriginalLogo} from '../components/OriginalLogos';
import {FONT_AR, FONT_DISPLAY, FONT_MONO} from '../fonts';

export const Scene07StudioAudio: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const camZoom = interpolate(frame, [0, durationInFrames], [1.02, 1.09]);
  const titleIn = spring({frame: Math.max(0, frame - 8), fps, config: {damping: 16, stiffness: 150}});
  const pillIn = spring({frame: Math.max(0, frame - 65), fps, config: {damping: 14, stiffness: 180}});

  const lufsNum = Math.round(interpolate(frame, [20, 120], [-28, -14], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const bars = Array.from({length: 18}, (_, i) => {
    const wave = Math.sin(frame * 0.24 + i * 0.65) * 0.5 + 0.5;
    const wave2 = Math.cos(frame * 0.15 + i * 1.1) * 0.5 + 0.5;
    return 18 + (wave * 0.6 + wave2 * 0.4) * 78;
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#0A0806', overflow: 'hidden', fontFamily: FONT_AR}}>
      {/* Real Dark Studio Audio Desk Photograph */}
      <Img
        src={staticFile(MEDIA_SLOTS.studioAudioDesk)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${camZoom})`,
        }}
      />

      {/* Atmospheric Dark Top Vignette for Readable Wall Typography */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(6,5,4,0.72) 0%, rgba(6,5,4,0.18) 38%, rgba(6,5,4,0.15) 75%, rgba(6,5,4,0.78) 100%)',
        }}
      />

      {/* Background Room Depth Headline (Upper Wall) */}
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          top: 175,
          left: 64,
          right: 64,
          textAlign: 'center',
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [24, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: 28,
            fontWeight: 800,
            color: '#38BDF8',
            background: 'rgba(14, 165, 233, 0.16)',
            border: '1px solid rgba(56, 189, 248, 0.42)',
            padding: '10px 28px',
            borderRadius: 999,
            marginBottom: 20,
          }}
        >
          {CONTENT.scene07.stepLabel}
        </div>
        <div
          dir="ltr"
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 60,
            fontWeight: 800,
            color: '#F8FAFC',
            textShadow: '0 10px 40px rgba(56,189,248,0.45)',
          }}
        >
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 18}}><GoogleAIStudioOriginalLogo size={54} />{CONTENT.scene07.toolName}</span>
        </div>
      </div>

      {/* Perspective-Mapped Glowing Display Inside the Matte-Black Oval Glass Unit */}
      <div
        style={{
          position: 'absolute',
          left: '41%',
          top: '38%',
          width: '38%',
          height: '24%',
          perspective: 900,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${camZoom})`,
          transformOrigin: '50% 50%',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 120,
            transform: 'rotateY(-18deg) rotateX(4deg) rotateZ(-11deg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '18px 34px',
            background: 'radial-gradient(circle at 50% 50%, rgba(56,189,248,0.16) 0%, rgba(0,0,0,0) 75%)',
          }}
        >
          {/* Live Audio Bars */}
          <div style={{display: 'flex', alignItems: 'center', gap: 5, height: 84, marginBottom: 14}}>
            {bars.map((h, idx) => (
              <div
                key={idx}
                style={{
                  width: 7,
                  height: h,
                  borderRadius: 6,
                  background:
                    idx % 3 === 0
                      ? '#34D399'
                      : idx % 3 === 1
                      ? '#38BDF8'
                      : '#A855F7',
                  boxShadow: '0 0 16px rgba(56,189,248,0.85)',
                }}
              />
            ))}
          </div>

          <div
            dir="ltr"
            style={{
              fontFamily: FONT_MONO,
              fontSize: 30,
              fontWeight: 800,
              color: '#7DD3FC',
              textShadow: '0 0 24px rgba(56,189,248,0.9)',
              letterSpacing: 1,
            }}
          >
            {lufsNum} LUFS · STUDIO
          </div>
        </div>
      </div>

      {/* Bottom Glass Feature Pill */}
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          left: 64,
          right: 64,
          bottom: 290,
          display: 'flex',
          justifyContent: 'center',
          opacity: pillIn,
          transform: `translateY(${interpolate(pillIn, [0, 1], [26, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 800,
            color: '#F1F5F9',
            background: 'rgba(15, 23, 42, 0.82)',
            border: '1.5px solid rgba(56, 189, 248, 0.45)',
            backdropFilter: 'blur(16px)',
            padding: '18px 34px',
            borderRadius: 22,
            boxShadow: '0 22px 50px rgba(0,0,0,0.55)',
          }}
        >
          {CONTENT.scene07.subPill}
        </div>
      </div>
    </AbsoluteFill>
  );
};
