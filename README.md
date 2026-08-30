# M/s Md. Rakib Hasan — Public Website

Responsive public corporate website built with Next.js App Router, TypeScript and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Production verification:

```bash
npm run lint
npm run typecheck
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` to the confirmed production origin before launch (see `.env.example`).

## Public routes

- `/`, `/about`, `/services`, `/services/[slug]`
- `/projects`, `/projects/[slug]`
- `/gallery`, `/news-events`, `/news-events/[slug]`
- `/csr-achievements`, `/certificates`
- `/blog`, `/blog/[slug]`
- `/contact`, `/quotation`

All public content is kept in typed modules under `data/`. Invalid content slugs use the shared not-found page.

## Assets and content status

The official logo is `public/media/logo.jpeg`. Current AVIF files are presentation assets and must not be described as completed MRH projects. Capability-preview project pages state this explicitly.

The current repository does not include a company profile PDF, certificate files, client logos, verified social URLs, approved news/events, or approved blog posts. Related actions and sliders remain hidden or show an honest empty state until verified data is supplied.

Contact details in `data/site-config.ts` came from the earlier project content but are still marked for client confirmation. The Google Map uses the configured Mohakhali address.

## Form integration

Contact and quotation forms provide client-side validation and clearly labelled review-only states. They do not transmit, store, or claim to submit data because no working submission endpoint is configured. Connect a secure endpoint before launch.

## Phase boundary

This implementation covers the public frontend only. Admin Dashboard, authentication, CMS/CRUD screens, new database and backend infrastructure are intentionally excluded.
