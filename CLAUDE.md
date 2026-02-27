# davidmoseley.dk — Claude Context

Personal IT consultancy website for David Moseley. Single-page React app deployed as a static bundle via nginx in Docker.

**GitHub:** https://github.com/davidmoseley66/davidmoseley.dk

## Stack

- **Frontend:** Vite 5 + React 18 + TypeScript 5 + Tailwind CSS 3
- **Contact form:** Formspree (no backend)
- **Font:** Inter via `@fontsource/inter` (self-hosted, no Google Fonts)
- **Deploy:** Multi-stage Docker build → `nginxinc/nginx-unprivileged:1.27-alpine`

## Commands

```bash
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Type-check + production build → dist/
npm run preview      # Preview production build locally
npm run lint         # ESLint (0 warnings allowed)
npm run typecheck    # tsc --noEmit
```

```bash
# Docker build & run (dev)
docker build -t davidmoseley-dk .
docker run -p 8080:8080 davidmoseley-dk

# Docker run (production hardened)
docker run \
  --read-only \
  --tmpfs /tmp \
  --tmpfs /var/cache/nginx \
  --tmpfs /var/run \
  --cap-drop ALL \
  --security-opt no-new-privileges \
  -p 8080:8080 \
  davidmoseley-dk
```

## Project Structure

```
src/
├── types/index.ts          # Shared TypeScript interfaces
├── data/
│   ├── services.ts         # SERVICES: ServiceCard[]
│   └── caseStudies.ts      # CASE_STUDIES: CaseStudy[]
├── components/
│   ├── Navbar.tsx          # Fixed nav, scroll-aware, IntersectionObserver
│   ├── Hero.tsx            # Full-viewport landing section
│   ├── About.tsx           # Bio + stats (DM initials placeholder)
│   ├── Services.tsx        # Service card grid
│   ├── CaseStudies.tsx     # Project case study cards
│   ├── Contact.tsx         # Formspree contact form
│   └── Footer.tsx          # Links + social icons
├── App.tsx                 # Composes all sections
├── main.tsx                # React entry point
└── index.css               # Tailwind directives + custom utilities
```

## Design Tokens

Dark-first palette defined in `tailwind.config.js`:

| Token           | Value     | Usage                    |
|-----------------|-----------|--------------------------|
| brand-black     | `#0A0A0A` | Page background          |
| brand-surface   | `#111827` | Card backgrounds         |
| brand-border    | `#1F2937` | Subtle borders           |
| brand-accent    | `#00BFFF` | Electric Blue — CTAs     |
| brand-accent2   | `#7C3AED` | Deep Violet — gradients  |
| brand-white     | `#F5F5F5` | Primary text             |
| brand-muted     | `#6B7280` | Body/caption text        |

## Before Launch Checklist

Work through these in order before the site goes live.

### 1. Formspree form ID
- Sign up / log in at [formspree.io](https://formspree.io)
- Create a new form and copy the form ID (looks like `xpwzabcd`)
- Open `src/components/Contact.tsx` and replace `PLACEHOLDER_FORM_ID`:
  ```ts
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpwzabcd'
  ```
- Test end-to-end: submit the form locally (`npm run dev`) and confirm the email arrives

### 2. Profile photo
- Open `src/components/About.tsx`
- Replace the "DM" initials `<div>` with an `<img>` tag:
  ```tsx
  <img
    src="/photo.jpg"
    alt="David Moseley"
    className="w-full rounded-2xl object-cover"
  />
  ```
- Drop the image file into `public/` (e.g. `public/photo.jpg`)
- Aim for ≤ 200 KB — compress with [Squoosh](https://squoosh.app) if needed

### 3. LinkedIn & GitHub URLs
- `src/components/Contact.tsx` — replace `href="#"` on the LinkedIn anchor
- `src/components/Footer.tsx` — replace both `href="#"` placeholders (LinkedIn + GitHub)

### 4. Case study content
- Open `src/data/caseStudies.ts`
- Replace or flesh out the three placeholder entries with real project details
- Fields per entry: `client`, `period`, `role`, `summary`, `outcomes[]`, `tags[]`

### 5. Meta / SEO
- `index.html` — update `<meta name="description">` with final copy
- Add Open Graph tags if you want link previews:
  ```html
  <meta property="og:title" content="David Moseley — IT Consultant" />
  <meta property="og:description" content="..." />
  <meta property="og:image" content="https://davidmoseley.dk/og.png" />
  <meta property="og:url" content="https://davidmoseley.dk" />
  ```
- Drop a 1200×630 `og.png` in `public/` for the social card image

### 6. Favicon
- Replace `public/favicon.ico` with a real icon
- Optionally add `public/apple-touch-icon.png` (180×180) and link it in `index.html`

### 7. HSTS (after HTTPS is confirmed)
- Once a reverse proxy (Caddy, Traefik, Cloudflare) terminates TLS in front of the container, uncomment in `nginx.conf`:
  ```nginx
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
  ```
- **Do not enable HSTS over plain HTTP** — it will break the site for a year

### 8. Final checks
```bash
npm run typecheck   # Must pass clean
npm run lint        # Must pass with 0 warnings
npm run build       # Verify production bundle builds
```
- Load `dist/` via `npm run preview` and walk through every section
- Test the contact form with a real submission
- Check on mobile (Chrome DevTools → responsive mode at 375px)
- Run [PageSpeed Insights](https://pagespeed.web.dev) on the live URL

## Security Notes

- nginx runs as non-root (uid 101) on port 8080
- CSP includes `connect-src https://formspree.io` — required for form submission
- HSTS is commented out — enable only after TLS termination is confirmed upstream
- Use hardened `docker run` flags in production (see above)

## Navigation

Anchor-only navigation (no React Router). Section IDs: `#hero`, `#about`, `#services`, `#case-studies`, `#contact`, `#footer`.

## Gotchas

- `tailwind.config.js` content glob must cover `./src/**/*.{ts,tsx}` or classes will be purged in production
- IntersectionObserver in `Navbar.tsx` is cleaned up on unmount — don't remove the cleanup
- `prefers-reduced-motion` guard in `Hero.tsx` disables CSS animations for accessibility
- Formspree requires `Accept: application/json` header for JSON API responses
