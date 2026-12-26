# AGENT_RULES.md — STRICT PROTECTION POLICY FOR ANTIGRAVITY / HELIUM

Read this file BEFORE making any edits to this repository.

## 1. LOCKED ENGINE DIRECTORY (DO NOT MODIFY)
Everything inside `src/engine/` is **LOCKED**:
- `src/engine/Composition.tsx`
- `src/engine/fonts.ts`
- `src/engine/AudioLayer.tsx`
- `src/engine/components/*`
- `src/engine/scenes/Scene01*.tsx` through `Scene15*.tsx`

**NEVER** rewrite, simplify, restyle, remove 3D perspectives, remove optical blur masks, or replace CSS/photo compositing inside `src/engine/`.
If `npm run typecheck` reports a TypeScript error inside `src/engine/`, fix **ONLY** the exact offending line without changing any layout, animation, font, or visual effect.

## 2. EDITABLE CONFIG DIRECTORY (WORK HERE ONLY)
Antigravity may safely edit ONLY files inside:
- `src/config/audio.ts` (attach `voiceover.wav`, `music_bed.wav`, and SFX cues)
- `src/config/timeline.ts` (fine-tune scene start/end seconds to lock to voiceover timestamps)
- `src/config/content.ts` (text edits, handle, caption visibility toggle)
- `src/config/mediaSlots.ts` (toggle optional B-roll video slots `useFireVideo` / `useCloudVideo`)
- `src/config/captions.json` (fine-tune RTL karaoke subtitle timestamps)
- `public/audio/*` and `public/assets/*`

## 3. RENDERING GUIDELINES (60FPS SAFE)
1. Always run `npm run typecheck` first.
2. Run `npm run qa:stills` and verify all 16 PNGs in `out/qa/` before rendering full video.
3. For 60fps export run `npm run render:60`. If RAM is constrained in the cloud sandbox, run:
   `npx remotion render src/index.ts KhaledGoogleSystem-60fps out/khaled-google-system-60fps.mp4 --codec=h264 --crf=16 --pixel-format=yuv420p --concurrency=1`
