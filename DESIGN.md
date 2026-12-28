---
name: NovelNest
description: A deep-green reading room for discovering novels by genre and continuing serialized reading.
colors:
  paper: "oklch(41% 0.100 154)"
  paper-2: "oklch(47% 0.105 154)"
  paper-3: "oklch(34% 0.090 156)"
  ink: "oklch(99% 0.005 90)"
  ink-2: "oklch(94% 0.020 120)"
  muted: "oklch(90% 0.030 150)"
  rule: "oklch(55% 0.100 154)"
  accent: "oklch(83% 0.115 56)"
  accent-2: "oklch(74% 0.150 46)"
  accent-ink: "oklch(30% 0.070 40)"
  focus: "oklch(88% 0.14 85)"
  card: "oklch(97% 0.012 85)"
  card-ink: "oklch(24% 0.05 160)"
  error: "oklch(52% 0.19 27)"
  success: "oklch(50% 0.12 150)"
typography:
  display:
    fontFamily: "Gabarito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.728rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Gabarito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  card: "24px"
  control: "16px"
  pill: "999px"
spacing:
  "2xs": "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  "2xl": "64px"
  "3xl": "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.control}"
    padding: "12px 40px"
  button-primary-hover:
    backgroundColor: "{colors.accent-2}"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-ink}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
  nav-link:
    backgroundColor: "{colors.paper-3}"
    textColor: "{colors.ink}"
    padding: "12px 24px"
  nav-link-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-ink}"
    rounded: "{rounded.card}"
---

# Design System: NovelNest

## Overview

**Creative North Star: "The Green Reading Room"**

NovelNest is drenched in forest green: the page ground is a real-chroma green (`--color-paper`) with warm-white ink, and every screen reads as a market stall for stories — trending covers set large, genre shelves in lighter green tiles, and juicy peach controls that are the only warm accent in the room. Gabarito 800 heads over Manrope 500/700 body make the catalog feel cheerful and direct rather than quiet or bookish. The theme is Squeeze, picked for the playful genre.

The system is a light scheme by declaration (`color-scheme: light` in `tokens.css`); the green ground is the committed palette, not a dark-mode surface. One exception is pinned by the product owner: the homepage hero slider keeps its previous Hum look — cream text, chillax display type, yellow accent — scoped under `.slider` using `--hero-*` tokens in `tokens.css`. Everything else uses Squeeze.

**Key Characteristics:**

- Drenched forest-green canvas with warm-white ink; peach controls with dark-brown ink.
- One warm-white raised card (`--color-card`) for content that must stay readable: novel detail, chapters, auth, profile, bookmarks.
- Gabarito 800 display over Manrope 500/700 body; no third face outside the pinned hero.
- Rounded geometry: 24px tiles/cards, 16px controls, pill chips and menu rows; 2px rules, shadows only on raised surfaces.
- Real covers and catalog data from the backend; bundled covers only as fallbacks.

## Colors

### Primary

- **Peach** (`--color-accent`, oklch(83% 0.115 56)): primary buttons, active nav, profile button, chosen states; always paired with `--color-accent-ink`.
- **Peach Deep** (`--color-accent-2`, oklch(74% 0.150 46)): hover/pressed step for peach controls only.
- **Accent Ink** (`--color-accent-ink`, oklch(30% 0.070 40)): text and icons on peach; never white on peach.

### Surfaces and neutrals

- **Paper** (oklch(41% 0.100 154)): page ground and body background.
- **Paper 2** (oklch(47% 0.105 154)): lighter green tiles, search input fill, menu pills.
- **Paper 3** (oklch(34% 0.090 156)): deep bands — header, footer-ish nav bar, chapter content, auth toggle panel, sunk wells.
- **Card** (oklch(97% 0.012 85)): the one warm-white raised surface for novel detail, auth card, profile edit, bookmark rows and filter overlay.
- **Card Ink** (oklch(24% 0.05 160)): all text and icons on the warm-white card, including links and headings.
- **Ink** (oklch(99% 0.005 90)): warm-white text on green surfaces.
- **Ink 2** (oklch(94% 0.020 120)) / **Muted** (oklch(90% 0.030 150)): secondary text on green; `--color-placeholder` is the darker placeholder on light fields.
- **Rule** (oklch(55% 0.100 154)): 2px borders and dividers on green surfaces; `--rule-hair` only between list rows.
- **Error / Success**: form errors and recovery confirmations, always paired with text and a live region.

### Named Rules

**The Green-Ground Rule.** Never a neutral page. White is only the warm-white card; grey does not exist. Bands are `--color-paper-2` or `--color-paper-3`, never white, grey, or peach.

**The Peach-on-Controls Rule.** Peach stays on controls: primary buttons, active nav, chosen rings, link hover underlines. Never peach body type and never a peach field.

**The Card-Itself Rule.** Any component that sits on `--color-card` must swap its text to `--color-card-ink`; the light `--color-ink`/`--color-muted` tokens are for green grounds only.

**The Pinned Hero Exception.** The `.slider` keeps the previous Hum palette and type (cream paper, navy ink, Chillax display, Geist Mono outlier, yellow accent) via `--hero-*` tokens scoped under `.slider`; do not extend that look to any other screen.

