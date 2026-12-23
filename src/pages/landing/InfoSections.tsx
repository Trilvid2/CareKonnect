import { ButtonLink, ButtonAnchor } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { Photo } from '../../components/ui/Photo';
import { site } from '../../config/site';

const Eyebrow = ({ children }: { children: string }) => <div className="eyebrow">{children}</div>;

export function HowItWorks() {
  const steps = [
    ['Search', 'Enter a place and the care you need. Compare ranked caregivers by rating, distance and daily rate.', 'Step 1: searching on a phone'],
    ['Book and pay', 'Send a request, see the full price in naira, then pay. We hold your money until the visit is confirmed.', 'Step 2: booking and price screen'],
    ['Follow the care', 'Read check-ins, health notes and medication logs. Visit times show the local time, like 9:02 am Lagos.', 'Step 3: visit log on a phone'],
  ];
  return (
    <section id="how" className="container section stack gap-5">
      <div><Eyebrow>How it works</Eyebrow><h2 className="h2">Three steps, no phone calls</h2></div>
      <div className="grid cols-3">
        {steps.map(([t, d, l], i) => (
          <article key={t} className="card">
            {/* <Photo label={l} size="800 x 450 px" ratio="16 / 9" /> */}
            <div className="step-num">{i + 1}</div>
            <h3>{t}</h3><p>{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CareTypes() {
  const text: Record<string, string> = {
    'Elderly care': 'Daily support for a parent or relative at home.',
    'After surgery': 'Recovery care once your relative leaves the hospital.',
    'Newborn care': 'Experienced help for mother and baby.',
    'Daily nursing': 'Regular nursing visits, by the day, week or month.',
  };
  return (
    <section className="container section stack gap-5">
      <div><Eyebrow>Care we cover</Eyebrow><h2 className="h2">Care for every stage</h2></div>
      <div className="grid cols-4">
        {site.careTypes.map((t) => (
          <article key={t} className="card card--care">
            <Photo label={`${t}: photo`} size="600 x 450 px" ratio="4 / 3" />
            <h3>{t}</h3><p style={{ fontSize: 14 }}>{text[t]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Verification() {
  const rows = ['Government ID checked', 'Care licence checked', 'Selfie matched to ID photo', 'Reviewed by our team', 'Verified badge shown'];
  return (
    <section id="trust" className="container section grid cols-2" style={{ alignItems: 'center', gap: 32 }}>
      <div className="stack gap-4">
        <Eyebrow>Verification</Eyebrow>
        <h2 className="h2">Checked by people, not just forms</h2>
        <p>Every caregiver sends us their ID, licence and a selfie. A member of our team reviews each one before the Verified badge shows on their profile.</p>
        <div><ButtonLink to="/trust" variant="secondary">How verification works</ButtonLink></div>
      </div>
      <div className="card">
        <Photo label="Phone showing a Verified caregiver profile" size="900 x 675 px" ratio="4 / 3" />
        <ul className="check-list" style={{ marginTop: 16 }}>{rows.map((r) => <li key={r}><Icon name="check" size={18} />{r}</li>)}</ul>
      </div>
    </section>
  );
}

export function Reassurance() {
  return (
    <section className="container section grid cols-2">
      <div className="card">
        <Eyebrow>For families abroad</Eyebrow>
        <h2 className="h2">See the care without calling</h2>
        <p style={{ marginTop: 16 }}>Share access with your brothers and sisters. Every visit shows the time where your relative lives, so you always know when care happened.</p>
        <div className="big-time">9:02 am Lagos</div>
      </div>
      <div className="card">
        <Eyebrow>Your money is safe</Eyebrow>
        <h2 className="h2">Pay now, released after the visit</h2>
        <p style={{ marginTop: 16 }}>You see the caregiver rate, the platform fee and the total before you pay. Your money is held until you confirm the visit is done.</p>
        {/* Wording is being confirmed by counsel; keep this line until they sign off. */}
        <p style={{ fontSize: 14, marginTop: 20 }}>Wording to be confirmed by counsel.</p>
      </div>
    </section>
  );
}

export function WhatsAppSection() {
  return (
    <section className="container section grid cols-2" style={{ alignItems: 'center', gap: 32 }}>
      <div className="stack gap-4">
        <Eyebrow>WhatsApp</Eyebrow>
        <h2 className="h2">Prefer chat? Use WhatsApp</h2>
        <p>Search, book, pay and get visit updates in WhatsApp. No download. Anything you do there shows on the web, and the other way round.</p>
        <div><ButtonAnchor href="#waitlist" variant="secondary">Continue on WhatsApp</ButtonAnchor></div>
      </div>
      <div className="card card--wa">
        <Photo label="Phone showing the chat" size="800 x 800 px" ratio="1 / 1" />
        <div className="chat" style={{ marginTop: 16 }}>
          <div className="bubble">Sample message: [Caregiver name] checked in at 9:02 am Lagos.</div>
          <div className="bubble bubble--me">Thank you</div>
        </div>
      </div>
    </section>
  );
}

export function CaregiverCta() {
  return (
    <section id="caregivers" className="container section">
      <div className="card cta-card">
        <Photo label="Nurse portrait" size="560 x 420 px" ratio="4 / 3" />
        <div>
          <Eyebrow>Are you a caregiver?</Eyebrow>
          <h2 className="h2">Get verified. Get steady clients.</h2>
          <p style={{ marginTop: 12 }}>Register for free, upload your documents in one or two sittings, and always see where your application stands.</p>
        </div>
        <div><ButtonLink to="/login" variant="secondary">Become a caregiver</ButtonLink></div>
      </div>
    </section>
  );
}