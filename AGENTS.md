# NovelNest — agent guide

Frontend-only repo (React 19 + TS + Vite SPA). The Express/TypeScript backend is a
separate repo (linked in `README.md`); there is no server or DB code here.
All app code and commands live in `my-app/` — there is no root `package.json`.

## Commands (run from `my-app/`)

- `npm run dev` — Vite on :5173; `/api` is proxied to `VITE_BACKEND_URL` (default `http://localhost:3000`), so the backend must be running for API calls.
- `npm run build` — `vite build` only; it does **not** typecheck. Run `npx tsc --noEmit` separately (currently clean).
- `npm test` — Vitest (watch mode in a TTY). For one-off runs use `npx vitest run`, and `npx vitest run <file>` for a single test file. There are currently no test files in the repo; `src/setupTests.js` (jest-dom) loads via the `test` block in `vite.config.ts`.
- No lint/format script or config exists — don't invent one.
- Known harmless noise: Vite 8 prints a `configLoader: 'native'` warning about ESM syntax in `vite.config.ts` (no `"type": "module"`). Build still succeeds; don't chase it unless asked.

## Environment wiring (easy to get wrong)

- The real `.env` is at the **repo root**, not in `my-app/`: `vite.config.ts` sets `envDir: '../'` and `loadEnv(mode, '../', '')`. The empty prefix loads *all* root `.env` vars into the Vite config process — keep non-`VITE_` secrets (e.g. tokens for other services) out of that file; only `VITE_*` values reach the client.
- `VITE_BACKEND_URL` is used **only** as the dev proxy target in `vite.config.ts`. The client's API base URL is `VITE_API_URL` (`src/URLs.js`), defaulting to `""` (same-origin). Template: `my-app/.env.example` (note it omits `VITE_API_URL`).
- Production/Vercel: `vercel.json` only rewrites everything to `index.html` (required for `BrowserRouter` deep links) — it does **not** proxy `/api`. Deployed builds therefore need `VITE_API_URL` pointing at the backend, or a same-origin proxy in front.
- Root `.gitignore` is UTF-16LE-encoded and silently ineffective: the root `.env` is **not** ignored (verified with `git check-ignore`). Never `git add -A` blindly — check `git status` and keep `.env` out of commits. (`my-app/.gitignore` is UTF-8 and does cover `my-app/.env`.)

## Auth & API rules (preserve these behaviors)

- All HTTP goes through the shared axios instance in `src/api.ts` — don't add direct `axios`/`fetch` calls elsewhere. Its interceptor mints a **fresh Appwrite JWT on every request** (`account.createJWT()`) and silently continues unauthenticated if that fails.
- Identity comes from Appwrite sessions (`src/appwrite.ts`, `src/AuthContext.tsx`): on mount it calls `account.get()` then `GET /api/auth/me` to set `isAuthenticated`. `src/App.tsx` blocks rendering on that `isLoading` check, and all routes except `/login`, `/reset-password`, and `*` sit behind `PrivateRouter` (`src/PrivateRouter.tsx`). The `Header` renders only when authenticated.
- Login/register first call `account.deleteSession("current")` to avoid Appwrite's `user_session_already_exists` 401 — keep that ordering. Register posts to the backend (`POST /api/auth/register`) **before** creating the Appwrite session.
- `localStorage` (`src/storage.ts`, keys `auth:v1`/`username:v1`) stores only `{user_id, access: "appwrite-session"}` and the username — never a JWT. Some pages read `getStoredAuth()?.user_id`; treat that id as UI state, not a credential (the backend must authorize from the JWT).
- Backend response envelopes are not normalized: call sites defensively unwrap (`response.data?.data || response.data.user || response.data`, arrays vs single objects). Keep that tolerance when editing endpoints and verify shapes against the backend repo.

## Codebase quirks

- Routes in `src/App.tsx` are `React.lazy` chunks inside `Suspense`; new pages should follow that pattern and be added inside/outside `ProtectedRoute` deliberately.
- Styling is plain global CSS, no modules/Tailwind: `src/index.css` (from `main.tsx`), then `src/App.css` + `src/styles.css` (from `App.tsx`, order matters), plus per-component files like `src/LoginSignup/loginstyle.css`. Watch for class-name collisions.
- Mixed JS/TS legacy files remain (`src/URLs.js`, `src/setupTests.js`, `src/reportWebVitals.js`); `tsconfig.json` has `strict: true`, `allowJs: true`, `checkJs: false`. Write new code in TS.
- `src/decodeJWT.ts` and `src/reportWebVitals.js` are unused dead code — don't build on them. `public/index.html` is a stale CRA leftover; the Vite entry is `my-app/index.html` (root).
- Assets exist in both `public/Assets/` (served at `/Assets/...`) and `src/Assets/` (bundled imports) — check which one a given reference uses before adding/duplicating files.
