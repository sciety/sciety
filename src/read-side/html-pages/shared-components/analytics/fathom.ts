import { htmlEscape } from 'escape-goat';
import * as O from 'fp-ts/Option';
import { constant, pipe } from 'fp-ts/function';
import { HtmlFragment, toHtmlFragment } from '../../../../types/html-fragment';

const renderFathomScript = (cspNonce: string) => (fathomId: string) => `
  <script src="https://cdn.usefathom.com/script.js" data-site="${fathomId}" defer data-cookieconsent="ignore" nonce="${htmlEscape(cspNonce)}"></script>
`;

export const fathom = (cspNonce: string): HtmlFragment => pipe(
  process.env.FATHOM_SITE_ID,
  O.fromNullable,
  O.match(
    constant(''),
    renderFathomScript(cspNonce),
  ),
  toHtmlFragment,
);
