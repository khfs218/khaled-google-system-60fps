import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import captionsData from '../../config/captions.json';
import {CONTENT} from '../../config/content';
import {FONT_AR} from '../fonts';

interface CaptionItem {
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

const LIGHT_SCENES_SEC: Array<[number, number]> = [
  [11.5, 17.5],
  [23.5, 36.0],
  [43.0, 48.2],
  [63.0, 67.4],
];

export const CaptionBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  if (!CONTENT.showCaptions) return null;

  const sec = frame / fps;
  const items = captionsData as CaptionItem[];
  const active = items.find((c) => sec >= c.start && sec < c.end);
  if (!active) return null;

  const localFrame = Math.max(0, Math.round((sec - active.start) * fps));
  const enter = spring({
    frame: localFrame,
    fps,
    config: {damping: 18, stiffness: 240, mass: 0.7},
  });

  const remaining = (active.end - sec) * fps;
  const exitOpacity = interpolate(remaining, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isLightBg = LIGHT_SCENES_SEC.some(([s, e]) => sec >= s && sec < e);

  // Split text around highlight cleanly while keeping RTL intact
  const renderHighlighted = (text: string, hl?: string) => {
    if (!hl || !text.includes(hl)) {
      return text;
    }
    const parts = text.split(hl);
    return (
      <>
        {parts[0]}
        <span
          style={{
            color: isLightBg ? '#0284C7' : '#38BDF8',
            fontWeight: 900,
          }}
        >
          {hl}
        </span>
        {parts.slice(1).join(hl)}
      </>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        right: 56,
        bottom: 138,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 80,
        opacity: enter * exitOpacity,
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px) scale(${interpolate(enter, [0, 1], [0.96, 1])})`,
      }}
    >
      <div
        dir="rtl"
        style={{
          fontFamily: FONT_AR,
          fontSize: 36,
          fontWeight: 800,
          lineHeight: 1.4,
          textAlign: 'center',
          unicodeBidi: 'plaintext',
          padding: '16px 32px',
          borderRadius: 24,
          maxWidth: 940,
          color: isLightBg ? '#0F172A' : '#F8FAFC',
          background: isLightBg
            ? 'rgba(255,255,255,0.92)'
            : 'rgba(10, 14, 24, 0.84)',
          border: isLightBg
            ? '1.5px solid rgba(15, 23, 42, 0.12)'
            : '1.5px solid rgba(148, 163, 184, 0.25)',
          boxShadow: isLightBg
            ? '0 14px 36px rgba(15,23,42,0.14)'
            : '0 18px 44px rgba(0,0,0,0.55)',
          backdropFilter: 'blur(14px)',
        }}
      >
        {renderHighlighted(active.text, active.highlight)}
      </div>
    </div>
  );
};
