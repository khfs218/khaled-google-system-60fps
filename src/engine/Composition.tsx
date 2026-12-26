import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {getSceneFrameRange} from '../config/timeline';
import {AudioLayer} from './AudioLayer';
import {CaptionBar} from './components/CaptionBar';
import {FilmGrain} from './components/FilmGrain';
import {loadStudioFonts} from './fonts';
import {Scene01Poster} from './scenes/Scene01Poster';
import {Scene02Spotify} from './scenes/Scene02Spotify';
import {Scene03Instagram} from './scenes/Scene03Instagram';
import {Scene04PhoneDesk} from './scenes/Scene04PhoneDesk';
import {Scene05AppleNotes} from './scenes/Scene05AppleNotes';
import {Scene06KineticWall} from './scenes/Scene06KineticWall';
import {Scene07StudioAudio} from './scenes/Scene07StudioAudio';
import {Scene08VerticalStepper} from './scenes/Scene08VerticalStepper';
import {Scene09ColdPhone} from './scenes/Scene09ColdPhone';
import {Scene10CloudStack} from './scenes/Scene10CloudStack';
import {Scene11YellowFlash} from './scenes/Scene11YellowFlash';
import {Scene12WhiteSnap} from './scenes/Scene12WhiteSnap';
import {Scene13XFireQA} from './scenes/Scene13XFireQA';
import {Scene14GoldenSystem} from './scenes/Scene14GoldenSystem';
import {Scene15Clapperboard} from './scenes/Scene15Clapperboard';

const SCENE_COMPONENTS: Array<{id: string; Comp: React.FC}> = [
  {id: 'scene01', Comp: Scene01Poster},
  {id: 'scene02', Comp: Scene02Spotify},
  {id: 'scene03', Comp: Scene03Instagram},
  {id: 'scene04', Comp: Scene04PhoneDesk},
  {id: 'scene05', Comp: Scene05AppleNotes},
  {id: 'scene06', Comp: Scene06KineticWall},
  {id: 'scene07', Comp: Scene07StudioAudio},
  {id: 'scene08', Comp: Scene08VerticalStepper},
  {id: 'scene09', Comp: Scene09ColdPhone},
  {id: 'scene10', Comp: Scene10CloudStack},
  {id: 'scene11', Comp: Scene11YellowFlash},
  {id: 'scene12', Comp: Scene12WhiteSnap},
  {id: 'scene13', Comp: Scene13XFireQA},
  {id: 'scene14', Comp: Scene14GoldenSystem},
  {id: 'scene15', Comp: Scene15Clapperboard},
];

export const KhaledGoogleSystemComposition: React.FC = () => {
  loadStudioFonts();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: '#000000'}}>
      {SCENE_COMPONENTS.map(({id, Comp}) => {
        const {from, durationInFrames} = getSceneFrameRange(id, fps);
        return (
          <Sequence key={id} from={from} durationInFrames={durationInFrames}>
            <Comp />
          </Sequence>
        );
      })}

      <CaptionBar />
      <FilmGrain opacity={0.05} />
      <AudioLayer />
    </AbsoluteFill>
  );
};
