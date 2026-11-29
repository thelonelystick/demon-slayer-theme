# QA report — 12 distinct verification passes

Date: 2026-11-22. Target project: local checkout. PASS means the check was executed and passed for the stated scope. Partial and not verified items are called out explicitly.

| Pass | Status | Evidence / exact checks |
|---|---|---|
| 01 Dependencies, package manager, lockfile | PASS | `npm ci` completed using `package-lock.json`. Installed versions: Next.js 14.2.35, Tailwind CSS 3.4.19, React 18.3.1. npm reported 7 audit advisories (1 moderate, 5 high, 1 critical); these were not automatically upgraded. |
| 02 TypeScript, static analysis, lint | PASS | `npm run typecheck` and `npm run lint` exited 0. Hook dependencies were corrected; final lint output had no warnings. |
| 03 Clean production build | PASS | `npm run build` succeeded from a fresh standard `.next` output directory. Routes `/` and `/contact` prerendered. A separate `NEXT_BUILD_DIR=.next-release ./node_modules/.bin/next build` also succeeded. |
| 04 Production server and route smoke | PASS | `NEXT_BUILD_DIR=.next-release ./node_modules/.bin/next start -p 3002` and `npm start -- -p 3003` both started successfully. `/` and `/contact` returned HTTP 200. |
| 05 Desktop visual inspection | PASS | Actual production browser screenshot at 805×825 showed the castle scene, hero copy and CTAs with the Flame portrait clearly visible. A second screenshot showed Flower artwork inside the new framed presentation. |
| 06 Tablet/mobile responsive inspection | PARTIAL | An actual approximately 390px-wide in-app screenshot showed collapsed navigation and the mobile layout. The hero character/caption area is crowded and partly clipped at this width. A distinct tablet viewport could not be set in the available browser surface. |
| 07 Themes and persistence | PASS | In production browser, switched all 12 styles. After each transition settled, the accessibility tree showed the expected character stage and its matching image. Flower remained selected after refresh in the prior verification pass. |
| 08 Character images and public assets | PASS (paths and rendered elements); NOT VERIFIED (per-image decode metrics) | All 12 configured image URLs returned HTTP 200 and image content types. After each theme transition settled, the browser accessibility tree exposed the matching character image element and alt text. Flame and Flower were visibly captured in actual browser screenshots. Per-image `naturalWidth`/decode metrics were not available in this browser control surface. |
| 09 Animation, navigation transitions, reduced motion | PARTIAL | Framer Motion character crossfades and theme CSS effects are present. Source includes `prefers-reduced-motion` handling and `useReducedMotion`. The image stage is 2.5D, not a rigged 3D character scene. Trapdoor, shoji, and rotating-room transitions remain absent. |
| 10 Audio, voice, permissions, compatibility | PARTIAL | Browser toggled synthesized UI sound on and back off. Text assistant command “Show projects” produced its navigation response. Voice uses Speech Recognition if available, with text fallback. Microphone permission/voice recognition was not exercised. Biwa effects and BGM are not implemented. |
| 11 Browser E2E, keyboard, links, forms | PARTIAL | Actual browser exposed semantic navigation, theme options, assistant, sections, image labels and `/contact`. Empty contact submission showed all four validation errors. A formal Playwright suite and full keyboard traversal were not run; mailto submission was not triggered. |
| 12 Final rebuild, preview, Vercel readiness | PASS (archive build/local preview); NOT VERIFIED (Vercel) | Created `demonslayer-infinity-castle-vercel-ready.zip`, tested ZIP integrity, extracted it to a fresh `/tmp` directory, ran `npm ci`, `npm run typecheck`, `npm run lint`, and `npm run build`; all passed. The extracted build prerendered `/` and `/contact`. Vercel CLI is not installed and `VERCEL_TOKEN` is absent; no hosted Preview or deployment logs are available. |

## Character mapping checked

Water — Giyu Tomioka; Flame — Kyojuro Rengoku; Thunder — Zenitsu Agatsuma; Wind — Sanemi Shinazugawa; Mist — Muichiro Tokito; Sun — Tanjiro Kamado; Insect — Shinobu Kocho; Beast — Inosuke Hashibira; Stone — Gyomei Himejima; Love — Mitsuri Kanroji; Serpent — Obanai Iguro; Flower — Kanae Kocho.

The initial release URL sweep found the Sun/Tanjiro path missing. The supplied image was copied to `public/characters/sun/tanjiro-character.png`, then a fresh build and the full sweep passed. Flower is served from `public/characters/flower/character.webp` (384×342), smaller than the supplied PNG portraits. The user-provided image rights have not been independently verified; some images include baked-in backgrounds.

## Exact production HTTP evidence

- `npm run build` — passed from fresh `.next`.
- Fresh archive extraction at `/tmp/demonslayer-infinity-castle-final-qa-20261122/demonslayer-infinity-castle`: `npm ci`, typecheck, lint, and production build — all passed.
- `NEXT_BUILD_DIR=.next-release ./node_modules/.bin/next build` — passed from fresh isolated output.
- `NEXT_BUILD_DIR=.next-release ./node_modules/.bin/next start -p 3002` and `npm start -- -p 3003` — both started successfully.
- Production CSS `/_next/static/css/7e5839aa3f2f2c25.css` — HTTP 200, `text/css; charset=UTF-8`, body contains `.hero{` styling.
- All 12 configured character image URLs — HTTP 200 (11 PNG, Flower WebP).
- Production `/` and `/contact` — HTTP 200.
