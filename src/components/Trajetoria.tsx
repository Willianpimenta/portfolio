import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { content } from '../data/content';
import './Trajetoria.css';

export function Trajetoria() {
  const ref = useReveal();
  const { trajetoria } = content;
  const [imgError, setImgError] = useState(false);

  return (
    <section id="trajetoria" className="trajetoria section-spacing" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-label">{trajetoria.number} — {trajetoria.title}</span>
          <h2>De onde vim, pra <span className="grad-text">onde vou</span></h2>
        </div>

        <div className="trajetoria__timeline">
          {trajetoria.items.map((item, i) => (
            <article
              key={i}
              className={`trajetoria__item reveal reveal-delay-${(i % 4) + 1}`}
            >
              <div className="trajetoria__marker" aria-hidden="true" />
              <div className="trajetoria__content">
                <div className="trajetoria__meta">
                  <span className="trajetoria__period grad-text">{item.period}</span>
                  <span className="trajetoria__dot" aria-hidden="true">·</span>
                  <span className="trajetoria__company">{item.company}</span>
                </div>
                <h3 className="trajetoria__role">{item.role}</h3>
                <p className="trajetoria__desc">{item.description}</p>

                {item.image && (
                  <div className="trajetoria__event-photo reveal reveal-delay-2">
                    {imgError ? (
                      <div className="trajetoria__photo-placeholder">
                        <span>Evento Internacional</span>
                      </div>
                    ) : (
                      <figure>
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          className="trajetoria__photo"
                          loading="lazy"
                          onError={() => setImgError(true)}
                        />
                        <figcaption className="trajetoria__photo-caption">
                          {item.imageCaption}
                        </figcaption>
                      </figure>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
