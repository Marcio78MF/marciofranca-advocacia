# AGENTS.md — Márcio Jr. França Advocacia Jurídica (`www.marciofranca.adv.br`)

## Stack & Build Verification
- **Stack:** Vite + React 19 + TypeScript + static prerendering (`scripts/prerender.mjs`), deployed on Vercel (`trailingSlash: true`).
- **Required verification command:** `npm run check && vite build && node scripts/prerender.mjs`
- **Public repository:** NEVER commit secrets, private credentials, or client data.

## Architectural Rules
1. `src/legal-content.ts` is the single source of truth for `office`, `social`, `pillars`, `privacy`, and `whatsappHref()`.
2. `src/App.tsx` and `scripts/prerender.mjs` automatically route and prerender every entry in `pillars`.
3. `src/Home.tsx` renders `pillars.slice(0, 4)` with the 4 images in `areaVisuals` and lists `pillars.slice(4)` under "Guias complementares". Never index `areaVisuals[i]` beyond index 3.
4. Whenever adding/removing a route in `pillars`, update `public/sitemap.xml` with the matching trailing-slash URL and `lastmod` date.

## Official NAP & Compliance (OAB Provimento nº 205/2021)
- **Name:** `Márcio Jr. França Advocacia Jurídica` · **OAB:** `OAB/AC 2.882`
- **Address:** `Av. Epaminondas Jácome, nº 2172, Cerâmica, Rio Branco/AC — CEP 69905-076`
- **Phone / WhatsApp:** `(68) 99951-1555` (`+5568999511555`)
- **Hours:** `Seg: 08h–18h · Ter e Qui: 08h–17h · Qua e Sex: 09h–17h · Sáb: 09h–14h`
- **Related domain:** `https://bpc.marciofranca.adv.br/` (keep `sameAs` and NAP aligned)
- **Tone:** Strictly informative, sober, no outcome promises, no "consulta gratuita", no superlatives, and no cookies/tracking banners unless Privacy Policy is updated accordingly.
