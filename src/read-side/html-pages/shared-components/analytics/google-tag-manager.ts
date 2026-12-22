import { htmlEscape } from 'escape-goat';
import * as O from 'fp-ts/Option';
import { constant, pipe } from 'fp-ts/function';
import { HtmlFragment, toHtmlFragment } from '../../../../types/html-fragment';
import { UserId } from '../../../../types/user-id';

const renderCookieBotScript = (cspNonce: string) => `
  <script id="Cookiebot" src="https://consent.cookiebot.com/uc.js" data-cbid="56f22051-f915-4cf1-9552-7d8f64d81152" data-blockingmode="auto" nonce="${htmlEscape(cspNonce)}"></script>
`;

const cookieBot = (cspNonce: string): HtmlFragment => pipe(
  process.env.DISABLE_COOKIEBOT,
  O.fromNullable,
  O.filter((disableCookieBot) => disableCookieBot === 'true'),
  O.match(
    constant(renderCookieBotScript(cspNonce)),
    constant(''),
  ),
  toHtmlFragment,
);

const renderPageLoadedByLoggedInUserEvent = O.match(
  constant(''),
  (userId: UserId) => `
    dataLayer.push({
      'event' : 'page_loaded_by_logged_in_user',
      'user' : {
        'id' : '${userId}',
      }
    });
  `,
);

const renderTagManagerScript = (userId: O.Option<UserId>, cspNonce: string) => (tagManagerId: string) => `
  <script data-cookieconsent="ignore" nonce="${htmlEscape(cspNonce)}">
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}

    ${renderPageLoadedByLoggedInUserEvent(userId)}

    gtag('consent', 'default', {
      'ad_storage': 'denied',
      'analytics_storage': 'denied',
      'wait_for_update': 500,
    });
    gtag("set", "ads_data_redaction", true);
  </script>

  ${cookieBot(cspNonce)}

  <script data-cookieconsent="ignore" nonce="${htmlEscape(cspNonce)}">
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;var n=d.querySelector('[nonce]');
    n&&j.setAttribute('nonce',n.nonce||n.getAttribute('nonce'));f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','${tagManagerId}');
  </script>
`;

export const googleTagManager = (userId: O.Option<UserId>, cspNonce: string): HtmlFragment => pipe(
  process.env.GOOGLE_TAG_MANAGER_ID,
  O.fromNullable,
  O.match(
    constant(''),
    renderTagManagerScript(userId, cspNonce),
  ),
  toHtmlFragment,
);
