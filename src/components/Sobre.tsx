import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { content } from '../data/content';
import './Sobre.css';

export function Sobre() {
  const ref = useReveal();
  const { sobre } = content;
  const [imgError, setImgError] = useState(false);

  return (
    <section id="sobre" className="sobre section-spacing" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-label">{sobre.number} — {sobre.title}</span>
          <h2>Quem está por <span className="grad-text">trás do código</span></h2>
        </div>

        <div className="sobre__grid">
          <div className="sobre__photo-col reveal">
            <div className="sobre__photo-frame">
              {imgError ? (
                <div className="sobre__photo-placeholder" aria-label={sobre.imageAlt}>
                  <span>WP</span>
                </div>
              ) : (
                <img
                  src={sobre.image}
                  alt={sobre.imageAlt}
                  className="sobre__photo"
                  onError={() => setImgError(true)}
                />
              )}
              <div className="sobre__photo-caption">{sobre.imageCaption}</div>
            </div>
          </div>

          <div className="sobre__text-col">
            {sobre.paragraphs.map((para, i) => (
              <p
                key={i}
                className={`sobre__para reveal reveal-delay-${i + 1}`}
                dangerouslySetInnerHTML={{ __html: para
                  .replace(/full-stack/gi, '<strong>full-stack</strong>')
                  .replace(/\b2017\b/g, '<strong>2017</strong>')
                  .replace(/\b2018\b/g, '<strong>2018</strong>')
                  .replace(/\b2025\b/g, '<strong>2025</strong>')
                  .replace(/\b2020\b/g, '<strong>2020</strong>')
                  .replace(/fundamentos construídos no trabalho braçal/g, '<strong>fundamentos construídos no trabalho braçal</strong>')
                  .replace(/freelancer/gi, '<strong>freelancer</strong>')
                  .replace(/EUA e na Suíça/g, '<strong>EUA e na Suíça</strong>')
                }}
              />
            ))}

            <div className="sobre__pills reveal reveal-delay-3">
              {sobre.pills.map((pill) => (
                <span key={pill} className="sobre__pill">{pill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
