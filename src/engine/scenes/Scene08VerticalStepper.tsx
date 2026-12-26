import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {FONT_AR, FONT_MONO} from '../fonts';

export const Scene08VerticalStepper: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const punchFrame = Math.round(durationInFrames * 0.78);
  const inStarPunch = frame >= punchFrame;

  if (inStarPunch) {
    const localF = frame - punchFrame;
    const pop = spring({frame: localF, fps, config: {damping: 12, stiffness: 260}});
    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#040806',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT_AR,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 50%, rgba(34,197,94,0.28) 0%, #040806 65%)',
          }}
        />
        <div
          style={{
            fontSize: 82,
            color: '#4ADE80',
            textShadow: '0 0 38px rgba(74,222,128,0.95)',
            marginBottom: 24,
            transform: `scale(${pop}) rotate(${interpolate(localF, [0, 60], [0, 35])}deg)`,
          }}
        >
          ✦ ✦ ✦
        </div>
        <div
          dir="rtl"
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: '#F0FDF4',
            textAlign: 'center',
            padding: '0 64px',
            textShadow: '0 0 28px rgba(34,197,94,0.75)',
            transform: `scale(${interpolate(pop, [0, 1], [0.85, 1])})`,
          }}
        >
          {CONTENT.scene08.starPunch}
        </div>
      </AbsoluteFill>
    );
  }

  const cardDrift = interpolate(frame, [0, punchFrame], [24, -24]);
  const activeIdx = frame < punchFrame * 0.34 ? 0 : frame < punchFrame * 0.67 ? 1 : 2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFC',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: FONT_AR,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 35%, #FFFFFF 0%, #E2E8F0 100%)',
        }}
      />

      <div
        style={{
          perspective: 1300,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          dir="rtl"
          style={{
            width: 880,
            background: '#FFFFFF',
            borderRadius: 42,
            padding: '56px 50px',
            boxShadow: '0 36px 90px rgba(15, 23, 42, 0.14), 0 0 0 1.5px rgba(15, 23, 42, 0.06)',
            transform: `translateY(${cardDrift}px) rotateX(6deg) rotateY(-5deg)`,
          }}
        >
          <div
            dir="ltr"
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 800,
              color: '#0284C7',
              letterSpacing: 2,
              marginBottom: 42,
              textAlign: 'center',
            }}
          >
            {CONTENT.scene08.eyebrow}
          </div>

          {/* Vertical Stepper Timeline */}
          <div style={{position: 'relative', display: 'flex', flexDirection: 'column', gap: 36}}>
            {/* Vertical Connecting Line */}
            <div
              style={{
                position: 'absolute',
                right: 43,
                top: 48,
                bottom: 48,
                width: 4,
                background: 'linear-gradient(180deg, #007AFF 0%, #38BDF8 100%)',
                opacity: 0.25,
                borderRadius: 4,
              }}
            />

            {CONTENT.scene08.steps.map((st, idx) => {
              const p = spring({
                frame: Math.max(0, frame - idx * 45),
                fps,
                config: {damping: 14, stiffness: 180},
              });
              const isCurrent = idx === activeIdx;

              return (
                <div
                  key={st.title}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 28,
                    padding: '26px 28px',
                    borderRadius: 28,
                    background: isCurrent ? 'rgba(0, 122, 255, 0.08)' : '#F8FAFC',
                    border: isCurrent
                      ? '2px solid rgba(0, 122, 255, 0.42)'
                      : '1.5px solid rgba(148, 163, 184, 0.2)',
                    opacity: p,
                    transform: `translateX(${interpolate(p, [0, 1], [40, 0])}px) scale(${isCurrent ? 1.03 : 0.98})`,
                  }}
                >
                  {/* Glossy Apple Blue Squircle Icon */}
                  <div
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: 24,
                      background: 'linear-gradient(145deg, #38BDF8 0%, #007AFF 55%, #1D4ED8 100%)',
                      boxShadow: '0 14px 30px rgba(0, 122, 255, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      fontFamily: FONT_MONO,
                      fontSize: 32,
                      fontWeight: 800,
                      flexShrink: 0,
                      zIndex: 2,
                    }}
                  >
                    0{idx + 1}
                  </div>

                  <div style={{flex: 1}}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 6,
                      }}
                    >
                      <span style={{fontSize: 36, fontWeight: 900, color: '#0F172A'}}>
                        {st.title}
                      </span>
                      <span
                        dir="ltr"
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 28,
                          fontWeight: 800,
                          color: '#007AFF',
                          background: '#E0F2FE',
                          padding: '6px 16px',
                          borderRadius: 12,
                        }}
                      >
                        {st.value}
                      </span>
                    </div>
                    <div style={{fontSize: 25, fontWeight: 700, color: '#475569'}}>
                      {st.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
