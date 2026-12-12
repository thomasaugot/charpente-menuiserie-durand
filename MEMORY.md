# Charpente Menuiserie Durand Memory

## Project
- Name: Charpente Menuiserie Durand (marketing site of a carpentry and joinery company, Loire-Atlantique)
- Domain: https://www.cmdurand.fr (the canonical URL lives in `config/app.config.ts`, nowhere else)
- Default locale: fr
- Locales: fr only
- i18n enabled: no (all copy is plain French in `constants/`, no next-intl, no locale folders)
- Hosting: Vercel (site and environment variables). The domain is at O2switch, see README.md.
- Database / CMS / auth: none
- Contact form: EmailJS, sent from the browser (`services/contact-email.ts`)

## Environment variables (names only, values live on Vercel)
- `NEXT_PUBLIC_SERVICE_ID`
- `NEXT_PUBLIC_TEMPLATE_ID`
- `NEXT_PUBLIC_PUBLIC_KEY`
- All three are read in `config/app.config.ts` and nowhere else. Do not rename them: they are already set on Vercel.

## Stack
- Next.js 16 (App Router), React 19 with the React Compiler, TypeScript 6, Tailwind v4 (CSS only)
- GSAP through `@/lib/gsap` (never imported anywhere else), Lenis through `@/lib/lenis`
- EmailJS (`@emailjs/browser`), zustand (toast store), react-icons through `@/components/ui/Icons`
- Node 22 (`.nvmrc` and `engines` agree, Vercel builds on 22)
- Checks: `npx tsc --noEmit` and `npm run lint`, both must be at zero

## Routes
- `/` : home (hero, services, gallery, testimonials, contact)
- `/services/[slug]` : one page per service (11 services, slugs in `constants/services.constants.ts`)
- `/conditions-generales-utilisation`
- `/politique-de-confidentialite`
- not-found, error, global-error, `sitemap.xml`, `robots.txt`
- Old root URLs such as `/carport` redirect (permanent) to `/services/carport`: see `next.config.ts`. Search engines indexed them, keep them.

## Folder map
- `app/` : routes only (layout, pages, sitemap, robots, error screens)
- `components/layout/` : Providers, PageLoader, PageShell, Navbar (+ DesktopNavbar, MobileMenu...), Footer
- `components/pages/home/`, `components/pages/services/`, `components/pages/legal/` : sections, named `[Page][Section].tsx`
- `components/ui/` : primitives (Button, Input, TextArea, Modal, Toaster, TransitionLink, Icons, ImageLightbox...)
- `constants/` : all structural data and French copy (services, navigation, testimonials, contact, SEO, gallery)
- `contexts/`, `hooks/`, `lib/` (gsap, lenis, fonts, store), `utils/` (+ `utils/animations/` named by behaviour), `services/`, `types/`, `config/`
- `styles/` : theme, base, animations, accessibility. `globals.css` at the root only imports them.
- `public/assets/` : fonts, images, videos. Nothing else at the root of `public/`.

## Design System
Values live in `styles/theme.css`, never copy hex or sizes here, they drift.
- Fonts: Gotham Nights (body, `font-sans`), Dosis (headings, navigation, forms, `font-display`), Roboto Mono (small technical accents). Loaded with `next/font/local` from `public/assets/fonts`.
- One light theme only: no dark mode, so theme.css has no dark block (03-CSS_TOKENS).
- Palette intent: primary orange = actions and highlights, yellow = stars, dark grey = text and dark sections, white = page and text on dark.
- The floating pill navbar, frosted glass cards and the brick texture are the look of the old site, kept as it was.
- No accent lines in the design (the decorative underlines of the old titles were removed in the refactor).

