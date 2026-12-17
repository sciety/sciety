import { createServer, Server } from 'http';
import Router from '@koa/router';
import rTracer from 'cls-rtracer';
import * as E from 'fp-ts/Either';
import * as O from 'fp-ts/Option';
import Koa from 'koa';
import koaPassport from 'koa-passport';
import koaSession from 'koa-session';
import { publicKeyPem } from './activitypub-actor';
import { auth0PassportStrategy } from './authentication/auth0-passport-strategy';
import { testingPassportStrategy } from './authentication/testing-passport-strategy';
import { logRequestAndResponse } from './log-request-and-response';
import { respondWithNotFoundIfNoRoutesMatched } from './route-not-found';
import { securityHeaders } from './security-headers';
import { EnvironmentVariables } from '../environment-variables';
import { CollectedPorts } from '../infrastructure';

export const createApplicationServer = (
  router: Router,
  ports: CollectedPorts,
  environmentVariables: EnvironmentVariables,
): E.Either<string, Server> => {
  const app = new Koa();
  const { logger } = ports;

  app.use(rTracer.koaMiddleware());
  app.use(logRequestAndResponse(logger));
  app.use(securityHeaders(process.env.AUTH0_DOMAIN ?? ''));

  const requiredEnvironmentVariables = [
    'APP_ORIGIN',
    'APP_SECRET',
    'PGUSER',
    'PGHOST',
    'PGPASSWORD',
    'PGDATABASE',
  ];

  const missingVariables = requiredEnvironmentVariables.filter((variableName) => !process.env[variableName]);
  if (missingVariables.length) {
    logger('error', 'Missing environment variables', { missingVariables });
    return E.left(`Missing ${missingVariables.join(', ')} from environment variables`);
  }

  if (process.env.ACTIVITYPUB_PRIVATE_KEY && O.isNone(publicKeyPem)) {
    logger('warn', 'ACTIVITYPUB_PRIVATE_KEY is set but could not be decoded; the ActivityPub actor will have no publicKey');
  }

  const appOrigin = environmentVariables.APP_ORIGIN;
  const isSecure = appOrigin.startsWith('https:');
  if (isSecure) {
    app.use(async (ctx, next) => {
      ctx.cookies.secure = true;
      await next();
    });
  }

  app.keys = [process.env.APP_SECRET ?? 'this-is-not-secret'];

  app.use(koaSession(
    {
      key: 'sciety:session:2',
      maxAge: 365 * 24 * 60 * 60 * 1000,
      secure: isSecure,
    },
    app,
  ));

  const shouldUseStubAdapters = process.env.USE_STUB_LOGIN === 'true';

  koaPassport.use(auth0PassportStrategy());
  if (shouldUseStubAdapters) {
    koaPassport.use(testingPassportStrategy);
  }

  app.use(koaPassport.initialize());
  app.use(koaPassport.session());

  koaPassport.serializeUser((user, done) => {
    done(null, user);
  });

  koaPassport.deserializeUser((user, done) => {
    done(null, user);
  });

  app.use(router.middleware());
  app.use(respondWithNotFoundIfNoRoutesMatched(ports));

  app.on('error', (error) => {
    const payload = { error };
    if (error instanceof Error) {
      payload.error = {
        message: error.message,
        stack: error.stack,
      };
      if (error.message === 'read ECONNRESET') {
        logger('warn', 'Koa encountered an ECONNRESET', payload);
        return;
      }
    }
    logger('error', 'Unhandled exception within koa middleware handling', payload);
  });

  const server = createServer(app.callback());

  server.on('clientError', (error, socket) => {
    if (!socket.writable) {
      logger('info', 'Non writable socket, no response sent', {
        error,
      });
      return;
    }

    socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');

    logger('info', 'Sent early HTTP response due to client error', {
      status: 400,
      error,
    });
  });

  return E.right(server);
};
