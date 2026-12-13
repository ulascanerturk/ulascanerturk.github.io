# references/site_map.md — Site Map

> Last updated: 2026-12-13 (Markdown body images in ProjectLayout — content/projects/kovan-konumlandirma)
> Source of truth for design: plans/. Content source: ulascanerturk.md. This file maps the CURRENT state.
> Legend: [PLANNED — plan §] not implemented yet · [REVIEW NEEDED] unverified · [PLAN DRIFT] code ≠ plans

Faz 3 state: design tokens, global styles, theme (inline script + `src/lib/theme.ts`),
`BaseLayout`, layout and UI components, `/404.html` and the monogram favicon exist (Faz 1);
`/` is the profile page built from `src/data/profile.ts` with the profile components (Faz 2);
the `projects` collection, `/projeler/`, `/projeler/{slug}/`, `ProjectLayout` and the project
components exist (Faz 3); `Seo` (meta, OG, Twitter, JSON-LD), sitemap, robots.txt, share image,
touch icon, meta CSP and `scripts/check-dist.mjs` (Faz 4). English version under `/en/` with
hreflang alternates, per-locale data, `HomeLayout` / `ProjectListLayout` and `src/lib/i18n.ts` (Faz 6).

## Site Overview (`astro.config.mjs` ✅)

| Setting | Value |
|---|---|
| Generator | Astro 7.4, static output (ADR-001 — accepted 2026-10-17) |
| Site URL | `https://ulascanerturk.github.io` (no custom domain — S5) |
| `base` | not set (user site served at root) |
| `trailingSlash` | `'always'` |
| `build.format` | `'directory'` |
| Integrations | `@astrojs/sitemap` ✅ (filter drops `/404` and the app-link redirect sources (`isRedirectSource`); `serialize` adds `xhtml:link` hreflang alternates from `src/lib/i18n.ts` — ADR-012, ADR-006) |
| `i18n` | ✅ `defaultLocale: 'tr'`, `locales: ['tr', 'en']`, `routing.prefixDefaultLocale: false` (values imported from `src/lib/i18n.ts`) |
| `security.csp` | ✅ meta CSP: `default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'` + Astro-generated `script-src`/`style-src` sha256 hashes (ADR-011) |
| `markdown.syntaxHighlight` | `false` — Shiki's inline styles break the CSP (`'prism'` if code blocks are needed) |
| `redirects` | ✅ `{ ...APP_LINK_REDIRECTS }` (`src/lib/redirects.ts`, ADR-014 second addendum) — static meta-refresh pages, `noindex`, no JS |
| Language | `tr` (unprefixed URLs) + `en` under `/en/` (Faz 6, ADR-006 accepted 2026-10-17) |

## Routes

| URL | File | Layout | Data source | Status |
|---|---|---|---|---|
| `/` | `src/pages/index.astro` (`locale = 'tr'`) | HomeLayout | `loadProjects('tr')` filtered by `featured` → `projectSummaries` (`src/pages/_shared/projects.ts`) | ✅ profile page (body in HomeLayout); title = site name |
| `/en/` | `src/pages/en/index.astro` (`locale = 'en'`) | HomeLayout | same with `'en'` | ✅ English profile page; title "Software Developer · Ulaşcan Ertürk" (`profilePage.title`, unique titles — fix cycle 1, lead decision) |
| `/projeler/` | `src/pages/projeler/index.astro` | ProjectListLayout | `loadProjects('tr')` → `projectSummaries` | ✅ |
| `/en/projects/` | `src/pages/en/projects/index.astro` | ProjectListLayout | `loadProjects('en')` | ✅ |
| `/projeler/{slug}/` | `src/pages/projeler/[slug].astro` | ProjectLayout | `getStaticPaths` = `projectPaths('tr')`; `render(project.entry)`; other props from `projectLayoutProps` (meta via `formatPeriod` + `statusLabels`, `projectJsonLd`, `ogImage` from the cover via `getImage` 1200 px JPEG or the locale default); slugs: `lockbox-mobile`, `hoppala`, `button-trick` (both with cover) | ✅ |
| `/en/projects/{slug}/` | `src/pages/en/projects/[slug].astro` | ProjectLayout | same with `'en'` (entries in `src/content/projects/en/`) | ✅ |
| `/projeler/{slug}/{gizlilik\|kullanim-kosullari\|destek\|guvenlik}/` | `src/pages/projeler/[slug]/[doc].astro` | ProjectDocLayout | `getStaticPaths` = `projectDocPaths('tr')` (`src/pages/_shared/projectDocs.ts`); `render(entry)`; props from `projectDocLayoutProps`; Lockbox and Hoppala: `gizlilik`, `destek`, `guvenlik` (ADR-014 + addendum); Button Trick: `gizlilik`, `kullanim-kosullari`, `destek` (second addendum) | ✅ store URLs — never rename |
| `/en/projects/{slug}/{privacy\|terms\|support\|security}/` | `src/pages/en/projects/[slug]/[doc].astro` | ProjectDocLayout | same with `'en'` (entries in `src/content/project-docs/en/`) | ✅ store URLs — never rename |
| `/404.html` | `src/pages/404.astro` | BaseLayout (`locale="tr"`, `noindex`, no canonical, no hreflang) | `siteText.tr.notFound` + `siteText.en.notFound` | ✅ h1, message, "Ana sayfaya dön", "Projelere göz at"; then a `<div lang="en">` with "Page not found." + "Go to the English home page" (`/en/`) — GitHub Pages serves one 404 for every locale |
| `/projects/button-trick/{,privacy/,terms/,support/}` | Astro `redirects` (`APP_LINK_REDIRECTS`) | — | `src/lib/redirects.ts` | ✅ meta refresh (0 s) to `/en/projects/button-trick/{,privacy/,terms/,support/}`; `noindex`, canonical = target, not in the sitemap — URLs hard-coded in the Button Trick app (`app/src/services/links.ts`); keep until the app links change |
| `/sitemap-index.xml` → `/sitemap-0.xml` | `@astrojs/sitemap` | — | all pages except 404/drafts/redirects | ✅ 28 URLs, each with `xhtml:link` alternates for `tr` and `en` |
| `/robots.txt` | `public/robots.txt` | — | static | ✅ `User-agent: *` `Allow: /` (AI crawlers included — lead decision) + `Sitemap:` line |
| `/app-ads.txt` | `public/app-ads.txt` | — | static | ✅ AdMob publisher line for Hoppala and Button Trick — same AdMob account (`google.com, pub-5277643659405884, DIRECT, f08c47fec0942fa0`); AdMob looks for it at the root of the developer website (ADR-014 addendum) |

