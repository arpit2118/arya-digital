# ARYA DIGITAL — Website

Premium dark-themed agency website for **ARYA DIGITAL**  
_Building Digital Presence. Growing Businesses._

Built with React 19, Vite, TypeScript, Tailwind CSS v4, Motion for React, Lucide React and React Router.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build locally
npm run lint     # oxlint
```

## Structure

```
src/
  App.tsx                 Router + global Motion config (reduced-motion aware)
  index.css               Tailwind import + design tokens (@theme)
  data/
    site.ts               Brand, routes, nav, contact + social PLACEHOLDERS
    home.ts               All homepage copy (services, FAQs, projects…)
    services.ts           All /services copy (service details, process, FAQs)
  hooks/useDocumentMeta.ts  Per-route <title> + description
  lib/                    cn() helper, shared animation variants
  components/
    layout/               Layout, Navbar, Footer
    ui/                   Button, Container, SectionHeading, Reveal, Logo,
                          FAQAccordion, SocialIcons
    cards/                FeatureCard, ServiceCard, ProjectCard, ProjectMockup
    home/                 One component per homepage section
    services/             Services page sections, ServiceDetail + DOM/CSS visuals
  pages/                  Home + placeholder pages (About, Services, OurWork,
                          Contact, NotFound)
```

## Routes

| Path        | Status                     |
| ----------- | -------------------------- |
| `/`         | Complete homepage          |
| `/about`    | Placeholder (next phase)   |
| `/services` | Complete services page (anchors: `#expertise`, `#website-development`, `#google-business-profile`, `#local-seo`, `#website-maintenance`) |
| `/our-work` | Placeholder (next phase)   |
| `/contact`  | Placeholder (next phase)   |
| `*`         | 404 page                   |

## Before launch — replace placeholders

- `src/data/site.ts` → email, WhatsApp number, LinkedIn and Instagram URLs
  (links render automatically once an `href` is set).
- `index.html` → canonical URL and `og:url` (currently `https://www.example.com/`).
- `public/og-image.svg` → export a 1200×630 **PNG/JPG** for social sharing
  (most social platforms do not render SVG previews) and update `og:image`.
- Concept projects in `src/data/home.ts` are demos; keep them labelled as such.

## Deployment note

This is a client-side routed SPA. On your host, rewrite all unknown paths to
`/index.html` (e.g. Netlify `_redirects`: `/* /index.html 200`, or Vercel's
default SPA handling) so `/about`, `/services` etc. work on refresh.
