# Daylo official website
A separate static Next.js App Router project using React, TypeScript, Tailwind CSS 4, Framer Motion and Lucide React. No backend or database. Does not modify the Android app or Google OAuth.

## Run
```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```
Static export: `out/`. Vercel: import this repository, select Next.js, use default build settings, and set environment variables from `.env.example`. Set Node 22+.

## Before publishing
- Confirm the official public APK HTTPS URL and support email; configure the environment variables and rebuild.
- Replace illustrative UI designs with approved real screenshots if available.
- Verify the privacy/terms drafts against the shipped app, hosting settings, and developer contact; obtain owner approval.
- Change metadata robots to index/follow only after final approval.
- Verify APK version, file size and Android minimum before advertising release metadata.
- No OAuth or Android changes are part of this project.

## Browser checks
Install the Playwright browser with `npx playwright install chromium`, then run `npm test` after a production build. The tests cover mobile menu interaction, horizontal overflow, asset responses, unavailable-download behavior, and privacy/terms navigation on desktop and mobile.
