import { Middleware } from 'koa';
import { generateCspNonceToken } from './csp-nonce';

export const constructContentSecurityPolicy = (auth0Domain: string): string => [
  "frame-ancestors 'none'",
  "base-uri 'none'",
  auth0Domain ? `form-action 'self' https://${auth0Domain}` : "form-action 'self'",
  "object-src 'none'",
].join('; ');

export const securityHeaders = (auth0Domain: string): Middleware => {
  const contentSecurityPolicy = constructContentSecurityPolicy(auth0Domain);
  return async (ctx, next) => {
    const cspNonce = generateCspNonceToken();
    ctx.state.cspNonce = cspNonce;
    ctx.set('X-Content-Type-Options', 'nosniff');
    ctx.set('Content-Security-Policy', contentSecurityPolicy);
    ctx.set('Content-Security-Policy-Report-Only', `script-src 'nonce-${cspNonce}' 'strict-dynamic'`);
    ctx.set('X-Frame-Options', 'DENY');
    ctx.set('Strict-Transport-Security', 'max-age=86400');
    ctx.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    await next();
  };
};
