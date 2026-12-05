import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PUBS } from '../data/publications';
import { useFade } from '../hooks/useFade';
import { useIsMobile } from '../hooks/useIsMobile';
import type { Publication } from '../types';

function PubRow({ p, isLast }: { p: Publication; isLast: boolean }) {
  const [hovered, setHovered] = useState(false);
  const clickable = !!p.href && !p.projectHref;
  const mobile = useIsMobile();

  const inner = (
    <div
      className={`pub-row pub-grid${p.projectHref ? ' has-project' : ''}`}
      onMouseEnter={() => clickable && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) 52px',
        gap: mobile ? '1rem' : '1.75rem',
        padding: '1.85rem 0.75rem',
        alignItems: 'start',
        marginLeft: '-0.75rem',
        marginRight: '-0.75rem',
        cursor: clickable ? 'pointer' : 'default',
      }}
    >
      <div>
        <div style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)', lineHeight: 1.45, marginBottom: '0.38rem' }}>{p.title}</div>
        <div style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.72rem', color: 'var(--muted)', lineHeight: 1.5, marginBottom: '0.45rem' }}>{p.authors}</div>
        <span style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '0.68rem', color: 'var(--pink)' }}>{p.venue}</span>
        {p.acknowledgment && (
          <div style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.65rem', color: 'var(--dim)', lineHeight: 1.5, marginTop: '0.3rem' }}>* {p.acknowledgment}</div>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem', paddingTop: '0.05rem' }}>
        <span className="pub-year" style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.66rem', color: 'var(--dim)' }}>{p.year}</span>
        {p.projectHref && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem', fontSize: '0.7rem', fontWeight: 500 }}>
            {p.href && <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Paper: ${p.title}`} style={{ color: 'var(--pink)', textUnderlineOffset: '0.15em' }}>Paper</a>}
            <Link to={p.projectHref} aria-label={`Project: ${p.title}`} onClick={() => window.scrollTo({ top: 0 })} style={{ color: 'var(--pink)', textUnderlineOffset: '0.15em' }}>Project</Link>
          </div>
        )}
        {clickable && (
          <div style={{
            width: 22, height: 22,
            borderRadius: '50%',
            border: `1.5px solid ${hovered ? 'rgba(240,80,110,0.6)' : 'rgba(240,80,110,0.25)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: hovered ? 'scale(1.25)' : 'scale(1)',
            transition: 'transform 0.22s cubic-bezier(0.34,1.56,0.64,1), border-color 0.22s ease',
            color: hovered ? 'var(--pink)' : 'rgba(240,80,110,0.45)',
            flexShrink: 0,
          }}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 8L8 2M8 2H3.5M8 2V6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div>
      {clickable ? (
        <a href={p.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'block' }}>
          {inner}
        </a>
      ) : inner}
      {!isLast && <hr className="rule" />}
    </div>
  );
}

export default function Publications() {
  const f = useFade();
  return (
    <div className="page-enter">
      <div ref={f} className="fi">
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font)', fontWeight: 500, fontSize: 'clamp(1.1rem,2vw,1.6rem)', letterSpacing: '-0.04em', color: 'rgba(40,8,14,0.72)', lineHeight: 1, margin: 0 }}>Publications</h2>
        </div>
        {['Conference', 'Poster/Preprints'].map((group, index) => {
          const pubs = PUBS.filter(p => (p.type === 'Conference') === (index === 0));
          return (
            <section key={group} aria-labelledby={`pub-group-${index}`} style={{ marginBottom: '2rem' }}>
              <h2 id={`pub-group-${index}`} style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--dim)', margin: 0 }}>{group}</h2>
              {pubs.map((p, i) => (
                <PubRow key={p.id} p={p} isLast={i === pubs.length - 1} />
              ))}
            </section>
          );
        })}
        <p style={{ fontFamily: 'var(--font)', fontSize: '0.62rem', color: 'var(--dim)', lineHeight: 1.6 }}>* Equal contribution; † Corresponding author.</p>
      </div>
    </div>
  );
}
