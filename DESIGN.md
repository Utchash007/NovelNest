---
name: NovelNest
description: A cozy, curated reading library for discovering novels by genre.
colors:
  paper: "oklch(97% 0.012 95)"
  paper-2: "oklch(94.5% 0.018 95)"
  card: "oklch(98.8% 0.007 95)"
  ink: "oklch(20% 0.014 255)"
  ink-2: "oklch(29% 0.014 255)"
  muted: "oklch(47% 0.014 255)"
  rule: "oklch(87% 0.016 95)"
  pear: "oklch(87% 0.175 96)"
  pear-deep: "oklch(72% 0.16 92)"
  action-blue: "oklch(50% 0.17 250)"
  coral: "oklch(70% 0.2 22)"
  error: "oklch(52% 0.19 27)"
  success: "oklch(50% 0.12 150)"
  focus: "oklch(50% 0.17 250)"
typography:
  display:
    fontFamily: "Chillax, ui-rounded, ui-sans-serif, sans-serif"
    fontSize: "1.728rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Chillax, ui-rounded, ui-sans-serif, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: "Chillax, ui-rounded, ui-sans-serif, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label-mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  card: "24px"
  stock: "16px"
  input: "14px"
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
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.paper}"
    rounded: "8px"
    padding: "12px 40px"
  button-primary-hover:
    backgroundColor: "{colors.action-blue}"
  input:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "12px 16px"
  nav-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "12px 24px"
  nav-link-active:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.paper}"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
---

# Design System: NovelNest

## Overview

**Creative North Star: "The Cozy Reading Nook"**

NovelNest is a warm, rounded reading room. Cream paper surfaces and ink text set a quiet page-under-lamplight calm, while a single confident blue carries every primary action and a pear-yellow accent marks the moments that belong to the reader — trending labels, ratings, and selection. Corners are generous, shadows are soft and lifted, and type is a rounded sans that reads like a well-kept paperback rather than a dashboard.

The system is deliberately light-only: `color-scheme: light` is declared in `tokens.css`, and the warm paper background is an intentional Hum-theme commitment, not an unfinished dark-mode placeholder. Discovery is curated — a trending slider over real covers, then genre shelves — so imagery is always real novel artwork, never decoration standing in for content.

**Key Characteristics:**

- Warm cream paper canvas with ink text; one blue action color, one pear accent.
- Rounded geometry everywhere: pill controls, 24px cards, soft lifted shadows.
- Chillax rounded sans for display and body; Geist Mono reserved for utility glyphs.
- Real covers and real catalog data as the signature imagery.

## Colors

A warm paper light theme with ink text, one action blue, and a pear-yellow accent reserved for reader-owned moments.

### Primary

- **Action Blue** (oklch(50% 0.17 250)): Primary buttons, active navigation, links that carry the main action, the auth toggle panel, and the focus ring (`--color-focus` holds the same value).
- **Pear** (oklch(87% 0.175 96)): The theme accent — selection, caret, slider genre labels, rating stars, status dot neighbors. Pair with ink text (`--color-accent-ink`, oklch(20% 0.014 255)), never white.

### Secondary

- **Coral** (oklch(70% 0.2 22)): Small circular icon badges in the profile menu.
- **Pear Deep** (oklch(72% 0.16 92)): Deeper pear for text-on-paper moments that need more weight than Pear.

### Neutral

- **Paper** (oklch(97% 0.012 95)): Page canvas and light text on ink/blue.
- **Paper 2** (oklch(94.5% 0.018 95)): Input fields and raised wells.
- **Card** (oklch(98.8% 0.007 95)): Card and panel surfaces on Paper.
- **Ink** (oklch(20% 0.014 255)): Header/nav surfaces and primary text.
- **Ink 2** (oklch(29% 0.014 255)): Secondary surfaces and menu pills.
- **Muted** (oklch(47% 0.014 255)): Secondary text and placeholder text (clears 4.5:1 on Paper 2).
- **Rule** (oklch(87% 0.016 95)): Hairline borders.

### Semantic

- **Error** (oklch(52% 0.19 27)): Form errors. Always paired with text, never color alone.
- **Success** (oklch(50% 0.12 150)): Successful recovery/reset confirmations and the reset success action.

### Named Rules

**The Light-Only Rule.** The theme is light by declaration (`color-scheme: light`); do not add a dark variant or invert mechanically. The cream paper is the committed Hum palette, not a missing dark mode.

**The One Blue Rule.** Action Blue owns primary actions, active nav, and focus. Pear never fills a primary button; it marks selection and reader-owned state (rating, trending label, bookmark active state).

## Typography

**Display / Body Font:** Chillax (`--font-display` and `--font-body` are the same rounded sans), with ui-rounded/system fallbacks. **Label-Mono Font:** Geist Mono for utility glyphs such as slider arrows.

Chillax's rounded terminals keep long chapter reading friendly and shelves scannable; headings use tight tracking (-0.03em) and balanced wrapping so long novel titles break cleanly.