## Typography

**Display:** Gabarito 800 (`--font-display`), `--tracking-display` -0.025em, line-height 1.05, sentence case. **Body:** Manrope 500/700 (`--font-body`); links, labels and row titles at 700. **Pinned hero only:** Chillax 600/500 with Geist Mono outlier.

### Hierarchy

- **Display** (Gabarito 800, 1.728rem, line-height 1.05): page h1 titles.
- **Section** (Gabarito 800, 1.2rem): h2 headings ("Synopsis", "Chapters", shelf titles).
- **Title** (Gabarito 800, 1rem): card titles and h3s.
- **Body** (Manrope 500, 1rem, line-height 1.55): reading text, prose capped near 65ch; labels and controls at Manrope 700 one step smaller (0.875rem).

## Layout

Centered container (max 1440px, 64px gutter stepping to 24px at ≤60rem and 16px at ≤40rem). Homepage rhythm: pinned hero slider, then green-tile genre shelves each holding a 3-column card grid (2 columns ≤900px, 1 column ≤560px). Spacing follows the token scale (2/4/8/12/16/24/40/64/96/144px). Breakpoints: 1200px (slider), 900px (card grid), 640px (auth stack), 560px (card single column), 60rem/40rem gutters.

## Elevation & Depth

Depth comes from green lightness steps: page `paper` (bottom) → tiles `paper-2` → sunk wells `paper-3`. Shadows belong only to the warm-white `--color-card` and raised panels: `--shadow-card: 0 14px 32px -16px oklch(22% 0.05 160 / 0.5)`. Green tiles carry no border and no shadow; rules are 2px `--color-rule`.

## Shapes

24px card and tile radius (`--radius-card`), 16px controls (`--radius-control`), 999px pills (`--radius-pill`) for chips, menu rows and avatars. Auth toggle keeps its asymmetric radius on desktop and squares off on phones. Borders are 2px `--color-rule`; hairline rules only between list rows.

## Components

**Primary buttons** — Peach fill, `--color-accent-ink` text, 16px radius, Manrope 700; hover steps to `--color-accent-2`, active presses 1px; focus uses the 2px `--color-focus` outline. Secondary buttons are 2px ink-outlined with transparent fill.

**Inputs and search** — 2px `--color-rule` border at 16px radius; on the warm-white card, fill is `--color-well` with `--color-card-ink` text and `--color-placeholder` placeholder; on green, fill is `--color-paper-2` with `--color-ink` text. Every input has a real label; mobile inputs are ≥44px at 16px.

**Novel cards** — cover image (328/200 aspect, 24px radius) above a warm-white data panel (`--color-card`, `--color-card-ink`, `--shadow-card`) that rises on hover/focus-within and stays up on touch. Genre label in Manrope 700, Gabarito title; "Read More" is a real link named "Read {title}" with a peach hover underline.

**Trending slider (pinned hero)** — full-bleed active cover with Hum-era scrim, yellow "Trending" label, oversized Chillax title and intro; thumbnails are real buttons with slide names. Autoplay pauses on hover/focus and never runs under reduced motion. Do not restyle outside `.slider`.

**Navigation and profile menu** — deep-green header and nav bar (`--color-paper-3`) with warm-white links in 16px-radius pills; active/hover fills peach with accent ink. Profile button is a real button with `aria-expanded`; menu rows are 2px-rule pills carrying the icon at text size in currentColor.

**Auth screens** — one warm-white card beside a deep-green toggle panel with warm-white text and an outlined ghost button. Under 640px the card stacks with the active form above the mode switch.

**Novel, chapter and profile surfaces** — warm-white `.novel_container` with 24px radius and `--shadow-card`; chapter reading sits on the deep-green band with warm-white ink; profile edit uses the warm-white card with well-filled inputs and peach submit.

**Rating and bookmark** — five native radio stars filled peach when selected; bookmark is a toggle button with `aria-pressed` and a Save label.

## Do's and Don'ts

### Do:

- **Do** keep the page ground green and draw cards and bands from `--color-paper-2` / `--color-paper-3` / `--color-card`.
- **Do** pair peach with `--color-accent-ink` and use `--color-accent-2` only for hover/pressed.
- **Do** swap text to `--color-card-ink` inside every warm-white card.
- **Do** give every interactive element a visible `:focus-visible` state and a real accessible name.
- **Do** keep card content reachable without hover and use the semantic Error/Success tokens with live regions.
- **Do** leave the `.slider` hero exactly as pinned; scope any future hero work to `--hero-*`.

### Don't:

- **Don't** introduce a neutral/white page, grey text, or a peach band/type.
- **Don't** hard-code colours outside `tokens.css`; lift any needed value into the token block.
- **Don't** use a third font face outside the pinned hero (Gabarito + Manrope only).
- **Don't** add a dark-mode variant or invert the palette mechanically.
- **Don't** hide functionality behind hover-only reveals or placeholder-as-label forms.
- **Don't** substitute stock decoration for real covers; imagery is the backend catalog or a bundled fallback.
