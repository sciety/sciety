import { Middleware } from 'koa';

export const securityHeaders: Middleware = async (ctx, next) => {
  ctx.set('Content-Security-Policy', "frame-ancestors 'none'");
  ctx.set('X-Frame-Options', 'DENY');
  await next();
};
