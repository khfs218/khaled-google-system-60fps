import {continueRender, delayRender} from 'remotion';

let loaded = false;

/**
 * Authentic Swiss-Arabic & A24 Editorial Cinema Typography
 * Zero generic AI-template fonts (No Cairo, No Rubik, No Caveat).
 * - IBM Plex Sans Arabic: Razor-sharp Apple/Swiss Arabic UI & body
 * - Readex Pro: Heavy architectural Arabic display headlines
 * - Amiri: Classical editorial magazine Arabic serif contrast
 * - Aref Ruqaa: Authentic human Arabic ink calligraphy (Clapperboard & handwritten notes)
 * - Instrument Serif: Luxury A24 cinema serif for English punchlines & $0
 * - Space Grotesk + JetBrains Mono: Precision technical HUD & tabular telemetry
 */
export const loadStudioFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;

  const handle = delayRender(
    'Loading Editorial Studio Fonts (IBM Plex Sans Arabic, Readex Pro, Amiri, Aref Ruqaa, Instrument Serif, Space Grotesk, JetBrains Mono)'
  );

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href =
    'https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,700;1,700&family=Aref+Ruqaa:wght@700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@500;700;800&family=Readex+Pro:wght@500;600;700&family=Space+Grotesk:wght@500;700&display=swap';
  document.head.appendChild(link);

  const done = () => continueRender(handle);

  if (document.fonts && document.fonts.ready) {
    Promise.race([
      document.fonts.ready,
      new Promise((res) => setTimeout(res, 4000)),
    ]).then(done);
  } else {
    setTimeout(done, 900);
  }
};

export const FONT_AR = "'IBM Plex Sans Arabic', -apple-system, BlinkMacSystemFont, sans-serif";
export const FONT_DISPLAY = "'Readex Pro', 'IBM Plex Sans Arabic', sans-serif";
export const FONT_SERIF_AR = "'Amiri', Georgia, serif";
export const FONT_SERIF_EN = "'Instrument Serif', Georgia, serif";
export const FONT_LATIN = "'Space Grotesk', -apple-system, sans-serif";
export const FONT_MONO = "'JetBrains Mono', ui-monospace, monospace";
export const FONT_HAND = "'Aref Ruqaa', 'Amiri', cursive";
