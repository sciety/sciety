import { ParameterizedContext } from 'koa';
import { constructPageRenderingContext } from '../../src/http/construct-page-rendering-context';

const buildContext = (state: Record<string, unknown>) => ({
  req: { headers: {} },
  state,
} as unknown as ParameterizedContext);

describe('construct-page-rendering-context', () => {
  describe('given a CSP nonce in the context state', () => {
    const result = constructPageRenderingContext(buildContext({ cspNonce: 'abc123' }));

    it('makes the nonce available', () => {
      expect(result.cspNonce).toBe('abc123');
    });
  });

  describe('given no CSP nonce in the context state', () => {
    const result = constructPageRenderingContext(buildContext({}));

    it('falls back to an empty nonce', () => {
      expect(result.cspNonce).toBe('');
    });
  });
});
