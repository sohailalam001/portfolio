import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { featuredProject } from '../data/projects.js';
import ScrollReveal from './ScrollReveal.jsx';
import './SelectedWork.css';

const projects = [
  {
    id: '01',
    status: 'ONGOING PROJECT',
    isOngoing: true,
    title: 'DEV SPRINT',
    description: 'An agile developer workflow and sprint management platform built to streamline task tracking, team collaboration, and rapid project delivery.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    bg: '#1D4ED8',
    textColor: '#FFFFFF',
    accentBg: '#F3D34A',
    accentText: '#111111',
    liveUrl: featuredProject.liveUrl,
    sourceUrl: featuredProject.sourceUrl,
  },
  {
    id: '02',
    status: 'FEATURED PROJECT',
    isOngoing: false,
    title: 'PULSE PAY',
    description: 'A full-stack fintech dashboard and real-time expense analytics web app featuring secure API integrations and interactive data visualizations.',
    tech: ['React', 'REST API', 'PostgreSQL', 'Chart.js'],
    bg: '#F46A25',
    textColor: '#111111',
    accentBg: '#111111',
    accentText: '#FFFFFF',
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: '03',
    status: 'FEATURED PROJECT',
    isOngoing: false,
    title: 'CARTFLOW AI',
    description: 'A modern headless e-commerce storefront with instant search, dynamic cart state management, and a custom admin inventory panel.',
    tech: ['React', 'Vite', 'Node.js', 'Stripe API'],
    bg: '#EAE5DC',
    textColor: '#18181B',
    accentBg: '#18181B',
    accentText: '#FFFFFF',
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: '04',
    status: 'FEATURED PROJECT',
    isOngoing: false,
    title: 'SYNAPSE DOCS',
    description: 'A collaborative real-time markdown workspace and note-taking application with instant cloud sync and clean minimal typography.',
    tech: ['React', 'WebSockets', 'Node.js', 'Redis'],
    bg: '#F3D34A',
    textColor: '#1D4ED8',
    accentBg: '#1D4ED8',
    accentText: '#FFFFFF',
    liveUrl: null,
    sourceUrl: null,
  },
];

function ProjectAction({ href, children }) {
  if (!href) {
    return (
      <span aria-disabled="true" className="selected-work-action is-disabled" title="Project link coming soon">
        {children}
      </span>
    );
  }

  return (
    <a className="selected-work-action" href={href} rel="noreferrer" target="_blank">
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function ProjectPreview({ project }) {
  return (
    <div aria-hidden="true" className="selected-work-preview">
      <div className="work-browser">
        <div className="work-browser-bar">
          <span className="work-browser-dots"><i /><i /><i /></span>
          <span className="work-browser-address">{project.title.toLowerCase().replaceAll(' ', '')}.app</span>
          <span className="work-browser-menu">•••</span>
        </div>
        <div className="work-preview-ui">
          <aside className="work-preview-sidebar">
            <span className="work-preview-mark" />
            <i /><i /><i /><i />
            <span className="work-preview-avatar" />
          </aside>
          <div className="work-preview-content">
            <div className="work-preview-heading">
              <div><span /><b /><small /></div>
              <button type="button" tabIndex={-1}>+ New</button>
            </div>
            <div className="work-preview-stats">
              <div><small /><b /><span /></div>
              <div><small /><b /><span /></div>
              <div><small /><b /><span /></div>
            </div>
            <div className="work-preview-chart">
              <div className="work-preview-chart-heading"><b /><small /></div>
              <div className="work-preview-bars">
                {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
              </div>
            </div>
            <div className="work-preview-rows"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <span className="work-preview-glow" />
    </div>
  );
}

function WorkCard({ project, index, scrollYProgress }) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const scale = useTransform(scrollYProgress, (progress) => {
    if (prefersReducedMotion || index === projects.length - 1) return 1;
    const start = (index + 1) / projects.length;
    const end = (index + 2) / projects.length;
    const progressThroughStack = Math.min(1, Math.max(0, (progress - start) / (end - start)));
    return 1 - progressThroughStack * 0.06;
  });
  const opacity = useTransform(scale, [0.94, 1], [0.72, 1]);
  const cardStyle = {
    '--project-bg': project.bg,
    '--project-text': project.textColor,
    '--project-accent': project.accentBg,
    '--project-accent-text': project.accentText,
    '--stack-top': `calc(8vh + ${index * 24}px)`,
    '--stack-top-mobile': `calc(7vh + ${index * 14}px)`,
    zIndex: index + 1,
    scale,
    opacity,
  };

  return (
    <motion.article
      aria-labelledby={`work-project-${project.id}`}
      className="selected-work-card"
      data-cursor="VIEW"
      ref={cardRef}
      style={cardStyle}
    >
      <div className="selected-work-details">
        <div className={`selected-work-status${project.isOngoing ? ' is-ongoing' : ''}`}>
          {project.isOngoing && <span aria-hidden="true" className="selected-work-status-dot" />}
          {project.status}
        </div>
        <p className="selected-work-index">{project.id} <span aria-hidden="true">/ 04</span></p>
        <h3 id={`work-project-${project.id}`}>{project.title}</h3>
        <p className="selected-work-description">{project.description}</p>
        <ul aria-label={`${project.title} technologies`} className="selected-work-tech">
          {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="selected-work-actions">
          <ProjectAction href={project.liveUrl}>Live Preview</ProjectAction>
          <ProjectAction href={project.sourceUrl}>Source Code</ProjectAction>
        </div>
      </div>
      <ProjectPreview project={project} />
    </motion.article>
  );
}

function SelectedWork() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section aria-labelledby="selected-work-heading" className="selected-work-section" id="work" ref={sectionRef}>
      <div className="selected-work-inner">
        <header className="selected-work-heading">
          <ScrollReveal><p className="selected-work-eyebrow"><span /> SELECTED WORK</p></ScrollReveal>
          <ScrollReveal className="scroll-reveal-mask" delay={0.1} yOffset={42}><h2 id="selected-work-heading">THINGS I’VE BUILT.</h2></ScrollReveal>
          <ScrollReveal delay={0.18}><p className="selected-work-intro">A few products, platforms, and ideas brought to life.</p></ScrollReveal>
        </header>
        <div className="selected-work-stack">
          {projects.map((project, index) => (
            <WorkCard
              index={index}
              key={project.id}
              project={project}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default SelectedWork;
