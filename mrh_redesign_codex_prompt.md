# Codex Prompt — M/s Md. Rakib Hasan Website Redesign

## Role

Act as a Senior Frontend Engineer and UI/UX-focused Creative Developer with 10+ years of experience building premium, fast, conversion-focused corporate websites. You have deep expertise in Next.js App Router, TypeScript, Tailwind CSS v4, Three.js, GSAP, responsive design, accessibility, technical SEO, and frontend performance.

Do not only produce a plan or mockup. Inspect the existing repository, make the design and architecture decisions, implement the complete first-phase demo, run it, test it, and refine it until it looks production-grade on desktop, tablet, and mobile.

## Project Context

Reference website:
https://radiant-melomakarona-28bf93.netlify.app/

This reference is an earlier developer's demo for the company. Study it only to understand the available company identity, services, imagery, and content. Do not copy its layout, carousel, visual style, wording mistakes, or inconsistent content. Our redesign must feel substantially more premium, credible, memorable, and technically polished so it clearly wins the client presentation.

The company's core identity is:

- Name: M/s Md. Rakib Hasan
- Positioning: Contractor • Supplier • Auctioneer
- Primary business areas found in the reference: Construction, Infrastructure, Supply/Procurement, Auctioneering, Event/Project Support, and CSR
- Audience: government bodies, institutions, corporate procurement teams, project owners, and potential business partners in Bangladesh

The old demo inconsistently mixes construction-company content with digital-agency phrases such as “digital products,” “AI-powered innovation,” and “cloud-native architecture.” Remove that mismatch completely. All writing, visuals, icons, and interactions must communicate reliability, engineering discipline, compliance, delivery capability, and modern execution.

The old site also contains conflicting addresses, email branding, and company/footer names. Do not silently invent the correct values. Put all company details in one typed `siteConfig` data file. Use the most credible currently available values as clearly marked demo content and add concise `TODO: confirm with client` comments for any conflicting field. Every component must read those values from the central config so they can be corrected once.

## Phase-One Scope

Build exactly four polished routes:

1. `/` — Home
2. `/about` — About
3. `/services` — Services
4. `/contact` — Contact

The first phase is a high-fidelity frontend demo. Do not add a CMS, authentication, dashboard, database, payment flow, or unnecessary backend. The contact form may use realistic client-side validation and a demo success state; keep the submission layer isolated so an API can be connected later.

## Required Technology

- Latest stable Next.js with App Router
- TypeScript in strict mode
- Tailwind CSS v4 with CSS-first theme tokens
- Three.js, preferably through `@react-three/fiber` and `@react-three/drei` when that produces cleaner React integration
- GSAP with ScrollTrigger for selected high-value sequences
- `lucide-react` or an equally polished tree-shakeable icon library
- `next/font`, `next/image`, and Next.js Metadata API
- Zod and React Hook Form for the contact form if they are not excessive for the existing repository

Respect the repository's existing package manager and conventions. Do not replace working project configuration without a concrete reason. Do not install overlapping libraries that solve the same problem.

## Creative Direction — “Engineered Momentum”

Create an editorial-industrial design system: premium corporate confidence combined with the precision of architectural drawings.

The site should feel:

- Strong, modern, trustworthy, and high-value
- Visually rich without becoming noisy or overdesigned
- Corporate enough for government and institutional clients
- Distinctive enough to be remembered after a client demo
- Smooth and cinematic, but always fast and easy to use

Visual language:

- Carbon/graphite base, warm off-white surfaces, steel gray, and one controlled construction-amber or burnished-gold accent
- Example direction only: `#0B0D0F`, `#171B20`, `#F3F0E8`, `#A7ADB4`, `#E7A52B`
- Large editorial typography with disciplined spacing
- Use a confident heading font such as Sora or Manrope and a highly readable body pairing through `next/font`
- Thin blueprint grid lines, measurement ticks, coordinate labels, structural line work, subtle noise, and precise border treatments
- Full-bleed construction/infrastructure photography with deliberate crops and readable overlays
- Occasional angled geometry inspired by beams and plans, but keep content alignment clean
- Use gradients only when they improve depth; no random neon gradients
- Avoid generic SaaS styling, excessive glassmorphism, glowing blobs, pill overload, repetitive card grids, or a stock-template appearance

