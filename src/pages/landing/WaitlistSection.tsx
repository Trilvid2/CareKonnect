import { useState, type FormEvent } from 'react';
import { joinWaitlist } from '../../api/waitlist';
import { ApiError } from '../../api/client';
import { Button } from '../../components/ui/Button';
import { SelectField, TextField } from '../../components/ui/Field';
import { COUNTRIES, toInternational } from '../../lib/phone';

type State = { kind: 'idle' } | { kind: 'busy' } | { kind: 'ok' } | { kind: 'error'; message: string };

export function WaitlistSection() {
  const [cc, setCc] = useState('+234');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState<State>({ kind: 'idle' });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const full = toInternational(cc, phone);
    if (!full) return setState({ kind: 'error', message: 'Enter your full phone number.' });
    setState({ kind: 'busy' });
    try {
      await joinWaitlist(full, 'landing');
      setState({ kind: 'ok' });
      setPhone('');
    } catch (err) {
      setState({ kind: 'error', message: err instanceof ApiError ? err.message : 'Something went wrong. Try again.' });
    }
  };

  return (
    <section id="waitlist" className="container section">
      <div className="card waitlist stack gap-4">
        <h2 className="h2">Be first when we open</h2>
        <p>Leave your number and we will message you on WhatsApp or SMS.</p>
        <form onSubmit={onSubmit} noValidate>
          <div className="waitlist__row">
            <SelectField label="Country code" className="waitlist__code" value={cc} onChange={(e) => setCc(e.target.value)}>
              {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
            </SelectField>
            <TextField label="Phone number" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="801 234 5678" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <Button type="submit" block disabled={state.kind === 'busy'}>{state.kind === 'busy' ? 'Joining…' : 'Join the waitlist'}</Button>
          <p className={`waitlist__msg ${state.kind === 'ok' ? 'waitlist__msg--ok' : 'waitlist__msg--err'}`} role="status" aria-live="polite">
            {state.kind === 'ok' ? 'You are on the list. We will message you when we open.' : state.kind === 'error' ? state.message : ''}
          </p>
        </form>
      </div>
    </section>
  );
}