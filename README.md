# Kettlebell Circuit Timer PWA

Premium mobile-first workout timer for a 5-exercise kettlebell circuit. Built with **Next.js 14 + Tailwind CSS**, deployed as a PWA.

## Features
- ⏱ Background-safe timer via **Web Worker** + `Date.now()` drift correction
- 📱 **Page Visibility API** resync when screen unlocks
- 🔊 **Web Audio API** beep cues (work start, rest start, warning, complete)
- 💜 Deep dark purple / neon purple / amber design
- 📲 Installable PWA (manifest + service worker)

## Exercises
| # | Exercise | Image |
|---|----------|-------|
| 1 | Kettlebell Swings | `/public/images/ex1.jpg` |
| 2 | Kettlebell Clean & Press | `/public/images/ex2.jpg` |
| 3 | Push-up with KB Drag | `/public/images/ex3.jpg` |
| 4 | Around the World | `/public/images/ex4.jpg` |
| 5 | Goblet Squats | `/public/images/ex5.jpg` |

> Drop your photos into `/public/images/` as `ex1.jpg` – `ex5.jpg`.

## Local Dev
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push to GitHub
2. Import repo at [vercel.com](https://vercel.com)
3. Framework: **Next.js** (auto-detected)
4. Click Deploy ✅