### Hierarchy

- **Display** (Chillax 600, 1.728rem, line-height 1.05, tracking -0.03em): Page h1 titles only.
- **Title** (Chillax 500, 1.25rem, line-height 1.2): Card titles (h3) and the "Synopsis"/"Chapters" h2s.
- **Body** (Chillax 400, 1rem, line-height 1.55): Reading text, prose capped near 65ch.
- **Label-Mono** (Geist Mono 400, 1rem): Icon-like utility text only, never body copy.

Section headings on the homepage are h2 at 2rem/500 inside `.heading`; the slider headline is a deliberate display exception at 100px, stepping to 40px at ≤1200px.

## Layout

A centered container (max 1440px) with a 64px gutter that steps to 24px at ≤60rem and 16px at ≤40rem. Homepage rhythm is slider, then bordered genre fields (`--color-sugar` tint, 1px Rule border, 12px radius) each holding a 3-column card grid that steps to 2 columns at ≤900px and 1 column at ≤560px. Spacing follows the token scale (4/8/12/16/24/40/64/96px) with tight groups inside components and generous separation between sections. Breakpoints in use: 1200px (slider), 900px (card grid), 640px (auth screens stack to one column), 560px (card grid single column), plus the 60rem/40rem gutter steps.

## Elevation & Depth

Elevation is a soft ambient lift, never hard offset shadows: one declared shadow per surface, paired with tonal layering (Paper → Card → Paper 2) rather than borders under shadows.

**Shadow Vocabulary:**

- `--shadow-card`: `0 1px 2px oklch(20% 0.014 255 / 0.06), 0 12px 28px -14px oklch(20% 0.014 255 / 0.22)` — cards, dropdowns, raised panels.
- `--shadow-paper`: layered drop-shadows ending `6px 14px 16px oklch(20% 0.014 255 / 0.13)` — the auth card.

## Shapes

Generously rounded: cards 24px, stock surfaces 16px, inputs 14px, small controls 8px, pills 999px for menu rows and chips. The auth toggle panel keeps its signature asymmetric radius (150px/100px split) on desktop and squares off into the card on phones. Borders are 1px Rule hairlines; icon badges are true circles.

## Components

**Primary buttons** — Action Blue fill, Paper text, 8px radius, 12px top/bottom padding (40px sides on auth submits), 600 weight. Hover darkens via an ink-mixed blue and lifts 1px; focus uses the global 2px Action Blue `:focus-visible` outline; disabled buttons drop to 55% opacity with a not-allowed cursor.

**Inputs and search** — Paper 2 fill, no border, 14px radius, 12px/16px padding; placeholders in Muted at full opacity. Every input carries a real `<label>` (visually hidden where the placeholder shows). Mobile inputs are ≥44px tall at 16px to prevent iOS focus zoom.

**Novel cards** — cover image (328/200 aspect, 1.5rem radius) over an ink header band; genre + title panel rides below and rises on hover, keyboard focus-within, and permanently on touch (`hover: none`). "Read More" is a real link named "Read {title}".

**Trending slider (signature)** — full-bleed active cover with ink gradient scrim, "Trending" pear label, oversized title, and intro; thumbnails are real buttons with slide names. Autoplay pauses on hover/focus and never runs under reduced motion.

**Navigation and profile menu** — ink header and nav bar, Paper links with a 12px/24px pill hit area; active/hover fills Action Blue. The profile button is a real button with `aria-expanded`; menu rows are full-width pills with coral circular icon badges.

**Auth screens** — split card: form half (Paper/Card) against an Action Blue toggle half with Paper text and outlined ghost button. Under 640px the card stacks: active form full-width, mode switch as a panel below.

**Rating and bookmark** — five native radio stars filled Pear when selected (Paper 3 when not); bookmark is a toggle button with `aria-pressed` and a Save label.

## Do's and Don'ts

### Do:

- **Do** use Action Blue for primary actions, active nav, and focus rings — and nothing else at that saturation.
- **Do** keep surfaces on the Paper/Card/Paper 2 tonal steps and text in Ink/Ink 2/Muted.
- **Do** pair Pear with ink text; reserve it for selection, ratings, and trending labels.
- **Do** give every interactive element a visible `:focus-visible` state and a real accessible name.
- **Do** keep card content reachable without hover: `:focus-within` on desktop, always visible on touch.
- **Do** use the semantic Error/Success tokens for form states, announced via live regions.

### Don't:

- **Don't** add a dark-mode variant or invert the palette; the theme is light-only by declaration.
- **Don't** hard-code colors in TSX inline styles; use the tokens in `tokens.css`.
- **Don't** fill primary buttons with Pear — blue is the house primary action color.
- **Don't** hide functionality behind hover-only reveals, `opacity: 0` focusable panels, or placeholder-as-label forms.
- **Don't** use `!important` to win cascade fights in component styles; fix specificity instead.
- **Don't** substitute stock decoration for real covers; imagery is the backend catalog or a bundled fallback.
