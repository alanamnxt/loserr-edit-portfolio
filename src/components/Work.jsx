import { useMemo, useState } from 'react';
import { RevealLines, Reveal } from './Reveal';
import ProjectCard from './ProjectCard';
import { siteConfig } from '../data/siteConfig';

export default function Work({ onOpen }) {
  const { categories, projects } = siteConfig;
  const [filter, setFilter] = useState('all');

  const labels = useMemo(() => Object.fromEntries(categories.map((c) => [c.key, c.label])), [categories]);
  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <header className="section__head section__head--split">
          <div className="section__title">
            <Reveal as="p" className="eyebrow">
              01 — Selected Work
            </Reveal>
            <RevealLines as="h2" id="work-title" className="display" lines={['SELECTED', 'WORK']} />
          </div>
          <Reveal as="p" className="section__lede" delay={200}>
            Automotive films, commercials, promotional videos and social reels. Hover or tap a project to preview it,
            click to watch it fullscreen.
            <span className="section__count" aria-live="polite">
              {String(visible.length).padStart(2, '0')} {visible.length === 1 ? 'project' : 'projects'}
            </span>
          </Reveal>
        </header>

        <Reveal className="filters" role="group" aria-label="Filter projects by category" delay={150}>
          <button type="button" className="filter" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
            All
          </button>
          {categories.map((c) => (
            <button
              type="button"
              key={c.key}
              className="filter"
              aria-pressed={filter === c.key}
              onClick={() => setFilter(c.key)}
            >
              {c.label}
            </button>
          ))}
        </Reveal>

        {visible.length === 0 ? (
          <p className="work__empty">Projects for this category are coming soon.</p>
        ) : (
          <div className="work__grid" key={filter}>
            {visible.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                total={visible.length}
                featured={i === 0}
                categoryLabel={labels[p.category] || ''}
                onOpen={onOpen}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
