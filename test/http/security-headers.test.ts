import { constructContentSecurityPolicy } from '../../src/http/security-headers';

describe('security-headers', () => {
  describe('constructContentSecurityPolicy', () => {
    describe('given an Auth0 domain', () => {
      const result = constructContentSecurityPolicy('example.eu.auth0.com');

      it('allows forms to submit to the Auth0 domain', () => {
        expect(result).toContain("form-action 'self' https://example.eu.auth0.com");
      });
    });

    describe('given no Auth0 domain', () => {
      const result = constructContentSecurityPolicy('');

      it('only allows forms to submit to the same origin', () => {
        expect(result).toContain("form-action 'self';");
      });
    });
  });
});
