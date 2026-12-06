# Hyderabad Home Appliance Repair Website

SEO-first Next.js App Router website for a residential home appliance repair business in Hyderabad, Telangana, India.

## Tech Stack

- **Framework**: Next.js 16 (App Router) & React 19
- **Language**: TypeScript (`strict: true`)
- **Styling**: Tailwind CSS 4
- **Forms & Validation**: React Hook Form + Zod (`@hookform/resolvers`)
- **Icons & Motion**: Lucide React & Framer Motion

## Key Pages & Routes

- `/` — Homepage (services overview, repair process, common problems, Hyderabad zones, FAQs, booking form)
- `/washing-machine-repair-hyderabad` — Washing machine repair service page
- `/geyser-repair-hyderabad` — Geyser / water heater repair service page
- `/ac-repair-hyderabad` — Split & window AC repair service page
- `/microwave-oven-repair-hyderabad` — Microwave oven repair service page
- `/about-us` — Independent service overview & values
- `/contact-us` — Direct call/WhatsApp links, optional Google Maps embed & booking form
- `/service-areas` — Filterable Hyderabad service locality directory
- `/service-areas/[zoneSlug]` — Four Charminar-radius regional service hub landing pages
- `/blog` & `/blog/[slug]` — 8 appliance troubleshooting and maintenance guides
- `/sitemap.xml` & `/robots.txt` — Dynamic XML sitemap and crawler directives
- `/api/booking` — Server-validated service enquiry route with spam protection & rate limiting

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and configure your client details:

```bash
cp .env.example .env.local
```

Optional server-only variable in `.env.local` for forwarding form enquiries:

```env
BOOKING_WEBHOOK_URL=""
```

3. Run development server:

```bash
npm run dev
```

4. Verify types, linting, and production build:

```bash
npx tsc --noEmit
npm run lint
npm run build
```
