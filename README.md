# Sima Tech — Design System (Vercel deploy)

Sitio estático con el sistema de diseño completo de Sima Tech: fundamentos, tokens, componentes y dos prototipos navegables.

## Qué incluye

- `index.html` — landing del design system (single-page, anchored sections)
- `styles.css` — estilos del sitio
- `colors_and_type.css` — **tokens** (colores, tipografía, espaciado, radios, motion)
- `fonts/` — Neue Montreal Light · Regular · Bold (.otf)
- `assets/` — logo + ejemplo real de glass card (oferta laboral)
- `prototypes/website/` — sitio público de marketing (React + Babel CDN)
- `prototypes/dashboard/` — tablero corporativo (React + Babel CDN)
- `vercel.json` — headers de caché y MIME types

## Secciones del sitio

1. **Marca** — cinco principios fundacionales
2. **Color** — paleta primaria 60/30/10 + neutrales
3. **Tipografía** — Neue Montreal, escala completa
4. **Tipografía editorial** — pareja recomendada (Tiempos Text / Source Serif 4) para long-form
5. **Espaciado & geometría** — escala 8pt + radios
6. **Componentes** — botones, campos, badges, superficies
7. **Glass & fotografía** — el caso del radio de 20px sobre foto cinemática
8. **Iconografía** — Lucide como sustitución
9. **Prototipos** — sitio público + dashboard, navegables

## Tipografía

- **Primaria — Neue Montreal** (Pangram Pangram) — se sirve localmente desde `fonts/`
- **Editorial — Tiempos Text** (Klim Type Foundry, paga) o **Source Serif 4** (Adobe, gratuita) — se carga desde Google Fonts
- El sitio detecta automáticamente si Tiempos está disponible (vía `@font-face` local) y cae a Source Serif 4 si no

## Estructura final

```
deploy-vercel/
├── index.html
├── styles.css
├── colors_and_type.css
├── vercel.json
├── README.md
├── fonts/
│   ├── NeueMontreal-Light.otf
│   ├── NeueMontreal-Regular.otf
│   └── NeueMontreal-Bold.otf
├── assets/
│   ├── sima-tech-logo.png
│   └── sample-oferta-laboral.png
└── prototypes/
    ├── website/
    │   ├── index.html
    │   ├── styles.css
    │   ├── components.jsx
    │   └── README.md
    └── dashboard/
        ├── index.html
        ├── styles.css
        ├── components.jsx
        └── README.md
```

## Cómo desplegar

### Opción 1 — drag & drop (lo más rápido)
1. Comprime esta carpeta en `.zip`
2. Entra a https://vercel.com/new
3. Arrastra el `.zip`
4. Listo — Vercel detecta sitio estático automáticamente y te da la URL pública

### Opción 2 — CLI
```bash
npm i -g vercel
cd deploy-vercel
vercel
```

### Opción 3 — GitHub
```bash
cd deploy-vercel
git init && git add . && git commit -m "design system v1.0"
gh repo create sima-tech-design-system --public --source=. --push
```
Después conecta el repo en Vercel — cada `git push` re-despliega automáticamente.

## URLs resultantes

Una vez desplegado:

- `https://<tu-dominio>/` — landing del design system
- `https://<tu-dominio>/prototypes/website/` — prototipo del sitio público
- `https://<tu-dominio>/prototypes/dashboard/` — prototipo del tablero

## Notas técnicas

- **Sitio 100% estático.** Sin build step, sin Node, sin runtime.
- Los prototipos usan **React 18 + Babel desde CDN**. La consola muestra un aviso sobre pre-compilar JSX en producción — es informativo. Para tráfico real conviene pre-compilar con esbuild o Vite (no urgente).
- Las fuentes `.otf` se sirven con `Cache-Control: immutable, max-age=31536000` (1 año) gracias a `vercel.json`.
- `cleanUrls: true` permite acceder a `/prototypes/website` sin el `.html` final.
- Tamaño total: ~3 MB (la mayor parte es la fuente Neue Montreal × 3 pesos + los .png).

## Iteración

Edita cualquier archivo y vuelve a desplegar. Si conectas el repo a Vercel, cada push redepliega.

Si quieres versionar el design system: bumpea el campo `v 1.0` en `index.html` y en el footer, y haz commit.
