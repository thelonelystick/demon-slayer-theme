# DemonsLayer — Infinity Castle Portfolio

A responsive Next.js App Router portfolio with a dark Infinity Castle inspired atmosphere, twelve breathing style themes, supplied character illustrations, animated theme effects, an optional synthesized interaction tone, and text/voice navigation assistance.

## Requirements

- Node.js 18.18 or newer (Next.js 14 requirement)
- npm (the repository includes `package-lock.json`)

## Local development

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. Development writes to `.next-dev`; production uses Next.js’s standard `.next` directory. This keeps the local development preview separate from production artifacts while preserving Vercel’s default Next.js build output. Run production build and start sequentially:

```bash
npm run build
npm start
```

Do not run two production builds concurrently. For a one-off isolated preview, invoke Next.js directly with a custom directory, for example `NEXT_BUILD_DIR=.next-release ./node_modules/.bin/next build` followed by `NEXT_BUILD_DIR=.next-release ./node_modules/.bin/next start -p 3002`.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Personalize

Edit `src/config/portfolio.ts` to update portfolio details, links, projects, and experience. The project and social URLs are sample placeholders and should be replaced before publishing. Theme definitions are in `src/components/SiteProvider.tsx`; the character-to-theme image registry is in `src/config/characters.ts`; global styles and responsive rules are in `src/app/globals.css`. The 12 character illustrations are served from `public/characters/`.

The contact page validates its fields and opens a prepared `mailto:` draft; it does not send messages through a server. To deliver messages directly, connect it to a secured endpoint. Sound is off by default and uses short synthesized UI tones only; no background music or copyrighted recordings are bundled. Speech input uses the browser Speech Recognition API when available, with a text command fallback. Motion observes `prefers-reduced-motion`.

## Current feature boundaries

The castle atmosphere and character staging are CSS/Framer Motion artwork; this repository does not include a 3D character model, trapdoor or shoji navigation transition, biwa audio, or background music. The supplied character files have not been independently rights-cleared. Review image rights before public deployment. Transparent PNGs are layered as cutouts. Opaque supplied artworks are deliberately shown in a themed frame rather than treated as transparent cutouts.

See [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md), [DEBUG_REPORT.md](DEBUG_REPORT.md), and [QA_REPORT.md](QA_REPORT.md) for deployment guidance, fixes, and the verification record.
