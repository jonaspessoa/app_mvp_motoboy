# Moto Radar — MVP v2 (base Figma "Moto Radar — MVP")

Web app mobile-first, **sem build** (HTML + ES modules). Deploy direto na Vercel (Framework: *Other*, sem build command, output vazio).

## Estrutura
- `css/tokens.css` — tokens Tech Urbano (dark + claro) vindos do Figma
- `css/app.css` — componentes (botão, campo, chip, pill, card, item, tab bar, estados)
- `js/data.js` — camada de dados atrás de `getRegioes()` (trocar por `fetch` da API; campos: region_id, metric_type, level, data_status, updated_at, sample_size, source_label, confidence)
- `js/views.js` — telas e estados (loading, erro, dados insuficientes) · `js/main.js` — rotas, auth simulada, GPS, offline
- `js/map.js` — Leaflet + Carto (CDN) com fallback SVG · `js/core.js` — store, tema, `track()` (ponto de ligação do PostHog)
- `sw.js` + `manifest.webmanifest` — PWA básico

## Regras
Todo número é rotulado como estimado/observado/previsto; dados atuais são **demonstrativos**; localização não vai para analytics.

## Rodar local
`python3 -m http.server 8000` e abrir http://localhost:8000 (módulos ES não funcionam em file://).
Para ver o estado de erro: `/?erro=1#/explorar`.

## Pendências
Conferir fidelidade tela a tela com o Figma, ícones PWA, PostHog, backend real (Supabase), login de verdade.
