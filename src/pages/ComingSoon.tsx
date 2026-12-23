import { ButtonLink } from '../components/ui/Button';

/** Placeholder for screens that are designed but not built yet. `screen` is the design id (for example P2). */
export default function ComingSoon({ screen, title }: { screen: string; title: string }) {
  return (
    <section className="container coming">
      <span className="pill">{screen} · in the build queue</span>
      <h1>{title}</h1>
      <p>This screen is designed and is next in the build.</p>
      <ButtonLink to="/" variant="secondary">Back to the home page</ButtonLink>
    </section>
  );
}