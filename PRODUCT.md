# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Signed-in web-novel readers. Their job is discovering their next novel and continuing serialized reading — browsing curated front-page selections, finding novels by genre or search, opening a novel's chapters, and returning to where they left off via reading history and bookmarks. Signing up offers a Reader/Author choice, but today's routes implement the reader experience only; author publishing is not part of the current product (open decision, see Capabilities and Constraints).

## Product Purpose

NovelNest is a login-gated novel-reading web app. It exists to help a reader choose what to read next and keep reading without losing their place: trending and genre shelves surface novels, search and an advanced genre filter narrow the catalog, and history, bookmarks, and ratings persist the reader's personal library across sessions. Success means a returning reader can find their next chapter quickly; no numeric success metric has been established yet.

## Positioning

Curated trending discovery. The front page leads with a top/trending novel slider and genre shelves (Action, Adventure, Fantasy, Isekai, Slice of Life), so the product's claim is a maintained, browseable shortlist of what to read next rather than a raw, uncurated catalog dump.

## Operating Context

Used in a web browser on desktop and phone form factors (the UI is responsive). The frontend is a standalone repo (`my-app/`, React 19 + TypeScript + Vite); catalog, chapter, bookmark, rating, and auth/profile data come from a separate Express/TypeScript backend over its HTTP API, with identity provided by Appwrite email sessions. All content routes require sign-in; only login, password reset, and the 404 page are public.

## Capabilities and Constraints

Confirmed functionality:

- Email registration and sign-in via Appwrite, password-recovery email, and password reset.
- Homepage with trending slider, per-genre novel shelves, and Continue Reading from reading history.
- Full novel list, text search, and advanced genre-filter search.
- Novel pages with synopsis, author/status metadata, chapter list, bookmark toggle, and user star rating.
- Chapter reading view with previous/next navigation.
- Bookmarks list and profile editing.
- Remote cover images with automatic fallback to bundled local cover assets when a remote image fails.

Durable technical constraints (preserve these behaviors in future work):

- Frontend-only repository: no server or database code lives here; the backend is a separate repo.
- All HTTP goes through the shared client, which attaches a freshly minted Appwrite JWT to every request; backend authorization comes from that token, never from locally stored user ids.
- Appwrite session ordering is load-bearing: an existing current session is deleted before login/register, and registration posts to the backend before the Appwrite session is created.
- Backend response envelopes are not normalized, so call sites must keep defensively unwrapping list/object payloads.
- Key terminology: novel, chapter, genre shelf, Continue Reading, bookmark, rating (the UI collects a 10-point input that is converted to the database's 5-star scale).

Explicitly undecided:

- Whether the signup "Author" choice gains publishing/management features (currently no such routes exist).
- Any numeric success or engagement metric.
- A formal accessibility standard or target (see Accessibility & Inclusion).

## Brand Commitments

- Product name: **NovelNest** (logo assets in `my-app/public/Assets/`, e.g. `NovelNestLogo.png` and `logo.png`).
- The Reader/Author choice at signup is part of the current registration experience.
- Real catalog data and real cover images from the backend are the product's content; bundled images serve only as fallbacks.

## Evidence on Hand

- Live backend catalog content: novel titles, intros, ratings, and cover images served by the backend API (e.g. Action-genre novels rendered on the production homepage).
- Bundled fallback cover assets under `my-app/public/Assets/` and `my-app/src/Assets/` (`img1`–`img5`, `novel1`/`novel2`, `profile-pic.png`).
- Project documentation: `README.md` (features, stack, setup) and `AGENTS.md` (commands, environment wiring, auth/API invariants) at the repo root.
- Absences to respect: no testimonials, case studies, press coverage, pricing, or usage metrics exist — do not fabricate any.

## Product Principles

1. **Discovery first.** The trending slider and genre shelves are the front door; a reader should see what to read next within moments of landing.
2. **Continuity of reading.** History, bookmarks, and ratings keep the reader's place and library intact across sessions, so returning is picking up, not searching again.
3. **An unbroken path into the text.** Novel page to chapter list to previous/next chapter should never dead-end or require leaving the signed-in library.
4. **Real catalog, honestly presented.** Show the backend's actual titles and covers; fall back gracefully when a remote cover fails rather than showing broken or placeholder imagery as if it were content.

## Accessibility & Inclusion

No accessibility standard has been formally adopted yet — this is an open decision, not a commitment. Existing code signals include a global `:focus-visible` outline, a `prefers-reduced-motion` media query, and labelled controls on some (not all) forms; a recent audit found significant gaps in keyboard operability and form labelling, so an accessibility target should be decided before a standard is recorded here.
