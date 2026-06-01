import { useReveal } from '../hooks/useReveal';
import { content } from '../data/content';
import './Contato.css';

export function Contato() {
  const ref = useReveal();
  const { contato } = content;

  return (
    <section id="contato" className="contato section-spacing" ref={ref as React.RefObject<HTMLElement>}>
      <div className="contato__glow" aria-hidden="true" />
      <div className="container contato__inner">
        <div className="section-heading reveal" style={{ marginBottom: '1rem' }}>
          <span className="section-label">{contato.number} — Contato</span>
        </div>
        <h2 className="contato__title reveal reveal-delay-1">
          {contato.title}{' '}
          <span className="grad-text">{contato.titleHighlight}</span>
          {contato.titlePost}
        </h2>
        <p className="contato__subtitle reveal reveal-delay-2">{contato.subtitle}</p>

        <div className="contato__actions reveal reveal-delay-3">
          {contato.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className={`btn ${link.variant === 'primary' ? 'btn-primary' : 'btn-ghost'}`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
