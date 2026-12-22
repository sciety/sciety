import * as E from 'fp-ts/Either';
import * as O from 'fp-ts/Option';
import { pipe } from 'fp-ts/function';
import { CompleteHtmlDocument } from './complete-html-document';
import { ErrorPageViewModel } from './construct-error-page-view-model';
import { HtmlPage, toHtmlPage } from './html-page';
import { PageLayout } from './page-layout';
import { renderOopsMessage } from './render-oops-message';
import { PageRenderingContext } from './shared-components/head';
import { standardPageLayout } from './shared-components/standard-page-layout';
import { wrapInHtmlDocument } from './wrap-in-html-document';
import * as DE from '../../types/data-error';
import { UserDetails } from '../../types/user-details';

const toErrorResponse = (
  user: O.Option<UserDetails>,
  pageRenderingContext: PageRenderingContext,
) => (
  error: ErrorPageViewModel,
): HtmlResponse => pipe(
  renderOopsMessage(error.message),
  (content) => toHtmlPage({
    title: 'Error',
    content,
  }),
  standardPageLayout(user),
  wrapInHtmlDocument(user, { title: 'Error', pageRenderingContext }),
  (document) => ({
    document,
    error: O.some(error.type),
  }),
);

const pageToSuccessResponse = (
  user: O.Option<UserDetails>,
  pageLayout: PageLayout,
  pageRenderingContext: PageRenderingContext,
) => (page: HtmlPage): HtmlResponse => ({
  document: pipe(
    page,
    pageLayout(user),
    wrapInHtmlDocument(user, { ...page, pageRenderingContext }),
  ),
  error: O.none,
});

export type HtmlResponse = {
  document: CompleteHtmlDocument,
  error: O.Option<DE.DataError>,
};

type ConstructHtmlResponse = (
  userDetails: O.Option<UserDetails>,
  pageLayout: PageLayout,
  pageRenderingContext: PageRenderingContext)
=> (renderedPage: E.Either<ErrorPageViewModel, HtmlPage>)
=> HtmlResponse;

export const constructHtmlResponse: ConstructHtmlResponse = (
  userDetails,
  pageLayout,
  pageRenderingContext,
) => (renderedPage) => pipe(
  renderedPage,
  E.fold(
    toErrorResponse(userDetails, pageRenderingContext),
    pageToSuccessResponse(userDetails, pageLayout, pageRenderingContext),
  ),
);
