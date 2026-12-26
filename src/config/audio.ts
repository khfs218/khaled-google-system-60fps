export interface SfxCue {
  name: string;
  src: string;
  startSec: number;
  volume: number;
}

export const AUDIO_CONFIG = {
  voiceover: {
    enabled: false,
    src: 'audio/voiceover.wav',
    startSec: 0.0,
    volume: 1.0,
  },
  musicBed: {
    enabled: false,
    src: 'audio/music_bed.wav',
    startSec: 0.0,
    volume: 0.24,
    duckedVolume: 0.11,
  },
  sfxEnabled: false,
  sfxCues: [
    {name: 'poster_slam', src: 'audio/sfx/sub_hit.wav', startSec: 0.15, volume: 0.65},
    {name: 'spotify_whoosh', src: 'audio/sfx/whoosh_clean.wav', startSec: 5.45, volume: 0.55},
    {name: 'insta_pop', src: 'audio/sfx/bubble_pop.wav', startSec: 14.2, volume: 0.6},
    {name: 'ios_notif', src: 'audio/sfx/ios_ping.wav', startSec: 18.4, volume: 0.65},
    {name: 'imessage_pop', src: 'audio/sfx/bubble_pop.wav', startSec: 21.0, volume: 0.65},
    {name: 'notes_type', src: 'audio/sfx/type_cluster.wav', startSec: 24.0, volume: 0.45},
    {name: 'wall_whoosh', src: 'audio/sfx/whoosh_heavy.wav', startSec: 30.45, volume: 0.55},
    {name: 'audio_lock', src: 'audio/sfx/digital_tick.wav', startSec: 36.2, volume: 0.6},
    {name: 'stepper_tick', src: 'audio/sfx/digital_tick.wav', startSec: 43.2, volume: 0.55},
    {name: 'antigravity_slam', src: 'audio/sfx/sub_hit.wav', startSec: 49.55, volume: 0.72},
    {name: 'stack_riser', src: 'audio/sfx/riser_punch.wav', startSec: 60.8, volume: 0.65},
    {name: 'yellow_hit', src: 'audio/sfx/sub_hit.wav', startSec: 63.0, volume: 0.75},
    {name: 'fire_swell', src: 'audio/sfx/fire_swell.wav', startSec: 67.5, volume: 0.55},
    {name: 'system_hit', src: 'audio/sfx/sub_hit.wav', startSec: 75.6, volume: 0.7},
    {name: 'clapper_snap', src: 'audio/sfx/clapper_snap.wav', startSec: 82.6, volume: 0.75},
  ] as SfxCue[],
};
