import { useLayoutEffect, useRef } from 'react';
import { MailIcon, GithubIcon, LinkedinIcon, DocumentIcon } from '../icons';
import { useIsMobile } from '../hooks/useIsMobile';
import Eyebrow from './Eyebrow';
import { withBase } from '../utils/withBase';

const SOCIAL = [
  { Icon: MailIcon,     href: 'mailto:cirtuare@snu.ac.kr',           label: 'cirtuare@snu.ac.kr' },
  { Icon: GithubIcon,   href: 'https://github.com/cirtuare',          label: 'github.com/cirtuare' },
  { Icon: LinkedinIcon, href: 'https://www.linkedin.com/in/cirtuare', label: 'linkedin.com/in/cirtuare' },
  { Icon: DocumentIcon, href: withBase('/cv/Sumin-Lee-CV.pdf'),   label: 'Curriculum vitae (PDF)' },
];

const KIXLAB = <a href="https://www.kixlab.org/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textUnderlineOffset: '0.15em' }}>KIXLAB</a>;
const JUHO_KIM = <a href="https://juhokim.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textUnderlineOffset: '0.15em' }}>Juho Kim</a>;

const NEWS = [
  { date: 'Jul 2026', text: <>Joined {KIXLAB} @ KAIST, advised by Prof. {JUHO_KIM}.</> },
  { date: 'May 2026', text: 'Selected for SNU’s Undergraduate Research Grant (Independent Research).' },
  { date: 'Apr 2026', text: 'Selected for AI·SW Maestro, a nationwide software training program supported by the Ministry of Science and ICT.' },
  { date: 'Feb 2026', text: <>Joined <a href="https://capp.snu.ac.kr/imsi/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textUnderlineOffset: '0.15em' }}>IMSI Lab</a> @ SNU, advised by Profs. <a href="https://scholar.google.com/citations?user=vyNLRqgAAAAJ&hl=ko" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textUnderlineOffset: '0.15em' }}>Hyukjae Lee</a> and Nam-Joon Kim.</> },
  { date: 'Jan 2026', text: 'Presented a poster at HCI Korea 2026.' },
];

const MASK = 'radial-gradient(ellipse 95% 95% at 50% 42%, black 72%, transparent 100%)';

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

export default function About() {
  const mobile = useIsMobile();
  const px = mobile ? '1.25rem' : '2.5rem';
  const newsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = newsRef.current;
    if (!list) return;
    const rows = Array.from(list.children).slice(0, 3);
    const resize = () => {
      list.style.maxHeight = `${rows.reduce((height, row) => height + row.getBoundingClientRect().height, 0)}px`;
    };
    const observer = new ResizeObserver(resize);
    rows.forEach(row => observer.observe(row));
    resize();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-enter" style={{ position: 'relative' }}>

      <div style={{
        position: 'relative', zIndex: 1,
        padding: mobile ? `2.5rem 1.5rem 1.5rem` : `3rem 2.5rem 2rem`,
        display: 'flex', flexDirection: 'column', gap: '2.5rem',
      }}>

        {mobile ? (
          /* ── Mobile: Name → Photo + Links (centered) → Bio ── */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <h1 style={{
              fontFamily: 'var(--font)', fontWeight: 700,
              fontSize: 'clamp(2.4rem,10vw,3rem)',
              lineHeight: 1, color: 'rgba(40,8,14,0.72)', letterSpacing: '-0.04em', margin: 0,
            }}>
              Sumin Lee
            </h1>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div className="profile-photo" style={{
                width: '62%', maxWidth: 210, aspectRatio: '4/5',
                WebkitMaskImage: MASK, maskImage: MASK,
              }}>
                <img src={withBase('/img/prof-pic-crop.jpg')} alt="Sumin Lee" />
              </div>
              <ProfileLinks />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.9375rem', color: 'var(--muted)', lineHeight: 1.75, margin: 0 }}>
                Hi! I’m an undergraduate student in Civil, Urban & Environmental Engineering and{' '}
                <strong style={{ fontWeight: 700, color: 'rgba(40,8,14,0.72)', whiteSpace: 'nowrap' }}>Information Science & Culture</strong> at{' '}
                <span style={{ fontWeight: 600, color: 'rgba(40,8,14,0.72)' }}>Seoul National University</span>.
              </p>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.9375rem', color: 'var(--muted)', lineHeight: 1.75, margin: 0 }}>
                My research interests lie in{' '}
                <span style={{ fontWeight: 600, color: 'rgba(40,8,14,0.72)' }}>human-computer interaction (HCI)</span>
                {' '}and{' '}
                <span style={{ fontWeight: 600, color: 'rgba(40,8,14,0.72)' }}>human-AI interaction (HAI)</span>.
                {' '}I’m interested in designing interactions that support communication and collaboration between people and generative AI.
              </p>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.9375rem', color: 'var(--muted)', lineHeight: 1.75, margin: 0 }}>
                I’m currently working on video interfaces at KAIST Interaction Lab ({KIXLAB}), advised by Prof. {JUHO_KIM}.{' '}
                On the side, I’ve worked as an iOS developer, contributing to four released products reaching over 10,000 users.
              </p>
            </div>
          </div>
        ) : (
          /* ── Desktop: Photo + Links left | Name + Bio right ── */
          <div style={{ display: 'flex', flexDirection: 'row', gap: '2.5rem', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', flexShrink: 0, width: 170 }}>
              <div className="profile-photo" style={{
                width: '100%', aspectRatio: '4/5',
                WebkitMaskImage: MASK, maskImage: MASK,
              }}>
                <img src={withBase('/img/prof-pic-crop.jpg')} alt="Sumin Lee" />
              </div>
              <ProfileLinks />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h1 style={{
                fontFamily: 'var(--font)', fontWeight: 600,
                fontSize: 'clamp(2.5rem,4vw,3.5rem)',
                lineHeight: 1, color: 'rgba(40,8,14,0.72)', letterSpacing: '-0.04em', margin: 0,
              }}>
                Sumin Lee
              </h1>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.90625rem', color: 'var(--muted)', lineHeight: 1.75, margin: 0 }}>
                  Hi! I’m an undergraduate student in Civil, Urban & Environmental Engineering and{' '}
                  <strong style={{ fontWeight: 700, color: 'rgba(40,8,14,0.72)', whiteSpace: 'nowrap' }}>Information Science & Culture</strong> at{' '}
                  <span style={{ fontWeight: 600, color: 'rgba(40,8,14,0.72)' }}>Seoul National University</span>.
                </p>
                <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.90625rem', color: 'var(--muted)', lineHeight: 1.75, margin: 0 }}>
                  My research interests lie in{' '}
                  <span style={{ fontWeight: 600, color: 'rgba(40,8,14,0.72)' }}>human-computer interaction (HCI)</span>
                  {' '}and{' '}
                  <span style={{ fontWeight: 600, color: 'rgba(40,8,14,0.72)' }}>human-AI interaction (HAI)</span>.
                  {' '}I’m interested in designing interactions that support communication and collaboration between people and generative AI.
                </p>
                <p style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.90625rem', color: 'var(--muted)', lineHeight: 1.75, margin: 0 }}>
                  I’m currently working on video interfaces at KAIST Interaction Lab ({KIXLAB}), advised by Prof. {JUHO_KIM}.{' '}
                  On the side, I’ve worked as an iOS developer, contributing to four released products reaching over 10,000 users.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── News ── */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <Eyebrow style={{ fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.04em', textTransform: 'none' }}>News</Eyebrow>
            <div style={{ flex: 1, height: 1, background: 'rgba(40,8,14,0.08)' }} />
          </div>
          <div ref={newsRef} className="news-list" role="region" aria-label="News" tabIndex={0}>
            {NEWS.map(({ date, text }, i) => (
              <div key={`${date}-${text}`} style={{
                display: 'flex', gap: '1rem', alignItems: 'baseline',
                padding: '0.5rem 0',
                borderBottom: i < NEWS.length - 1 ? '1px solid rgba(40,8,14,0.06)' : 'none',
              }}>
                <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '0.6rem', color: 'var(--pink)', whiteSpace: 'nowrap', letterSpacing: '0.04em', minWidth: 54 }}>{date}</span>
                <span style={{ fontFamily: 'var(--font)', fontWeight: 400, fontSize: '0.76rem', color: 'var(--muted)', lineHeight: 1.5 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
