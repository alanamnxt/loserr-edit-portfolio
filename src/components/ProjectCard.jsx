import { useEffect, useRef, useState } from 'react';
import useInView from '../hooks/useInView';
import useAssetExists from '../hooks/useAssetExists';
import { asset } from '../utils/asset';

// Heights for the animated "waveform" placeholder art.
const BARS = [30, 55, 40, 80, 62, 95, 48, 70, 35, 88, 58, 42, 76, 50, 90, 38, 66, 28, 84, 52, 72, 44, 60, 36];

const isTouch = () => window.matchMedia('(hover: none)').matches;

export default function ProjectCard({ project, index, total, categoryLabel, featured, onOpen }) {
  // Stable placeholder artwork per project (does not change when filtering).
  const artN = (parseInt(project.id.replace(/\D/g, ''), 10) || index) % 6;
  const [ref, inView] = useInView({ threshold: 0.12 });
  const mediaRef = useRef(null);
  const barRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const previewUrl = asset(project.preview || project.video);
  const hasThumbPath = Boolean(project.thumbnail);
  const frameUrl = asset(project.video);
  // No thumbnail image? Use a real frame from the video itself, if the file exists.
  const hasVideoFile = useAssetExists(hasThumbPath && imgLoaded ? null : frameUrl, 'video');
  const [frameReady, setFrameReady] = useState(false);
  // The file is only checked (and loaded) once the visitor shows interest.
  const hasPreview = useAssetExists(hovered ? previewUrl : null, 'video');

  // Touch screens have no hover: play the preview while the card is mostly on screen.
  useEffect(() => {
    const el = mediaRef.current;
    if (!el || !isTouch() || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        const on = entry.isIntersecting && entry.intersectionRatio >= 0.7;
        setHovered(on);
        if (!on) setPreviewPlaying(false);
      },
      { threshold: [0, 0.7, 1] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Cursor-following "Play" pill (desktop). Positions are CSS variables, so no re-render per move.
  const onMove = (e) => {
    const el = mediaRef.current;
    if (!el || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const stop = () => {
    setHovered(false);
    setPreviewPlaying(false);
  };

  const onTime = (e) => {
    const v = e.currentTarget;
    if (barRef.current && v.duration) barRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
  };

  const num = String(index + 1).padStart(2, '0');

  return (
    <article
      ref={ref}
      className={`card${featured ? ' card--featured' : ''}${inView ? ' is-in' : ''}`}
      style={{ '--d': `${(index % 3) * 110}ms` }}
      onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(true)}
      onPointerLeave={(e) => e.pointerType !== 'touch' && stop()}
      onPointerMove={onMove}
      onFocus={() => setHovered(true)}
      onBlur={() => !isTouch() && stop()}
    >
      <div className="card__media" ref={mediaRef}>
        {/* Placeholder sits behind the image, so nothing flashes if the thumbnail is missing. */}
        <div className="ph ph--art" aria-hidden="true">
          <span className={`art art--${artN}`}>
            {artN === 1 && BARS.map((h, i) => <i key={i} style={{ '--h': h, '--i': i }} />)}
          </span>
          <span className="ph__text">
            {hasThumbPath ? 'Thumbnail placeholder' : 'Video not found yet'}
            <small>Add public/{(hasThumbPath ? project.thumbnail : project.video).replace(/^\/+/, '')}</small>
          </span>
        </div>

        {hasThumbPath && (
          <img
            className={`card__img${imgLoaded ? ' is-loaded' : ''}`}
            src={asset(project.thumbnail)}
            alt={`${project.title} — thumbnail`}
            loading="lazy"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgLoaded(false)}
          />
        )}

        {!imgLoaded && hasVideoFile && (
          <video
            className={`card__frame${frameReady ? ' is-loaded' : ''}`}
            src={`${frameUrl}#t=0.8`}
            preload="metadata"
            muted
            playsInline
            tabIndex={-1}
            aria-label={`${project.title} — video frame`}
            onLoadedData={() => setFrameReady(true)}
          />
        )}

        {hovered && hasPreview && (
          <video
            className={`card__preview${previewPlaying ? ' is-on' : ''}`}
            src={previewUrl}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            onPlaying={() => setPreviewPlaying(true)}
            onTimeUpdate={onTime}
            aria-hidden="true"
          />
        )}

        <span className="card__corner card__corner--tl" aria-hidden="true" />
        <span className="card__corner card__corner--br" aria-hidden="true" />

        <span className="card__badge" aria-hidden="true">
          {num} / {String(total).padStart(2, '0')}
        </span>

        <span className={`card__live${previewPlaying ? ' is-on' : ''}`} aria-hidden="true">
          <i /> Preview
        </span>

        <span className="card__play" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.5v13l11-6.5z" />
          </svg>
          Play
        </span>

        <span className="card__bar" aria-hidden="true">
          <i ref={barRef} />
        </span>
      </div>

      <div className="card__body">
        <div className="card__top">
          <span className="card__cat">{categoryLabel}</span>
          <span className="card__go" aria-hidden="true">
            Watch <span>↗</span>
          </span>
        </div>
        <h3 className="card__title">{project.title}</h3>
        <p className="card__desc">{project.description}</p>
      </div>

      <button
        type="button"
        className="card__hit"
        aria-label={`Play ${project.title}`}
        onClick={() => onOpen({ ...project, category: categoryLabel })}
      />
    </article>
  );
}
