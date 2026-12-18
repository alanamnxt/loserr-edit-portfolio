import { Reveal, RevealLines } from './Reveal';
import Availability from './Availability';
import useAssetExists from '../hooks/useAssetExists';
import { asset } from '../utils/asset';
import { siteConfig } from '../data/siteConfig';

export default function About() {
  const { about, media, shortBio, personalName, professionalTitle, location } = siteConfig;
  const photoUrl = asset(media.profile);
  const hasPhoto = useAssetExists(photoUrl, 'image');

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <figure className="about__photo">
          <Reveal className="portrait-wrap">
            <div className="portrait">
              {hasPhoto ? (
                <img src={photoUrl} alt={`Portrait of ${personalName}`} loading="lazy" decoding="async" />
              ) : (
                <div className="ph" aria-hidden="true">
                  <svg className="ph__lines" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <line x1="0" y1="0" x2="100" y2="100" />
                    <line x1="100" y1="0" x2="0" y2="100" />
                  </svg>
                  <span className="ph__text">
                    Profile photo placeholder
                    <small>Add public/{media.profile}</small>
                  </span>
                </div>
              )}
              <span className="portrait__mark portrait__mark--tl" aria-hidden="true" />
              <span className="portrait__mark portrait__mark--br" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal as="figcaption" className="portrait__cap" delay={150}>
            <span>{personalName}</span>
            <span>{professionalTitle}</span>
          </Reveal>
        </figure>

        <div className="about__body">
          <Reveal as="p" className="eyebrow">
            02 — About
          </Reveal>
          <RevealLines as="h2" id="about-title" className="display" lines={about.heading} />

          <Reveal as="p" className="about__lead" delay={150}>
            {shortBio}
          </Reveal>

          <Reveal as="p" className="about__sign serif" delay={220}>
            {personalName.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())}
          </Reveal>

          <Reveal as="dl" className="facts" delay={250}>
            <div>
              <dt>Name</dt>
              <dd>{personalName}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{professionalTitle}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{location}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <Availability />
              </dd>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
