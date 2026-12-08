import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { MailIcon, GithubIcon, LinkedinIcon, DocumentIcon } from '../icons';
import { useIsMobile } from '../hooks/useIsMobile';
import Eyebrow from './Eyebrow';
import { withBase } from '../utils/withBase';

const SOCIAL = [
  { Icon: MailIcon,     href: 'mailto:cirtuare@snu.ac.kr',           label: 'Email' },
  { Icon: GithubIcon,   href: 'https://github.com/cirtuare',          label: 'GitHub' },
  { Icon: LinkedinIcon, href: 'https://www.linkedin.com/in/cirtuare', label: 'LinkedIn' },
  { Icon: DocumentIcon, href: withBase('/cv/Sumin-Lee-CV.pdf'),   label: 'CV (PDF)' },
];

const KIXLAB = <a href="https://www.kixlab.org/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textUnderlineOffset: '0.15em' }}>KIXLAB</a>;
const JUHO_KIM = <a href="https://juhokim.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textUnderlineOffset: '0.15em' }}>Juho Kim</a>;

const NEWS = [
  { date: 'Jul 2026', text: <>Joined {KIXLAB} @ KAIST, advised by Prof. {JUHO_KIM}.</> },
  { date: 'May 2026', text: 'Selected for SNU’s Undergraduate Research Grant (Independent Research).' },
  { date: 'Apr 2026', text: 'Selected for AI·SW Maestro (Ministry of Science and ICT).' },
  { date: 'Feb 2026', text: <>Joined <a href="https://capp.snu.ac.kr/imsi/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textUnderlineOffset: '0.15em' }}>IMSI Lab</a> @ SNU, advised by Profs. <a href="https://scholar.google.com/citations?user=vyNLRqgAAAAJ&hl=ko" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textUnderlineOffset: '0.15em' }}>Hyukjae Lee</a> and Nam-Joon Kim.</> },
  { date: 'Jan 2026', text: 'Presented a poster at HCI Korea 2026.' },
];

const MASK = 'radial-gradient(ellipse 95% 95% at 50% 42%, black 72%, transparent 100%)';

function ResearchTags() {
  return (
    <ul className="research-tags" aria-label="Research interests" role="list">
      {['Human-AI Interaction', 'Creativity', 'Multimodal Interaction'].map(interest => (
        <li key={interest}>{interest}</li>
      ))}
    </ul>
  );
}

function ProfileLinks() {
  return (
    <div className="profile-links" style={{ display: 'flex', justifyContent: 'center', gap: '0.35rem' }}>
      {SOCIAL.map(({ Icon, href, label }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="soc-btn" title={label} aria-label={label} style={{ width: '2.25rem', height: '2.25rem' }}>
          <Icon s={16} />
        </a>
      ))}
    </div>
  );
}

export default function About({ children }: { children?: ReactNode }) {
  const mobile = useIsMobile(900);
  const newsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = newsRef.current;
    if (!list) return;
    const rows = Array.from(list.children).slice(0, 3);
    const resize = () => {
      const visibleHeight = rows.reduce((height, row) => height + row.getBoundingClientRect().height, 0);
      list.style.maxHeight = `${visibleHeight}px`;
      // The browser scales the thumb by the visible fraction of the list.
      const thumbHeight = visibleHeight / rows.length / 2;
      const trackHeight = thumbHeight * list.scrollHeight / visibleHeight;
      list.style.setProperty('--news-scrollbar-inset', `${Math.max(0, (visibleHeight - trackHeight) / 2)}px`);
    };
    const observer = new ResizeObserver(resize);
    rows.forEach(row => observer.observe(row));
    resize();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-enter" style={{ position: 'relative', zIndex: 1 }}>
      <div style={{
        display: mobile ? 'flex' : 'grid',
        flexDirection: 'column',
        gridTemplateColumns: '260px minmax(0, 1fr)',
        alignItems: 'start',
        gap: mobile ? '2rem' : '2.5rem',
        padding: mobile ? '2.5rem 1.5rem 2rem' : '3rem 2.5rem 3rem',
      }}>
        <div style={{ display: mobile ? 'contents' : 'flex', flexDirection: 'column', gap: '2rem', minWidth: 0 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', order: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div className="profile-photo" style={{
                width: mobile ? '62%' : '100%', maxWidth: 180, aspectRatio: '4/5',
                WebkitMaskImage: MASK, maskImage: MASK,
              }}>
                <img src={withBase('/img/prof-pic-crop.jpg')} alt="Sumin Lee" />
              </div>
              <ProfileLinks />
            </div>
          </div>

          <div style={{ minWidth: 0, width: '100%', order: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <Eyebrow style={{ fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.04em', textTransform: 'none' }}>News</Eyebrow>
              <div style={{ flex: 1, height: 1, background: 'rgba(40,8,14,0.08)' }} />
            </div>
            <div ref={newsRef} className="news-list" role="region" aria-label="News" tabIndex={0}>
              {NEWS.map(({ date, text }, i) => (
                <div key={`${date}-${text}`} style={{
                  display: mobile ? 'flex' : 'block', gap: '1rem', alignItems: 'baseline',
                  padding: '0.65rem 0',
                  borderBottom: i < NEWS.length - 1 ? '1px solid rgba(40,8,14,0.06)' : 'none',
                }}>
                  <span style={{ display: 'block', fontFamily: 'var(--font)', fontWeight: 700, fontSize: '0.65rem', color: 'var(--pink)', whiteSpace: 'nowrap', letterSpacing: '0.04em', minWidth: 54, marginBottom: mobile ? 0 : '0.3rem' }}>{date}</span>
                  <span style={{ display: 'block', minWidth: 0, fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.76rem', color: 'var(--muted)', lineHeight: 1.55 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: mobile ? 'contents' : 'flex', flexDirection: 'column', minWidth: 0 }}>
          <h1 style={{
            fontFamily: 'var(--font)', fontWeight: mobile ? 700 : 600,
            fontSize: mobile ? 'clamp(2.4rem,10vw,3rem)' : '2.75rem',
            lineHeight: 1, color: 'rgba(40,8,14,0.72)', letterSpacing: '-0.04em', margin: 0, order: 0,
          }}>Sumin Lee</h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: mobile ? 0 : '1.125rem', minWidth: 0, order: 3, fontFamily: 'var(--font)', fontWeight: 400, fontSize: mobile ? '0.9375rem' : '0.90625rem', color: 'var(--muted)', lineHeight: 1.75 }}>
            <p className="profile-intro" style={{ margin: 0 }}>
              I’m an undergraduate student in Civil, Urban & Environmental Engineering and{' '}
              <strong style={{ fontWeight: 700, color: 'rgba(40,8,14,0.72)' }}>Information Science & Culture</strong> at{' '}
              <span style={{ fontWeight: 600, color: 'rgba(40,8,14,0.72)' }}>Seoul National University</span>.
              {' '}I’m currently working on video interfaces at KAIST Interaction Lab ({KIXLAB}), advised by Prof. {JUHO_KIM}.
            </p>
            <p className="research-intro">
              My research interests center on <strong>human-AI interaction</strong> and <strong>creativity</strong>.
              {' '}I’m curious about how people communicate and collaborate with generative AI, and how that exchange shapes what they imagine and make.
            </p>
            <ResearchTags />
          </div>
          {children && <div style={{ marginTop: mobile ? 0 : '2.25rem', minWidth: 0, width: '100%', order: 5 }}>{children}</div>}
        </div>
      </div>
    </div>
  );
}
