import { post } from './client';

/** Development only. Never true in a production build. */
export const authDemo = import.meta.env.DEV && import.meta.env.VITE_AUTH_DEMO !== 'false';

export async function requestCode(phone: string): Promise<void> {
  if (authDemo) return;
  await post('/auth/request-code', { phone });
}

export type Role = 'family' | 'caregiver';

export async function verifyCode(phone: string, code: string): Promise<void> {
  if (authDemo) return;
  await post('/auth/verify-code', { phone, code });
}

export async function chooseRole(role: Role): Promise<void> {
  if (authDemo) return;
  await post('/auth/role', { role });
}