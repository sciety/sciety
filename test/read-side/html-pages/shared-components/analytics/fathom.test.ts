import { fathom } from '../../../../../src/read-side/html-pages/shared-components/analytics';

describe('fathom', () => {
  const originalFathomSiteId = process.env.FATHOM_SITE_ID;

  beforeEach(() => {
    process.env.FATHOM_SITE_ID = 'TESTSITE';
  });

  afterEach(() => {
    if (originalFathomSiteId === undefined) {
      delete process.env.FATHOM_SITE_ID;
    } else {
      process.env.FATHOM_SITE_ID = originalFathomSiteId;
    }
  });

  it('adds the CSP nonce to the script', () => {
    expect(fathom('abc123')).toContain(' nonce="abc123"');
  });
});
