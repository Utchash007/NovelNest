---
name: NovelNest
description: Garden-inspired editorial reading room with warm paper, moss-green controls and real novel covers.
colors:
  paper: "oklch(97.6% 0.015 90)"
  paper-2: "oklch(92.6% 0.030 90)"
  paper-3: "oklch(89% 0.034 90)"
  ink: "oklch(23% 0.050 152)"
  ink-2: "oklch(33% 0.048 150)"
  muted: "oklch(46% 0.034 142)"
  rule: "oklch(83% 0.024 112)"
  rule-2: "oklch(56% 0.042 138)"
  accent: "oklch(46% 0.135 142)"
  accent-2: "oklch(86% 0.075 128)"
  accent-ink: "oklch(97% 0.015 95)"
  focus: "oklch(46% 0.135 142)"
  feature: "oklch(92.6% 0.039 117)"
  sheet: "oklch(99% 0.01 90)"
  hover: "oklch(37% 0.098 145)"
  error: "oklch(46% 0.17 27)"
  success: "oklch(43% 0.12 150)"
typography:
  display:
    fontFamily: "Vollkorn, ui-serif, Georgia, serif"
    fontSize: "2.488rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Vollkorn, ui-serif, Georgia, serif"
    fontSize: "1.2rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
rounded:
  card: "4px"
  control: "8px"
  pill: "999px"
spacing:
  "3xs": "2px"
  "2xs": "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  "2xl": "64px"
  "3xl": "96px"
  "4xl": "144px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 24px"
  button-primary-hover:
    backgroundColor: "{colors.hover}"
  input:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
---

# Design System: NovelNest

## Creative North Star: The Garden Reading Room

A quiet, editorial web-novel library. Warm ivory paper replaces the old saturated green canvas; deep leafy ink, moss accents, restrained borders, and book-cover photography make discovery and long reading comfortable. The Garden theme now applies throughout the app, including the trending feature (the old Hum slider exception is retired). The implementation in **my-app/src/tokens.css** is authoritative.

## Color and typography

- Warm paper is the page surface, paper-2/3 provide graduated wells and loading states, and near-white sheet is used for fields/dropdowns.
- Moss accent is reserved for primary actions, selected states, links/focus and ratings; use accent-ink over accent. Hover uses deeper green. Tints are translucent moss and clay; semantic error/success colors always accompany text.
- Vollkorn at 600 for the editorial hierarchy, novel names and reading prose. The feature headline starts at 2.986rem; display 2.488rem, section 1.728rem and title 1.2rem. Hanken Grotesk for UI, metadata, fields and actions (1rem body, 0.875rem labels). Use system serif/sans fallbacks; never use text embedded in illustration for UI.
- Hairline separators (1px), 4px cover corners, 8px controls, pill buttons/tags and 16px auth/filter panels. Reserve the panel shadow for floating sheets; avoid heavy card shadows.

## Layout and responsive navigation

- Center content in a 1280px container with 48px gutters, 24px below 60rem and 16px below 40rem.
- Shared masthead: logo, Home/Novel List/Advanced Search navigation, search field and profile. Below 55rem move navigation to its own row; compact at 40rem, remove nav icons below 23rem. Keep keyboard focus, native labels, 44px controls and profile access.
- Trending feature starts the home page. One active slide, text on the left with real cover on the right; the dithered edge is applied using src/Assets/dither.svg. At 760px and below stack the cover above controls and title. Thumbnails select a slide, arrows navigate, manual pause can resume, hover/focus pause autoplay, and reduced motion disables it. Clamp only synopsis, never essential title/action.
- Genre shelves have 5 columns on wide screens, 4 at 1050px, 3 at 760px, 2 at 540px; Continue Reading uses 3, 2 and then 1 row/card columns. Use real catalog covers and local fallback assets only when imagery fails. Continue Reading links directly to the saved chapter.
- Catalog views share title, result count, genre tags, loading/empty/error states and grid; preserve search filters and accessible cover/title links.

## Novel and reading views

- Detail uses a cover adjacent to title, metadata and synopsis; on compact widths adapt the grid; bookmark and rating controls sit under a divider. Rating visual has five native radio choices, labelled on the 10-point scale (API receives half that value).
- Chapter index uses ruled rows with chapter numbers, titles, and actionable links. Reader content is a single 42rem maximum column: Vollkorn 1.25rem, line-height 1.8, compact screen size 1.125rem. Previous, Next, and Back to chapters preserve the reading path; chapter changes open at the top.
- Keep focus-visible outlines and reduced-motion handling. A formal accessibility conformance target is not yet adopted.

## Account and profile

- Landing artwork: public/Assets/reading-hill.png, a dithered anime-inspired seaside reading illustration. Desktop places the pale auth sheet on its right; portrait/narrow screens stack artwork above the form so controls don't cover the image.
- Brand is NovelNest; the existing logo asset is cropped consistently with Brand.tsx and index.css. Sign-in and reset share the same sheet styling. Labels, pending states, errors and recovery confirmation must remain explicit.
- Reader/Author is a visible registration choice but not saved by the backend. Profile editing remains disabled with an explanatory note until a supported backend route is available. Do not introduce fake content, pricing, metrics or invented account capability.

## Implementation references

- my-app/src/tokens.css, base.css, index.css: tokens, typography, sizing, focus and motion.
- my-app/src/App.css and styles.css: masthead, filters, carousel and shelves.
- my-app/src/template/catalog.css and src/reader.css: catalogs, novel details, reader.
- my-app/src/LoginSignup/loginstyle.css: landing, auth, profile and 404.
