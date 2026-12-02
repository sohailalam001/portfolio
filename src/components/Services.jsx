import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ScrollReveal from './ScrollReveal.jsx';
import './Services.css';

const services = [
  {
    number: '01',
    title: 'FULL-STACK WEB APPLICATIONS',
    description: 'Building complete, scalable web applications from initial architecture to production deployment with seamless frontend and backend integration.',
    tags: ['End-to-End Apps', 'Authentication', 'Cloud Deployment', 'Scalable Architecture'],
    activeBg: '#1D4ED8',
    activeText: '#FFFFFF',
  },
  {
    number: '02',
    title: 'MODERN FRONTEND & UI ENGINEERING',
    description: 'Crafting fast, responsive, and pixel-perfect user interfaces with smooth motion choreography and modern component architecture.',
    tags: ['React & Vite', 'Framer Motion', 'Interactive UI', 'Web Performance'],
    activeBg: '#F46A25',
    activeText: '#111111',
  },
  {
    number: '03',
    title: 'REST API & DATABASE ARCHITECTURE',
    description: 'Designing secure, high-throughput backend systems, structured databases, and clean RESTful APIs built for reliability.',
    tags: ['Node.js & Express', 'MongoDB & SQL', 'API Security', 'Data Modeling'],
    activeBg: '#EAE5DC',
    activeText: '#18181B',
  },
  {
    number: '04',
    title: 'UI/UX & INTERFACE DESIGN',
    description: 'Designing clean, intuitive, and conversion-focused digital interfaces with cohesive typography, layout systems, and user flows.',
    tags: ['UI Design', 'Wireframing', 'Design Systems', 'User Experience'],
    activeBg: '#F3D34A',
    activeText: '#1D4ED8',
  },
];

function Services() {
  const [activeNumber, setActiveNumber] = useState('01');
  const prefersReducedMotion = useReducedMotion();
  const duration = prefersReducedMotion ? 0 : 0.42;

  return (
    <section aria-labelledby="services-heading" className="services-section" id="services">
      <div className="services-inner">
        <header className="services-heading">
          <ScrollReveal><p className="services-eyebrow">WHAT I DO</p></ScrollReveal>
          <ScrollReveal className="scroll-reveal-mask" delay={0.1} yOffset={42}><h2 id="services-heading">SERVICES.</h2></ScrollReveal>
        </header>

        <motion.div className="services-list" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          {services.map((service) => {
            const isActive = activeNumber === service.number;
            const panelId = `service-panel-${service.number}`;
            const activeColor = isActive ? service.activeBg : '#0F0F0F';
            const textColor = isActive ? service.activeText : '#F8F7F4';

            return (
              <motion.article
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
                animate={{ backgroundColor: activeColor, color: textColor }}
                className={`services-row${isActive ? ' is-active' : ''}`}
                key={service.number}
                onFocus={() => setActiveNumber(service.number)}
                onHoverStart={() => setActiveNumber(service.number)}
                transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  aria-controls={panelId}
                  aria-expanded={isActive}
                  className="services-trigger"
                  id={`service-trigger-${service.number}`}
                  onClick={() => setActiveNumber(service.number)}
                  type="button"
                >
                  <span className="services-number">{service.number}</span>
                  <span className="services-title">{service.title}</span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isActive ? 45 : 0 }}
                    className="services-arrow"
                    transition={{ duration, ease: 'easeInOut' }}
                  >↗</motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      animate={{ height: 'auto', opacity: 1, y: 0 }}
                      className="services-panel"
                      exit={{ height: 0, opacity: 0, y: -8 }}
                      id={panelId}
                      initial={{ height: 0, opacity: 0, y: -8 }}
                      key={service.number}
                      role="region"
                      aria-labelledby={`service-trigger-${service.number}`}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="services-panel-content">
                        <p className="services-description">{service.description}</p>
                        <ul aria-label={`${service.title} deliverables`} className="services-tags">
                          {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