## Foundations
- [x] app/layout.tsx
- [x] globals.css
- [x] styles/theme.css
- [x] styles/base.css
- [x] styles/animations.css
- [x] styles/accessibility.css
- [x] components/layout/Providers.tsx
- [x] components/layout/PageLoader.tsx
- [x] components/layout/PageShell.tsx
- [x] components/layout/Navbar.tsx
- [x] components/layout/Footer.tsx
- [x] contexts/AppReadyContext.tsx
- [x] contexts/TransitionContext.tsx
- [x] contexts/ScrollContext.tsx
- [x] hooks/useAppReady.ts
- [x] hooks/usePageReady.ts
- [x] hooks/usePageTransition.ts
- [x] lib/gsap.ts
- [x] lib/lenis.ts
- [x] utils/animations/page-transitions.ts
- [x] components/ui/TransitionLink.tsx

## Opt-in components
- None (no scroll-to-top, no parallax).

## Testers (.claude/agents/)
- Shared brief: `_tester-brief.md` (local dev server only, EmailJS intercepted in every context).
- martine: retired homeowner in Pontchâteau, carport + terrasse, phone, non-technical.
- camille: first-time project owner near Saint-Nazaire, extension ossature + combles, laptop then phone, compares firms in detail.
- patrick: maître d'oeuvre in Guérande, subcontracts frames, farm hangar, tablet then small laptop, expert.
- graham: British retiree near La Roche-Bernard (56), old oak frame, basic French, zoom 150%, keyboard.
- el-rompedor: breaker (routes, redirects, widths, animations under stress, hostile form input).
- el-critico: design critic (Opus), reads the house rules and the rejected directions.

## Session Log
- 2026-12-12 : JavaScript to TypeScript refactor onto the house architecture (three phases: structure and conversion, UI rebuild, cleanup and audit). Look, copy, SEO metadata, URLs and redirects unchanged.

## Decisions
- 2026-12-12 : TypeScript 6, not 7. The installed typescript-eslint (used by `eslint-config-next`) accepts `typescript >=4.8.4 <6.1.0`, so lint would break on TS 7. `typescript` stays at `~6.0.3`; revisit when typescript-eslint supports 7.
- 2026-12-12 : The Navbar only exists on the home page. Its links are `#section` anchors of the home page, so on every other page it renders nothing; the logo (top-left) and each page's own back link take over.
- 2026-12-12 : Images moved to `public/assets/images/` (same for fonts and videos), per the house rule that nothing sits at the root of `public/`. Sitemap image URLs follow the new paths; page URLs are identical.
- 2026-12-12 : Lenis runs on desktop only (1280px and up). Phones and tablets keep native momentum scrolling.
- 2026-12-12 : Accent lines removed from the design (house rule), replaced by spacing.
- 2026-12-12 : Removed `framer-motion`, `react-scroll` and `react-intersection-observer`: GSAP and `ScrollContext` replace them. Exit animations (mobile menu, lightbox, services photos) are GSAP, short and interruptible.
- 2026-12-12 : `--navbar-height` is 3.75rem on phones and 2.5rem from `lg`, which reproduces the old react-scroll offsets (-60 / -40). It feeds `scroll-padding-top` and the offset of `scrollToElement`.
- 2026-12-12 : The modal scroll lock is `lockScroll()` / `unlockScroll()` in `ScrollContext` (Lenis stop + `html[data-scroll-locked]` in `base.css`), called by `<Modal>`. No component writes `body.style`.
- 2026-12-12 : The footer year is computed in the Server Component layout and passed as a prop (no clock read during a client render). It refreshes at each deploy.

## Deviations from spec
- Fonts are defined with next/font/local directly in `app/layout.tsx` (03-CSS_TOKENS pattern); `lib/fonts.ts` was removed (lib/ is client-only, 04-CLIENT_SERVER).
- EmailJS settings come only from NEXT_PUBLIC_SERVICE_ID / NEXT_PUBLIC_TEMPLATE_ID / NEXT_PUBLIC_PUBLIC_KEY, with no fallback; a missing one makes the send fail with an error naming it (11-SECURITY). The hardcoded send key was removed: the env public key is used for init and send.

## Known issues / TODO
- The contact form posts from the browser (no API route): honeypot and length caps are checked client-side, rate limiting is EmailJS's own. A server route with an IP rate limit would be a separate piece of work.
- No unit or E2E tests exist in this project yet.
