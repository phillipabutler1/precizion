# Precizion Pilates & Yoga website

Next.js 16 (App Router) + Tailwind CSS 4, hosted on Vercel. Forms, bookings, email and membership run on GoHighLevel (GHL).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

Deploy by pushing to the GitHub repo linked to the Vercel project.

## Where things live

| What | File |
|---|---|
| Links, GHL form ID, contact details, socials | `src/lib/site.ts` |
| Brand colours and fonts | `src/app/globals.css` (`@theme`) |
| Homepage | `src/app/page.tsx` |
| Header and mobile menu | `src/components/header.tsx` |
| Sticky booking bar on phones | `src/components/mobile-cta-bar.tsx` |
| GHL form embed | `src/components/ghl-form-embed.tsx` |
| Photos | `public/images/` |
| Favicon / app icons | `src/app/icon.svg`, `apple-icon.png`, `favicon.ico` |

## Brand

- Pink `#F780BE` and rose `#DA477E` from the logo
- Rose deep `#C2366D` for buttons (white text passes WCAG AA)
- Blush `#FCEDF4`, studio grey `#E9EBEC`, ink `#3B2230`
- Fonts: Quicksand (headings, echoes the wordmark) and Nunito Sans (body), self-hosted in `src/fonts/`

## Before launch (search the code for `TODO`)

- [ ] GHL calendar links: free first class, consultations
- [ ] Confirm the 5-Day Reset form is "Healthy Ageing Lead Magnet" (`XvAtQBWD79s7jbca4cIL`)
- [ ] Phillipa's bio in her own words, HCPC registration number, company number
- [ ] Real client testimonials (with permission)
- [ ] Contact email, social links, podcast link
- [x] Pages: classes, retreats
- [ ] Pages: consultations, membership, retreats, contact, privacy, terms
- [ ] 301 redirects from old WordPress URLs (`next.config.ts` → `redirects()`)
- [ ] Cookie consent banner (GHL form is set to respect host-site consent)
