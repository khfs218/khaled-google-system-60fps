import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {FONT_AR} from '../fonts';

export const Scene05AppleNotes: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  // Subtle living push-in zoom (fixes static feel!)
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.055]);
  const titleChars = Math.min(
    CONTENT.scene05.title.length,
    Math.floor(interpolate(frame, [8, 72], [0, CONTENT.scene05.title.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))
  );
  const caretOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#FFFFFF', overflow: 'hidden', fontFamily: FONT_AR}}>
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          inset: 0,
          padding: '130px 76px 260px',
          display: 'flex',
          flexDirection: 'column',
          transform: `scale(${camScale})`,
          transformOrigin: '50% 42%',
        }}
      >
        {/* iOS Notes Top Nav Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: '#D97706',
            fontSize: 32,
            fontWeight: 800,
            marginBottom: 42,
          }}
        >
          <span>‹ الملاحظات</span>
          <span style={{fontSize: 24, color: '#94A3B8', fontWeight: 700}}>
            {CONTENT.scene05.dateHeader}
          </span>
          <span>تم</span>
        </div>

        {/* Live Typed Note Title + Golden Caret */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: '#0F172A',
            lineHeight: 1.25,
            marginBottom: 56,
            minHeight: 100,
          }}
        >
          {CONTENT.scene05.title.slice(0, titleChars)}
          <span
            style={{
              display: 'inline-block',
              width: 5,
              height: 62,
              background: '#EAB308',
              marginRight: 6,
              verticalAlign: 'middle',
              opacity: caretOn ? 1 : 0,
            }}
          />
        </div>

        {/* 3 Animated Golden Checklist Rows */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 38}}>
          {CONTENT.scene05.items.map((item, idx) => {
            const startF = 76 + idx * 62;
            const rowP = spring({frame: Math.max(0, frame - startF), fps, config: {damping: 15, stiffness: 170}});
            const checkP = spring({frame: Math.max(0, frame - (startF + 26)), fps, config: {damping: 12, stiffness: 240}});

            return (
              <div
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 24,
                  opacity: rowP,
                  transform: `translateY(${interpolate(rowP, [0, 1], [28, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    border: checkP > 0.3 ? '3px solid #EAB308' : '3px solid #CBD5E1',
                    background: checkP > 0.3 ? '#EAB308' : 'transparent',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 28,
                    fontWeight: 900,
                    marginTop: 6,
                    flexShrink: 0,
                    transform: `scale(${interpolate(checkP, [0, 0.6, 1], [0.95, 1.18, 1])})`,
                  }}
                >
                  {checkP > 0.3 ? '✓' : ''}
                </div>
                <div
                  style={{
                    fontSize: 42,
                    fontWeight: 800,
                    color: '#1E293B',
                    lineHeight: 1.4,
                  }}
                >
                  {item}
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlighted Pro-Tip Note Box */}
        <div
          style={{
            marginTop: 64,
            padding: '28px 34px',
            borderRadius: 24,
            background: '#FEF9C3',
            borderRight: '8px solid #EAB308',
            fontSize: 34,
            fontWeight: 900,
            color: '#713F12',
            lineHeight: 1.45,
            opacity: spring({frame: Math.max(0, frame - 275), fps, config: {damping: 16, stiffness: 160}}),
          }}
        >
          {CONTENT.scene05.proTip}
        </div>
      </div>
    </AbsoluteFill>
  );
};
