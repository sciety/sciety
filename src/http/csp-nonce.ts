import { randomBytes } from 'crypto';

export const generateCspNonceToken = (): string => randomBytes(16).toString('base64');
