import { useEffect, useState } from 'react';
import { content } from '../data/content';
import './Nav.css';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`nav${scrolled ? ' nav--scrolled' : ''}`} role="navigation" aria-label="Navegação principal">
      <div className="nav__inner container">
        <a href="#" className="nav__logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          Willian <span className="nav__logo-accent">Pimenta</span>
        </a>
        <ul className="nav__links" role="list">
          {content.nav.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav__link" onClick={(e) => handleClick(e, link.href)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contato"
          className="btn btn-primary nav__cta"
          onClick={(e) => handleClick(e, '#contato')}
        >
          Contato
        </a>
      </div>
    </nav>
  );
}
