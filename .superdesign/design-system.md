# IONIS Grand — Design System

> Single source of truth. Tailwind tokens in `tailwind.config.js` mirror this file exactly; if they disagree, this file wins and the config is fixed.

## Product
"The Ionis Grand": a collection of private luxury residences on the Ionian coast. Mobile-first, single-page sales demo for buyers and investors. Goal = guide a visitor from the cinematic first impression to a specific residence and an enquiry.

Core flow: Video hero → Residences selector (facade → floorplan → unit sheet) → Lifestyle (day/night) → Investment highlights → Enquiry. Bilingual EN / AL.

Brand mark: interlocking monogram (four circles, brass hairline) + wordmark "THE IONIS GRAND" in Cormorant Garamond caps with wide tracking.

## Mood
Light Mediterranean quiet luxury. Sun-washed stone, linen and sea air; calm, airy, architectural. Generous negative space, thin hairlines, slow eased motion. App-like and thumb-friendly on a phone.
NOT: dark hotel/nightlife mood, techy, neon, bright blue/indigo, heavy shadows, rounded "SaaS" cards.

## Color

| Token | Hex | Role |
|---|---|---|
| `alabaster` — Warm Alabaster | `#F7F5F0` | Main page background, light text on dark/video |
| `navy` — Deep Ionian Navy | `#0D1B2A` | Dark accent sections, footer, overlays |
| `walnut` — Dark Walnut | `#1E1B18` | Primary text, text on brass buttons |
| `brass` — Brushed Brass | `#B8975A` | Accent: CTA fills, hairline accents, icons, eyebrows on dark |
| `sand` — Soft Sand | `#E6E0D4` | Hairline borders, dividers, subtle card fills |

Derived (for accessibility / depth — use only in these roles):

| Token | Hex | Role |
|---|---|---|
| `brass-deep` | `#846832` | Brass **text** on light backgrounds (eyebrows, prices). `#B8975A` text on alabaster is only 2.6:1, so never use it for small text on light. |
| `stone` | `#625B51` | Secondary/muted body text (6.1:1 on alabaster, 5.1:1 on sand) |
| `ivory` | `#FFFDF9` | Raised card surfaces on alabaster |
| `linen` | `#EFEAE0` | Alternate section background |

Contrast rules:
- Brass buttons use **walnut** text (6.1:1). Never white text on brass.
- On navy or on the video overlay: alabaster text; brass is fine for eyebrows/icons there (6.2:1 on navy).
- Errors: `#A33A1F`.

## Typography (Google Fonts)
- Display/headings: **Cormorant Garamond** 300/400/500 (+ italic 300/400). Large, tight leading (0.95–1.15), sentence case.
- Body, UI, numbers: **Plus Jakarta Sans** 400/500/600. **Minimum weight 400** everywhere (no 300 sans on mobile). Use `tabular-nums` for prices/areas.
- Eyebrow labels: Plus Jakarta Sans 600, 11–12px, uppercase, letter-spacing 0.24–0.28em, `brass-deep` on light, `brass` on dark.
- Sizes: H1 clamp(44px, 9vw, 112px); H2 clamp(32px, 5vw, 60px); body 16px/1.7 (never below 15px for reading text, 12px for labels).

## Shape & spacing
- Radius 0 (sharp, architectural). Buttons: rectangular; solid brass with walnut label, or 1px border ghost; uppercase tracked label 12px.
- Touch targets: **minimum 44×44px**, primary mobile actions 48px tall.
- Section padding 72px mobile / 120px desktop; page gutter 20px (<640px), 24px, 40px (≥1024px); max content width 1280px; 12-col grid on desktop.
- Imagery: `.webp` from `public/images/`, video from `public/video/`. Full-bleed or framed with a thin sand/brass hairline offset. Gentle navy gradient overlays only where text sits on media.
- No horizontal overflow at 360–390px. Never hide overflow on the root wrapper (it breaks `position: sticky`); fix overflow at the element that causes it.

## Navigation
- Fixed top bar. Transparent with alabaster text over the hero; on scroll becomes frosted alabaster (`bg-alabaster/90 backdrop-blur-md`, walnut text, sand hairline).
- Mobile: monogram + wordmark (smaller), `EN | AL` toggle, hamburger → right slide-over drawer (Residences, Lifestyle, Investment, Contact).
- Mobile sticky bottom bar (hidden ≥768px), shown only after the hero: "Residences" + "WhatsApp", respects `env(safe-area-inset-bottom)`.
- Section anchors: `#residences`, `#lifestyle`, `#investment`, `#contact`.

## Media
- Hero video: `/video/hero-mobile.mp4` (720×1280 portrait) below 768px, `/video/hero.mp4` (1920×1080) from 768px, chosen in JS via media query. Poster `/images/pool-day.webp`. With `prefers-reduced-motion: reduce`, show the poster image only (no video).
- Day/night pairs: `pool-day/night.webp`, `promenade-day/night.webp`. Arrival: `entrance.webp`, `lobby.webp`.

## Motion
Slow, eased (500–1200ms, `cubic-bezier(.2,.7,.2,1)`): fade+rise reveals, slow hero zoom (1.0→1.06), nav background fade on scroll (500ms), drawer slide (500ms), bottom bar slide-up (500ms). Touch feedback via `:active` states, not hover only. Respect `prefers-reduced-motion` everywhere.

## Page architecture (target)
1. Fixed nav (+ mobile drawer, + mobile bottom bar)
2. Hero: full `100svh` video, headline "Where the Ionian Meets Architectural Grace", primary CTA "Explore Residences" in the bottom thumb zone
3. Residences selector `#residences` (facade → floorplan → unit bottom sheet; statuses Available / Reserved / Sold)
4. Lifestyle `#lifestyle`: day/night toggle + horizontal carousel
5. Investment `#investment`: highlights + enquiry form
6. Footer `#contact` (navy): monogram, address, contact, links
