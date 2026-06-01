import { useReveal } from '../hooks/useReveal';
import { content } from '../data/content';
import './Hero.css';

export function Hero() {
  const ref = useReveal();
  const { hero } = content;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" aria-label="Apresentação" ref={ref as React.RefObject<HTMLElement>}>
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__pill reveal">
          <span className="hero__pill-dot" aria-hidden="true" />
          {hero.pill}
        </div>

        <h1 className="hero__title reveal reveal-delay-1">
          {hero.titlePre}{' '}
          <span className="grad-text">{hero.titleHighlight}</span>
          {' '}{hero.titlePost}
        </h1>

        <p className="hero__subtitle reveal reveal-delay-2">
          Desenvolvedor <strong>Full-Stack pleno</strong> em Fortaleza-CE. Programo desde
          2017 — aprendi os fundamentos <strong>antes da era da IA</strong> e hoje evoluo
          junto com ela.
        </p>

        <div className="hero__actions reveal reveal-delay-3">
          <a
            href={hero.ctaPrimary.href}
            className="btn btn-primary"
            onClick={(e) => handleClick(e, hero.ctaPrimary.href)}
          >
            {hero.ctaPrimary.label}
          </a>
          <a
            href={hero.ctaSecondary.href}
            className="btn btn-ghost"
            onClick={(e) => handleClick(e, hero.ctaSecondary.href)}
          >
            {hero.ctaSecondary.label}
          </a>
        </div>

        <div className="hero__timeline reveal reveal-delay-4" role="list" aria-label="Marcos da carreira">
          {hero.timeline.map((item, i) => (
            <div key={i} className="hero__timeline-item" role="listitem">
              <span className="hero__timeline-year grad-text">{item.year}</span>
              <span className="hero__timeline-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
