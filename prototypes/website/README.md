# Sima Tech — Website UI Kit

High-fidelity recreation of Sima Tech's public marketing site, built to the brand's visual foundations. Click-thru only — no real backend.

## Structure
- `index.html` — app entry. React 18 + Babel via CDN.
- `styles.css` — kit-level CSS. Imports `colors_and_type.css` foundations.
- `components.jsx` — `Nav`, `Hero`, `Services`, `Stats`, `CaseStudy`, `CtaBlock`, `Footer`.

## Sections rendered
1. **Sticky nav** (72px, blurred black, orange-underline active link, ES/EN toggle, primary CTA)
2. **Hero** — full-bleed cinematic dark with warm orange light, single headline + orange accent
3. **Stats** — 4 metrics with hairline dividers, no cards
4. **Services** — 4-card grid with hover→active orange-border state
5. **Case study** — 5/7 split, glass-style media block with pull-quote, 3-metric strip
6. **CTA section** — single huge headline, single primary CTA. No form.
7. **Footer** — 5-column links, ES/LATAM city list, hairline bottom rule

## Brand checks observed
- Mono-family (Neue Montreal) Bold / Regular / Light
- 60/30/10 color rule — pure black dominates, orange used for headlines + CTAs only
- 8px / 4px / 0px / 999px radius geometry — no `rounded-2xl`
- Hairline 1px borders, zero soft shadows
- CTAs in brand voice: "Transformemos su operación", "Hablemos de resultados"
- No emoji, no purple/blue gradient, no Material shadow

## Caveats
- No real product code was available — built from brief + logo
- Hero photo is simulated with radial gradients (cinematic dark + warm light). Swap in real cinematic photography when assets land.
- Iconography is Lucide-style stroke icons drawn inline. Swap for `<i data-lucide="…">` once Lucide is decided as final or proprietary set is supplied.
