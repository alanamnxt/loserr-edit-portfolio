import { Reveal, RevealLines } from './Reveal';
import { siteConfig } from '../data/siteConfig';

// Lets the contact form preselect the service the visitor clicked.
const prefill = (title) => window.dispatchEvent(new CustomEvent('prefill-service', { detail: title }));

export default function Services() {
  return (
    <section id="services" className="section section--light services" aria-labelledby="services-title">
      <div className="container">
        <header className="section__head">
          <Reveal as="p" className="eyebrow">
            04 — Services
          </Reveal>
          <RevealLines as="h2" id="services-title" className="display" lines={['MY', 'SERVICES']} />
        </header>

        <ul className="svc">
          {siteConfig.services.map((s, i) => (
            <Reveal as="li" key={s.title} className="svc__row" delay={(i % 3) * 80}>
              <span className="svc__n">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="svc__title">{s.title}</h3>
              <p className="svc__text">{s.text}</p>
              <a className="svc__link" href="#contact" onClick={() => prefill(s.title)}>
                Enquire <span aria-hidden="true">→</span>
                <span className="sr-only"> about {s.title}</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
