import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import './CustomCursor.css';

const interactiveSelector = 'a, button, [role="button"], .nav-item, input, textarea, select, [role="tab"], .services-trigger, .contact-inquiry-pill, .password-option, .faq-question, label:has(input)';
const projectSelector = '.project-card, .work-card, [data-cursor="VIEW"]';

function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [cursorState, setCursorState] = useState('default');
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 750, damping: 35, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 750, damping: 35, mass: 0.3 });

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const syncEnabled = () => setIsEnabled(media.matches);
    syncEnabled();
    media.addEventListener('change', syncEnabled);
    return () => media.removeEventListener('change', syncEnabled);
  }, []);

  useEffect(() => {
    if (!isEnabled) {
      document.body.classList.remove('custom-cursor-active');
      return undefined;
    }

    document.body.classList.add('custom-cursor-active');
    const handleMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setIsVisible(true);
      const target = event.target instanceof Element ? event.target : null;
      setCursorState(target?.closest(projectSelector) ? 'project' : target?.closest(interactiveSelector) ? 'interactive' : 'default');
    };
    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [isEnabled, x, y]);

  if (!isEnabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={`custom-cursor is-${cursorState}`}
      initial={{ opacity: 0, scale: 1 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isPressed && cursorState === 'interactive' ? 0.9 : cursorState === 'project' ? 1.15 : 1,
      }}
      transition={{ opacity: { duration: 0.18 }, scale: { type: 'spring', stiffness: 750, damping: 35, mass: 0.3 } }}
      style={{ left: springX, top: springY }}
    >
      {cursorState === 'interactive' ? (
        <svg aria-hidden="true" className="custom-cursor-icon custom-cursor-hand" shapeRendering="crispEdges" viewBox="0 0 16 16">
          <path d="M0 0h2v6h1V4h2v1h1V3h2v2h1V4h2v2h1v2h1v4h-1v2H5v-1H4v-2H3v-2H2V8H1V6H0z" fill="#FFFFFF" stroke="#111111" strokeLinejoin="miter" strokeWidth="1.2" />
        </svg>
      ) : cursorState === 'project' ? (
        <svg aria-hidden="true" className="custom-cursor-icon custom-cursor-magnifier" shapeRendering="crispEdges" viewBox="0 0 20 20">
          <path d="M4 0h6v1h2v2h2v6h-1v2h-2v2H5v-1H3v-2H1V4h1V2h2z" fill="#111111" />
          <path d="M4 2h5v1h2v2h1v4h-1v2H5v-1H3V9H2V5h1V3h1z" fill="#FFFFFF" />
          <path d="M5 4h4v1h1v1h1v3h-1v1H5V9H4V6h1z" fill="#FFFFFF" />
          <path d="M5 5h2v1h1v1H6V6H5z" fill="#FFFFFF" />
          <path d="M10 10h3v2h2v2h2v2h2v3h-3v-2h-2v-2h-2v-2h-2z" fill="#111111" />
          <path d="M11 11h1v2h2v2h2v2h1v1h-1v-1h-2v-2h-2v-2h-1z" fill="#FFFFFF" />
        </svg>
      ) : (
        <svg aria-hidden="true" className="custom-cursor-icon custom-cursor-arrow" shapeRendering="crispEdges" viewBox="0 0 16 16">
          <path d="M0 0h2v2h2v2h2v2h2v2h3v2h2v2h-4v4H8v-2H7v-2H6v-2H5V8H4V6H3V4H2V2H0z" fill="#FFFFFF" stroke="#111111" strokeLinejoin="miter" strokeWidth="1.2" />
        </svg>
      )}
    </motion.div>
  );
}

export default CustomCursor;
