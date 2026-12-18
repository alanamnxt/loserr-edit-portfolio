import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';

// Short branded curtain on the first visit of a session. Skipped for visitors who
// prefer reduced motion and on repeat visits in the same tab.
export const PLAY_INTRO = (() => {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (sessionStorage.getItem('loserr-intro-seen')) return false;
    sessionStorage.setItem('loserr-intro-seen', '1');
  } catch {
    /* storage unavailable: just play it */
  }
  return true;
})();

// Delay (ms) the hero text waits so it reveals as the curtain lifts.
export const INTRO_DELAY = PLAY_INTRO ? 1500 : 0;

export default function Intro() {
  const [phase, setPhase] = useState(PLAY_INTRO ? 'show' : 'gone');

  useEffect(() => {
    if (phase === 'gone') return undefined;
    const t1 = setTimeout(() => setPhase('leave'), 1100);
    const t2 = setTimeout(() => setPhase('gone'), 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === 'gone') return null;
  return (
    <div className={`intro is-${phase}`} aria-hidden="true">
      <span className="intro__word">{siteConfig.brandName}</span>
      <span className="intro__bar" />
    </div>
  );
}
