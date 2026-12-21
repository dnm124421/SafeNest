---
name: "SurakshaSetu — Climate Risk & Safety"
description: "Warm, illustrated flat-vector safety system pairing approachable local landscapes with high-contrast, WCAG AA climate-risk guidance."
---

## Overview

SurakshaSetu turns local climate risks—heatwave, flash flood, air pollution, and drought—into clear, calm, actionable guidance for residents, commuters, farmers, and human coordinators across India. The visual language pairs a warm, friendly flat-illustration world (layered hills, low-rise neighbourhoods, rivers, banyan trees, and soft rim-lit silhouettes) with high-contrast, uncluttered safety information.

The illustration creates trust and approachability; the information layer creates safety. **The information layer always wins.** Every screen honours the 5-second rule: users immediately know (1) whether they are in danger, (2) what to do next, and (3) where to get help.

## Colors

The palette anchors on **Civic Cobalt** (`#1D4ED8`) for primary actions and navigation, grounded by cool slate neutrals (`#F8FAFC` light canvas, `#FFFFFF` cards, `#0F172A` ink) and a deliberate deep-night palette (`#0B1220` base, `#111B2E` cards) for dark mode and dusk/night sections.

- **Risk colours are strictly semantic.** Never use risk hues for decoration, and never communicate risk by colour alone—every risk badge pairs colour + icon + word (tick, info, triangle, octagon).
- **Caution yellow (`#FACC15`)** always carries dark ink (`#0F172A`) for WCAG AA contrast.
- **Scrims on artwork:** Any text placed over an illustration uses a dark or blue-indigo scrim so contrast always clears 4.5:1.

```yaml
colors:
  risk-safe: "#15803D"
  on-risk-safe: "#FFFFFF"
  risk-safe-container: "#DCFCE7"
  on-risk-safe-container: "#14532D"
  risk-caution: "#FACC15"
  on-risk-caution: "#0F172A"
  risk-caution-container: "#FEF9C3"
  on-risk-caution-container: "#713F12"
  risk-high: "#C2410C"
  on-risk-high: "#FFFFFF"
  risk-high-container: "#FFEDD5"
  on-risk-high-container: "#7C2D12"
  risk-severe: "#B91C1C"
  on-risk-severe: "#FFFFFF"
  risk-severe-container: "#FEE2E2"
  on-risk-severe-container: "#7F1D1D"
  dusk-deep: "#0F172A"
  dusk-mid: "#1E3A8A"
  dusk-glow: "#F59E0B"
  light:
    primary: "#1D4ED8"
    on-primary: "#FFFFFF"
    primary-container: "#DBEAFE"
    on-primary-container: "#1E3A8A"
    secondary: "#4D5B94"
    on-secondary: "#FFFFFF"
    secondary-container: "#E0E7FF"
    on-secondary-container: "#1E293B"
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#FFFFFF"
    surface-dim: "#E2E8F0"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8FAFC"
    surface-container: "#F1F5F9"
    surface-container-high: "#E2E8F0"
    on-surface: "#0F172A"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#CBD5E1"
    error: "#B91C1C"
    on-error: "#FFFFFF"
    error-container: "#FEE2E2"
    on-error-container: "#7F1D1D"
  dark:
    primary: "#93C5FD"
    on-primary: "#0F172A"
    primary-container: "#1D4ED8"
    on-primary-container: "#EFF6FF"
    secondary: "#A5B4FC"
    on-secondary: "#0F172A"
    secondary-container: "#312E81"
    on-secondary-container: "#E0E7FF"
    background: "#0B1326"
    on-background: "#F1F5F9"
    surface: "#131B2E"
    surface-dim: "#0B1326"
    surface-container-lowest: "#080E1A"
    surface-container-low: "#131B2E"
    surface-container: "#17233B"
    surface-container-high: "#1E293B"
    on-surface: "#F1F5F9"
    on-surface-variant: "#CBD5E1"
    outline: "#94A3B8"
    outline-variant: "#334155"
    error: "#FCA5A5"
    on-error: "#450A0A"
    error-container: "#7F1D1D"
    on-error-container: "#FEE2E2"
```

