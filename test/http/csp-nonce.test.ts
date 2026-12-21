import { Buffer } from 'buffer';
import { generateCspNonceToken } from '../../src/http/csp-nonce';

describe('csp-nonce', () => {
  describe('generateCspNonce', () => {
    it('generates 128 bits of base64-encoded randomness', () => {
      expect(Buffer.from(generateCspNonceToken(), 'base64')).toHaveLength(16);
    });

    it('generates a different nonce each time', () => {
      expect(generateCspNonceToken()).not.toBe(generateCspNonceToken());
    });
  });
});
