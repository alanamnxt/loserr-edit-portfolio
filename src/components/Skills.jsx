import { Reveal, RevealLines } from './Reveal';
import { siteConfig } from '../data/siteConfig';

export default function Skills() {
  return (
    <section id="skills" className="section expertise" aria-labelledby="skills-title">
      <div className="container">
        <header className="section__head">
          <Reveal as="p" className="eyebrow">
            03 — Skills
          </Reveal>
          <RevealLines as="h2" id="skills-title" className="display" lines={['MY', 'SKILLS']} />
        </header>

        <ul className="skills">
          {siteConfig.skills.map((skill, i) => (
            <Reveal as="li" key={skill} className="skill" delay={(i % 2) * 100}>
              <span className="skill__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="skill__name">{skill}</span>
              <span className="skill__arrow" aria-hidden="true">
                ↗
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
