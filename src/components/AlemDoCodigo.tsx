import { useReveal } from '../hooks/useReveal';
import { content } from '../data/content';
import './AlemDoCodigo.css';

export function AlemDoCodigo() {
  const ref = useReveal();
  const { alemDoCodigo } = content;

  return (
    <section id="alem" className="alem section-spacing" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-label">{alemDoCodigo.number} — {alemDoCodigo.title}</span>
          <h2>Mais do que <span className="grad-text">tecnologia</span></h2>
        </div>

        <div className="alem__grid">
          {alemDoCodigo.items.map((item, i) => (
            <div key={i} className={`card alem__card reveal reveal-delay-${i + 1}`}>
              <span className="alem__icon" aria-hidden="true">{item.icon}</span>
              <h3 className="alem__title">{item.title}</h3>
              <p className="alem__desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
