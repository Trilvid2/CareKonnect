import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { authDemo, chooseRole, requestCode, verifyCode, type Role } from '../api/auth';
import { ApiError } from '../api/client';
import { Button } from '../components/ui/Button';
import { SelectField, TextField } from '../components/ui/Field.tsx';
import { Icon } from '../components/ui/Icon';
import { OtpInput } from '../components/ui/OtpInput';
import { COUNTRIES, toInternational } from '../lib/phone';

type Step = 0 | 1 | 2;
const msg = (e: unknown) => (e instanceof ApiError ? e.message : 'Something went wrong. Try again.');

function Progress({ step }: { step: Step }) {
  return (
    <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1} aria-label={`Step ${step + 1} of 3`}>
      {[0, 1, 2].map((i) => <i key={i} className={i <= step ? 'on' : ''} />)}
    </div>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(0);
  const [cc, setCc] = useState('+234');
  const [national, setNational] = useState('');
  const [code, setCode] = useState('');
  const [role, setRole] = useState<Role | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const full = toInternational(cc, national);

  const run = async (fn: () => Promise<void>, next: () => void) => {
    setError('');
    setBusy(true);
    try { await fn(); next(); } catch (e) { setError(msg(e)); } finally { setBusy(false); }
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!full) return setError('Enter your full phone number.');
    void run(() => requestCode(full), () => { setCode(''); setStep(1); });
  };
  const verify = (e: FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return setError('Enter all six digits.');
    void run(() => verifyCode(full ?? '', code), () => setStep(2));
  };
  const finish = (e: FormEvent) => {
    e.preventDefault();
    if (!role) return setError('Choose how you will use CareConnect.');
    void run(() => chooseRole(role), () => navigate(role === 'family' ? '/app' : '/caregiver/register'));
  };

  return (
    <section className="container login">
      <div className="login__head"><h1 style={{ fontSize: 'clamp(26px, 4vw, 36px)' }}>Log in or sign up</h1></div>
      <div className="card login__card">
        <Progress step={step} />
        {authDemo && <p className="demo-note">Demo mode (development only): any six digits work as the code.</p>}

        {step === 0 && (
          <form className="stack gap-4" onSubmit={send} noValidate>
            <h2 style={{ fontSize: 24 }}>What is your number?</h2>
            <p>We will send you a six-digit code.</p>
            <div className="login__phone">
              <SelectField label="Country code" className="login__cc" value={cc} onChange={(e) => setCc(e.target.value)}>
                {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
              </SelectField>
              <TextField label="Phone number" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="801 234 5678" value={national} onChange={(e) => setNational(e.target.value)} />
            </div>
            {error && <p className="field__error" role="alert">{error}</p>}
            <Button type="submit" block disabled={busy}>{busy ? 'Sending…' : 'Send code'}</Button>
          </form>
        )}

        {step === 1 && (
          <form className="stack gap-4" onSubmit={verify} noValidate>
            <h2 style={{ fontSize: 24 }}>Enter the code</h2>
            <p>Sent to {full ?? `${cc} ${national}`}.</p>
            <OtpInput value={code} onChange={setCode} />
            {error && <p className="field__error" role="alert">{error}</p>}
            <Button type="submit" block disabled={busy}>{busy ? 'Checking…' : 'Verify'}</Button>
            <Button variant="text" block onClick={() => { setError(''); setCode(''); void run(() => requestCode(full ?? ''), () => undefined); }}>Resend code</Button>
            <Button variant="secondary" block onClick={() => { setError(''); setStep(0); }}>Back</Button>
          </form>
        )}

        {step === 2 && (
          <form className="stack gap-4" onSubmit={finish} noValidate>
            <h2 style={{ fontSize: 24 }}>How will you use CareConnect?</h2>
            <p>Choose one to continue.</p>
            <div role="radiogroup" aria-label="How you will use CareConnect" className="stack gap-3">
              {([['family', 'I need care for my family'], ['caregiver', 'I am a caregiver']] as const).map(([value, label]) => (
                <button key={value} type="button" role="radio" aria-checked={role === value} className="role-option" onClick={() => { setRole(value); setError(''); }}>
                  {label}{role === value && <Icon name="check" size={20} />}
                </button>
              ))}
            </div>
            {error && <p className="field__error" role="alert">{error}</p>}
            <Button type="submit" block disabled={busy}>{busy ? 'Saving…' : 'Finish'}</Button>
            <Button variant="secondary" block onClick={() => { setError(''); setStep(1); }}>Back</Button>
          </form>
        )}
      </div>
    </section>
  );
}