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

## Visual evidence

Screenshots are in `docs/redesign/screenshots/`:

- `01-home-ar-desktop.png` — full landing page
- `02-catalog-ar-desktop.png` — catalogue
- `03-product-ar-desktop.png` — product detail
- `04-admin-login-ar-desktop.png` — admin login
- `10-header-ar.png`, `11-hero-ar.png`, `12-bento-ar.png`,
  `13-featured-ar.png`, `14-trust-ar.png`, `15-how-it-works-ar.png`,
  `16-faq-ar.png`, `17-final-cta-ar.png`, `18-footer-ar.png` — landing sections
- `20-home-ar-mobile.png`, `21-catalog-ar-mobile.png` — mobile

They were captured at 1440×900 / 390×844 from the server-rendered pages using
the compiled styles and streamed content, with reveal animations forced to
their final state. No dev server or browser is left running.

The Vercel preview is still not provided: the app reads Cloudflare D1 at
runtime and the Vercel CLI is not authenticated in this workspace.

