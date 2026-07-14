# Gargi Minerals Industry Consultant (GMIC)

Marketing website for **Gargi Minerals Industry Consultant** — an ISO 9001:2015 certified
supplier of natural minerals, rocks, gemstones, diamonds, rudraksha and bracelets, and a
provider of geological, geophysical, groundwater-survey and rainwater-harvesting services,
based in Nagpur, Maharashtra, India.

Built with **Next.js 16** (App Router) and **Tailwind CSS**, exported as a static site.

## Getting Started

```bash
npm install
npm run dev      # dev server on http://localhost:4000
```

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server (port 4000)     |
| `npm run build` | Static production build → `out/`     |
| `npm run start` | Serve the production build           |
| `npm run lint`  | Run ESLint                           |

## Project structure

- `app/` — routes (`/` home, `/stones` catalogue), metadata, `sitemap.ts`, `robots.ts`, icons
- `components/` — Navbar, Hero, About, Services, Products, Clients, Contact, Footer, etc.
- `lib/stones-data.ts` — the mineral & gemstone catalogue data
- `public/assets/` — logo and stone images

## SEO

- Rich metadata with Open Graph & Twitter cards (`app/layout.tsx`)
- `LocalBusiness` + `WebSite` JSON-LD structured data
- Auto-generated `sitemap.xml` and `robots.txt`

> After deploying, verify the site in **Google Search Console**, submit the sitemap, and
> create a **Google Business Profile** to rank for local searches.
