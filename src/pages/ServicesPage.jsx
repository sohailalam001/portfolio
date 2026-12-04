import { motion, useReducedMotion } from 'framer-motion';
import Services from '../components/Services.jsx';
import Toolkit from '../components/Toolkit.jsx';
import PageIntro from './PageIntro.jsx';
import './DedicatedPage.css';
import './ServicesPage.css';
import ScrollReveal from '../components/ScrollReveal.jsx';

const process = [
  { number: '01', title: 'DISCOVERY & SCOPE', detail: 'Clarify requirements, map user flows, and choose an architecture that fits the work.' },
  { number: '02', title: 'UI/UX DESIGN', detail: 'Shape the experience with clear wireframes, interactive prototypes, and a reusable visual system.' },
  { number: '03', title: 'FULL-STACK BUILD', detail: 'Build the React and Vite interface, Node and Express APIs, and the data layer the product needs.' },
  { number: '04', title: 'TESTING & DEPLOY', detail: 'Exercise key flows with automated tests, tune performance, and prepare a cloud launch.' },
];

function ServicesPage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <PageIntro
        description="From a clear product brief to a reliable launch, I connect interface design, frontend implementation, and backend engineering into one focused workflow."
        eyebrow="CAPABILITIES & OFFERINGS"
        title="END-TO-END DIGITAL ENGINEERING."
      />
      <ScrollReveal><Services /></ScrollReveal>
      <ScrollReveal><Toolkit /></ScrollReveal>
      <ScrollReveal><section aria-labelledby="execution-process-heading" className="execution-process-section">
        <div className="dedicated-page-section-heading">
          <p>FROM FIRST BRIEF TO RELEASE</p>
          <h2 id="execution-process-heading">A FOUR-STEP EXECUTION PROCESS.</h2>
        </div>
        <motion.ol className="execution-process-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={{ visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 } } }}>
          {process.map((step) => (
            <motion.li key={step.number} variants={{ hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 22 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}>
              <span>{step.number} / PROCESS</span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </motion.li>
          ))}
        </motion.ol>
      </section></ScrollReveal>
    </>
  );
}

export default ServicesPage;