## Typography

**Noto Sans** (paired with **Noto Sans Devanagari** fallback for Hindi and Marathi) is used across all UI, headlines, and safety copy. Inside each display or section headline, one or two accent words switch to **Noto Serif Italic** (`font-accent italic`, or **Noto Serif Devanagari** with an underline swash in Hindi/Marathi) in the primary tint. Numbers, temperatures, and timestamps use **Spline Sans Mono** (`font-mono tabular-nums`).

- Hero headlines are weight 800, tight tracking (`-1%` to `-2%`), line-height `1.0` to `1.1` (`1.3` for Devanagari), maximum 3 lines.
- Eyebrow labels are `14px`, weight `600`, uppercase (`tracking-[0.12em]`), preceded by a short horizontal line.
- Body text is a minimum of `16px` (`16px`–`18px` regular, max 2 lines per block) so users outdoors on budget phones can read comfortably.
- Never use italic serif inside risk badges, SOS buttons, or emergency numbers.

```yaml
typography:
  statement-lg:
    fontFamily: "Noto Sans"
    fontSize: 128px
    fontWeight: 800
    lineHeight: 128px
    letterSpacing: -2.5px
  statement-lg-mobile:
    fontFamily: "Noto Sans"
    fontSize: 52px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: -1px
  display-lg:
    fontFamily: "Noto Sans"
    fontSize: 72px
    fontWeight: 800
    lineHeight: 76px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Noto Sans"
    fontSize: 42px
    fontWeight: 800
    lineHeight: 46px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Noto Sans"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 52px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Noto Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Noto Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  accent-display:
    fontFamily: "Noto Serif"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 52px
    letterSpacing: -0.5px
  title-lg:
    fontFamily: "Noto Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Noto Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Noto Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Noto Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Noto Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Noto Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Noto Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

A **Fluid Grid** on mobile (360px–390px, 16px page margins) scales to a **12-column Fixed-Max-Width Grid** (max 1280px, 24px–32px margins) on desktop (1440px). Everything aligns to an **8px spacing grid**.

- Touch targets for primary buttons, pills, checkboxes, and circular arrow buttons are at least **48px × 48px**.
- On mobile, hero illustrations stay compact so the first risk card or action sits above or immediately at the fold.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  section-lg: 64px
  page-margin: 16px
  page-margin-desktop: 32px
```

## Elevation & Depth

Surfaces separate primarily through **clean tonal contrast** (`#F8FAFC` background with `#FFFFFF` cards) and a subtle `1px` `outline-variant` border, paired with soft ambient shadows on floating controls and interactive cards. Over full-bleed landscape illustrations, frosted-glass overlays maintain high opacity (`bg-light-surface/90` or `bg-dusk-deep/85`) so text always passes WCAG AA.

## Shapes

Friendly, approachable geometry: cards use `12px` (`rounded-md`) or `24px` (`rounded-xl`) corners, while buttons, filter chips, and risk badges use **full pill** (`9999px`) shapes.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle and restrained—subtle scroll parallax on illustrated landscape layers and smooth hover-expand cards on desktop (maximum 2–3 animated elements per screen). All motion honours `prefers-reduced-motion` and disables automatically on low-power or data-saver devices. **Never animate risk badges, SOS buttons, emergency banners, or live numbers.**

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-expand:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, calm, direct, and plain-spoken. Every key sentence is short enough to be read aloud.
- **Action labels:** Use clear verb phrases ("Check my area", "Ask assistant", "Send report", "See my plan"), never vague labels like "Submit" or "OK".
- **Honesty & safety:** Sample data is clearly badged **Demo**. Offline views always display the **Saved** badge with a visible timestamp. Human coordinator approval is always credited on alerts.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
