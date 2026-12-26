import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {FONT_AR} from '../fonts';

export const Scene11YellowFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const punch = spring({frame, fps, config: {damping: 11, stiffness: 280}});
  const shakeX = Math.sin(frame * 1.9) * Math.max(0, 12 - frame * 0.45);
  const shakeY = Math.cos(frame * 2.3) * Math.max(0, 10 - frame * 0.4);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FACC15',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT_AR,
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      <div
        dir="rtl"
        style={{
          textAlign: 'center',
          padding: '0 64px',
          transform: `scale(${interpolate(punch, [0, 1], [1.45, 1])})`,
        }}
      >
        <div style={{fontSize: 46, fontWeight: 800, color: '#422006', marginBottom: 18}}>
          {CONTENT.scene11.top}
        </div>
        <div
          style={{
            fontSize: 88,
            fontWeight: 900,
            color: '#09090B',
            lineHeight: 1.15,
            letterSpacing: -1,
          }}
        >
          {CONTENT.scene11.main}
        </div>
      </div>
    </AbsoluteFill>
  );
};
