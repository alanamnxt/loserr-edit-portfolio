# LOSERR EDIT — Portfolio Website (V2)

React + Vite + custom CSS. No UI or animation libraries.

**Start here: [CONTENT-GUIDE.md](CONTENT-GUIDE.md)** explains exactly where to add your logo, photo, showreel,
reels, thumbnails and contact details.

## Run

```bash
npm install
npm run dev        # development, http://localhost:5173
npm run build      # production build into dist/
npm run preview    # preview the production build
```

## Structure

```
public/                     your media (logo.png, profile.jpg, videos/, thumbnails/)
src/
  data/siteConfig.js        ★ ALL your details, text and projects live here
  utils/links.js            builds WhatsApp / email / phone links from siteConfig
  components/               Intro, Header, Hero, Work, ProjectCard, VideoModal,
                            About, Skills, Services, Process, Contact, ContactForm, Footer
  hooks/                    scroll reveal, "does this file exist", SEO
  styles/                   base, header-hero, work, sections, modal
```

## Notes
- Missing media shows a tidy placeholder instead of a broken image or video.
- Animations respect the visitor's "reduce motion" setting.
- Fonts (Inter Tight, Instrument Serif) load from Google Fonts with system-font fallbacks.
- Superseded V1 data files are not part of this project; V1 can be restored from the backup ZIPs.
