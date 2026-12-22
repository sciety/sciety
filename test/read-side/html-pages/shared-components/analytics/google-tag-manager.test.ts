import * as O from 'fp-ts/Option';
import { googleTagManager } from '../../../../../src/read-side/html-pages/shared-components/analytics';

describe('google-tag-manager', () => {
  const originalTagManagerId = process.env.GOOGLE_TAG_MANAGER_ID;
  const originalDisableCookiebot = process.env.DISABLE_COOKIEBOT;

  beforeEach(() => {
    process.env.GOOGLE_TAG_MANAGER_ID = 'GTM-TEST';
    delete process.env.DISABLE_COOKIEBOT;
  });

  afterEach(() => {
    if (originalTagManagerId === undefined) {
      delete process.env.GOOGLE_TAG_MANAGER_ID;
    } else {
      process.env.GOOGLE_TAG_MANAGER_ID = originalTagManagerId;
    }
    if (originalDisableCookiebot === undefined) {
      delete process.env.DISABLE_COOKIEBOT;
    } else {
      process.env.DISABLE_COOKIEBOT = originalDisableCookiebot;
    }
  });

  it('adds the CSP nonce to every script, including Cookiebot', () => {
    const scriptTags = googleTagManager(O.none, 'abc123').match(/<script[^>]*>/g);

    expect(scriptTags).toStrictEqual([
      expect.stringContaining(' nonce="abc123"'),
      expect.stringMatching(/id="Cookiebot".* nonce="abc123"/),
      expect.stringContaining(' nonce="abc123"'),
    ]);
  });
});
