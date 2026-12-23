import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ButtonAnchor } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { ThemeToggle } from './ThemeToggle.tsx';

const links = [
  { to: '/#how', label: 'How it works' },
  { to: '/trust', label: 'Verification' },
  { to: '/#caregivers', label: 'For caregivers' },
  { to: '/login', label: 'Log in' },
];

function Logo() {
  return (
    <Link to="/" className="logo" aria-label="CareConnect home">
      <Icon name="heart" size={26} fill="currentColor" />
      CareConnect
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container">
        <div className="site-header__bar">
          <Logo />
          <nav className="site-nav" aria-label="Main">
            {links.map((l) => (l.to.includes('#') ? <a key={l.to} href={l.to}>{l.label}</a> : <NavLink key={l.to} to={l.to}>{l.label}</NavLink>))}
          </nav>
          <div className="site-header__tools">
            <ButtonAnchor href="#waitlist" size="sm">Join the waitlist</ButtonAnchor>
            <ThemeToggle />
            <button type="button" className="icon-btn menu-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
            {links.map((l) => (l.to.includes('#') ? <a key={l.to} href={l.to} onClick={() => setOpen(false)}>{l.label}</a> : <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>))}
            <div style={{ paddingTop: 16 }}><ButtonAnchor href="#waitlist" block onClick={() => setOpen(false)}>Join the waitlist</ButtonAnchor></div>
          </nav>
        )}
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <Logo />
        <nav className="site-footer__links" aria-label="Legal">
          <Link to="/legal/terms">Terms</Link>
          <Link to="/legal/privacy">Privacy</Link>
          <Link to="/legal/health-data-consent">Health-data consent</Link>
          <Link to="/trust">How verification works</Link>
        </nav>
      </div>
    </footer>
  );
}

export function PublicLayout() {
  return (
    <div className="app">
      <Header />
      <main><Outlet /></main>
      <Footer />
    </div>
  );
}