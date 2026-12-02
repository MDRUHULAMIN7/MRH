# M/s Md. Rakib Hasan — Public Website

Responsive public corporate website and admin CMS built with Next.js App Router, TypeScript and Tailwind CSS v4.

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

Copy `.env.example` to `.env.local` for local development. Set `NEXT_PUBLIC_SITE_URL` to the production origin. Admin login also needs `MONGODB_URI`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET`. Admin media uploads require `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.

For Vercel, configure those values for the deployed environment and redeploy after changing them. The first admin account can be created by setting `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`, then running `npm run seed:admin` against the same MongoDB database. The Atlas network access list must allow connections from Vercel.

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

## Admin CMS

Admins can manage projects, products, gallery media, certificates, clients, notices and tenders, blog posts, and contact messages under `/admin`. Content is stored in MongoDB. Image and document uploads use Cloudinary; notices and tenders accept PDF, PNG, or JPEG files up to 10 MB. Contact form messages are stored with unread/read status. Quotation submissions remain review-only.
