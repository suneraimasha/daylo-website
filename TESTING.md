# Verification — 2026-12-17
- Production Next.js static export: passed (/, /privacy/, /terms/).
- ESLint: passed after internal navigation links were corrected.
- TypeScript: passed.
- Playwright Chromium: 4/4 tests passed, desktop and Pixel 7 mobile profiles.
- Browser checks: no page errors, no horizontal overflow, all image assets load, mobile menu opens/closes, unavailable download state works, privacy/terms return home.
- Visual inspection: desktop 1440×900 and mobile 390×844 screenshots reviewed.
- Initial system Chromium wrapper was missing its executable; tests were rerun successfully with standalone Chromium.
- Future validation: real APK download, support email, reviewed legal copy, Vercel deployment, and real-device/browser checks beyond Chromium.
