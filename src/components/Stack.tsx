import { useReveal } from '../hooks/useReveal';
import { content } from '../data/content';
import './Stack.css';

export function Stack() {
  const ref = useReveal();
  const { stack } = content;

  return (
    <section id="stack" className="stack section-spacing" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-label">{stack.number} — {stack.title}</span>
          <h2>Com o que eu <span className="grad-text">trabalho</span></h2>
        </div>

        <div className="stack__grid">
          {stack.cards.map((card, i) => (
            <div key={i} className={`card stack__card reveal reveal-delay-${i + 1}`}>
              <div className="stack__card-header">
                <span className="stack__icon" aria-hidden="true">{card.icon}</span>
                <h3 className="stack__card-title">{card.title}</h3>
              </div>
              <div className="stack__chips">
                {card.main.map((chip) => (
                  <span key={chip} className="stack__chip stack__chip--main">{chip}</span>
                ))}
                {card.secondary.map((chip) => (
                  <span key={chip} className="stack__chip stack__chip--secondary">{chip}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
