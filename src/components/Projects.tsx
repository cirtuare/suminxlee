import { useState, useCallback, useMemo } from 'react';
import type { TagName, Project } from '../types';
import { PROJECTS, ALL_TAGS } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectDetail from './ProjectDetail';

interface Props {
  selected: Project | null;
  onOpen: (p: Project) => void;
  onClose: () => void;
}

export default function Projects({ selected, onOpen, onClose }: Props) {
  const [activeTags, setActiveTags] = useState<Set<TagName>>(new Set());

  const toggleTag = useCallback((t: TagName) => {
    setActiveTags(prev => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t); else next.add(t);
      return next;
    });
  }, []);

  const PINNED_ORDER = ['CADD', 'Color 3D', 'Acon', 'MATHENA'];

  const filtered = useMemo(() => {
    const list = activeTags.size === 0 ? PROJECTS : PROJECTS.filter(p => p.tags.some(t => activeTags.has(t)));
    return [...list].sort((a, b) => {
      const ai = PINNED_ORDER.indexOf(a.title);
      const bi = PINNED_ORDER.indexOf(b.title);
      if (ai >= 0 && bi >= 0) return ai - bi;
      if (ai >= 0) return -1;
      if (bi >= 0) return 1;
      return 0;
    });
  }, [activeTags]);

  if (selected) return <ProjectDetail project={selected} onBack={onClose} />;

  return (
    <div className="page-enter page-pad">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font)', fontWeight: 500, fontSize: 'clamp(1.1rem,2vw,1.6rem)', letterSpacing: '-0.04em', color: 'rgba(40,8,14,0.72)', lineHeight: 1, margin: 0, marginBottom: '1.1rem' }}>Projects</h1>
        <div className="filter-row" style={{ display: 'flex', gap: '0.38rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button className={`tag-pill${activeTags.size === 0 ? ' active' : ''}`} onClick={() => setActiveTags(new Set())}>All</button>
          {ALL_TAGS.map(t => (
            <button key={t} className={`tag-pill${activeTags.has(t) ? ' active' : ''}`} onClick={() => toggleTag(t)}>{t}</button>
          ))}
        </div>
      </div>
      {[
        { category: 'academic', title: 'Academic Projects' },
        { category: 'side', title: 'Side Projects' },
      ].map(({ category, title }) => {
        const projects = filtered.filter(p => p.category === category);
        if (!projects.length) return null;
        return (
          <section key={category} aria-labelledby={`projects-${category}`} style={{ marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <h2 id={`projects-${category}`} style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--muted)', margin: 0 }}>{title}</h2>
              {category === 'side' && <span style={{ fontSize: '0.75rem', color: 'var(--dim)' }}>iOS & Mobile Apps</span>}
            </div>
            <div className="projects-grid">
              {projects.map(p => <ProjectCard key={p.title} project={p} onOpen={onOpen} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
