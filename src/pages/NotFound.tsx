import { ButtonLink } from '../components/ui/Button';

export default function NotFound() {
  return (
    <section className="container coming">
      <h1>We could not find that page</h1>
      <p>Check the address, or go back to the home page.</p>
      <ButtonLink to="/">Back to the home page</ButtonLink>
    </section>
  );
}