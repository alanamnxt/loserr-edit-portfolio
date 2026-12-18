import { siteConfig } from '../data/siteConfig';

// Slow ticker of your skills between the hero and the work. Decorative: the same list
// is read properly in the Skills section, so it is hidden from screen readers.
export default function Marquee() {
  const items = siteConfig.skills;
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((n) => (
          <ul className="marquee__set" key={n}>
            {items.map((t) => (
              <li key={t}>
                {t}
                <i />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
