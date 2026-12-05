import type { Project } from '../types';
import { PROJECTS } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectDetail from './ProjectDetail';

interface Props {
  selected: Project | null;
  onOpen: (p: Project) => void;
  onClose: () => void;
}

export default function Projects({ selected, onOpen, onClose }: Props) {
  const PINNED_ORDER = ['CADD', 'Color 3D', 'Acon', 'MATHENA'];

  const sorted = [...PROJECTS].sort((a, b) => {
    const ai = PINNED_ORDER.indexOf(a.title);
    const bi = PINNED_ORDER.indexOf(b.title);
    if (ai >= 0 && bi >= 0) return ai - bi;
    if (ai >= 0) return -1;
    if (bi >= 0) return 1;
    return 0;
  });

  if (selected) return <ProjectDetail project={selected} onBack={onClose} />;

  return (
    <div className="page-enter page-pad">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font)', fontWeight: 500, fontSize: 'clamp(1.1rem,2vw,1.6rem)', letterSpacing: '-0.04em', color: 'rgba(40,8,14,0.72)', lineHeight: 1, margin: 0 }}>Projects</h1>
      </div>
      {[
        { category: 'academic', title: 'Academic Projects' },
        { category: 'side', title: 'Apps' },
      ].map(({ category, title }) => {
        const projects = sorted.filter(p => p.category === category && p.listed !== false);
        if (!projects.length) return null;
        return (
          <section key={category} aria-labelledby={`projects-${category}`} style={{ marginBottom: '3rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <h2 id={`projects-${category}`} style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '1.3rem', letterSpacing: '-0.02em', lineHeight: 1.3, color: 'var(--text)', margin: 0 }}>{title}</h2>
              {category === 'side' && <p style={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.65, color: 'var(--muted)', marginTop: '0.5rem' }}>I’ve worked as an iOS developer, contributing to four released products reaching over 10,000 users.</p>}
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
