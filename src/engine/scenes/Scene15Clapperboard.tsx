import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {MEDIA_SLOTS} from '../../config/mediaSlots';
import {KhaledTechOriginalLogo} from '../components/OriginalLogos';
import {FONT_AR, FONT_DISPLAY, FONT_HAND, FONT_MONO} from '../fonts';

export const Scene15Clapperboard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.05]);
  const tapeIn = spring({frame: Math.max(0, frame - 14), fps, config: {damping: 14, stiffness: 200}});
  const filmX = interpolate(frame, [0, durationInFrames], [-220, 120]);
  const ctaIn = spring({frame: Math.max(0, frame - 70), fps, config: {damping: 15, stiffness: 170}});

  const totalSecs = 82.5 + frame / fps;
  const mins = Math.floor(totalSecs / 60);
  const secs = Math.floor(totalSecs % 60);
  const cs = Math.floor((totalSecs % 1) * 60);
  const timecode = `00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(cs).padStart(2, '0')}`;

  const writeOpacity = (delay: number) =>
    interpolate(frame, [delay, delay + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const filmThumbs = [
    MEDIA_SLOTS.hotPcTurbine,
    MEDIA_SLOTS.geminiMonolith,
    MEDIA_SLOTS.antigravityPhone,
    MEDIA_SLOTS.legendaryPhoenix,
  ];

  return (
    <AbsoluteFill style={{backgroundColor: '#0A0B0D', overflow: 'hidden', fontFamily: FONT_AR}}>
      {/* Zoomed Clapperboard Layer + Precision-Calibrated Handwritten Fields */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: '50% 54%',
        }}
      >
        <Img
          src={staticFile(MEDIA_SLOTS.clapperboardStudio)}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />

        {/* Handwritten Fields Strictly Aligned to Blank Areas (Zero Label Overlap!) */}
        {/* PROD. blank space: right of PROD. (left >= 28%) */}
        <div
          dir="ltr"
          style={{
            position: 'absolute',
            left: '28.5%',
            top: '42.4%',
            width: '58%',
            fontFamily: FONT_HAND,
            fontSize: 44,
            fontWeight: 700,
            color: '#111827',
            opacity: writeOpacity(10),
          }}
        >
          {CONTENT.scene15.prod}
        </div>

        {/* ROLL box: x=10%..32% */}
        <div
          dir="ltr"
          style={{
            position: 'absolute',
            left: '10.5%',
            top: '50.2%',
            width: '21%',
            textAlign: 'center',
            fontFamily: FONT_HAND,
            fontSize: 48,
            fontWeight: 700,
            color: '#111827',
            opacity: writeOpacity(22),
          }}
        >
          {CONTENT.scene15.roll}
        </div>

        {/* SCENE box: x=33%..67% */}
        <div
          dir="ltr"
          style={{
            position: 'absolute',
            left: '33.5%',
            top: '50.2%',
            width: '33%',
            textAlign: 'center',
            fontFamily: FONT_HAND,
            fontSize: 48,
            fontWeight: 700,
            color: '#111827',
            opacity: writeOpacity(32),
          }}
        >
          {CONTENT.scene15.scene}
        </div>

        {/* TAKE box: x=68%..89% */}
        <div
          dir="ltr"
          style={{
            position: 'absolute',
            left: '68.5%',
            top: '50.2%',
            width: '20.5%',
            textAlign: 'center',
            fontFamily: FONT_HAND,
            fontSize: 44,
            fontWeight: 700,
            color: '#B91C1C',
            opacity: writeOpacity(42),
          }}
        >
          {CONTENT.scene15.take}
        </div>

        {/* DIRECTOR: blank space right of DIRECTOR: (left >= 36%) */}
        <div
          dir="ltr"
          style={{
            position: 'absolute',
            left: '37.0%',
            top: '57.6%',
            width: '50%',
            fontFamily: FONT_HAND,
            fontSize: 44,
            fontWeight: 700,
            color: '#111827',
            opacity: writeOpacity(52),
          }}
        >
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 10}}><KhaledTechOriginalLogo size={30} />{CONTENT.scene15.director}</span>
        </div>

        {/* CAMERA: blank space right of CAMERA: (left >= 33%) */}
        <div
          dir="ltr"
          style={{
            position: 'absolute',
            left: '34.5%',
            top: '61.2%',
            width: '53%',
            fontFamily: FONT_HAND,
            fontSize: 42,
            fontWeight: 700,
            color: '#1D4ED8',
            opacity: writeOpacity(62),
          }}
        >
          {CONTENT.scene15.camera}
        </div>
      </div>

      {/* Diagonal 35mm Filmstrip With Real Scene Mini-Thumbnails (Reference Upgrade!) */}
      <div
        style={{
          position: 'absolute',
          left: filmX,
          top: 235,
          display: 'flex',
          gap: 14,
          padding: '16px 22px',
          background: 'rgba(10, 10, 12, 0.92)',
          borderTop: '4px dashed rgba(255,255,255,0.45)',
          borderBottom: '4px dashed rgba(255,255,255,0.45)',
          transform: 'rotate(-7deg)',
          boxShadow: '0 22px 45px rgba(0,0,0,0.65)',
          opacity: 0.9,
        }}
      >
        {filmThumbs.map((src, i) => (
          <div
            key={i}
            style={{
              width: 175,
              height: 112,
              borderRadius: 6,
              overflow: 'hidden',
              border: '1.5px solid rgba(255,255,255,0.2)',
            }}
          >
            <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </div>
        ))}
      </div>

      {/* Torn Red Gaffer Tape Badge (Top-Right Safe Area) */}
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          right: 48,
          top: 390,
          background: '#DC2626',
          color: '#FFFFFF',
          fontSize: 30,
          fontWeight: 900,
          padding: '14px 30px',
          transform: `rotate(6deg) scale(${tapeIn})`,
          boxShadow: '0 16px 34px rgba(0,0,0,0.55)',
          clipPath: 'polygon(3% 0%, 98% 4%, 100% 96%, 0% 100%, 2% 48%)',
        }}
      >
        {CONTENT.scene15.tapeText}
      </div>

      {/* Authentic iPhone RAW 4K 60 Camera Viewfinder HUD */}
      <div
        dir="ltr"
        style={{
          position: 'absolute',
          top: 76,
          left: 56,
          right: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: FONT_MONO,
          fontSize: 22,
          fontWeight: 700,
          color: '#F8FAFC',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#EF4444',
              opacity: Math.floor(frame / 18) % 2 === 0 ? 1 : 0.25,
            }}
          />
          <span>REC · {timecode}</span>
        </div>
        <div style={{display: 'flex', gap: 16}}>
          <span style={{padding: '4px 10px', border: '1.5px solid rgba(255,255,255,0.5)', borderRadius: 6}}>
            RAW
          </span>
          <span style={{color: '#FACC15'}}>4K · 60</span>
        </div>
      </div>

      {/* Yellow Camera Focus Reticle */}
      <div
        style={{
          position: 'absolute',
          left: '44%',
          top: '47%',
          width: 120,
          height: 120,
          border: '2px solid rgba(250, 204, 21, 0.72)',
          pointerEvents: 'none',
          opacity: interpolate(frame, [0, 30, 60], [0, 0.9, 0.45], {extrapolateRight: 'clamp'}),
        }}
      />

      {/* Bottom Khaled Tech CTA Card */}
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          left: 64,
          right: 64,
          bottom: 240,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          opacity: ctaIn,
          transform: `translateY(${interpolate(ctaIn, [0, 1], [34, 0])}px)`,
        }}
      >
        <div
          style={{
            background: 'linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)',
            color: '#FFFFFF',
            fontFamily: FONT_DISPLAY,
            fontSize: 38,
            fontWeight: 700,
            padding: '18px 42px',
            borderRadius: 999,
            boxShadow: '0 20px 50px rgba(37, 99, 235, 0.55)',
          }}
        >
          {CONTENT.scene15.ctaPrimary}
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: '#E2E8F0',
            background: 'rgba(10, 14, 24, 0.78)',
            padding: '10px 26px',
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.14)',
          }}
        >
          {CONTENT.scene15.ctaSecondary}
        </div>
      </div>
    </AbsoluteFill>
  );
};
