import { randomBytes } from 'crypto';
import { ParameterizedContext } from 'koa';

export const generateCspNonceToken = (): string => randomBytes(16).toString('base64');

export const setCspNonce = (context: ParameterizedContext, nonce: string): void => {
  context.state.cspNonce = nonce;
};
