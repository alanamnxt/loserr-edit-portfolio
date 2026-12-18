import { useEffect, useRef } from 'react';
import { RevealLines, Reveal } from './Reveal';
import Availability from './Availability';
import useAssetExists from '../hooks/useAssetExists';
import { asset } from '../utils/asset';
import { siteConfig } from '../data/siteConfig';
import { INTRO_DELAY } from './Intro';

function Timecode() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const start = performance.now();
    const pad = (n) => String(n).padStart(2, '0');
    const id = setInterval(() => {
      const t = performance.now() - start;
      const f = Math.floor((t / 1000) * 25) % 25;
      const s = Math.floor(t / 1000) % 60;
      const m = Math.floor(t / 60000) % 60;
      if (ref.current) ref.current.textContent = `00:${pad(m)}:${pad(s)}:${pad(f)}`;
    }, 80);
    return () => clearInterval(id);
  }, []);
  return (
    <span ref={ref} aria-hidden="true">
      00:00:00:00
    </span>
  );
}

// Slow parallax on the hero background: one rAF-throttled scroll listener, off for reduced motion.
function useParallax(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      el.style.setProperty('--py', `${(y * 0.22).toFixed(1)}px`);
      el.style.setProperty('--fade', String(Math.max(0, 1 - y / (window.innerHeight * 0.9))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}

export default function Hero({ onPlayReel }) {
  const heroRef = useRef(null);
  useParallax(heroRef);
  const { hero, media, brandName, professionalTitle } = siteConfig;
  const videoUrl = asset(media.showreel);
  const hasVideo = useAssetExists(videoUrl, 'video');

  const playReel = () =>
    onPlayReel({ title: 'Showreel', category: brandName, video: media.showreel });

  return (
    <section id="top" className="hero" ref={heroRef} aria-labelledby="hero-title">
      {/* Cinematic background: the showreel if it exists, a quiet animated placeholder if not. */}
      <div className="hero__bg" aria-hidden="true">
        {hasVideo ? (
          <video
            className="hero__video"
            src={videoUrl}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
          />
        ) : (
          <div className="hero__ph">
            <span className="reel__rings" />
            <span className="hero__streak" />
          </div>
        )}
        <span className="hero__veil" />
        <span className="hero__grain" />
      </div>

      {/* Viewfinder overlay: frame marks and a recording indicator. Decorative only. */}
      <div className="hero__finder" aria-hidden="true">
        <span className="hero__mark hero__mark--tl" />
        <span className="hero__mark hero__mark--tr" />
        <span className="hero__mark hero__mark--bl" />
        <span className="hero__mark hero__mark--br" />
        <span className="hero__rec">
          <i /> REC <Timecode />
        </span>
        <span className="hero__spec">25 FPS · 16:9</span>
        {!hasVideo && (
          <span className="hero__note">Showreel placeholder · add public/{media.showreel}</span>
        )}
      </div>

      <div className="container hero__inner">
        <Reveal as="p" className="eyebrow hero__eyebrow" delay={INTRO_DELAY}>
          {brandName} — {professionalTitle}
        </Reveal>

        <RevealLines
          as="h1"
          id="hero-title"
          className="display hero__title"
          lines={hero.headline}
          delay={INTRO_DELAY}
        />

        <div className="hero__row">
          <Reveal as="p" className="hero__sub" delay={INTRO_DELAY + 350}>
            {hero.subtitle}
          </Reveal>
          <Reveal className="hero__cta" delay={INTRO_DELAY + 450}>
            <a className="btn btn--solid" href="#work">
              Explore Work <span className="btn__arrow" aria-hidden="true">↘</span>
            </a>
            <a className="btn btn--ghost" href="#contact">
              Contact
            </a>
          </Reveal>
        </div>

        <Reveal className="hero__foot" delay={INTRO_DELAY + 600}>
          <a className="scroll" href="#work" aria-label="Scroll down to selected projects">
            <span className="scroll__line" aria-hidden="true" />
            <span>Scroll</span>
          </a>

          <Availability className="hero__avail" />

          <button type="button" className="reelbtn" onClick={playReel} aria-label="Play the showreel">
            <span className="reelbtn__icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="reelbtn__text">
              Play showreel
              <small>
                <Timecode />
              </small>
            </span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
