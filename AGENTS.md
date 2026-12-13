# Streamco Client: Codex Project Guide

## Purpose and scope
This repository is the browser client for Streamco, a multi-role live-streaming platform. It is a Next.js App Router application for viewers/users, channel creators, advertisers, and administrators. It communicates with a separate API server. Treat the checked-in implementation as authoritative when it differs from this guide or README.

## Stack and conventions
- Next.js 16 App Router, React 19, TypeScript strict mode, Tailwind CSS 4.
- Redux Toolkit and React Redux provide shared state; RTK Query service modules live under `lib/service`.
- Axios helpers are in `lib/axios.ts` and `lib/axiosBaseQuery.ts`.
- Forms use React Hook Form, Zod, and `@hookform/resolvers`.
- UI primitives are split among `components/atoms`, `components/ui`, then composed as molecules, organisms, and templates.
- Use the `@/*` TypeScript alias for imports from the project root. Keep route-specific page composition in `app/` and reusable business UI in `components/` or `features/`.
- Follow existing naming and formatting in neighboring files. Avoid broad unrelated refactors.

## Architecture map
- `app/`: App Router pages/layouts. Route groups `(auth)` and `(user)` do not affect URLs. Additional route areas are `/admin`, `/advertiser`, and `/channel/[id]`.
- `app/providers.tsx`: application providers and shared client setup; `app/layout.tsx` is the root shell.
- `components/`: shared UI organized by atomic level and domain (`admin`, `advertiser`, `auth`, `channel`, `user`).
- `features/<domain>/validators`: Zod schemas and form validation for auth, user, channel, and admin flows.
- `lib/service`: API service definitions grouped by auth, user, admin, advertiser. `lib/store.ts` and `lib/slice/authSlice.ts` define Redux store/auth state.
- `lib/interfaces`, `lib/types`: API contracts and domain types. Keep API payload/response types explicit and aligned with service usage.
- `constants/routers`: canonical route constants by domain; `constants/enums` and `constants/role.enum.ts` hold shared domain values.
- `proxy.ts`: request-time token and role based routing. `lib/jwt.ts` verifies/decodes JWT payloads for this proxy flow.
- `public/`: logos and social-provider assets.

## Route/domain guide
- Auth: `app/(auth)` includes login, signup, advertiser signup, OTP verification, and password reset. Auth UI lives under `components/organisms/auth` and auth requests/validation under `lib/service/authApi.ts`, `features/auth`, and `lib/interfaces`.
- User/viewer: `app/(user)` has home, feed, help, feedback, channel creation, and settings. Shared settings/profile UI is in `components/organisms/user` and `components/molecules/user`.
- Creator/channel: `app/channel/[id]` contains dashboard, earnings, history, posts, scheduled lives, calendar, and profile settings. Channel scheduling schemas are under `features/channel/validators`; UI is in `components/organisms/channel` and `components/molecules/channel`.
- Advertiser: `app/advertiser` covers dashboard, banners, sponsored content, wallet, scheduled lives/auction, settings, help, and feedback. Services are under `lib/service/advertisre-api` (keep the existing directory spelling unless deliberately migrating all imports).
- Admin: `app/admin` covers dashboard, users, advertisers, channels, categories, and earnings. Admin services are under `lib/service/admin-api` and admin UI in `components/{organisms,molecules}/admin`.

## API and authentication behavior
- `next.config.ts` rewrites `/api/:path*` to `http://localhost:3001/api/:path*` in the current configuration. Preserve the API path contract and inspect the service/base-query helpers before changing request behavior.
- `proxy.ts` reads the `refreshToken` cookie, allows refresh-token requests through, redirects unauthenticated users to role-appropriate login/onboarding paths, and checks role-protected route areas using `ROLE` and route constants.
- When changing auth, examine `proxy.ts`, `lib/jwt.ts`, `lib/slice/authSlice.ts`, `lib/service/authApi.ts`, and relevant route constants together. Never put secrets in client code or `NEXT_PUBLIC_*` values unless they are intentionally public.
- Do not assume a README env example reflects the current rewrite configuration; confirm actual callers and runtime config first.

## Change workflow
1. Read the target page, its layout, dependent components, service, types, validator, and route constants before editing.
2. Reuse existing domain components and schemas. Keep server/client component boundaries deliberate; browser hooks, Redux hooks, and event handlers require client components.
3. Preserve accessibility: labels, keyboard operation, focus behavior, useful errors, and semantic controls.
4. Handle loading, empty, success, and error states consistently with nearby pages. Avoid hardcoded API data when the domain service already exists.
5. Keep TypeScript strict; do not paper over mismatched API shapes with `any` or unsafe casts.
6. Do not add dependencies unless the task needs them and the existing stack cannot solve it.
7. Do not edit `.env` or expose credentials. `.env` is excluded from Graphify; treat its contents as secret.

## Commands
- `npm run dev` — local Next.js development server.
- `npm run build` — production build.
- `npm run start` — serve a production build.
- `npm run lint` — ESLint.

Run checks relevant to the requested change and report their actual result. Do not claim a check passed if it was not run.

## Repository-specific cautions
- The README's sample structure (`src/...`) is stale: this repository keeps `app`, `components`, `features`, `lib`, and `constants` at the root.
- Route structure and canonical paths are represented in `constants/routers`; prefer these constants over duplicated string paths where practical.
- Preserve current multi-role navigation and redirect behavior when changing layouts or route guards.
- Generated Graphify artifacts live under `graphify-out/`; do not hand-edit generated JSON/HTML as source code.
