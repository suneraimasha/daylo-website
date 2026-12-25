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

## Android downloads
- The default download is the signed v2.1.2 APK from GitHub Releases. For a future release, update the version, file size, URLs and tests together. NEXT_PUBLIC_APK_URL can override the default with an HTTPS URL or pause downloads with `disabled`. Rebuild after changing it. The published support address is maintained in `app/support.ts`.
- Replace illustrative UI designs with approved real screenshots if available.
- Review the published privacy policy and terms against the final shipped app, hosting settings, and developer contact before changing OAuth or distributing the APK.
- Change metadata robots to index/follow only after final approval.
- Verify APK version, file size and Android minimum before advertising release metadata.
- No OAuth or Android changes are part of this project.

## Browser checks
Install the Playwright browser with `npx playwright install chromium`, then run `npm test` after a production build. The tests cover mobile menu interaction, horizontal overflow, asset responses, official APK and release links (default configuration), and support mailto links and privacy/terms navigation on desktop and mobile.
