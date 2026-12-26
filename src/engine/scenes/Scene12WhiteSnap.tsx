import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {FONT_AR} from '../fonts';

export const Scene12WhiteSnap: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const snap = spring({frame, fps, config: {damping: 14, stiffness: 260}});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT_AR,
      }}
    >
      <div
        dir="rtl"
        style={{
          textAlign: 'center',
          padding: '0 72px',
          transform: `scale(${interpolate(snap, [0, 1], [0.88, 1])})`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: 32,
            fontWeight: 900,
            color: '#FFFFFF',
            background: '#0F172A',
            padding: '10px 30px',
            borderRadius: 999,
            marginBottom: 28,
          }}
        >
          {CONTENT.scene12.kicker}
        </div>
        <div style={{fontSize: 82, fontWeight: 900, color: '#09090B', lineHeight: 1.2}}>
          {CONTENT.scene12.main}
        </div>
      </div>
    </AbsoluteFill>
  );
};
