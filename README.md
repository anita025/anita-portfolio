# Developer portfolio

A responsive React + Vite portfolio for Anita Vaghani, with an orbital hero, project showcase, toolkit, career timeline, services, and contact details. Uses native CSS animations and browser APIs; no production animation library or backend is required.

## Run

On this computer, double-click `start.cmd` and open the local URL it prints. A local Node.js runtime and installed dependencies are available in this workspace.

Install Node.js 22 LTS or newer, then run:

```sh
npm install
npm run dev
```

Create the production site with `npm run build`. Deploy the `dist` directory to any static web host.

## Checks

Run `npm run lint`, `npm run typecheck`, `npm run build`, and `npm test`. Browser checks cover seven responsive widths, project filtering, dialog keyboard behavior, resume and image access, navigation anchors, metadata, and reduced motion. The Playwright configuration uses the installed Microsoft Edge browser on Windows; set `use.launchOptions.executablePath` for another environment.

## Content and assets

Edit `src/profile.js` for personal details, projects, experience, education, and skills. Email, resume, Huisinfo, and additional skills were recovered from the existing published portfolio. Job titles, dates, and education were checked against its resume. `public/resume.pdf` is that original PDF. Contact uses email and social links; there is no simulated submission form.

The showcase preserves Bhajan Sarita, Huisinfo, NetWorthApp and ContactScan, and includes self-developed LUMORA, NEXORA CRM, and the updated Oryenza site. Original project screenshots are retained; optimized WebP versions are used for larger legacy assets. New project images are real browser captures. LUMORA is a frontend store demo with no real payments; NEXORA uses fictional browser-local records and demo authentication. Huisinfo requires login. The original Oryenza Next.js version remains linked in its detail dialog; technology badges for the current site avoid attributing the previous implementation to it.

`npm run build` refreshes Person and project JSON-LD from the profile data. Canonical URLs, social metadata, robots.txt and sitemap.xml use the existing production domain. Update these together if moving domains. `public/images/social-preview.jpg` is the social sharing image. External fonts use display swapping and local fallbacks.
