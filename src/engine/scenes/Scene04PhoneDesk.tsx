import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CONTENT} from '../../config/content';
import {MEDIA_SLOTS} from '../../config/mediaSlots';
import {FONT_AR, FONT_MONO} from '../fonts';

export const Scene04PhoneDesk: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const deskZoom = interpolate(frame, [0, durationInFrames], [1.02, 1.1]);
  const notifSpring = spring({frame: Math.max(0, frame - 22), fps, config: {damping: 14, stiffness: 180}});
  const paperSpring = spring({frame: Math.max(0, frame - 68), fps, config: {damping: 12, stiffness: 200}});
  const shiftPhase = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.48)),
    fps,
    config: {damping: 16, stiffness: 110},
  });
  const blueBubbleSpring = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.58)),
    fps,
    config: {damping: 13, stiffness: 190},
  });

  const phoneTranslateY = interpolate(shiftPhase, [0, 1], [0, -145]);
  const phoneScale = interpolate(shiftPhase, [0, 1], [1.0, 0.86]);

  return (
    <AbsoluteFill style={{backgroundColor: '#2B1D12', overflow: 'hidden'}}>
      {/* Sunlit Oak Desk Photo */}
      <Img
        src={staticFile(MEDIA_SLOTS.sunlitDesk)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${deskZoom})`,
        }}
      />

      {/* Warm Sunlight Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(18,10,4,0.18) 0%, rgba(18,10,4,0.06) 45%, rgba(18,10,4,0.42) 100%)',
        }}
      />

      {/* Realistic iPhone Resting on Desk */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: 1300,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 560,
            height: 1140,
            borderRadius: 72,
            background: '#0A0B0E',
            padding: 16,
            boxShadow:
              '34px 48px 85px rgba(20, 11, 3, 0.72), 0 0 0 3px #3F3F46, inset 0 0 0 2px #18181B',
            transform: `translateY(${phoneTranslateY}px) scale(${phoneScale}) rotateX(10deg) rotateY(-8deg) rotateZ(-4deg)`,
          }}
        >
          {/* Phone Inner Screen */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: 58,
              overflow: 'hidden',
              background:
                'radial-gradient(circle at 50% 22%, #1E293B 0%, #090D16 62%, #05070B 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '44px 28px',
              fontFamily: FONT_AR,
            }}
          >
            {/* Dynamic Island */}
            <div
              style={{
                width: 146,
                height: 36,
                borderRadius: 999,
                background: '#000000',
                marginBottom: 42,
              }}
            />

            {/* Date */}
            <div style={{fontSize: 24, fontWeight: 700, color: 'rgba(241,245,249,0.82)', marginBottom: 8}}>
              {CONTENT.scene04.lockDate}
            </div>

            {/* Tall Compressed Vertical Lockscreen Clock (Reference Match) */}
            <div
              dir="ltr"
              style={{
                fontFamily: FONT_MONO,
                fontSize: 122,
                fontWeight: 500,
                color: '#F8FAFC',
                letterSpacing: -6,
                lineHeight: 0.95,
                transform: 'scaleY(1.32)',
                marginTop: 18,
                marginBottom: 72,
                textShadow: '0 8px 30px rgba(0,0,0,0.45)',
              }}
            >
              {CONTENT.scene04.lockTime}
            </div>

            {/* Handwritten White Paper Speech Bubble peeking behind iOS Notification */}
            <div
              dir="rtl"
              style={{
                alignSelf: 'flex-start',
                background: '#FFFDF7',
                color: '#B91C1C',
                fontSize: 34,
                fontWeight: 900,
                padding: '12px 26px',
                borderRadius: '24px 24px 24px 4px',
                boxShadow: '0 14px 32px rgba(0,0,0,0.45)',
                border: '2px solid #E5E0D5',
                marginBottom: -14,
                marginRight: 16,
                zIndex: 2,
                opacity: paperSpring,
                transform: `rotate(-4deg) scale(${interpolate(paperSpring, [0, 1], [0.6, 1])})`,
              }}
            >
              {CONTENT.scene04.paperBubble}
            </div>

            {/* Frosted iOS Notification Banner */}
            <div
              dir="rtl"
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.16)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.24)',
                borderRadius: 28,
                padding: '22px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                opacity: notifSpring,
                transform: `translateY(${interpolate(notifSpring, [0, 1], [32, 0])}px)`,
                zIndex: 3,
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 14,
                  background: 'linear-gradient(135deg, #38BDF8, #6366F1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT_MONO,
                  fontWeight: 800,
                  fontSize: 20,
                  color: '#FFF',
                  flexShrink: 0,
                }}
              >
                KT
              </div>
              <div style={{flex: 1}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <span style={{fontSize: 22, fontWeight: 800, color: '#FFFFFF'}}>
                    {CONTENT.scene04.notifTitle}
                  </span>
                  <span style={{fontSize: 16, color: 'rgba(255,255,255,0.7)'}}>الآن</span>
                </div>
                <div style={{fontSize: 22, fontWeight: 700, color: '#E2E8F0', marginTop: 4}}>
                  {CONTENT.scene04.notifBody}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating iMessage Bubbles OUTSIDE Phone Screen Over the Wooden Desk (Reference Upgrade!) */}
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: 310,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          fontFamily: FONT_AR,
          opacity: shiftPhase,
          transform: `translateY(${interpolate(shiftPhase, [0, 1], [80, 0])}px)`,
        }}
      >
        {/* Incoming Gray Bubble (The Mistake) */}
        <div
          style={{
            alignSelf: 'flex-start',
            background: 'rgba(241, 245, 249, 0.96)',
            color: '#334155',
            fontSize: 36,
            fontWeight: 800,
            padding: '20px 32px',
            borderRadius: '30px 30px 30px 8px',
            boxShadow: '0 22px 50px rgba(0,0,0,0.42)',
            textDecoration: 'line-through',
            textDecorationColor: '#EF4444',
            textDecorationThickness: 3,
          }}
        >
          {CONTENT.scene04.grayMsg}
        </div>

        {/* Outgoing Hero Apple Blue iMessage Bubble */}
        <div
          style={{
            alignSelf: 'flex-end',
            background: 'linear-gradient(180deg, #1E90FF 0%, #007AFF 100%)',
            color: '#FFFFFF',
            fontSize: 44,
            fontWeight: 900,
            padding: '24px 38px',
            borderRadius: '34px 34px 8px 34px',
            boxShadow: '0 26px 65px rgba(0, 122, 255, 0.55), 0 12px 30px rgba(0,0,0,0.4)',
            opacity: blueBubbleSpring,
            transform: `scale(${interpolate(blueBubbleSpring, [0, 1], [0.82, 1])})`,
          }}
        >
          {CONTENT.scene04.blueMsg}
        </div>
      </div>
    </AbsoluteFill>
  );
};
