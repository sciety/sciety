import axios from 'axios';

const fetchPage = async (path: string) => {
  const response = await axios.get<string>(`http://localhost:${process.env.APP_PORT ?? '8080'}${path}`);
  const policy = String(response.headers['content-security-policy-report-only']);
  return {
    nonceInHeader: /'nonce-([^']+)'/.exec(policy)?.[1],
    scriptTags: response.data.match(/<script[^>]*>/g) ?? [],
  };
};

describe('csp-nonce', () => {
  describe.each([
    ['home page', '/'],
    ['search results page', '/search?query=covid'],
    ['paper activity page', '/articles/activity/10.1101/2023.03.21.533689'],
    ['legal page', '/legal'],
  ])('on the %s', (_, path) => {
    let nonceInHeader: string | undefined;
    let scriptTags: ReadonlyArray<string>;

    beforeAll(async () => {
      ({ nonceInHeader, scriptTags } = await fetchPage(path));
    });

    it('has a nonce in the CSP header', () => {
      expect(nonceInHeader).toBeDefined();
    });

    it('has at least one script', () => {
      expect(scriptTags.length).toBeGreaterThan(0);
    });

    it('has that nonce on every script in the page', () => {
      const scriptsWithoutTheNonce = scriptTags.filter((tag) => !tag.includes(` nonce="${nonceInHeader}"`));

      expect(scriptsWithoutTheNonce).toStrictEqual([]);
    });
  });
});
