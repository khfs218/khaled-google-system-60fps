import {continueRender, delayRender} from 'remotion';

import '@fontsource/amiri/700.css';
import '@fontsource/amiri/700-italic.css';
import '@fontsource/aref-ruqaa/700.css';
import '@fontsource/ibm-plex-sans-arabic/300.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/jetbrains-mono/800.css';
import '@fontsource/readex-pro/500.css';
import '@fontsource/readex-pro/600.css';
import '@fontsource/readex-pro/700.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';

let loaded = false;

/**
 * Authentic Swiss-Arabic & A24 Editorial Cinema Typography (Bundled locally via @fontsource)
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
    'Loading Local Editorial Studio Fonts (IBM Plex Sans Arabic, Readex Pro, Amiri, Aref Ruqaa, Instrument Serif, Space Grotesk, JetBrains Mono)'
  );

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
