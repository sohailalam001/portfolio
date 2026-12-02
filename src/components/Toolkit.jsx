import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import './Toolkit.css';
import ScrollReveal from './ScrollReveal.jsx';

const toolkit = [
  {
    number: '01',
    category: 'FRONTEND',
    tools: ['React', 'Vite'],
    bg: '#F46A25',
    textColor: '#111111',
    pillBg: 'rgba(17, 17, 17, 0.12)',
  },
  {
    number: '02',
    category: 'BACKEND',
    tools: ['Node.js', 'Express', 'Google Auth'],
    bg: '#1D4ED8',
    textColor: '#FFFFFF',
    pillBg: 'rgba(255, 255, 255, 0.16)',
  },
  {
    number: '03',
    category: 'DATABASE & CLOUD',
    tools: ['MongoDB', 'Atlas'],
    bg: '#EAE5DC',
    textColor: '#18181B',
    pillBg: 'rgba(24, 24, 27, 0.1)',
  },
  {
    number: '04',
    category: 'TESTING & TOOLS',
    tools: ['Vitest', 'Git'],
    bg: '#F3D34A',
    textColor: '#111111',
    pillBg: 'rgba(17, 17, 17, 0.12)',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.94 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

function TiltCard({ card }) {
  const cardRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 260, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 260, damping: 20 });
  const rotateX = useTransform(springY, [-1, 1], [12, -12]);
  const rotateY = useTransform(springX, [-1, 1], [-12, 12]);
  const glareX = useTransform(springX, [-1, 1], ['0%', '100%']);
  const glareY = useTransform(springY, [-1, 1], ['0%', '100%']);
  const prefersReducedMotion = useReducedMotion();

  function handlePointerMove(event) {
    if (prefersReducedMotion || !cardRef.current) return;
    const bounds = cardRef.current.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  }

  function resetPointer() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const style = {
    '--toolkit-bg': card.bg,
    '--toolkit-text': card.textColor,
    '--toolkit-pill-bg': card.pillBg,
    rotateX: prefersReducedMotion ? 0 : rotateX,
    rotateY: prefersReducedMotion ? 0 : rotateY,
    transformStyle: 'preserve-3d',
    '--glare-x': glareX,
    '--glare-y': glareY,
  };

  return (
    <motion.article
      className="toolkit-card"
      onMouseLeave={resetPointer}
      onMouseMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerMove={handlePointerMove}
      ref={cardRef}
      style={style}
      variants={cardVariants}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
    >
      <div aria-hidden="true" className="toolkit-card-glare" />
      <div className="toolkit-card-top">
        <span className="toolkit-number">{card.number}</span>
        <span aria-hidden="true" className="toolkit-card-mark">✳</span>
      </div>
      <div className="toolkit-card-content">
        <h3>{card.category}</h3>
        <ul aria-label={`${card.category} tools`} className="toolkit-pills">
          {card.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </div>
    </motion.article>
  );
}

function Toolkit() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section aria-labelledby="toolkit-heading" className="toolkit-section" id="stack">
      <div className="toolkit-inner">
        <header className="toolkit-heading">
          <ScrollReveal><p className="toolkit-eyebrow">TOOLS I WORK WITH</p></ScrollReveal>
          <ScrollReveal className="scroll-reveal-mask" delay={0.1} yOffset={42}><h2 id="toolkit-heading">PRACTICAL EVOLVING TOOLKIT.</h2></ScrollReveal>
        </header>
        <motion.div
          className="toolkit-grid"
          initial="hidden"
          variants={{ visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.1 } } }}
          viewport={{ once: true, amount: 0.12 }}
          whileInView="visible"
        >
          {toolkit.map((card) => <TiltCard card={card} key={card.number} />)}
        </motion.div>
      </div>
    </section>
  );
}

export default Toolkit;
