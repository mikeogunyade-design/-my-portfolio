# MTO portfolio

Local portfolio for Micheal Taiwo-Ogunyade. Use Node 24 (Node 22.13+ also supported).

## Start

Run `npm ci`, copy `.env.example` to `.env.local`, then `npm run dev`. Open http://localhost:3000. Run `npm run build` and `npm start` for production locally. Nothing is published automatically.

## Content and assets

Edit `src/data/personal.ts` and `src/data/projects.ts`. Case studies reflect design intent from the brief, not verified implementation. Supply the MEDARA PRD, ChapelFlow SRS and SCENDEY strategy to substantiate further claims. No private CV or portrait was supplied or copied.

Keep LinkedIn unset until a valid HTTPS linkedin.com/in/ profile is provided. Put an approved portrait under public and configure its root-relative path. Portraits use a 4:5 frame and fall back to the original SVG monogram. Only add a separately approved public PDF under public, then set publicCvPath. Never copy the original private CV there. SVG logo variants and the knot fallback are editable in public.

## Contact delivery

Configure Resend with a verified CONTACT_FROM_EMAIL and owner CONTACT_EMAIL. Add Upstash Redis REST credentials for a shared atomic five-per-hour limit. The endpoint fails closed when configuration or the limiter is unavailable. Deploy behind Vercel or a trusted proxy that overwrites forwarded IP headers. Never send real test mail without owner permission. No message content is logged. Email drafts are always available when direct delivery is unavailable.

## Deployment preparation

Set NEXT_PUBLIC_SITE_URL to the approved HTTPS origin before building so canonical links and sitemap are correct. Import this directory in Vercel only after publication is authorised, configure server environment secrets, and verify sender domain and proxy headers. Avoid sharing .env.local. next/font downloads fonts at build time and serves them locally afterwards.

## Checks

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run test:e2e`. The browser configuration uses installed Microsoft Edge. To use downloaded Chromium, remove `channel: msedge` from the config and run `npx playwright install chromium`. Browser tests use mocked delivery and save responsive screenshots under test-results. No real email is required. The interface previews contain fictional data and are not product screenshots.
