import { useEffect, useMemo, useRef, useState } from 'react';
import useAssetExists from '../hooks/useAssetExists';
import { asset } from '../utils/asset';
import { siteConfig } from '../data/siteConfig';

const FOCUSABLE = 'button, [href], video[controls], [tabindex]:not([tabindex="-1"])';

export default function VideoModal({ item, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const closeRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [portrait, setPortrait] = useState(false);

  // Projects the visitor can step through (the showreel has no neighbours).
  const playlist = useMemo(() => {
    const labels = Object.fromEntries(siteConfig.categories.map((c) => [c.key, c.label]));
    return siteConfig.projects.map((p) => ({ ...p, category: labels[p.category] || '' }));
  }, []);
  const index = playlist.findIndex((p) => p.id === item.id);
  const canStep = index !== -1 && playlist.length > 1 && typeof onNavigate === 'function';

  const step = (dir) => onNavigate(playlist[(index + dir + playlist.length) % playlist.length]);
  const stepRef = useRef(step);
  stepRef.current = step;
  const canStepRef = useRef(canStep);
  canStepRef.current = canStep;

  const videoUrl = asset(item.video);
  const posterPath = item.poster || item.thumbnail;
  const posterUrl = posterPath ? asset(posterPath) : null;
  const hasVideo = useAssetExists(videoUrl, 'video');
  const hasPoster = useAssetExists(posterUrl, 'image');

  useEffect(() => {
    setReady(false);
    setPortrait(false);
  }, [item.video]);

  // Lock page scroll, focus the dialog, trap Tab, close on Escape, restore focus on exit.
  useEffect(() => {
    const previous = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (canStepRef.current && !e.target?.matches?.('input, textarea, select')) {
        if (e.key === 'ArrowRight' && e.target?.tagName !== 'VIDEO') stepRef.current(1);
        if (e.key === 'ArrowLeft' && e.target?.tagName !== 'VIDEO') stepRef.current(-1);
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const nodes = [...dialogRef.current.querySelectorAll(FOCUSABLE)].filter(
        (n) => !n.disabled && n.offsetParent !== null
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, [onClose]);

  const goFullscreen = () => {
    const frame = frameRef.current;
    const video = videoRef.current;
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else if (frame?.requestFullscreen) {
      frame.requestFullscreen().catch(() => {});
    } else if (video?.webkitEnterFullscreen) {
      video.webkitEnterFullscreen(); // iOS Safari
    }
  };

  return (
    <div
      className="modal"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — video player`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal__panel">
        <div className="modal__bar">
          <div className="modal__info">
            <p className="modal__cat">
              {item.category}
              {index !== -1 && (
                <span>
                  {' '}
                  · {String(index + 1).padStart(2, '0')} / {String(playlist.length).padStart(2, '0')}
                </span>
              )}
            </p>
            <h3 className="modal__title">{item.title}</h3>
          </div>
          <div className="modal__actions">
            {canStep && (
              <>
                <button type="button" className="modal__btn" onClick={() => step(-1)} aria-label="Previous project">
                  <span aria-hidden="true">←</span> Prev
                </button>
                <button type="button" className="modal__btn" onClick={() => step(1)} aria-label="Next project">
                  Next <span aria-hidden="true">→</span>
                </button>
              </>
            )}
            <button type="button" className="modal__btn" onClick={goFullscreen}>
              Fullscreen
            </button>
            <button type="button" className="modal__btn" onClick={onClose} ref={closeRef}>
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
        </div>

        <div className={`modal__frame${portrait ? ' modal__frame--portrait' : ''}`} ref={frameRef}>
          {hasVideo === null && <p className="modal__msg">Loading…</p>}
          {hasVideo === true && (
            <>
              <video
                key={item.video}
                ref={videoRef}
                className={ready ? 'is-ready' : ''}
                src={videoUrl}
                poster={hasPoster ? posterUrl : undefined}
                controls
                autoPlay
                playsInline
                preload="metadata"
                onLoadedMetadata={(e) => setPortrait(e.currentTarget.videoHeight > e.currentTarget.videoWidth)}
                onCanPlay={() => setReady(true)}
              />
              {!ready && <span className="modal__spin" aria-hidden="true" />}
            </>
          )}
          {hasVideo === false && (
            <div className="modal__msg">
              <strong>Video placeholder</strong>
              <span>
                Add your file at <code>public/{item.video}</code> and it will play here.
              </span>
            </div>
          )}
        </div>
        {canStep && <p className="modal__hint">Use ← → to switch projects · Esc to close</p>}
      </div>
    </div>
  );
}
