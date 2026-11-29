import { describe, expect, it } from 'vitest';

import { alternatePaths, translatePath } from './i18n';
import { APP_LINK_REDIRECTS, isRedirectSource } from './redirects';

describe('APP_LINK_REDIRECTS', () => {
  it('sends the Button Trick app links to the English pages (ADR-014, second addendum)', () => {
    expect(APP_LINK_REDIRECTS).toEqual({
      '/projects/button-trick/': '/en/projects/button-trick/',
      '/projects/button-trick/privacy/': '/en/projects/button-trick/privacy/',
      '/projects/button-trick/terms/': '/en/projects/button-trick/terms/',
      '/projects/button-trick/support/': '/en/projects/button-trick/support/',
    });
  });

  it('only redirects paths that are not localized routes, to localized English routes', () => {
    for (const [source, target] of Object.entries(APP_LINK_REDIRECTS)) {
      expect(source).toMatch(/^\/[a-z0-9/-]+\/$/);
      expect(translatePath(source, 'en')).toBeUndefined();
      expect(translatePath(target, 'en')).toBe(target);
      expect(alternatePaths(target)).toHaveLength(2);
    }
  });

  it('recognizes redirect sources exactly', () => {
    expect(isRedirectSource('/projects/button-trick/privacy/')).toBe(true);
    expect(isRedirectSource('/projects/button-trick/privacy')).toBe(false);
    expect(isRedirectSource('/en/projects/button-trick/privacy/')).toBe(false);
    expect(isRedirectSource('/projects/')).toBe(false);
  });
});
