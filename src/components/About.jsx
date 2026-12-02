import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';
import './About.css';
import ScrollReveal from './ScrollReveal.jsx';

const techRows = [
  {
    direction: 'forward',
    label: '01 / INTERFACE',
    items: ['React', 'Vite', 'JavaScript (ES6+)', 'Framer Motion', 'HTML5 & CSS3', 'UI/UX Design', 'Responsive Systems'],
  },
  {
    direction: 'reverse',
    label: '02 / SYSTEMS',
    items: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Git & GitHub', 'System Architecture'],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function TechMarquee({ direction, items, label }) {
  const repeatedItems = [...items, ...items];

  return (
    <div aria-label={`${label} technology stack: ${items.join(', ')}`} className={`about-marquee-row is-${direction}`} role="group">
      <span className="about-marquee-label">{label}</span>
      <div aria-hidden="true" className="about-marquee-track">
        {repeatedItems.map((item, index) => (
          <span className="about-tech-pill" key={`${item}-${index}`}>
            <span aria-hidden="true" className="about-tech-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section aria-labelledby="about-heading" className="about-section" id="about">
      <div className="about-inner">
        <header className="about-heading">
          <ScrollReveal><p className="about-eyebrow">ABOUT ME</p></ScrollReveal>
          <ScrollReveal className="scroll-reveal-mask" delay={0.1} yOffset={42}><motion.h2
            id="about-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            DESIGNER MINDSET. ENGINEER EXECUTION.
          </motion.h2></ScrollReveal>
        </header>

        <motion.div
          className="about-grid"
          initial="hidden"
          variants={gridVariants}
          viewport={{ once: true, amount: 0.12 }}
          whileInView="visible"
        >
          <motion.article
            className="about-card about-story-card"
            variants={cardVariants}
            whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 24 } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="about-card-pill">THE STORY</span>
            <div className="about-story-copy">
              <h3>{'\u201c'}I bridge the gap between clean visual design and scalable full-stack engineering.{'\u201d'}</h3>
              <p>
                I{'\u2019'}m {profile.name}, a developer who takes products from the first idea to launch.
                I shape intuitive UI/UX, build fast React frontends, and create reliable backend
                systems that are ready to grow.
              </p>
            </div>
            <span aria-hidden="true" className="about-story-mark">A.</span>
          </motion.article>

          <motion.article
            className="about-card about-approach-card"
            variants={cardVariants}
            whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 24 } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="about-card-pill">APPROACH</span>
            <div className="about-approach-copy">
              <h3>DESIGN <span>+</span><br />CODE</h3>
              <p>No handoff friction. Every pixel is designed with real-world engineering and performance in mind.</p>
            </div>
            <span aria-hidden="true" className="about-approach-orbit">+</span>
          </motion.article>

          <motion.article
            className="about-card about-availability-card"
            variants={cardVariants}
            whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 24 } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="about-availability-pill"><i /> OPEN FOR OPPORTUNITIES</span>
            <div className="about-availability-copy">
              <h3>FULL-STACK<br />&amp; UI/UX</h3>
              <p>Building modern web apps, interactive experiences, and scalable APIs.</p>
            </div>
            <span className="about-focus-pill">AVAILABLE FOR WHAT{'\u2019'}S NEXT</span>
          </motion.article>

          <motion.article
            className="about-card about-stack-card"
            variants={cardVariants}
            whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 24 } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="about-stack-heading">
              <div>
                <span className="about-card-pill">CORE TECH STACK</span>
                <h3>TOOLS I USE<br /><span>TO SHIP.</span></h3>
              </div>
            </header>
            <div className="about-marquees">
              {techRows.map((row) => <TechMarquee key={row.direction} {...row} />)}
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
