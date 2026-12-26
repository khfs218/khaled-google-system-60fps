import React from 'react';
import {Composition} from 'remotion';
import {TOTAL_DURATION_SEC} from './config/timeline';
import {KhaledGoogleSystemComposition} from './engine/Composition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KhaledGoogleSystem-60fps"
        component={KhaledGoogleSystemComposition}
        durationInFrames={Math.round(TOTAL_DURATION_SEC * 60)}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="KhaledGoogleSystem-30fps"
        component={KhaledGoogleSystemComposition}
        durationInFrames={Math.round(TOTAL_DURATION_SEC * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
