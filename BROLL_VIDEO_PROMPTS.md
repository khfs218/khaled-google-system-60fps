# برومبتات فيديوهات الـ B-Roll الاختيارية (Veo 3.1 / Google Flow)

المشروع يعمل **فوراً بنسبة 100%** باستخدام الصور الفوتوغرافية السبع (مع تحريك سينمائي ووميض لهب وشرارات صاعدة برمجياً).
وإذا أردت ترقية مشهد النار (`Scene13`) أو مشهد المنظومة السحابية (`Scene14`) بمقاطع فيديو حية مولّدة بـ **Veo 3.1 / Google Flow**، استخدم هذين البرومبتين وضعهما داخل `public/assets/` ثم فعّلهما في `src/config/mediaSlots.ts`:

## 1. فيديو النار لمشهد X (`public/assets/fire_broll.mp4`)
- **النسبة:** `4:3` أو `16:9` | **المدة:** 8 ثوانٍ | **بدون صوت**
- **التفعيل:** ضع `useFireVideo: true` في `src/config/mediaSlots.ts`
- **البرومبت (Veo 3.1 / Google Flow):**
```text
Photorealistic slow-motion roaring golden orange cinema fire flames filling the entire frame, dense glowing sparks and floating embers rising smoothly into dark obsidian air, rich warm volumetric flicker, high contrast 35mm cinema lens, steady locked camera, seamless loop feel, no text, no people, no watermark.
```

## 2. فيديو الجسيمات السحابية لمشهد الختام الذهبي (`public/assets/cloud_particles.mp4`)
- **النسبة:** `9:16` | **المدة:** 8 ثوانٍ | **بدون صوت**
- **التفعيل:** ضع `useCloudVideo: true` في `src/config/mediaSlots.ts`
- **البرومبت (Veo 3.1 / Google Flow):**
```text
Vertical 9:16 ultra-clean dark obsidian space with subtle slow-drifting volumetric cyan and deep sapphire light mist and microscopic glowing gold-white dust motes floating gracefully upward, cinematic shallow depth of field, minimal luxury tech commercial background, 60fps smooth motion, no text, no logos.
```
