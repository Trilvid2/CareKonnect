import { site } from '../../config/site';

/** Testimonials appear only when they are real and consented to. Shown as marked placeholders in development only. */
export function Testimonials({ items = [] as { quote: string; name: string; city: string }[] }) {
  if (!items.length && !import.meta.env.DEV) return null;
  const list = items.length ? items : [null, null];
  return (
    <section className="container section stack gap-5">
      <div><div className="eyebrow">What families say</div><h2 className="h2">Real stories, with permission</h2></div>
      <div className="grid cols-2">
        {list.map((t, i) => (
          <figure key={i} className="card testimonial" style={{ margin: 0 }}>
            <div className="avatar-slot" role="img" aria-label="Image placeholder: avatar" />
            {t ? <><blockquote style={{ margin: 0 }}><p>{t.quote}</p></blockquote><figcaption style={{ fontSize: 14 }}>{t.name}, {t.city}</figcaption></>
              : <p>[PLACEHOLDER: add only a real, consented testimonial. This block is hidden in production until real ones exist.]</p>}
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  const cities = site.liveCities.length ? site.liveCities.join(', ') : '[Cities to be confirmed]';
  const items: [string, string][] = [
    ['Who are the caregivers?', 'Nurses and care aides whose ID and licence our team has checked.'],
    ['When do I pay?', 'After the caregiver accepts your request. You see the full price first.'],
    ['What if a caregiver cancels?', '[Cancellation policy to be confirmed]'],
    ['Which cities are open?', cities],
  ];
  return (
    <section className="container section stack gap-5">
      <h2 className="h2">Common questions</h2>
      <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
  );
}