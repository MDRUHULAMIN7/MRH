# M/s Md. Rakib Hasan — Phase-One Frontend Demo

High-fidelity Next.js demo for a Bangladesh-based contractor, supplier and auctioneer. The first phase includes four routes: Home, About, Services and Contact.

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

## Demo content requiring confirmation

All company/contact values live in `data/site-config.ts`. Phone, landline, email, address, working hours and response-time copy came from or were inferred from the earlier demo and are marked with `TODO: confirm with client` comments. The Home quick-contact launcher currently uses the same demo mobile number for WhatsApp and must be confirmed with the client before launch. Unverified social links are intentionally omitted. Government license names, registration numbers, awards and client relationships are not claimed.

The leadership portrait shown by the reference appeared to be a generic worker image and was not used as Rakib Hasan. The website uses a neutral monogram treatment until a client-approved portrait is supplied.

## Demo visual assets

The AVIF files in `public/media/` are cohesive temporary presentation assets and must not be represented as completed MRH projects. The following images are used across content sections:

- `construction-demo.avif` — active concrete construction delivery
- `construction-site-hero-v2.avif` — wide construction hero visual with a dedicated portrait mobile version
- `infrastructure-demo.avif` — Bangladesh bridge and approach-road capability
- `procurement-demo.avif` — institutional supply and inspection workflow
- `procurement-warehouse-hero-v2.avif` — wide procurement hero visual with a separate mobile crop
- `auction-demo.avif` — organized industrial assets prepared for inspection and disposal

The mobile hero AVIF files are optimized portrait versions or crops for the automatic Home hero. They avoid sending desktop-resolution backgrounds to mobile devices. The construction, auction and procurement hero visuals and their mobile versions were created with OpenAI's built-in image generation tool; all temporary images require client approval or replacement with verified company photography before launch.

Replace them with verified MRH project photography before production publishing. Image prompts intentionally requested no logos, readable signage, project claims or watermarks.

## Submission boundary

The inquiry experience performs full client-side validation and returns a demo success state. `lib/contact-submission.ts` isolates the submission layer so a real endpoint can be connected later without rewriting the form.
