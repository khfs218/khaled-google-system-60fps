import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {FONT_AR, FONT_MONO} from '../fonts';

export const Scene02Spotify: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 16, stiffness: 140}});
  const panY = interpolate(frame, [0, durationInFrames], [45, -35]);
  const tiltY = interpolate(frame, [0, durationInFrames], [-20, -12]);
  const scale = interpolate(enter, [0, 1], [1.26, 1.12]);

  return (
    <AbsoluteFill style={{backgroundColor: '#090D0B', overflow: 'hidden'}}>
      {/* Signature Spotify Emerald Ambient Glow Top-Left */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 20% 24%, rgba(29, 185, 84, 0.34) 0%, rgba(9,13,11,0.96) 58%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: 1150,
        }}
      >
        <div
          dir="rtl"
          style={{
            width: 960,
            padding: '54px 48px',
            borderRadius: 36,
            background: 'linear-gradient(155deg, rgba(22,26,24,0.95) 0%, rgba(12,14,13,0.98) 100%)',
            border: '1.5px solid rgba(255,255,255,0.08)',
            boxShadow: '0 50px 120px rgba(0,0,0,0.85), 0 0 80px rgba(29,185,84,0.14)',
            transform: `scale(${scale}) translateY(${panY}px) rotateX(22deg) rotateY(${tiltY}deg) rotateZ(6deg)`,
            fontFamily: FONT_AR,
          }}
        >
          {/* Playlist Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 38,
              paddingBottom: 22,
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  background: '#1DB954',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 28px rgba(29,185,84,0.55)',
                }}
              >
                <div
                  style={{
                    width: 0,
                    height: 0,
                    marginLeft: 4,
                    borderTop: '11px solid transparent',
                    borderBottom: '11px solid transparent',
                    borderLeft: '18px solid #050806',
                  }}
                />
              </div>
              <div>
                <div style={{fontSize: 30, fontWeight: 900, color: '#F8FAFC'}}>
                  {CONTENT.scene02.header}
                </div>
                <div style={{fontSize: 20, color: '#94A3B8', fontWeight: 600}}>
                  {CONTENT.brandName} · Workflow Playlist
                </div>
              </div>
            </div>
            <div
              dir="ltr"
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: '#1DB954',
                fontWeight: 700,
              }}
            >
              01:30 · $0.00
            </div>
          </div>

          {/* Tracks with Optical Tilt-Shift Blur on Non-Active Rows */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
            {CONTENT.scene02.tracks.map((track, idx) => {
              const isActive = track.active;
              const bar1 = 10 + Math.abs(Math.sin(frame * 0.22 + 0.3)) * 22;
              const bar2 = 10 + Math.abs(Math.sin(frame * 0.28 + 1.5)) * 28;
              const bar3 = 10 + Math.abs(Math.sin(frame * 0.19 + 2.7)) * 24;
              const bar4 = 10 + Math.abs(Math.sin(frame * 0.25 + 4.1)) * 20;

              return (
                <div
                  key={track.num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: isActive ? '26px 28px' : '20px 24px',
                    borderRadius: 22,
                    background: isActive
                      ? 'linear-gradient(90deg, rgba(29,185,84,0.22) 0%, rgba(29,185,84,0.08) 100%)'
                      : 'rgba(255,255,255,0.025)',
                    border: isActive
                      ? '1.5px solid rgba(29,185,84,0.65)'
                      : '1px solid rgba(255,255,255,0.04)',
                    filter: isActive ? 'none' : idx === 0 ? 'blur(2.5px)' : 'blur(4.2px)',
                    opacity: isActive ? 1 : 0.48,
                    transform: isActive ? 'scale(1.03)' : 'scale(0.98)',
                  }}
                >
                  <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                    <div
                      dir="ltr"
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 26,
                        fontWeight: 800,
                        color: isActive ? '#1DB954' : '#64748B',
                        width: 30,
                        textAlign: 'center',
                      }}
                    >
                      {track.num}
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: isActive ? 38 : 30,
                          fontWeight: 900,
                          color: isActive ? '#4ADE80' : '#E2E8F0',
                          textDecoration: track.crossed ? 'line-through' : 'none',
                          textDecorationColor: '#EF4444',
                          textDecorationThickness: 3,
                        }}
                      >
                        {track.title}
                      </div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 600,
                          color: isActive ? '#D1FAE5' : '#94A3B8',
                          marginTop: 4,
                        }}
                      >
                        {track.sub}
                      </div>
                    </div>
                  </div>

                  {/* Animated Spotify Equalizer on Active Row */}
                  {isActive ? (
                    <div style={{display: 'flex', alignItems: 'flex-end', gap: 5, height: 34}}>
                      {[bar1, bar2, bar3, bar4].map((h, i) => (
                        <div
                          key={i}
                          style={{
                            width: 6,
                            height: h,
                            borderRadius: 4,
                            background: '#1DB954',
                            boxShadow: '0 0 12px rgba(29,185,84,0.8)',
                          }}
                        />
                      ))}
                    </div>
                  ) : (
                    <div dir="ltr" style={{fontFamily: FONT_MONO, fontSize: 20, color: '#64748B'}}>
                      {track.crossed ? '$60' : '•••'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
