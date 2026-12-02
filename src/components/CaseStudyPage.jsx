import { motion, useReducedMotion } from 'framer-motion';
import { getProjectBySlug, projects } from '../data/projectsData.js';
import { getSafeLinkProps } from '../utils/url.js';
import ScrollReveal from './ScrollReveal.jsx';
import './CaseStudyPage.css';

function SafeAction({ href, className, children, title }) {
  const safeLink = getSafeLinkProps(href);
  if (!safeLink) {
    return <span aria-disabled="true" className={`${className} is-unavailable`} title={title}>{children}</span>;
  }
  return <a {...safeLink} className={className}>{children}</a>;
}

function BrowserShowcase({ project }) {
  return (
    <section aria-label={`${project.title} interface preview`} className="case-page-showcase-section">
      <ScrollReveal yOffset={34}>
        <div className="case-page-browser">
          <div className="case-page-browser-bar">
            <span aria-hidden="true" className="case-page-traffic-lights"><i /><i /><i /></span>
            <span className="case-page-browser-address">{project.liveUrl ? new URL(project.liveUrl).hostname : `${project.slug}.preview`}</span>
            <span aria-hidden="true" className="case-page-browser-menu">•••</span>
          </div>
          <div className={`case-page-browser-content${project.image ? ' has-screenshot' : ''}`} style={{ '--preview-accent': project.accentBg }}>
            {project.image ? (
              <img alt={project.imageAlt} src={project.image} />
            ) : (
              <div aria-hidden="true" className="case-page-fake-ui">
                <aside><b /><i /><i /><i /><i /></aside>
                <div className="case-page-fake-dashboard">
                  <span className="case-page-fake-label">{project.status}</span>
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  <div className="case-page-fake-metrics"><i /><i /><i /></div>
                  <div className="case-page-fake-chart"><i /><i /><i /><i /><i /><i /><i /><i /></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function CaseStudyPage({ slug, onNavigate }) {
  const project = getProjectBySlug(slug);
  const prefersReducedMotion = useReducedMotion();

  if (!project) {
    return (
      <main className="case-page case-page-not-found">
        <a className="case-page-back" href="/" onClick={(event) => { event.preventDefault(); onNavigate('/'); }}>← Back to Portfolio</a>
        <h1>CASE STUDY<br />NOT FOUND.</h1>
      </main>
    );
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const theme = { '--case-page-theme': project.bg, '--case-page-theme-text': project.textColor, '--case-page-accent': project.accentBg };

  function backToWork(event) {
    event.preventDefault();
    onNavigate('/#work');
  }

  function visitNext(event) {
    event.preventDefault();
    onNavigate(`/case-study/${nextProject.slug}`);
  }

  return (
    <main className="case-page" style={theme}>
      <div className="case-page-shell">
        <motion.nav
          aria-label="Case study navigation"
          className="case-page-nav"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="case-page-back" href="/#work" onClick={backToWork}><span aria-hidden="true">←</span> Back to Portfolio</a>
          <div className="case-page-nav-actions">
            <SafeAction className="case-page-nav-action is-live" href={project.caseStudy.liveUrl} title="Live preview is not available yet">Live Preview <span aria-hidden="true">↗</span></SafeAction>
            <SafeAction className="case-page-nav-action is-repo" href={project.caseStudy.repoUrl} title="Repository link is not available yet">GitHub Repo <span aria-hidden="true">↗</span></SafeAction>
          </div>
        </motion.nav>

        <ScrollReveal yOffset={42}>
          <header className={`case-page-hero${project.isOngoing ? ' is-ongoing' : ''}`}>
            <div className="case-page-status"><i />{project.status}</div>
            <p className="case-page-index">{project.id} <span>/ 0{projects.length}</span></p>
            <h1>{project.title}.</h1>
            <p className="case-page-overview">{project.caseStudy.overview}</p>
            <div className="case-page-meta">
              <div><span>ROLE</span><b>{project.caseStudy.role}</b></div>
              <div><span>TIMELINE</span><b>{project.caseStudy.timeline}</b></div>
              <div className="case-page-stack"><span>TECH STACK</span><div>{project.tech.map((tech) => <b key={tech}>{tech}</b>)}</div></div>
            </div>
          </header>
        </ScrollReveal>

        <BrowserShowcase project={project} />

        <section aria-label="Engineering breakdown" className="case-page-breakdown">
          <ScrollReveal className="case-page-problem-wrap" yOffset={38}>
            <article className="case-page-panel case-page-problem">
              <p className="case-page-kicker">01 / THE PROBLEM</p>
              <h2>{project.caseStudy.problem}</h2>
              <p className="case-page-panel-copy">The goal is a product experience that makes the core task easier to start, understand, and complete.</p>
            </article>
          </ScrollReveal>
          <ScrollReveal className="case-page-architecture-wrap" delay={0.08} yOffset={38}>
            <article className="case-page-panel case-page-architecture">
              <p className="case-page-kicker">02 / SYSTEM ARCHITECTURE</p>
              <h2>Built as a connected system.</h2>
              <p>{project.caseStudy.architecture}</p>
              <div className="case-page-architecture-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
            </article>
          </ScrollReveal>

          <div className="case-page-features">
            <ScrollReveal className="case-page-features-heading" yOffset={30}>
              <p className="case-page-kicker">03 / KEY ENGINEERED FEATURES</p>
              <h2>Small details.<br />Strong foundations.</h2>
            </ScrollReveal>
            <div className="case-page-feature-grid">
              {project.caseStudy.highlights.map((highlight, index) => (
                <ScrollReveal key={highlight} delay={index * 0.08} yOffset={30} scale={0.97}>
                  <article className="case-page-feature-card">
                    <span className={index % 2 ? 'is-orange' : 'is-yellow'}>{String(index + 1).padStart(2, '0')}</span>
                    <h3>{highlight}</h3>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal className="case-page-outcome-wrap" yOffset={38} scale={0.98}>
            <article className="case-page-outcome">
              <p className="case-page-kicker">04 / KEY OUTCOME</p>
              <h2>Designed to make the core workflow feel clear and dependable.</h2>
              <p>{project.caseStudy.learnings}</p>
            </article>
          </ScrollReveal>
        </section>

        <ScrollReveal yOffset={38} scale={0.98}>
          <motion.a
            className="case-page-next"
            href={`/case-study/${nextProject.slug}`}
            onClick={visitNext}
            whileHover={prefersReducedMotion ? undefined : { y: -6 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            style={{ '--next-bg': nextProject.bg, '--next-color': nextProject.textColor }}
          >
            <span className="case-page-kicker">NEXT CASE STUDY <span aria-hidden="true">→</span></span>
            <strong>{nextProject.title}.</strong>
            <span className="case-page-next-index">{nextProject.id} / 0{projects.length}</span>
          </motion.a>
        </ScrollReveal>

        <ScrollReveal yOffset={18}>
          <footer className="case-page-footer">
            <span>© 2026 Sohail Alam <i aria-hidden="true">•</i></span>
            <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to Top <span aria-hidden="true">↑</span></a>
          </footer>
        </ScrollReveal>
      </div>
    </main>
  );
}

export default CaseStudyPage;
