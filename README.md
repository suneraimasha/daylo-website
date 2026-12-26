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
- On each load the site requests the latest stable GitHub release. Use a vX.Y.Z tag with Daylo-vX.Y.Z.apk and apk-sha256.txt. GitHub must return a SHA-256 asset digest. No website edit or redeployment is needed when publishing a new APK. If the API is unavailable, links lead to the latest release page.
- NEXT_PUBLIC_APK_URL overrides this behavior with a specific HTTPS URL or pauses downloads with disabled. Rebuild only when changing this override. The support address lives in app/support.ts.
- Replace illustrative UI designs with approved real screenshots if available.
- Review the published privacy policy and terms against the final shipped app, hosting settings, and developer contact before changing OAuth or distributing the APK.
- Change metadata robots to index/follow only after final approval.
- Verify APK version, file size and Android minimum before advertising release metadata.
- No OAuth or Android changes are part of this project.

## Browser checks
Install the Playwright browser with `npx playwright install chromium`, then run `npm test` after a production build. The tests cover mobile menu interaction, horizontal overflow, asset responses, official APK and release links (default configuration), and support mailto links and privacy/terms navigation on desktop and mobile.