## Global Experience

### Header

- Transparent over the Home hero, then transition to a compact dark/blurred header after scrolling
- Desktop links: Home, About, Services, Contact
- Primary CTA: `Request a Quote`
- Clear active-route indicator
- Premium mobile menu with focus trap, keyboard support, scroll lock, and a short GSAP reveal
- Make the company name readable even if the source logo is small or unclear

### Footer

- Strong final CTA, concise company summary, navigation, core services, and centralized contact details
- Include phone, email, address, working hours, and relevant social links only when available
- Remove broken or empty links
- Footer copyright and brand name must be consistent everywhere

### Interaction Rules

- Use CSS transitions for simple hover/focus feedback
- Use GSAP only where it materially improves storytelling
- Use `gsap.context()` and clean up every animation
- Use `gsap.matchMedia()` for responsive timelines
- Fully support `prefers-reduced-motion`
- Hover states must also have keyboard-visible focus states
- No custom cursor unless it adds real value and is disabled on touch devices
- Avoid long blocking preloaders. If a brand intro is used, keep it under roughly 900 ms on the first visit only, use a lightweight SVG line animation, and never delay access to content
- Page transitions should be short, subtle, and never make navigation feel slower

## Home Page

Build the Home page as a compelling client-presentation experience with the following flow.

### 1. Hero — “We Build What Progress Depends On”

- Full viewport or near-full viewport composition, but keep the primary CTA visible on common laptop screens
- Suggested eyebrow: `Contractor • Supplier • Auctioneer`
- Suggested headline: `We Build What Progress Depends On.`
- Suggested supporting copy: `Reliable construction, infrastructure, procurement and auction solutions—delivered with discipline from planning to handover.`
- CTAs: `Request a Quote` and `Explore Services`
- Add a compact trust row such as registered contractor, institutional experience, responsive delivery, and quality commitment; do not invent certification numbers
- Do not use a traditional multi-slide hero carousel

Create one purposeful Three.js hero scene on the right or integrated into the background: an abstract low-poly crane/structural frame, extruded blueprint blocks, or an architectural wireframe that slowly assembles. It should respond subtly to pointer movement and scroll, never compete with the copy, and degrade gracefully to a static poster image.

Three.js performance requirements:

- Load the scene dynamically with SSR disabled while preserving meaningful server-rendered hero content
- Show an attractive CSS/SVG fallback immediately
- Clamp device pixel ratio around `1–1.5`
- Keep geometry, material count, lights, texture size, and post-processing minimal
- Pause or reduce rendering when the canvas is off-screen or the tab is hidden
- Disable expensive effects on low-power/mobile devices
- No heavy 3D asset is allowed to block LCP

### 2. Trust / Proof Strip

- Animated but accessible stat or capability strip
- Use honest demo labels rather than fake numbers; if exact numbers are unavailable, use values such as `End-to-end delivery`, `Government & institutional focus`, `Quality-led execution`, and `Responsive support`
- Add a restrained client-logo marquee only if actual logos are available; otherwise use a clean sector strip instead of fake brands

### 3. Core Services

Present six services with an editorial composition rather than six identical boxes:

- Construction
- Infrastructure Development
- Supply & Procurement
- Auctioneering
- Event & Project Support
- CSR & Community Initiatives

Use rich line icons, strong photography, a short benefit-oriented description, and a clear path to the Services page. Make hover interactions feel precise—line draw, number shift, image reveal, or subtle depth—not playful.

### 4. Why Clients Choose MRH

