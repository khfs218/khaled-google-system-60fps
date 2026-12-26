export interface MediaSlotsConfig {
  // 10 Legendary 35mm / IMAX / Apple-Keynote Visuals
  posterAiTrap: string;
  hotPcTurbine: string;
  geminiMonolith: string;
  studioAudioDesk: string;
  antigravityPhone: string;
  geminiQaLens: string;
  legendaryPhoenix: string;
  sunlitDesk: string;
  clapperboardStudio: string;
  obsidianStageFinale: string;

  // Transparent Foreground & Original 3D PNG Logos (Pre-bundled in public/assets/)
  hazardTape: string;
  usePngLogos: boolean; // false = ultra-sharp Official Vector SVGs, true = 3D Transparent PNGs
  logoGeminiPng: string;
  logoAiStudioPng: string;
  logoAntigravityPng: string;
  logoKhaledTechPng: string;

  // Optional Veo 3.1 / Google Flow animated B-roll upgrades
  useFireVideo: boolean;
  fireVideoPath: string;
  useCloudVideo: boolean;
  cloudVideoPath: string;
}

export const MEDIA_SLOTS: MediaSlotsConfig = {
  posterAiTrap: 'assets/poster_ai_trap.jpg',
  hotPcTurbine: 'assets/hot_pc_turbine.jpg',
  geminiMonolith: 'assets/gemini_monolith.jpg',
  studioAudioDesk: 'assets/studio_audio_desk.jpg',
  antigravityPhone: 'assets/antigravity_phone.jpg',
  geminiQaLens: 'assets/gemini_qa_lens.jpg',
  legendaryPhoenix: 'assets/legendary_phoenix.jpg',
  sunlitDesk: 'assets/sunlit_desk.jpg',
  clapperboardStudio: 'assets/clapperboard_studio.jpg',
  obsidianStageFinale: 'assets/obsidian_stage_finale.jpg',

  hazardTape: 'assets/hazard_tape.png',
  usePngLogos: false,
  logoGeminiPng: 'assets/logo_gemini.png',
  logoAiStudioPng: 'assets/logo_ai_studio.png',
  logoAntigravityPng: 'assets/logo_antigravity.png',
  logoKhaledTechPng: 'assets/logo_khaled_tech.png',

  useFireVideo: false,
  fireVideoPath: 'assets/fire_broll.mp4',
  useCloudVideo: false,
  cloudVideoPath: 'assets/cloud_particles.mp4',
};
