import * as O from 'fp-ts/Option';
import { googleTagManager } from '../../../../../src/read-side/html-pages/shared-components/analytics';

describe('google-tag-manager', () => {
  const originalTagManagerId = process.env.GOOGLE_TAG_MANAGER_ID;

  beforeEach(() => {
    process.env.GOOGLE_TAG_MANAGER_ID = 'GTM-TEST';
  });

  afterEach(() => {
    if (originalTagManagerId === undefined) {
      delete process.env.GOOGLE_TAG_MANAGER_ID;
    } else {
      process.env.GOOGLE_TAG_MANAGER_ID = originalTagManagerId;
    }
  });

  it('adds the CSP nonce to every inline script', () => {
    const inlineScriptTags = googleTagManager(O.none, 'abc123').match(/<script(?![^>]* src=)[^>]*>/g);

    expect(inlineScriptTags).toStrictEqual([
      expect.stringContaining(' nonce="abc123"'),
      expect.stringContaining(' nonce="abc123"'),
    ]);
  });
});
