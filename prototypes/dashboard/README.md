# Sima Tech — Dashboard UI Kit

High-fidelity recreation of a Sima Tech corporate dashboard — the kind of internal/client-facing tool the consultancy ships with SAP and AI engagements. Click-thru only.

## Structure
- `index.html` — app entry (React 18 + Babel CDN).
- `styles.css` — kit styles, layered on `colors_and_type.css`.
- `components.jsx` — `Sidebar`, `Topbar`, `PageHead`, `KPIs`, `ProjectsTable`, `DetailDrawer`.

## Surfaces
- **Sidebar** — 240px, two sections, badge counts, active state with orange-tinted background + burnt border, user chip pinned bottom.
- **Topbar** — breadcrumbs, search field, notification with unread dot, primary CTA.
- **Page head** — date eyebrow, large greeting, action buttons.
- **KPI row** — 4 metrics with sparkline + delta. Same card pattern as components in the system.
- **Tabbed section header** — orange-underline tab active state.
- **Projects table** — 6 rows, hover/active highlight, status pills (live / pilot / risk / done), progress bar.
- **Detail drawer** — sticky right rail with metadata + recent-activity timeline + actions.

## Brand checks
- All copy in Spanish-LATAM. CTAs in brand voice ("Audite su stack").
- Mono-family Neue Montreal.
- Sharp 1px borders, zero soft shadows.
- Orange used only on: primary CTA, sparklines, active states, accent metrics.
- 8px on cards, 4px on buttons/inputs, 999px on status pills, 0px on imagery — all per geometry spec.

## Caveats
- No real source code was available — built from the brand spec.
- Sparklines are synthetic. Pull real metric series when available.
- Iconography is Lucide-style stroke icons drawn inline; CDN swap is trivial.
