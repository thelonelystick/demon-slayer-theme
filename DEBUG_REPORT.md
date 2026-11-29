# Debug report

## Findings and repairs

1. **Local development/production asset collision:** the earlier workflow let development and production use the default `.next` directory. Next.js writes compiled CSS, manifests, and route metadata there, so a dev server can reference files that a concurrent production build has replaced. `next.config.mjs` now honors `NEXT_BUILD_DIR`; `npm run dev` uses `.next-dev`, while `npm run build` and `npm start` use Next.js’s default `.next` directory, preserving Vercel’s expected output. The production verification build used the separate `.next-release` directory while the dev server remained active.
2. **Styles pipeline:** inspected Next.js 14.2.35, Tailwind CSS 3.4.19, the App Router layout/global CSS import, Tailwind v3 directives, PostCSS config, and content scan paths. Production browser rendering showed the dark styled layout; the CSS asset URL returned by the server is checked in the QA report.
3. **Character stage initial state:** the stage now attempts its configured image unless that image itself errors, instead of defaulting into an unavailable state. The hero character is visibly rendered in the production browser. Replaced wait-mode transitions that left the stage empty with overlapping Framer Motion crossfades. Removed the blanket edge mask that faded every artwork. PNG alpha metadata now chooses clean cutout rendering for transparent portraits and a framed presentation for opaque images. The stage honors reduced-motion preference.
4. **Character asset paths:** the registry uses `/characters/flower/character.webp`; a request for a nonexistent Flower PNG was a mistaken probe. The configured WebP exists. The first production sweep also found Sun pointed at `/characters/sun/tanjiro-character.png` before that file had been copied into the correct public folder. Copied the supplied Tanjiro illustration into that path; the subsequent fresh production build and full sweep returned HTTP 200 for all 12 configured assets.
5. **Lint cleanup:** stabilized `playTone` with `useCallback`, included it in dependencies, and used Next.js `Image` for the local portrait (unoptimized to preserve the provided authored raster and avoid optimizer overhead).
6. **Hero disclosure:** replaced stale “temporary artwork not supplied” copy with “Supplied character illustration.” The art is not represented as official/licensed studio artwork.

## Remaining production/debug limits

- No Vercel logs, project connection, or credentials were available; the exact hosted deployment failure cannot be reproduced here and no deployment URL is claimed.
- The project does not implement the trapdoor/shoji navigation transitions, biwa sound effects, background music, or a 3D character model named in earlier creative requirements. Its current sound control synthesizes short UI tones; voice input is browser-dependent and text remains available.
- Supplied image ownership/license status was not independently verified. Opaque supplied portraits use the framed presentation. Flower is 384×342 and would benefit from a higher-resolution replacement. Image rights have not been independently verified.
- Portfolio details/social links remain sample content in `src/config/portfolio.ts`. Replace them before a public launch.