Home page anchors ✅ (order on the page; ids from `profilePage.*.id`): `#hakkimda`,
`#yetkinlikler`, `#deneyim`, `#projeler`, `#egitim`, `#girisimcilik`, `#odak-alanlari`, `#baglantilar`;
English (`/en/`): `#about`, `#skills`, `#experience`, `#projects`, `#education`, `#entrepreneurship`,
`#focus-areas`, `#links`.
`#odak-alanlari` is an addition to plans/02-icerik-ve-tasarim.md §2 (lead approval 2026-10-17).
`#projeler` (Faz 3 task 8) sits between `#deneyim` and `#egitim`; the hero's first action is
"Projeleri gör" (`/projeler/`).
Header nav (✅ `siteText.{locale}.nav`): Hakkımda (`/#hakkimda`) · Projeler (`/projeler/`, `aria-current="page"`
only on `/projeler/` itself) · GitHub · LinkedIn · language link · theme toggle. English: About
(`/en/#about`) · Projects (`/en/projects/`) · GitHub · LinkedIn · "Türkçe".
Language link (Faz 6): "English" / "Türkçe" with `lang` + `hreflang`; points to the same page in the
other locale (`translatePath`), or to its home page when there is none (404).

## Layouts

### BaseLayout.astro ✅ (`src/layouts/BaseLayout.astro`)
- Props: `locale: Locale` (required — `<html lang>`, text from `siteText[locale]`, `og:locale`),
  `title?` (page name; omitted on `/` → title is just the site name),
  `description?` (default `siteText[locale].description`), `noindex?` (adds `robots: noindex`, drops canonical,
  `og:url` and hreflang), `ogType?` (`website` default, `article` from ProjectLayout), `image?`
  (`{ src, width, height, alt }`, default `siteText[locale].ogImage`), `jsonLd?`.
