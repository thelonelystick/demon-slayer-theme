# Vercel deployment

## Project settings

This repository is a Next.js 14 App Router application managed with npm. Vercel should detect the Next.js framework automatically. Use the repository root as the project root and keep the committed `package-lock.json`. No environment variables are required by the current app. Do not add a `vercel.json` unless a future routing/runtime requirement calls for one.

Recommended settings:

- Framework preset: Next.js (automatic)
- Install command: `npm ci` (automatic from npm lockfile)
- Build command: `npm run build` (automatic from `package.json`)
- Output directory: leave the Next.js default
- Node.js: 18.18 or newer; choose a currently supported LTS in Vercel project settings

Local development uses `.next-dev`; production and Vercel use the standard `.next` output directory. This avoids sharing generated CSS and route artifacts between the local dev server and a production build while keeping Vercel’s Next.js output detection on its default path. Use the provided build script unchanged.

## Deploy

1. Push this project to a Git provider and import that repository into Vercel, or use the Vercel dashboard to import it.
2. Confirm the project root is the folder containing `package.json` and `package-lock.json`.
3. Leave the framework, install, and output settings on automatic detection; set the build command to `npm run build` if it is not detected.
4. Add no environment variables for the current code. If you later add a mail/API service, define its secrets in Vercel Environment Variables and access them server-side only.
5. Deploy a Preview and inspect `/`, `/contact`, theme selection, images, and responsive behavior. Promote to Production only after reviewing the actual Vercel Preview.

## Deployment status

The Vercel CLI is not installed and `VERCEL_TOKEN` is absent. No Vercel project connection or deployment logs were available, and no Vercel deployment was created. Local production build and server checks are documented in `QA_REPORT.md`; they do not prove a hosted Vercel deployment. The sample portfolio/social URLs and image usage rights must also be reviewed before publishing.
