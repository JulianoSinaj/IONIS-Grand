# IONIS Grand — Design System

## Product
"The Ionis Grand": a luxury waterfront hotel/resort with a marina, rooftop pool and cabanas, a private promenade and beach. Single-page marketing landing site; goal = drive reservation enquiries. Brand mark: interlocking "IG/SG" monogram (gold on dark wood / brass plaque), wordmark "THE IONIS GRAND" in refined serif caps.

## Mood
Dark-mode quiet luxury. Warm, candlelit, cinematic. Generous negative space, thin hairlines, slow reveals. NOT techy, NOT blue/indigo, NO neon.

## Color (dark mode)
- background: #0E0C0A (warm near-black)
- surface: #171411; surface-2: #201C17
- border: rgba(214,178,110,0.18) hairlines
- text: #F3EDE3; muted text: #A89F90
- accent (brass/gold): #C9A45C; accent-hover: #E0BE7B; accent-foreground: #0E0C0A
- Gold is used sparingly: CTAs, hairlines, small eyebrow labels, numerals.

## Typography (Google Fonts)
- Display/headings: "Cormorant Garamond" 300/400, large, tight leading, sentence case or uppercase with wide tracking for eyebrows
- Body/UI: "Jost" 300/400/500
- Eyebrow labels: Jost 500, 11–12px, uppercase, letter-spacing 0.28em, gold
- H1 clamp(48px, 9vw, 120px); H2 clamp(34px, 5vw, 64px); body 16–18px/1.7

## Shape & spacing
- Radius 0–2px (sharp, architectural). Buttons: rectangular, 1px gold border (ghost) or solid gold; uppercase tracked label.
- Section padding 120px desktop / 72px mobile; max content width 1280px; 12-col grid.
- Imagery: full-bleed or framed with a thin gold hairline offset; portrait photos (3:4) shown in tall crops; subtle dark gradient overlays for text legibility. No heavy shadows.

## Motion
Slow, eased (700–1200ms cubic-bezier(.2,.7,.2,1)): fade+rise on scroll reveal, image slow zoom (1.0→1.06 over 12s) in hero, hover = hairline draw / color shift to accent-hover. Respect prefers-reduced-motion.

## Page architecture
1. Transparent fixed nav: monogram + wordmark left; links (Stay, Experiences, Pool & Cabanas, Promenade, Contact); "Reserve" button right
2. Hero: full-viewport cinematic video (poster = lobby photo), headline, subline, Reserve + Discover CTAs, scroll cue
3. Intro statement (editorial, centered serif paragraph)
4. Arrival: entrance + lobby split editorial section
5. Pool & Cabanas: day/night pool pair with a day/night toggle feel
6. Promenade & Beach: day/night promenade pair
7. Booking bar / enquiry (dates, guests, Reserve)
8. Footer: monogram, address, links, newsletter
