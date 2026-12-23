import { post } from './client';

export function joinWaitlist(phone: string, source: string) {
  return post<{ ok: true }>('/waitlist', { phone, source });
}