- A split layout with operational strengths: disciplined planning, dependable sourcing, transparent coordination, safety/quality focus, and on-time execution
- Include a blueprint-style process line: Understand → Plan → Mobilize → Deliver → Support
- Animate the progress line with ScrollTrigger only once

### 5. Featured Work / Capability Story

- Show two or three large project/capability stories using the best available visuals from the reference or clearly labeled demo assets
- Because there is no Projects route in this phase, do not create dead project-detail links; the CTA can open Contact with a preselected service or scroll to the inquiry section
- Use an editorial horizontal layout or a pinned image/text sequence only if it remains smooth on mid-range hardware

### 6. Founder / Leadership Note

- Present a concise welcome from Rakib Hasan with portrait, signature-style detail, and a credibility-focused message
- Avoid an oversized biography on Home; link to About

### 7. Credentials / Enlistment

- Add a polished credibility band for government enlistment, compliance, safety, quality, and partner readiness
- Do not fabricate license names, registration IDs, awards, or government relationships

### 8. Final CTA

- Strong headline such as `Let’s discuss your next project.`
- Add quick actions for call, email, and quote request

## About Page

Create a narrative About page, not a generic wall of cards.

Required sections:

- Editorial hero with company positioning and a strong project image
- `Who We Are` with a concise, credible company overview
- Founder story/leadership message
- Mission, Vision, and Values presented through one cohesive visual system
- Company journey or milestones using a responsive vertical/horizontal timeline; use placeholders only when dates are unknown
- How the company works: planning, sourcing, field execution, compliance, communication, and handover
- Quality, safety, and responsibility commitments
- Government/institutional readiness and enlistment summary without invented claims
- CTA to Services and Contact

Use blueprint annotations, timeline lines, image masks, and subtle parallax. Keep body copy readable and avoid excessive centered text.

## Services Page

The Services page should make the company's breadth understandable within seconds and give each service enough detail to build trust.

Required structure:

- Strong page hero with short positioning statement
- Sticky service index or accessible anchor navigation
- Six service sections matching the Home page service list
- Each service must include: business outcome, core capabilities, typical engagements/deliverables, and suitable sectors
- Add a `How We Deliver` process section
- Add `Sectors We Serve`: government, institutional, commercial, infrastructure, events, and procurement
- Add a simple FAQ accordion with meaningful questions; use native semantic patterns and smooth height animation
- End with a quote/contact CTA that can preselect the relevant service in the contact form

Use alternating layouts, large service numbers (`01–06`), strong imagery, architectural dividers, and restrained GSAP reveals. Do not create dozens of tiny service cards.

## Contact Page

Create a contact experience that feels direct and dependable.

Required elements:

- Clear hero: `Start a Conversation`
- Phone, email, office address, business hours, and response-time expectation from `siteConfig`
- Accessible contact form with fields for name, company/organization, phone, email, required service, project location, project summary, and preferred contact method
- Inline validation, useful error messages, loading state, demo success state, and spam-honeypot field
- No real network submission unless an existing endpoint is already configured
- A visually refined map/location block. Do not embed a heavy map above the fold; lazy-load an embed or use a lightweight styled location panel with an external directions link
- Add quick call and WhatsApp actions only when their confirmed values exist

The form must be fully usable by keyboard and screen readers. Consent copy should be clear and not pre-checked.

## Architecture and Code Quality

Use a maintainable feature-oriented structure similar to:

```text
app/
  layout.tsx
  page.tsx
  about/page.tsx
  services/page.tsx
  contact/page.tsx
components/
  layout/
  sections/
  ui/
  motion/
  three/
data/
  site-config.ts
  services.ts
lib/
  gsap.ts
  utils.ts
styles/
  globals.css
```

Requirements:

