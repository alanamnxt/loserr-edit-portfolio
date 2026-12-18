import { Reveal, RevealLines } from './Reveal';
import { siteConfig } from '../data/siteConfig';

export default function Process() {
  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="container">
        <header className="section__head">
          <Reveal as="p" className="eyebrow">
            05 — Process
          </Reveal>
          <RevealLines
            as="h2"
            id="process-title"
            className="display"
            lines={['MY CREATIVE', 'PROCESS']}
          />
        </header>

        <ol className="steps">
          {siteConfig.process.map((step, i) => (
            <Reveal as="li" key={step.n} className="step" delay={i * 130}>
              <span className="step__n">{step.n}</span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__text">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