- Language versions (Faz 6): `alternatePaths(pathname)` → `<link rel="alternate" hreflang>` for `tr`,
  `en` and `x-default` (= Turkish) plus `og:locale:alternate`; header language link via `translatePath`
  (fallback: the other locale's home).
- Head: charset, viewport, `Seo` (title via `pageTitle`, absolute canonical/image URLs via
  `absoluteUrl` on `Astro.site`), `color-scheme: light dark`, favicon (`/favicon.svg`),
  `apple-touch-icon` (`/apple-touch-icon.png`), inline theme script (`themeScript`, before the
  stylesheet → no FOUC). Astro appends the CSP `<meta>` and the styles at the end of `<head>`.
- Body: SkipLink → SiteHeader (`homeHref` = locale home, `languageLink`) → `<main id="icerik" tabindex="-1">` (slot) → SiteFooter.
- Imports `src/styles/global.css`; main width `min(100% - 2rem, var(--container))`, `p` max `--measure`.

### HomeLayout.astro ✅ (`src/layouts/HomeLayout.astro`, Faz 6)
- Props: `locale`, `featured: { href, data: { title, summary, status, tech } }[]` (structural).
- Reads `profiles[locale]` (`profile`, `page`), `projectsPage[locale]`, `siteText[locale].jsonLd`.
- Body of `/` and `/en/` (moved from `src/pages/index.astro`): ProfileHero (only h1) → Section × 8
  (`projects` section: ProjectCard h3 grid + "Tüm projeler"/"All projects" link to the locale list) →
  footnote (`<time>` via `formatDate(…, LOCALE_META[locale].dateLocale)` — "17 Ekim 2026" / "October 17, 2026");
  hero actions: `href` → internal link, `kind` → URL from `profile.links` (external).
- JSON-LD `profilePageJsonLd`: page `@id` = locale home, `inLanguage` = locale; Person `url`/`@id` always
  the root home (`/#person` — one person in both languages).
- Passes `page.title` (EN only) to BaseLayout.

### ProjectListLayout.astro ✅ (`src/layouts/ProjectListLayout.astro`, Faz 6)
- Props: `locale`, `projects: { href, data: { title, summary, status, kind, tech } }[]` (sorted).
- Body of `/projeler/` and `/en/projects/`: h1 + intro + auto-fit card grid
  (`minmax(min(100%, 18rem), 1fr)`); with ≥ 2 kinds: Section per kind (`id` = kind, h2) and h3 cards,
  otherwise h2 cards.

### ProjectLayout.astro ✅ (`src/layouts/ProjectLayout.astro`)
- Props (structural — no `astro:content` import): `locale`, `title`, `summary` (→ BaseLayout `description`),
  `meta: { term, value }[]`, `tech[]`, `cover?: { src: ImageMetadata; alt }`, `disclaimer?`,
  `links: { label, url }[]`, `docs?: { label, href }[]` (ADR-014), `previous?` / `next?: { title, href }`, `ogImage?`, `jsonLd?`
  (passed to BaseLayout with `ogType="article"`); default slot = rendered Markdown.
- Reads labels from `projectsPage[locale]` (like BaseLayout reads `siteText`).
- Structure: `<article>` → `<header>` (only `<h1>`, summary, ProjectMeta, tech Tag list with
  `aria-label`) → cover (`astro:assets` `<Picture>` AVIF/WebP, widths 480/768/1536 capped at the source, `sizes` 48rem, eager + `fetchpriority=high`) → content (body `##` = h2; Markdown images go through `astro:assets` as lazy WebP with width/height, `height: auto` and the cover's radius — Kovan) → disclaimer
  Callout → ProjectLinks → ProjectDocLinks; then `<nav aria-label="Proje gezinmesi">` with `rel="prev"` / `rel="next"`
  links (label + title, only when they exist) and "Tüm projeler" / "All projects" (`routePath('projects', locale)`).

### ProjectDocLayout.astro ✅ (`src/layouts/ProjectDocLayout.astro`, ADR-014)
- Props: `locale`, `title`, `description`, `updated` (ISO), `project: { title, href }`,
  `contact: ProjectContact`, `otherLanguage: { href, lang }`; default slot = rendered Markdown.
- Reads labels from `projectDocsText[locale]` (`src/data/projectDocs.ts`).
- Structure: `<article>` → `<header>` (only `<h1>`, "Yürürlük tarihi" / "Effective date" `<time>`
  via `formatDate`, link to the other language with `lang` + `hreflang` — Google Play takes one
  URL) → content → `<section aria-labelledby="iletisim">` h2 "İletişim" / "Contact" with
  developer name + `mailto:` link (only place on the site with an e-mail — methodology → Documented
  Exceptions) → `<nav>` back link "{project} sayfasına dön" / "Back to {project}". No JSON-LD;
  default share image.

### Page helpers (`src/pages/_shared/projects.ts`, Faz 6)
Not a route (`_` prefix); page layer, so it may use `astro:content` / `astro:assets`.
- `loadProjects(locale)` — published entries (`isPublished`), throws when `translationProblems` finds a
  missing translation or a differing `kind/status/featured/order/period` → **build fails**; filters by
  `splitEntryId(id).locale`, `sortProjects`; returns `{ slug, href, entry }[]`.
- `projectSummaries(list)` — plain card props for HomeLayout / ProjectListLayout.
- `projectPaths(locale)` — `getStaticPaths` result with `adjacentProjects` prev/next.
- `projectLayoutProps(props, locale, siteUrl)` — every ProjectLayout prop except the Markdown;
  `docs` = `projectDocLinks(slug, locale)` (ADR-014).

### Page helpers (`src/pages/_shared/projectDocs.ts`, ADR-014)
- `loadProjectDocs(locale)` (internal) — `getCollection('projectDocs')` + `loadProjects(locale)`;
  throws on `docTranslationProblems` or a project without `projectContacts` → **build fails**.
- `projectDocLinks(slug, locale)` — `{ label, href }[]` in `PROJECT_DOC_KEYS` order for the project page.
- `projectDocPaths(locale)` — `getStaticPaths` result, params `{ slug, doc: localized segment }`.
- `projectDocLayoutProps(props, locale)` — every ProjectDocLayout prop except the Markdown.
- Imports `loadProjects` from `projects.ts`, which imports `projectDocLinks` back (cycle of
  functions only — nothing runs at module load).

## Components

| Component | File | Props | Used by | Status |
|---|---|---|---|---|
| SkipLink | `src/components/layout/SkipLink.astro` | `label`, `target` (main id) | BaseLayout | ✅ hidden until focused; first focusable element |
| SiteHeader | `src/components/layout/SiteHeader.astro` | `siteName`, `homeHref`, `navLabel`, `items: NavItem[]`, `currentPath`, `themeToggleLabel`, `languageLink: { label, href, lang }` | BaseLayout | ✅ brand link to `homeHref` (decorative Monogram + name), nav + language link (`lang`/`hreflang`, last item), ThemeToggle; `aria-current="page"` only for exact non-anchor matches; wraps at 360 px |
| SiteFooter | `src/components/layout/SiteFooter.astro` | `label`, `copyrightHolder`, `links: FooterLink[]` | BaseLayout | ✅ © build year, GitHub, LinkedIn, Kaynak kodu |
| ThemeToggle | `src/components/layout/ThemeToggle.astro` | `label` | SiteHeader | ✅ `<button data-theme-toggle aria-pressed>`, moon/sun icon by `data-theme`; hidden when `:root` has no `data-theme` (JS off) |
| Section | `src/components/ui/Section.astro` | `id`, `title`, `level?: 2 \| 3` (default 2) | `/` (7 sections) | ✅ `<section id aria-labelledby>`; heading id `{id}-baslik` |
| Tag | `src/components/ui/Tag.astro` | `label` | SkillsGrid, ProjectCard, ProjectLayout | ✅ `nowrap`; longest skill tag fits at 360 px (checked Faz 2) |
| ExternalLink | `src/components/ui/ExternalLink.astro` | `href`, `newTab?`, `newTabHint?`, other `<a>` attrs (no `rel`/`target`) | SiteHeader, SiteFooter, ProfileHero, ExperienceList, LinkList, ProjectLinks | ✅ always `rel="noopener noreferrer"`; new tab only when `newTab` (hint read by screen readers) |
| Callout | `src/components/ui/Callout.astro` | `variant?: 'note' \| 'warning'`, `title?` | `/` (experience note), ExperienceList, WorkAreas, EducationList, EcosystemNote, ProjectLayout (disclaimer) | ✅ `role="note"`, accent / warning border |
| Monogram | `src/components/ui/Monogram.astro` | `label?` (→ `role="img"` + `aria-label`; absent → `aria-hidden`), `size?` (64) | SiteHeader, ProfileHero (both decorative — the name is next to it) | ✅ same drawing as `public/favicon.svg` |
| ProfileHero | `src/components/profile/ProfileHero.astro` | `name`, `headline`, `location`, `tagline`, `actions: { label, href, external }[]` | `/` | ✅ `<header>` in main: decorative Monogram (88), the page's only `<h1>`, headline, location, tagline, action links (internal `<a>` or ExternalLink by `external`; 44 px, outlined) |
| SkillsGrid | `src/components/profile/SkillsGrid.astro` | `groups: { category, items[], note? }[]` | `/` | ✅ auto-fill grid; `<h3>` per category, `<ul>` of Tag, muted note (Java) |
| ExperienceList | `src/components/profile/ExperienceList.astro` | `items: { organization, role?, url?, highlights[], note?, products?[] }[]`, `problemsLabel` | `/` | ✅ `<article>` per organization, `<h3>` (linked when `url`), highlights list, products as surface boxes with `<h4>` + description + problems list (Shifter Pro/Lite, S1), optional per-entry Callout |
| WorkAreas | `src/components/profile/WorkAreas.astro` | `title`, `items[]`, `note` | `/` (inside `#deneyim`) | ✅ `<h3>`, list, §6 note as Callout |
| EducationList | `src/components/profile/EducationList.astro` | `items: { institution, program, kind }[]`, `groups`, `kindLabels` (`Record<'degree' \| 'training', string>`), `note` | `/` | ✅ one `<h3>` group per kind (degree first), kind badge (degree = accent border/text, training = muted), §3 note as Callout |
| EcosystemNote | `src/components/profile/EcosystemNote.astro` | `context`, `programs[]`, `note` | `/` | ✅ `<h3>` context ("Shifter girişimi bağlamında…"), list, §7 note as Callout |
| FocusAreas | `src/components/profile/FocusAreas.astro` | `items: { title, description }[]` | `/` | ✅ `<dl>` grid of surface cards (`dt` bold, `dd` muted) |
| LinkList | `src/components/profile/LinkList.astro` | `links: { label, url }[]` | `/` | ✅ auto-fill grid of ExternalLink (44 px) |
| ProjectCard | `src/components/projects/ProjectCard.astro` | `title`, `href`, `summary`, `statusLabel`, `tech[]`, `techLabel`, `level?: 2 \| 3` (default 2) | `/projeler/` (h2, h3 when grouped), `/` `#projeler` (h3) | ✅ `<article>` surface card; only the title is a link (44 px); muted status; summary; tech Tag `<ul aria-label>` |
| ProjectMeta | `src/components/projects/ProjectMeta.astro` | `items: { term, value }[]` | ProjectLayout | ✅ `<dl>` (`dt` muted, `dd` bold), wraps; Rol · Dönem (only with `period`) · Durum |
| ProjectDocLinks | `src/components/projects/ProjectDocLinks.astro` | `title`, `links: { label, href }[]` | ProjectLayout (`docs` prop) | ✅ renders nothing when empty; `<section aria-labelledby="proje-belgeleri">` + h2 "Gizlilik ve destek" / "Privacy and support" + internal links (44 px) — ADR-014 |
| ProjectLinks | `src/components/projects/ProjectLinks.astro` | `title`, `links: { label, url }[]` | ProjectLayout | ✅ renders nothing when empty; `<section aria-labelledby>` + h2 + ExternalLink list (44 px) |
| Seo | `src/components/layout/Seo.astro` | `title` (full), `description`, `canonical?`, `noindex?`, `siteName`, `locale`, `alternateLocales?: string[]`, `alternates?: { hreflang, href }[]`, `type`, `image: { url, width, height, alt }`, `jsonLd?` | BaseLayout | ✅ `<title>`, description, canonical, robots, `<link rel="alternate" hreflang>` (Faz 6); `og:type/site_name/locale/locale:alternate/title/description/url/image(+width/height/alt)`; `twitter:card` `summary_large_image` + title/description/image/alt; JSON-LD via `serializeJsonLd` |

## Styles and Theme ✅ (faz-1 §2 tasks 1–3, plans/02-icerik-ve-tasarim.md §5)

- `src/styles/tokens.css`: `--color-*` (bg, surface, text, text-muted, border, accent,
  accent-contrast, focus, warning), `--font-sans` / `--font-mono` (ADR-009),
  `--line-height-body/heading`, `--step--1 … --step-5` (fluid `clamp()`, ≈ 1.25, 360 → 1280 px),
  `--space-3xs … --space-2xl`, `--radius-s/m/full`, `--shadow-s/m`, `--measure` (68ch),
  `--container` (48rem), `--tap-target` (44px), `--focus-ring-width` (3px).
- Light theme on `:root`; dark on `:root[data-theme='dark']`; with no `data-theme`
  (JavaScript off) `@media (prefers-color-scheme: dark)` applies. The dark palette is
  written twice (attribute + media block) — keep both in sync.
- `src/styles/global.css` (imports tokens): reset, body flex column (footer at bottom),
  heading scale, link styles, `:focus-visible` outline (`--color-focus`), `.visually-hidden`,
  smooth scroll only with `prefers-reduced-motion: no-preference`, reduced-motion overrides.
- Choice persisted in `localStorage['theme']` (`'light' | 'dark'`); no stored value → system.

### Contrast Table (WCAG 2.x relative luminance, computed 2026-10-17)

| Pair | Light | Dark | Threshold | Result |
|---|---|---|---|---|
| text / bg | 17.49 | 18.11 | 4.5 | ✅ |
| text / surface | 16.03 | 16.03 | 4.5 | ✅ |
| text-muted / bg | 7.63 | 7.83 | 4.5 | ✅ |
| text-muted / surface | 6.99 | 6.93 | 4.5 | ✅ |
| accent (links) / bg | 6.70 | 10.96 | 4.5 | ✅ |
| accent / surface | 6.14 | 9.70 | 4.5 | ✅ |
| accent-contrast / accent (skip link, monogram, selection) | 6.70 | 10.96 | 4.5 | ✅ |
| focus ring / bg | 6.70 | 10.96 | 3 (UI) | ✅ |
| focus ring / surface | 6.14 | 9.70 | 3 (UI) | ✅ |
| warning (Callout border) / bg | 5.02 | 11.83 | 3 (UI) | ✅ |
| warning / surface | 4.60 | 10.48 | 3 (UI) | ✅ |
| border / bg | 1.49 | 1.92 | — | decorative only; no control is identified by its border alone |

Palette — light: bg `#ffffff`, surface `#f5f5f4`, text `#1c1917`, text-muted `#57534e`,
border `#d6d3d1`, accent/focus `#1d4ed8`, accent-contrast `#ffffff`, warning `#b45309`.
Dark: bg `#0c0a09`, surface `#1c1917`, text `#f5f5f4`, text-muted `#a8a29e`, border `#44403c`,
accent/focus `#93c5fd`, accent-contrast `#0c0a09`, warning `#fbbf24`.
Any token change → recompute this table.

## Client JavaScript

| Script | Pages | Purpose | Size |
|---|---|---|---|
| Theme script (`themeScript`, `src/lib/theme.ts`; inline in `<head>` via `set:html`) | all | apply stored/system theme before paint; toggle via delegated click on `[data-theme-toggle]`; sync `aria-pressed`; persist choice; follow system changes while nothing is stored | 996 B raw / 480 B gzip (test asserts ≤ 1024 B raw) |

Budget: ≤ 10 KB gzip per page (Değişmez Kural 4); Faz 1 target ≤ 1 KB (theme script only).
Measured by `npm run check:dist` (Faz 4): max 478 B gzip on every page. JSON-LD is a data block, not counted.
The script is a static string (no interpolation) so a CSP hash stays valid (Faz 4, ADR-011).

## src/lib

| Export | Signature | Tests | Status |
|---|---|---|---|
| `slugify` (`src/lib/slug.ts`) | `(input: string): string` — explicit Turkish map (ı İ ğ ş ç ö ü), NFKD accent strip, lowercase, non-alphanumerics → single `-`, trimmed | `src/lib/slug.test.ts` (5 tests) | ✅ |
| `resolveTheme`, `isTheme`, `THEME_STORAGE_KEY`, `DEFAULT_THEME`, `THEMES`, `themeScript` (`src/lib/theme.ts`) | `resolveTheme(stored: string \| null \| undefined, systemPrefersDark: boolean): Theme` — stored > system > `'light'`; `themeScript`: inline script string mirroring it | `src/lib/theme.test.ts` (14 tests: precedence, script parity on a fake DOM, toggle/persist/aria-pressed, system change, blocked storage, ≤ 1 KB) | ✅ |
| `sortProjects`, `isPublished`, `formatPeriod`, `adjacentProjects`, `groupByKind`, `PROJECT_KINDS`, `PROJECT_STATUSES` (`src/lib/projects.ts`) | `sortProjects<T>(list): T[]` — `order` asc (missing last) → status (active → completed → archived) → title (`localeCompare` `tr`), non-mutating; `isPublished(data, production): boolean` — drops `draft: true` only in production (pages pass `import.meta.env.PROD`); `formatPeriod({ start, end? }, ongoing)` → `2019 – 2021` · `2020` · `2019 – {ongoing}`; `adjacentProjects(sorted, id)` → `{ previous?, next? }`; `groupByKind(list)` → `{ kind, items }[]` in kind order, empty groups omitted. Enums shared with `src/content.config.ts` | `src/lib/projects.test.ts` (13 tests) | ✅ |
| `formatDate` (`src/lib/date.ts`) | `(iso: string, locale = 'tr-TR'): string` — `YYYY-MM-DD` → "17 Ekim 2026" / "October 17, 2026" (`en-US`) (Intl, UTC); throws `RangeError` on invalid input | `src/lib/date.test.ts` (5 tests) | ✅ |
| `LOCALES`, `Locale`, `DEFAULT_LOCALE`, `LOCALE_META`, `isLocale`, `routePath`, `projectPath`, `localeFromPath`, `translatePath`, `alternatePaths`, `splitEntryId`, `translationProblems`, `TRANSLATION_INVARIANT_FIELDS` (`src/lib/i18n.ts`, Faz 6); `PROJECT_DOCS`, `ProjectDocKey`, `PROJECT_DOC_KEYS`, `isProjectDocKey`, `projectDocPath`, `splitDocEntryId`, `docTranslationProblems` (ADR-014) | route map `home` (`/` ↔ `/en/`), `projects` (`/projeler/` ↔ `/en/projects/`), project `{projects}{slug}/`; `LOCALE_META` = `lang`, `ogLocale` (`tr_TR`/`en_US`), `dateLocale` (`tr-TR`/`en-US`); `translatePath(path, target)` → same page in `target` or `undefined` (not a localized route, e.g. `/404.html`); `alternatePaths(path)` → all locales or `[]`; `splitEntryId('en/x')` → `{ locale: 'en', slug: 'x' }` (root = `tr`; throws on other shapes); `translationProblems(entries)` → missing locale versions + differing `kind/status/featured/order/period`. Also imported by `astro.config.mjs`. ADR-014: `PROJECT_DOCS` = `privacy` (gizlilik/privacy), `terms` (kullanim-kosullari/terms — second addendum), `support` (destek/support), `security` (guvenlik/security); a project publishes only the documents it has; `projectDocPath(slug, doc, locale)` → `{project}{segment}/`; `translatePath` maps `{projects}{slug}/{segment}/` (segment of the source locale only, else `undefined`); `splitDocEntryId('en/x/privacy')` → `{ locale, slug, doc }`; `docTranslationProblems(docs, projectSlugs)` → missing locale / differing `updated` / unknown project | `src/lib/i18n.test.ts` (13 tests) | ✅ |
| `APP_LINK_REDIRECTS`, `isRedirectSource` (`src/lib/redirects.ts`, ADR-014 second addendum) | frozen map source → target (4 Button Trick app links → EN pages, built with `projectPath` / `projectDocPath`); `isRedirectSource(pathname)` exact match. Imported by `astro.config.mjs` (`redirects`, sitemap filter) — relative `./i18n.ts` import, no aliases | `src/lib/redirects.test.ts` (3 tests: map, sources are not localized routes and targets are, exact match) | ✅ |
| `absoluteUrl`, `pageTitle`, `personId`, `personJsonLd`, `profilePageJsonLd`, `projectJsonLd`, `findForbiddenKeys`, `serializeJsonLd`, `FORBIDDEN_JSON_LD_KEYS` (`src/lib/seo.ts`) | `absoluteUrl(path, site: string \| URL)`; `pageTitle(title?, siteName, separator)`; JSON-LD builders (ProfilePage → Person, CreativeWork with `author` → `{home}#person`); `findForbiddenKeys(value)` deep scan; `serializeJsonLd` escapes `<` | `src/lib/seo.test.ts` (9 tests) | ✅ |
| profile structural tests (data in `src/data/profile.{tr,en}.ts`) | — | `src/lib/profile.test.ts` (24 tests: 11 per locale via `describe.each(LOCALES)` — no empty text/lists, https links, no e-mail/phone/mailto/tel, GitHub + LinkedIn (hero `kind` actions exist in `links`, `href` action = the locale's project list), one degree = Uluslararası İlişkiler / International Relations (also in the education note), Shifter context, `since` in hero/summary, unique ASCII anchors incl. `hakkimda` / `about`, description ≤ 160, ISO `lastUpdated`; + 2 translation parity tests: same name/since/lastUpdated, link URLs+kinds, organizations+URLs, education kinds, list lengths, hero action kinds) | ✅ |

## Public Assets

| File | Purpose | Phase |
|---|---|---|
| `public/favicon.svg` ✅ | "UE" monogram (same paths as `Monogram.astro`); colors switch with `prefers-color-scheme` inside the SVG | Faz 1 |
| `public/apple-touch-icon.png` ✅ | 180×180 "UE" on accent square (source `scripts/images/apple-touch-icon.html`) | Faz 4 |
| `public/og/default.png` ✅ | 1200×630 share image (source `scripts/images/og-default.html`, `npm run images`) | Faz 4 |
| `public/og/default-en.png` ✅ | 1200×630 English share image ("Software Developer · Technology Entrepreneur"; source `scripts/images/og-default-en.html`) | Faz 6 |
| `public/robots.txt` ✅ | allow all (AI crawlers included — lead decision 2026-10-17) + `Sitemap:` | Faz 4 |
| `public/app-ads.txt` ✅ | AdMob authorized-seller line (Hoppala and Button Trick, same account); must stay at the site root | 2026-11-01 |

## Config

| File | Key settings |
|---|---|
| `astro.config.mjs` ✅ | `site`, `trailingSlash: 'always'`, `build.format: 'directory'`; no `base`; `i18n` (Faz 6); `redirects` (`APP_LINK_REDIRECTS`); `integrations: [sitemap({ filter, serialize })]`; `markdown.syntaxHighlight: false`; `security.csp.directives` (ADR-011); imports `./src/lib/i18n.ts` and `./src/lib/redirects.ts` (works — config is loaded through Vite) |
| `lighthouserc.json` ✅ | `staticDistDir: ./dist`, 17 URLs (TR + EN pages incl. the Lockbox, Hoppala and Button Trick project/privacy pages + 404), 3 runs, `median-run` assertions ≥ 0.95 for performance/accessibility/best-practices/seo (404: no SEO), upload `filesystem` → `.lighthouseci/` (ADR-013) |
| `tsconfig.json` ✅ | extends `astro/tsconfigs/strict`; `noUncheckedIndexedAccess`; `paths` `@/*` → `./src/*`; include `.astro/types.d.ts`, `**/*`; exclude `dist` |
| `eslint.config.js` ✅ | `defineConfig` (eslint/config): `@eslint/js` recommended, `typescript-eslint` recommended, astro `flat/recommended` + `flat/jsx-a11y-recommended` (jsx-a11y-x); browser globals; node globals for `scripts/**` and `*.config.*`; `no-console: error` except `scripts/**`; ignores dist, .astro, node_modules, coverage, .lighthouseci |
| `.prettierrc.json` ✅ | `singleQuote`, `printWidth: 100`, `prettier-plugin-astro` |
| `.prettierignore` ✅ | generated output, lockfile, `plans/`, `references/`, `.claude/`, `.agents/`, root `*.md` |
| `src/content.config.ts` ✅ | `projects` collection: `glob` loader (`astro/loaders`), zod schema (`astro/zod`) with `image()`; `projectDocs` collection (ADR-014); schemas in `references/content_schema.md` |
| `vitest.config.ts` ✅ | `getViteConfig` from `astro/config`; include `src/**/*.test.ts`, `scripts/**/*.test.ts` |
| `.nvmrc` ✅ / `package.json#engines` ✅ | `24` / `node >=22.22.0` |
| `package.json` scripts ✅ | dev, build, preview, check, lint, format, format:check, test, `check:dist` (`node scripts/check-dist.mjs`), `lhci` (`lhci autorun`), `images` (`node scripts/render-images.mjs`) |
| `scripts/check-dist.mjs` ✅ | dependency-free dist checks (see methodology → Testing); exports pure functions (+ `expectedLang`, `OG_LOCALES` mirror of `LOCALE_META` — Faz 6), tested in `scripts/check-dist.test.ts` (22 tests); `checkRedirect` — a page with `<meta http-equiv="refresh">` is only checked for `noindex` + an internal target built in dist (ADR-014 second addendum) |
| `scripts/render-images.mjs` ✅ | local only: Chrome headless (`CHROME_PATH` or macOS default) + `magick -strip` → `public/og/default.png`, `public/og/default-en.png`, `public/apple-touch-icon.png` (output is byte-identical for unchanged sources) |
| `.editorconfig` ✅ | utf-8, lf, 2 spaces, final newline; no trailing-space trim for `*.md` |
| `.gitignore` | ✅ exists — node_modules, dist, .astro, coverage, .lighthouseci, logs, env files, keys, OS/editor noise, `.claude/settings.local.json` |

## CI/CD

| Workflow | Trigger | Permissions | Jobs | Actions |
|---|---|---|---|---|
| `.github/workflows/ci.yml` ✅ | `pull_request`; push with `branches-ignore: main`; `workflow_call` (called by deploy.yml on `main`) | `contents: read`; env `ASTRO_TELEMETRY_DISABLED=1`; concurrency per ref (cancel in progress) | `quality-gate`: npm ci → check → lint `--max-warnings 0` → format:check → test → build → `check:dist` (Faz 4); Lighthouse CI not in CI (lead decision, ADR-013) | `actions/checkout@v7`, `actions/setup-node@v7` (`node-version-file: .nvmrc`, npm cache) |
| `.github/workflows/deploy.yml` ✅ | push to `main` (Faz 5 task 2) + `workflow_dispatch` | top level `contents: read`; `quality-gate` job `contents: read`; `deploy` job `pages: write`, `id-token: write`; env `ASTRO_TELEMETRY_DISABLED=1`; `concurrency: pages` (no cancel) | `quality-gate` (`uses: ./.github/workflows/ci.yml`) → `build` (withastro/action, Node 24) → `deploy` (environment `github-pages`) — no deploy if the gate fails | `actions/checkout@v7`, `withastro/action@v6`, `actions/deploy-pages@v5` |

| `.github/dependabot.yml` ✅ (Faz 6) | monthly, 7-day cooldown | — (Dependabot opens PRs; they run `ci.yml`) | `npm` (minor+patch grouped as `npm-minor-patch`, majors separate; `typescript` minor/major ignored — ADR-010) and `github-actions` (one group); commits `chore(deps…)` | handling: `references/methodology.md` → Maintenance; recognized by GitHub 2026-10-17 (workflow "Dependabot Updates" active; first `npm_and_yarn` / `github_actions` jobs green) |

Workflow syntax verified by the first GitHub run (deploy run 38984069624, 2026-10-17: quality-gate → build → deploy
green); actionlint still not installed locally. Repo `ulascanerturk/ulascanerturk.github.io` (public), Pages source
GitHub Actions, HTTPS enforced, ruleset `main` (no deletion, no force push). The site is built twice per deploy (gate + `withastro/action`) — accepted
to keep ADR-002's action; release and rollback steps: `references/methodology.md` → Release and Rollback.

## Known Issues / Gotchas

- GitHub Pages cannot set HTTP headers; CSP only via `<meta>` (ADR-011 accepted): no `frame-ancestors`/reporting;
  CSP is not applied in `astro dev` — verify with `build` + `preview`; never add `style="…"` attributes or
  inline scripts without checking the built CSP (Astro hashes `<script>`/`<style>` it renders, not attributes).
- Repository name must be exactly `ulascanerturk.github.io`, otherwise the site is served under `/{repo}/`.
- Astro drops the line-break whitespace between a text expression and the next element
  (`{label}:` + newline + `<time>` renders "label:October…"); put the space inside the expression
  (`{`${label}: `}`) — fixed in `ProjectDocLayout` on fix/layout/doc-date-spacing.
