import { useCallback, useEffect, useRef, useState } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import type { Tab, Project } from './types';
import { PROJECTS } from './data/projects';
import Layout from './components/Layout';
import About from './components/About';
import Publications from './components/Publications';
import Projects from './components/Projects';

function toSlug(title: string) {
  return title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

function ProjectsRoute() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug?: string }>();
  const selected = slug ? (PROJECTS.find(p => toSlug(p.title) === slug) ?? null) : null;

  const openProject = useCallback((p: Project) => {
    navigate(`/projects/${toSlug(p.title)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate]);

  const closeProject = useCallback(() => {
    navigate('/projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate]);

  return <Projects selected={selected} onOpen={openProject} onClose={closeProject} />;
}

function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const firstScroll = useRef(true);
  const [activeTab, setActiveTab] = useState<Tab>(location.hash === '#publications' ? 'publications' : 'about');

  useEffect(() => {
    const target = location.hash === '#publications' ? 'publications' : 'about';
    const behavior = firstScroll.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    document.getElementById(target)?.scrollIntoView({ behavior, block: 'start' });
    firstScroll.current = false;
  }, [location.key, location.hash]);

  useEffect(() => {
    const updateTab = () => {
      const top = document.getElementById('publications')?.getBoundingClientRect().top;
      const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 80;
      setActiveTab(top !== undefined && top <= headerBottom + 100 ? 'publications' : 'about');
    };
    window.addEventListener('scroll', updateTab, { passive: true });
    window.addEventListener('resize', updateTab);
    updateTab();
    return () => {
      window.removeEventListener('scroll', updateTab);
      window.removeEventListener('resize', updateTab);
    };
  }, []);

  const setTab = useCallback((tab: Tab) => {
    navigate(tab === 'publications' ? '/#publications' : tab === 'projects' ? '/projects' : '/');
    if (tab === 'projects') window.scrollTo({ top: 0 });
  }, [navigate]);

  return (
    <Layout tab={activeTab} setTab={setTab}>
      <section id="about" className="portfolio-section" aria-label="About">
        <About>
          <section id="publications" className="portfolio-section" aria-label="Publications"><Publications /></section>
        </About>
      </section>
    </Layout>
  );
}

function ProjectsPage() {
  const navigate = useNavigate();
  const setTab = useCallback((t: Tab) => {
    navigate(t === 'publications' ? '/#publications' : t === 'projects' ? '/projects' : '/');
    window.scrollTo({ top: 0 });
  }, [navigate]);

  return (
    <Layout tab="projects" setTab={setTab}>
      <ProjectsRoute />
    </Layout>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/publications" element={<Navigate to="/#publications" replace />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/:slug" element={<ProjectsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
