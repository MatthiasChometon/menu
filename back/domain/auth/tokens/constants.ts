import type { AuthTokenType } from './type';

export const EMAIL_VERIFICATION = 'email_verification' satisfies AuthTokenType;
export const PASSWORD_RESET = 'password_reset' satisfies AuthTokenType;

export const TOKEN_BYTES = 32;
