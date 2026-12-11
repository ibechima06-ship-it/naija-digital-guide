# Project memory

## Product intent & audience

- "NAIJA DIGITAL GUIDE" — editorial/info website helping Nigerians and broader African audiences discover AI tools, learn digital skills, find legitimate online earning info, and access tech tutorials; tagline: "Learn Digital Skills. Discover AI. Find Real Opportunities."
- Five content categories: AI Tools, Make Money Online, Digital Skills, Technology, Student Resources.
- Intended to grow into a trusted African digital publication; monetization planned via AdSense, affiliate links, sponsored content — but no fake ads and no implied ad approval; never promise guaranteed income or distinguishable verified vs unverified earning claims.
- Original sample content only; no invented news, jobs, prices, or payment/earnings proofs.

## Brand personality & voice

- Trustworthy, clean, professional, educational — premium tech-publication tone.
- Honest and transparent on money topics (explicit disclaimers on earning articles).

## Visual design & UX direction

- Palette: navy blue, white, light blue.
- Modern cards with images, clear typography, premium editorial layout, hero with large headline and working search bar.
- Mobile-first responsive (Android, tablet, desktop); accessible navigation, mobile hamburger menu.
- Lucide icons for logos/icons; original photos/illustrations via image search.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind, React Router, Supabase (articles, newsletter, contact tables + admin server functions).
- Admin dashboard at `/admin`, password-gated server-verified publishing (add/edit/delete without rebuild); starter password `NDG-admin-2026!` flagged for change.
- SEO-friendly structure: unique article URLs, SEO titles/descriptions; `robots.txt` exists; visual sitemap file pending.
- 8 original seed articles across the five categories; articles have featured image, author, date, related articles, share button.
- Honesty constraints baked in: earning articles carry "no guaranteed income" disclaimers; site discloses no ad approval granted.

## Open questions & assumptions

- Remaining work: more articles per category, visual sitemap file, AdSense/affiliate ad slots (deferred).
- Admin password change mechanism and user management not yet addressed.
- Newsletter/contact submissions stored in Supabase; email delivery and confirmations not yet set up.