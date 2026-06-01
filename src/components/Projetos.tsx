import { useReveal } from '../hooks/useReveal';
import { content } from '../data/content';
import './Projetos.css';

export function Projetos() {
  const ref = useReveal();
  const { projetos } = content;

  return (
    <section id="projetos" className="projetos section-spacing" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-label">{projetos.number} — {projetos.title}</span>
          <h2>O que já <span className="grad-text">construí</span></h2>
        </div>

        <div className="projetos__list" role="list">
          {projetos.items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`projetos__item reveal reveal-delay-${(i % 4) + 1}`}
              role="listitem"
              aria-label={`Ver projeto: ${item.title}`}
            >
              <span className="projetos__index grad-text">{item.index}</span>
              <div className="projetos__info">
                <div className="projetos__title-row">
                  <h3 className="projetos__title">{item.title}</h3>
                  {item.tag && (
                    <span className="projetos__tag">{item.tag}</span>
                  )}
                </div>
                <p className="projetos__desc">{item.description}</p>
                <div className="projetos__tech">
                  {item.tech.map((t) => (
                    <span key={t} className="projetos__tech-chip">{t}</span>
                  ))}
                </div>
              </div>
              <span className="projetos__arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>

        <div className="projetos__footer reveal">
          <a
            href={projetos.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Ver tudo no GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
