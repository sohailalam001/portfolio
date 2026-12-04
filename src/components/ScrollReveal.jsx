import { motion, useReducedMotion } from 'framer-motion';
import './ScrollReveal.css';

const ease = [0.22, 1, 0.36, 1];

function ScrollReveal({ children, delay = 0, yOffset = 24, duration = 0.58, scale, className, ...props }) {
  const prefersReducedMotion = useReducedMotion();
  const hidden = {
    opacity: 0,
    y: prefersReducedMotion ? 0 : yOffset,
    ...(scale ? { scale: prefersReducedMotion ? 1 : scale } : {}),
  };
  const visible = { opacity: 1, y: 0, ...(scale ? { scale: 1 } : {}) };

  return (
    <motion.div
      className={className ? `scroll-reveal ${className}` : 'scroll-reveal'}
      initial={hidden}
      whileInView={visible}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : duration, delay: prefersReducedMotion ? 0 : delay, ease }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default ScrollReveal;
