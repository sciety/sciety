import { Middleware } from 'koa';
import { generateCspNonceToken, setCspNonce } from './csp-nonce';

export const constructContentSecurityPolicy = (auth0Domain: string): string => [
  "frame-ancestors 'none'",
  "base-uri 'none'",
  auth0Domain ? `form-action 'self' https://${auth0Domain}` : "form-action 'self'",
  "object-src 'none'",
].join('; ');

export const securityHeaders = (auth0Domain: string): Middleware => {
  const contentSecurityPolicy = constructContentSecurityPolicy(auth0Domain);
  return async (ctx, next) => {
    ctx.set('X-Content-Type-Options', 'nosniff');
    ctx.set('Content-Security-Policy', contentSecurityPolicy);
    ctx.set('X-Frame-Options', 'DENY');
    setCspNonce(ctx, generateCspNonceToken());
    await next();
  };
};
