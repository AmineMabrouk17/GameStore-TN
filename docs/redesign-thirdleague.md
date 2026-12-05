# ThirdLeague-inspired redesign

Design source: <https://thirdleague.framer.website/> (reference capture in
`.reanimate/thirdleague/`, gitignored).

## Fidelity

**Mixed.** The visual system and motion grammar are cloned; the content, product
grid, trust section, FAQ and functional search CTA are GameStore-specific
additions. No fabricated social proof: all numbers come from the catalogue.

## Design tokens

| Token | Value | Use |
|---|---|---|
| Canvas | `#000312` | page background |
| Cobalt | `#4F5AF0` | primary actions, blue bands, pixel panels |
| Card | `#191919` | bento, product, FAQ and detail cards |
| Ink | `#FFFFFF` | headings and primary copy |
| Muted | `#B7B7B7` | body copy |
| Display | Anton + Cairo 900 (AR) | oversized uppercase headings |
| Body | Geist Sans + Cairo | copy |
| Radius | `26px` cards, `10px` buttons/inputs | reference values |
| Layout | 1240 px well, 72 px nav | reference values |

The reference uses the commercial Parafina Trial Black. Anton is the closest
open substitute for Latin; Cairo Black carries Arabic. Both are loaded through
`next/font`.

## Section map

| ThirdLeague | GameStore |
|---|---|
| Centered logo header | Logo + nav + locale + WhatsApp, sticky on `#000312/80` |
| Countdown + huge hero + portrait | Live-stock line + `حسابات غيمنغ / بأسوام تونسية` + category icon lineup + featured account chip |
| `WHERE FOOTBALL PASSION MEETS WEB3 POWER` bento | `وين يلتقي شغف الغيمنغ بحسابات حقيقية` — game picker, fresh-stock ticker, verified/handover/dinar cards |
| (none) | Featured inventory grid — “آخر الحسابات” |
| `BUILD, MANAGE, DOMINATE` 2×2 features | `اشري، العب، سيطر` — verification, human handover, local payment, honest stock |
| Blue `KICK OFF YOUR JOURNEY` steps | Blue `3 خطوات / ووقت اللعب!` — existing buy steps |
| Pixel-block FAQ | Pixel-block `كل شي تحب تعرفو` accordion |
| Pixel-block Discord CTA | Pixel-block WhatsApp / Facebook CTA |
| Giant muted footer statement | `من التصفح للّعب / اكتب قصتك` + links + categories |

The same system is applied to `/catalog` (hero, filter card, three-column
product grid), `/product/[id]` (gallery, price panel, spec cards, related
products), the admin shell, admin login, loading skeletons, 404 and error pages.

## Motion

- Hero: eyebrow 500 ms, headline 700 ms, copy 600 ms, CTAs 600 ms, emblem 900 ms
  with a 80–280 ms stagger; `cubic-bezier(.22,1,.36,1)`.
- Sections: `FadeIn` 32 px rise, 650 ms, triggered at 20 % visibility.
- Bento/product cards: 70–90 ms stagger, 500–550 ms.
- Hover: card lift −4 px, image scale 1.04, arrow nudge; 250–300 ms.
- FAQ: height auto, 300 ms, same easing.
- Reduced motion is handled by `useReducedMotion` + the global media query.

## Files

- Design tokens: `app/globals.css`, `app/[locale]/layout.tsx`
- Shared: `components/Brand.tsx`, `components/ui/*`
- Landing: `HeroSection`, `CategoryStrip`, `FeaturedSection`, `TrustSection`,
  `HowItWorks`, `FaqSection`, `FaqAccordion`, `PixelPanel`, `FinalCta`
- Catalogue: `app/[locale]/(storefront)/catalog/page.tsx`, `FilterBar`,
  `ProductCard`, `Pagination`, `EmptyState`
- Product: `app/[locale]/(storefront)/product/[id]/page.tsx`, `ProductGallery`
- Admin: `AdminShell`, `StatCards`, `DataTable`, login
- Copy: `messages/ar.json`, `messages/fr.json`

## Verification limits

The VPS running this workspace has ~1.8 GB RAM. A Next dev server is the only
way to render screenshots, and it exceeds the available memory; per the
operator's instruction no dev server, headless browser, full build or Vercel
deployment was run. Type checking was run once before the final visual tweaks
and passed. Browser screenshots / a live preview therefore need to be produced
on a larger machine (`npm run dev`, then capture `/ar`, `/fr`, `/ar/catalog`,
`/ar/product/<id>`, `/ar/admin/login`).
