import { Middleware } from 'koa';

const auth0Origin = process.env.AUTH0_DOMAIN ? ` https://${process.env.AUTH0_DOMAIN}` : '';

const contentSecurityPolicy = [
  "frame-ancestors 'none'",
  "base-uri 'none'",
  `form-action 'self'${auth0Origin}`,
  "object-src 'none'",
].join('; ');

export const securityHeaders: Middleware = async (ctx, next) => {
  ctx.set('Content-Security-Policy', contentSecurityPolicy);
  ctx.set('X-Frame-Options', 'DENY');
  await next();
};
