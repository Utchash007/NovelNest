# NovelNest redesign handoff

The Garden redesign and final local validation are complete on branch redesigned_v2. The branch is the publication target; this report does not assert deployment. Keep main unchanged.

## Pending checklist (completed locally on December 30, 2026)

- [x] **Chapter navigation:** Isolated Edge and Vitest verified first/middle/last chapter navigation, Previous, Next, Back to chapters (four sorted fixture chapters), scroll-to-top, saved history and Continue Reading link. The API fixture covers rank and legacy chapter response shapes; history/read-count requests were mocked.
- [x] **Signed-in and guest screens:** Headless Edge tested the actual SPA at 1440x900, 390x844, and 320x844. Reviewed home, Novel List, disabled Edit Profile, sign-in and reset; covers loaded, long-title carousel controls and compact search fit, no horizontal overflow. Thumbnail/arrow selection, pause/resume, focus, reduced motion and logo crop verified. External requests were blocked; font fallbacks may be used. Sixteen viewport screenshots are in my-app/.hallmark/shots/final-mocked/, and the local repeatable runner is my-app/.hallmark/final-mocked.cjs (uses existing Puppeteer Core).
- [x] **Regression coverage:** Added my-app/src/__tests__/redesign.test.tsx. 15/15 passed: account forms including pending/failure and mocked recovery/reset, disabled profile updates, genre-only filters, full catalog, first/middle/last navigation and resume, bookmark save/remove, rating conversion, thumbnail/arrow controls, and deterministic timer checks for hover/focus/manual pause/resume and reduced motion. No live accounts, mail or data writes.
- [x] **Design documentation:** Replaced obsolete Squeeze/pinned-Hum guidance in DESIGN.md with Garden tokens and responsive implementation, including Vollkorn/Hanken Grotesk, artwork, slider, shelves and reading column. Recorded local final review in the root Hallmark log.
- [x] **Final checks:** TypeScript no-emit, Vite production build, 15 Vitest regressions and git diff --check passed. Vite retained its known configLoader warning. The root .gitignore encoding was fixed without changing ignore rules; git check-ignore .env succeeds. Publication includes only intended source, assets, tests and documentation; local tooling, .env, Hallmark scratch/evidence, unrelated docs and lesson files are excluded.

## Remaining beyond the local checklist

Live demo/backend integration and deployment have not been rerun; browser data and Appwrite were isolated fixtures by design. The previous live demo observations below are historical. Author publishing, persistent role selection and profile update API remain outside the supported frontend capability. No changes to those product decisions.

## Already checked

- Signed into the deployed demo and inspected the original homepage, genre shelves, novel detail, and advanced filter. Reviewed the React components and checked the relevant backend contracts.
- Implemented the redesign across all 11 route views. The artwork is in `my-app/public/Assets/reading-hill.png` and the slider mask is in `my-app/src/Assets/dither.svg`.
- Tested local sign-in, registration and recovery form switching, the carousel, title search, novel detail, empty bookmarks, profile menu, and chapter resume. After the filter fix, selecting Action alone returned five novels. Unchecked genres and the legacy “ALL” placeholder are now omitted from the API request.
- Hallmark's local [before and after comparison](my-app/.hallmark/compare.html) covers sign-in, password reset, and the missing-page view. It records 5 floor findings reduced to 0 and 1 reflex finding reduced to 0. It retained 8 links, 14 fields, and 43 handlers. Three sign-in headings became new wording or body text. The recovery success message follows a real Appwrite request despite a static warning.

## Known limits

- The backend exposes no profile update route. Edit Profile is disabled with an explanation to prevent the old form from submitting password fields in a URL.
- Registration accepts email, password, and name only. The Reader/Author selector remains visible with a note that the demo does not save it.
- The local Vite proxy needs network access to the configured demo backend. A sandboxed run returned `EACCES` for `/api/auth/me`. Running Vite with network access resolved it. Node 26.15.1 was available through the installed NVM version directory when the default Node shim had no active version.
