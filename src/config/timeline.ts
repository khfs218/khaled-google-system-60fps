export interface SceneSlot {
  id: string;
  label: string;
  startSec: number;
  endSec: number;
}

export const TOTAL_DURATION_SEC = 90.0;

export const TIMELINE: SceneSlot[] = [
  {id: 'scene01', label: '01 Poster + Side Hazard Tape', startSec: 0.0, endSec: 5.5},
  {id: 'scene02', label: '02 Macro 3D Spotify Stack', startSec: 5.5, endSec: 11.5},
  {id: 'scene03', label: '03 White Instagram Zoom-Out', startSec: 11.5, endSec: 17.5},
  {id: 'scene04', label: '04 Sunlit iPhone + Floating iMessage', startSec: 17.5, endSec: 23.5},
  {id: 'scene05', label: '05 Apple Notes 3-Part Formula', startSec: 23.5, endSec: 30.5},
  {id: 'scene06', label: '06 White Kinetic Wall (Emerald Focus)', startSec: 30.5, endSec: 36.0},
  {id: 'scene07', label: '07 Studio Audio Desk (-14 LUFS)', startSec: 36.0, endSec: 43.0},
  {id: 'scene08', label: '08 Apple Vertical Stepper + Star Punch', startSec: 43.0, endSec: 49.5},
  {id: 'scene09', label: '09 Cold Phone Antigravity Slam', startSec: 49.5, endSec: 56.0},
  {id: 'scene10', label: '10 3D Broadcast Stack + Cloud 100%', startSec: 56.0, endSec: 63.0},
  {id: 'scene11', label: '11 Yellow Impact Flash', startSec: 63.0, endSec: 65.2},
  {id: 'scene12', label: '12 White Tension Snap', startSec: 65.2, endSec: 67.4},
  {id: 'scene13', label: '13 Dark X Compose + Fire + QA', startSec: 67.4, endSec: 75.5},
  {id: 'scene14', label: '14 Golden Google System ($0)', startSec: 75.5, endSec: 82.5},
  {id: 'scene15', label: '15 Clapperboard + 4K 60 HUD + CTA', startSec: 82.5, endSec: 90.0},
];

export const getSceneFrameRange = (id: string, fps: number) => {
  const slot = TIMELINE.find((s) => s.id === id);
  if (!slot) {
    return {from: 0, durationInFrames: Math.round(3 * fps)};
  }
  const from = Math.round(slot.startSec * fps);
  const to = Math.round(slot.endSec * fps);
  return {from, durationInFrames: Math.max(1, to - from)};
};
