# Palette revision - 21 December 2026

Current palette: black and white surfaces with red accents throughout both themes, project previews, workflow routes, cartoon mascot and SVG identity. Refined borders and accent rules preserve the editorial layout. Cartoon interactions remain available with reduced-motion support. Earlier descriptions of blue and violet palettes below are historical.

---

# Design revision - 20 December 2026

The current version uses black, white, red and blue with sharp project panels and a custom interactive SVG workbench. Hospital, chapel and commerce controls draw different workflow routes. Project previews animate a queue marker, check-in scan and stock marker once on entry. Reduced-motion preferences disable these effects. The previous 3D hero is no longer loaded.

Revision checks: production build and TypeScript passed; lint passed; all 15 browser tests passed across nine widths, including both-theme accessibility scans and keyboard workflow selection. Desktop capture recorded no browser errors. Lighthouse scores below describe the earlier design and have not been remeasured for this revision.

---

# Delivery report

## Built locally

Custom editorial portfolio with original editable MTO SVG marks, dark and light themes, asymmetric hero, a desktop torus knot and mobile/reduced-motion SVG fallback, responsive navigation, seven skill groups, education, Nigeria time, and exactly three project case studies. Case studies include proposed journeys and accessible concept zoom. All unverified project work is labelled design intent.

Contact includes client/server validation, honeypot, atomic shared Redis rate limiting, Resend integration, retained messages on failure, and email-draft fallback. No real emails were sent. The site has not been published.

Profile placeholders remain exactly in src/data/personal.ts. Placeholder links and images are not rendered or requested. CV navigation is conditional on an existing public asset; missing CV visits show an unavailable state. Portrait errors use the monogram. No private CV, address, phone number or original photograph was supplied or included.

## Actual checks

- Production build: passed.
- TypeScript: passed.
- ESLint: passed with no warnings.
- Vitest: 12 tests passed, including profile guards, portrait error handling, contact validation, mocked provider success/failure and shared rate limiting.
- Playwright: 14 tests passed. Widths 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 were checked for overflow in both themes. Also checked menu Escape/focus return, theme persistence, case studies, zoom, 404, unavailable CV, contact validation, retained text and mocked success, no-JavaScript content and static sculpture fallback.
- Automated axe accessibility checks: no violations for WCAG A/AA tags in either homepage theme. Automated checks do not establish complete WCAG conformance.
- Desktop WebGL smoke check: canvas rendered; no browser page errors.
- Screenshots: test-results, including desktop-dark.png and mobile-dark.png.

## Measured Lighthouse mobile scores

Performance: 75. Accessibility: 100. Best practices: 100. SEO: 100.

Measured locally in headless Edge with mobile simulation. Report: lighthouse-mobile.json. Performance remains below the brief’s 90 target; the remaining bottleneck is JavaScript main-thread work. 3D now loads only on suitable desktop devices, while mobile uses SVG. No higher score is claimed. Measurements vary with device and hosting.

## Remaining owner inputs

- Resend key, verified sender and Upstash Redis credentials for direct email delivery.
- Approved public site origin for canonical URLs and production sharing metadata. Local builds currently use localhost for generated social image URLs.
- Optional valid LinkedIn URL, approved portrait and separately approved public CV.
- MEDARA PRD, ChapelFlow SRS and SCENDEY strategy to support more detailed, verified project claims.

README includes local setup, content edits, asset handling and Vercel preparation. Publication requires owner authorisation.
