import Brand from './Brand';
import { siteConfig } from '../data/siteConfig';
import { links } from '../utils/links';

export default function Footer() {
  const year = new Date().getFullYear();
  const { brandName, footerLine, personalName, location } = siteConfig;

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__mark" aria-hidden="true">
          {brandName}.
        </p>

        <div className="footer__row">
          <div>
            <p className="footer__brand">
              <Brand />
            </p>
            <p className="footer__line serif">{footerLine}</p>
          </div>

          <ul className="footer__social" aria-label="Social links">
            <li>
              <a href={links.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={links.youtube} target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </li>
            <li>
              <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={links.mailto()}>Email</a>
            </li>
          </ul>
        </div>

        <div className="footer__base">
          <p>
            © {year} {brandName} · {personalName} · {location}
          </p>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
