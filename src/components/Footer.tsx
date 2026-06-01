import { content } from '../data/content';
import './Footer.css';

export function Footer() {
  const { footer } = content;

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        <p className="footer__copy">{footer.copy}</p>
        <nav className="footer__links" aria-label="Links do rodapé">
          {footer.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className="footer__link"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
