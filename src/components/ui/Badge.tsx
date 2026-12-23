import type { ReactNode } from 'react';
import { Icon } from './Icon';

/** Status is never colour alone: every badge carries an icon and a word. */
export function Badge({ tone = 'success', children }: { tone?: 'success' | 'warning' | 'danger' | 'info'; children: ReactNode }) {
  return (
    <span className={`badge badge--${tone}`}>
      <Icon name={tone === 'success' ? 'check' : tone === 'danger' ? 'close' : 'heart'} size={16} />
      {children}
    </span>
  );
}
export const VerifiedBadge = () => <Badge tone="success">Verified</Badge>;