import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {FONT_AR, FONT_MONO} from '../fonts';

export const Scene03Instagram: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  // Phase 1 (0..115): Macro close-up on dark neon workflow pills -> Zoom out to full WHITE IG post
  const zoomOutProgress = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: {damping: 18, stiffness: 85, mass: 1.1},
  });

  // Phase 2 (last third): gentle push toward the likes/heart bar
  const lateFocus = interpolate(frame, [durationInFrames * 0.68, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(zoomOutProgress, [0, 1], [1.95, 0.94]) + lateFocus * 0.08;
  const translateY = interpolate(zoomOutProgress, [0, 1], [95, -18]) - lateFocus * 65;

  const heartFrame = Math.max(0, frame - Math.round(durationInFrames * 0.56));
  const heartPop = spring({frame: heartFrame, fps, config: {damping: 10, stiffness: 260}});
  const liked = frame >= Math.round(durationInFrames * 0.56);
  const likesCount = CONTENT.scene03.baseLikes + Math.round(lateFocus * 332);

  const pills = [
    {label: 'Gemini · سكريبت', border: '#22C55E', glow: 'rgba(34,197,94,0.45)', bg: 'rgba(20,83,45,0.45)', x: 60, y: 110},
    {label: 'AI Studio · صوت', border: '#38BDF8', glow: 'rgba(56,189,248,0.45)', bg: 'rgba(12,74,110,0.45)', x: 420, y: 235},
    {label: 'Antigravity · ريندر', border: '#F97316', glow: 'rgba(249,115,22,0.45)', bg: 'rgba(124,45,18,0.45)', x: 75, y: 375},
    {label: 'من هاتفك · $0', border: '#EF4444', glow: 'rgba(239,68,68,0.55)', bg: 'rgba(127,29,29,0.55)', x: 410, y: 505},
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F3F4F6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Clean White Instagram Card */}
      <div
        style={{
          width: 920,
          background: '#FFFFFF',
          borderRadius: 34,
          boxShadow: '0 32px 90px rgba(15,23,42,0.16), 0 0 0 1px rgba(15,23,42,0.06)',
          overflow: 'hidden',
          transform: `translateY(${translateY}px) scale(${scale})`,
          fontFamily: FONT_AR,
        }}
      >
        {/* Top IG Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px 28px',
            borderBottom: '1px solid #F1F5F9',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #F59E0B, #EC4899, #6366F1)',
                padding: 3,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  background: '#0F172A',
                  color: '#38BDF8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT_MONO,
                  fontWeight: 800,
                  fontSize: 22,
                }}
              >
                KT
              </div>
            </div>
            <div>
              <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <span style={{fontSize: 26, fontWeight: 800, color: '#0F172A'}}>
                  {CONTENT.handle}
                </span>
                <span
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    background: '#3897F0',
                    color: '#FFF',
                    fontSize: 13,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                  }}
                >
                  ✓
                </span>
              </div>
              <div style={{fontSize: 18, color: '#64748B', fontWeight: 600}}>
                {CONTENT.scene03.location}
              </div>
            </div>
          </div>
          <div style={{fontSize: 28, color: '#0F172A', fontWeight: 900, letterSpacing: 3}}>•••</div>
        </div>

        {/* Dark High-Contrast Neon Workflow Canvas Inside White IG Post */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 760,
            background: 'radial-gradient(circle at 50% 45%, #111827 0%, #05070B 100%)',
            overflow: 'hidden',
          }}
        >
          {/* Subtle architectural grid */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />

          {/* Connecting Neon Arrows SVG */}
          <svg
            width="920"
            height="760"
            style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
          >
            <path
              d="M 280 185 C 350 220, 420 220, 460 260"
              fill="none"
              stroke="#22C55E"
              strokeWidth="4"
              strokeDasharray="10 8"
              opacity="0.75"
            />
            <path
              d="M 520 325 C 430 370, 350 370, 290 400"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="4"
              strokeDasharray="10 8"
              opacity="0.75"
            />
            <path
              d="M 310 455 C 380 500, 430 505, 470 530"
              fill="none"
              stroke="#F97316"
              strokeWidth="4"
              strokeDasharray="10 8"
              opacity="0.75"
            />
          </svg>

          {/* Neon Pills */}
          {pills.map((pill, i) => {
            const p = spring({
              frame: Math.max(0, frame - i * 10),
              fps,
              config: {damping: 13, stiffness: 200},
            });
            return (
              <div
                key={pill.label}
                dir="rtl"
                style={{
                  position: 'absolute',
                  left: pill.x,
                  top: pill.y,
                  padding: '20px 34px',
                  borderRadius: 999,
                  background: pill.bg,
                  border: `2.5px solid ${pill.border}`,
                  boxShadow: `0 0 36px ${pill.glow}, inset 0 0 18px ${pill.glow}`,
                  color: '#FFFFFF',
                  fontSize: 34,
                  fontWeight: 900,
                  opacity: p,
                  transform: `scale(${interpolate(p, [0, 1], [0.75, 1])})`,
                  whiteSpace: 'nowrap',
                }}
              >
                {pill.label}
              </div>
            );
          })}

          {/* Bottom Banner inside Media */}
          <div
            dir="rtl"
            style={{
              position: 'absolute',
              left: 40,
              right: 40,
              bottom: 36,
              textAlign: 'center',
              fontSize: 32,
              fontWeight: 800,
              color: '#E2E8F0',
              background: 'rgba(15,23,42,0.82)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 18,
              padding: '14px 24px',
            }}
          >
            4 خطوات مترابطة · جودة 60fps · بدون حاسوب
          </div>
        </div>

        {/* Clean White IG Footer Action Bar */}
        <div style={{padding: '24px 30px 30px'}}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
              {/* Heart SVG */}
              <svg
                width="44"
                height="44"
                viewBox="0 0 24 24"
                style={{
                  transform: liked ? `scale(${interpolate(heartPop, [0, 0.5, 1], [0.7, 1.32, 1])})` : 'scale(1)',
                }}
              >
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill={liked ? '#EF4444' : 'none'}
                  stroke={liked ? '#EF4444' : '#0F172A'}
                  strokeWidth="2"
                />
              </svg>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="2">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </div>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#0F172A" stroke="#0F172A" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              fontFamily: FONT_MONO,
              fontSize: 24,
              fontWeight: 800,
              color: '#0F172A',
              marginBottom: 12,
            }}
          >
            <span>{likesCount.toLocaleString()} likes</span>
            <span style={{color: '#94A3B8'}}>•</span>
            <span style={{color: '#475569'}}>{CONTENT.scene03.commentsCount} comments</span>
          </div>

          <div
            dir="rtl"
            style={{
              fontSize: 25,
              fontWeight: 700,
              color: '#1E293B',
              lineHeight: 1.45,
            }}
          >
            {CONTENT.scene03.caption}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
