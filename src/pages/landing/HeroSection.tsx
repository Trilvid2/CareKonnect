import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ButtonAnchor, Button, ButtonLink } from '../../components/ui/Button';
import { SelectField, TextField } from '../../components/ui/Field';
import { Icon } from '../../components/ui/Icon';
import { VerifiedBadge } from '../../components/ui/Badge';
import { Photo } from '../../components/ui/Photo';
import { site } from '../../config/site';

export function HeroSection() {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="stack gap-5">
        <span className="pill"><Icon name="check" size={18} />Verified home care in Nigeria</span>
        <h1 id="hero-title">Trusted care{' '}<br />that feels <span className="accent">closer.</span></h1>
        <p className="hero__lead">Book a verified nurse or care aide the way you book a ride. See the full price first, pay safely, and follow every visit from wherever you are.</p>
        <div className="hero__actions">
          <ButtonAnchor href="#waitlist">Join the waitlist <Icon name="arrow" size={18} /></ButtonAnchor>
          <ButtonLink to="/caregivers" variant="secondary">Find a caregiver</ButtonLink>
        </div>
        <p style={{ fontSize: 14 }}>Joining the waitlist is free. We will message you when we open in your city.</p>
      </div>
      <div className="hero__media">
        <Photo label="Hero: caregiver smiling and holding a phone, with a family member at home" size="1200 x 960 px" ratio="5 / 4" />
        <div className="hero__badge"><VerifiedBadge />Reviewed by our team</div>
      </div>
    </section>
  );
}

export function SearchAndTrust() {
  const navigate = useNavigate();
  const [place, setPlace] = useState('');
  const [type, setType] = useState('');
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (place.trim()) q.set('place', place.trim());
    if (type) q.set('type', type);
    const qs = q.toString();
    navigate(qs ? `/caregivers?${qs}` : '/caregivers');
  };
  const items = ['Verified by our team', 'ID and licence checked', 'Full price shown first'];
  if (site.approvedCaregivers) items.push(`${site.approvedCaregivers} approved caregivers`);
  return (
    <section className="container stack gap-4" aria-label="Find a caregiver">
      <form className="card search" onSubmit={onSubmit}>
        <TextField label="Place" placeholder="Lagos, Port Harcourt, Abuja" value={place} onChange={(e) => setPlace(e.target.value)} autoComplete="address-level2" />
        <SelectField label="Care type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Any care type</option>
          {site.careTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </SelectField>
        <Button type="submit">Search caregivers</Button>
      </form>
      <div className="card">
        <ul className="trust">{items.map((t) => <li key={t}><Icon name="check" size={18} />{t}</li>)}</ul>
      </div>
    </section>
  );
}