---
name: "APP MOTO — Emerald & Slate"
description: "Sistema de design mobile-first moderno e minimalista para o aplicativo APP MOTO, focado em mobilidade urbana e entregas com alto contraste em emerald e slate."
---

## Overview

O sistema de design do **APP MOTO** foi criado para transmitir agilidade, confiança e clareza imediata para motociclistas entregadores em movimento. A estética combina **Minimalismo Funcional** com **Precisão Cartográfica**: superfícies claras e respiráveis em tons de slate frio garantem leitura rápida sob luz solar intensa, enquanto o verde emerald sinaliza oportunidades de entrega, rotas ativas e ações principais.

O público-alvo são motoboys que precisam tomar decisões rápidas entre corridas. Cada elemento visual prioriza hierarquia direta, alvos de toque generosos e zero ruído decorativo.

## Colors

A paleta combina o **Emerald** como cor primária de ação e sinalização de demanda com neutros **Slate** para tipografia, superfícies e estrutura cartográfica.

- **Primary (Emerald):** Guia o olhar para a ação principal ("Começar agora"), marca regiões de alta demanda no mapa e representa o ícone de localização da marca.
- **Neutral (Slate):** Estrutura o fundo limpo, textos de alta legibilidade (`on-surface`) e linhas sutis de mapa e divisores (`outline-variant`).
- **Semantic & Surface Tiers:** Superfícies escalonadas (`surface-container-lowest` até `surface-container-highest`) criam profundidade sutil sem depender de sombras pesadas.

```yaml
colors:
  emerald-accent: "#10B981"
  demand-high: "#DC2626"
  demand-medium: "#EA580C"
  demand-low: "#10B981"
  gps-blue: "#2563EB"
  light:
    primary: "#006948"
    on-primary: "#FFFFFF"
    primary-container: "#00855D"
    on-primary-container: "#F5FFF7"
    secondary: "#3E6753"
    on-secondary: "#FFFFFF"
    secondary-container: "#C0EDD3"
    on-secondary-container: "#446D58"
    tertiary: "#9B3E3B"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#BA5551"
    on-tertiary-container: "#FFFBFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8F9FF"
    on-background: "#0D1C2E"
    surface: "#F8F9FF"
    surface-dim: "#CCDBF3"
    surface-bright: "#F8F9FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#EFF4FF"
    surface-container: "#E6EEFF"
    surface-container-high: "#DCE9FF"
    surface-container-highest: "#D5E3FC"
    on-surface: "#0D1C2E"
    surface-variant: "#D8E6DC"
    on-surface-variant: "#3D4A42"
    outline: "#6D7A72"
    outline-variant: "#BCCAC0"
    inverse-surface: "#233144"
    inverse-on-surface: "#EAF1FF"
    inverse-primary: "#68DBA9"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#68DBA9"
    on-primary: "#003825"
    primary-container: "#25A475"
    on-primary-container: "#002114"
    secondary: "#A4D0B8"
    on-secondary: "#0C3726"
    secondary-container: "#28513E"
    on-secondary-container: "#97C2AA"
    tertiary: "#FFB3AE"
    on-tertiary: "#601214"
    tertiary-container: "#DD706B"
    on-tertiary-container: "#420004"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#051425"
    on-background: "#D5E3FC"
    surface: "#051425"
    surface-dim: "#051425"
    surface-bright: "#2C3A4D"
    surface-container-lowest: "#010F20"
    surface-container-low: "#0D1C2E"
    surface-container: "#122032"
    surface-container-high: "#1D2B3D"
    surface-container-highest: "#283648"
    on-surface: "#D5E3FC"
    surface-variant: "#3D4A42"
    on-surface-variant: "#BCCAC0"
    outline: "#87948B"
    outline-variant: "#3D4A42"
    inverse-surface: "#D5E3FC"
    inverse-on-surface: "#233144"
    inverse-primary: "#006C4A"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A tipografia combina **Wix Madefor Display** para títulos e marca (geométrica, firme e contemporânea) com **Instrument Sans** para textos de apoio, rótulos e botões (alta legibilidade em telas móveis). **Source Code Pro** é reservada para coordenadas, códigos ou métricas numéricas técnicas.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

O layout segue uma grade fluida **mobile-first** com largura base de 390px, margens laterais generosas de 24px e ritmo vertical baseado em múltiplos de 8px (com meio-passo de 4px para micro-ajustes). Em telas maiores, o conteúdo permanece centralizado em coluna única focada para preservar a ergonomia de leitura e toque.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

A hierarquia visual utiliza **camadas tonais e bordas sutis de baixo contraste**, evitando sombras pesadas que poluem mapas e interfaces móveis. Superfícies interativas (botões principais e cartões flutuantes sobre o mapa) usam contraste direto de cor ou sombras ambientais muito suaves e difusas em slate escuro com opacidade mínima.

## Shapes

Os cantos arredondados equilibram precisão técnica com amigabilidade móvel: botões principais e containers de mapa utilizam raios generosos (`lg` e `xl`), enquanto badges e indicadores usam formato pílula (`full`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

As animações são discretas, rápidas e funcionais. Feedback de toque em botões ocorre em 120ms com leve redução de escala (`scale-[0.98]`). Elementos do mapa (como pulsos suaves de zonas com alta concentração de pedidos) usam transições lentas e orgânicas de opacidade e escala, respeitando sempre `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  pulse-ambient:
    duration: 2400ms
    delay: 0ms
    timingFunction: ease-in-out
```

## Voice & Content Strategy

- **Tom de voz:** Direto, parceiro e prático — fala a língua de quem está na rua entregando, sem jargões corporativos ou promessas vagas.
- **Capitalização:** Sentence case em títulos, subtítulos e botões ("Começar agora", "Já tenho uma conta"). O nome da marca é grafado em caixa alta: **APP MOTO**.
- **Rótulos de ação:** Verbos claros que indicam o próximo passo ("Começar agora" para cadastro, "Já tenho uma conta" para login).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
