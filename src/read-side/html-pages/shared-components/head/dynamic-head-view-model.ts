import { PageRenderingContext } from './page-rendering-context';
import { HtmlPageHead } from '../../html-page';

export type DynamicHeadViewModel = HtmlPageHead & {
  pageRenderingContext: PageRenderingContext,
};
