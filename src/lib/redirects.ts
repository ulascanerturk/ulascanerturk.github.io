// Static redirects for URLs that an app build already links to (ADR-014, second addendum).
// Button Trick's Settings open `/projects/button-trick/{,privacy/,terms/,support/}`
// (button-trick `app/src/services/links.ts`); the pages themselves follow the site's localized
// routes, so these paths only redirect (Astro `redirects`: meta refresh, `noindex`, not in the
// sitemap). Pure TypeScript without path aliases — astro.config.mjs imports this module.
import { projectDocPath, projectPath } from './i18n.ts';

const BUTTON_TRICK = 'button-trick';

/** Source path → target path; both absolute with a trailing slash. */
export const APP_LINK_REDIRECTS: Readonly<Record<string, string>> = Object.freeze({
  '/projects/button-trick/': projectPath(BUTTON_TRICK, 'en'),
  '/projects/button-trick/privacy/': projectDocPath(BUTTON_TRICK, 'privacy', 'en'),
  '/projects/button-trick/terms/': projectDocPath(BUTTON_TRICK, 'terms', 'en'),
  '/projects/button-trick/support/': projectDocPath(BUTTON_TRICK, 'support', 'en'),
});

/** Whether a URL path is the source of an app-link redirect (kept out of the sitemap). */
export function isRedirectSource(pathname: string): boolean {
  return Object.hasOwn(APP_LINK_REDIRECTS, pathname);
}