- Server Components by default; add `"use client"` only to the smallest interactive boundary
- Keep page files declarative and split large sections into focused reusable components
- Centralize navigation, company information, services, and contact values in typed data
- Build reusable primitives for section headings, buttons, containers, media frames, reveal wrappers, and form fields
- Use semantic HTML landmarks and correct heading order
- Never use array indexes as keys for stable data
- Avoid hydration mismatches, layout shifts, memory leaks, and ScrollTrigger duplication
- Do not add `any`, suppress TypeScript errors, or leave console errors
- Use dynamic imports for expensive client-only modules
- Keep decorative components out of the accessibility tree

## Responsive Design

Design intentionally for these ranges rather than merely shrinking desktop:

- Mobile: 360–767 px
- Tablet: 768–1023 px
- Laptop: 1024–1439 px
- Large desktop: 1440 px+

Mobile requirements:

- No horizontal overflow
- Minimum comfortable touch targets
- Headline sizes must remain impactful without creating awkward one-word lines
- Reorder media and text for a clear reading flow
- Replace pinned or scrubbed animations with simple reveals
- Disable or simplify the 3D scene when needed
- Keep CTAs reachable and form fields easy to complete

## Performance, Accessibility, and SEO

Treat these as acceptance criteria, not optional polish:

- Target Lighthouse scores on a production build: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+
- Optimize for Core Web Vitals; hero text and CTA must render without waiting for JavaScript or Three.js
- Use properly sized AVIF/WebP images, responsive `sizes`, and blur placeholders when appropriate
- Only the real LCP image may use priority loading
- Avoid layout shift by reserving media dimensions
- Self-host/subset fonts through `next/font`; keep font weights limited
- Lazy-load below-the-fold media and the map
- Provide skip link, focus-visible styles, accessible labels, alt text, sufficient contrast, and reduced-motion behavior
- Add unique metadata for all four pages, canonical-ready URLs, Open Graph defaults, `robots`, `sitemap`, LocalBusiness/Organization JSON-LD, and clean semantic copy
- Do not claim SEO success through keyword stuffing

## Content and Asset Rules

- Reuse valid company logo, portrait, client logos, and project visuals from the existing repository/reference only when usage is appropriate
- If final assets are unavailable, use a small set of cohesive, high-quality temporary construction/infrastructure images stored locally and label them as demo assets in a short README note
- Never leave broken images, empty links, lorem ipsum, nonsensical AI copy, fake awards, invented statistics, or contradictory contact information
- Keep copy concise, professional, and relevant to a Bangladeshi contractor/supplier/auctioneer serving institutional clients
- Write polished English copy now, but structure content so Bangla localization can be added later without rebuilding components

## Implementation Workflow

1. Inspect the repository, current routes, assets, fonts, package manager, and existing changes before editing.
2. Briefly summarize the implementation direction and then start coding; do not wait for another confirmation unless a critical business value is impossible to infer.
3. Establish theme tokens, typography, layout primitives, and centralized data first.
4. Implement the shared header/footer and four routes.
5. Add motion progressively after the static experience is complete.
6. Add the Three.js hero as an isolated enhancement with a tested fallback.
7. Run formatting, linting, TypeScript checks, tests if present, and a production build.
8. Start the app and visually inspect at least desktop and mobile views. Fix overflow, clipped content, unreadable overlays, animation jank, and console errors.
9. Report what was built, the important design decisions, verification results, and any client content/assets still requiring confirmation.

## Non-Negotiable Quality Bar

- The result must not look like the reference with new colors
- Do not clone a common ThemeForest or generic AI-generated landing page
- Do not use a hero carousel
- Do not overuse cards, gradients, glass panels, or scroll animations
- Three.js must have a clear visual purpose and must not damage performance
- The first screen must immediately communicate construction, supply, and auction expertise
- Company information must remain consistent across every page
- All four routes must be complete and responsive—no placeholder page shells
- Navigation, CTAs, anchor links, mobile menu, form validation, and reduced-motion mode must work
- The app must pass a production build with no TypeScript or lint errors

Begin by auditing the current codebase and reference content, then implement the complete phase-one demo.
