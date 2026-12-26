import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import {AUDIO_CONFIG} from '../config/audio';

export const AudioLayer: React.FC = () => {
  const {fps} = useVideoConfig();

  return (
    <>
      {AUDIO_CONFIG.voiceover.enabled && (
        <Sequence from={Math.round(AUDIO_CONFIG.voiceover.startSec * fps)}>
          <Audio
            src={staticFile(AUDIO_CONFIG.voiceover.src)}
            volume={AUDIO_CONFIG.voiceover.volume}
          />
        </Sequence>
      )}

      {AUDIO_CONFIG.musicBed.enabled && (
        <Sequence from={Math.round(AUDIO_CONFIG.musicBed.startSec * fps)}>
          <Audio
            src={staticFile(AUDIO_CONFIG.musicBed.src)}
            volume={
              AUDIO_CONFIG.voiceover.enabled
                ? AUDIO_CONFIG.musicBed.duckedVolume
                : AUDIO_CONFIG.musicBed.volume
            }
          />
        </Sequence>
      )}

      {AUDIO_CONFIG.sfxEnabled &&
        AUDIO_CONFIG.sfxCues.map((cue) => (
          <Sequence key={cue.name} from={Math.round(cue.startSec * fps)}>
            <Audio src={staticFile(cue.src)} volume={cue.volume} />
          </Sequence>
        ))}
    </>
  );
};
