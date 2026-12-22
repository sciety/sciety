import { ParameterizedContext } from 'koa';
import { PageRenderingContext } from '../read-side/html-pages/shared-components/head';

export const constructPageRenderingContext = (context: ParameterizedContext): PageRenderingContext => ({
  userAgent: context.req.headers['user-agent'],
});
