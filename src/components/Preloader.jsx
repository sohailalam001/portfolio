import { memo, useEffect, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import './Preloader.css';

const SESSION_KEY = 'sohail-portfolio-preloader-seen';
const SEGMENT_COUNT = 24;

function hasSeenPreloader() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function getBootMessage(progress) {
  if (progress >= 100) return '> SYSTEM READY. WELCOME.';
  if (progress >= 75) return '> CALIBRATING PENDULUM PHYSICS...';
  if (progress >= 50) return '> SYNCING AI & FULL-STACK ENGINE...';
  if (progress >= 25) return '> COMPILING REACT + VITE MODULES...';
  return '> BOOTING SOHAIL_OS v2.6...';
}

const PixelRobot = memo(function PixelRobot({ ready, prefersReducedMotion }) {
  const floatAnimation = prefersReducedMotion ? {} : { y: [-3, 3, -3] };
  const floatTransition = prefersReducedMotion ? {} : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' };

  return (
    <motion.svg
      aria-hidden="true"
      animate={floatAnimation}
      className={`preloader-robot${ready ? ' is-ready' : ''}`}
      transition={floatTransition}
      viewBox="0 0 160 164"
    >
      <motion.rect animate={prefersReducedMotion ? {} : { y: [7, 2, 7] }} transition={prefersReducedMotion ? {} : { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }} fill="#F3D34A" height="9" width="9" x="75" y="7" />
      <path d="M76 16h8v12h-8zM68 28h24v8H68z" fill="#EAE5DC" />
      <path d="M45 36h70v8h12v12h8v52h-8v12h-12v8H45v-8H33v-12h-8V56h8V44h12z" fill="#EAE5DC" />
      <path d="M33 60H17v32h16zM143 60h-16v32h16z" fill="#1D4ED8" />
      <path d="M41 52h78v48H41z" fill="#111113" />
      <path d="M47 58h66v36H47z" fill="#1D4ED8" />
      <motion.rect
        animate={prefersReducedMotion ? {} : { x: [49, 106, 49] }}
        transition={prefersReducedMotion ? {} : { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        fill={ready ? '#22C55E' : '#F3D34A'}
        height="28"
        width="5"
        x="49"
        y="62"
      />
      <motion.rect
        animate={prefersReducedMotion ? {} : { scaleY: [1, 0.12, 1, 1] }}
        style={{ transformOrigin: '72px 76px' }}
        transition={prefersReducedMotion ? {} : { duration: 2.2, repeat: Infinity, times: [0, 0.08, 0.16, 1], ease: 'easeInOut' }}
        fill={ready ? '#22C55E' : '#F3D34A'}
        height="17"
        width="7"
        x="69"
        y="68"
      />
      <motion.rect
        animate={prefersReducedMotion ? {} : { scaleY: [1, 0.12, 1, 1] }}
        style={{ transformOrigin: '96px 76px' }}
        transition={prefersReducedMotion ? {} : { duration: 2.2, repeat: Infinity, delay: 0.08, times: [0, 0.08, 0.16, 1], ease: 'easeInOut' }}
        fill={ready ? '#22C55E' : '#F3D34A'}
        height="17"
        width="7"
        x="93"
        y="68"
      />
      <path d="M73 84h14v5H73zM67 121h26v8H67zM57 129h46v8H57z" fill="#F46A25" />
      <path d="M49 137h62v8H49zM57 145h46v8H57z" fill="#EAE5DC" />
      <rect className="preloader-robot-pixel" fill="#F46A25" height="7" width="7" x="25" y="33" />
      <rect className="preloader-robot-pixel" fill="#1D4ED8" height="7" width="7" x="128" y="29" />
    </motion.svg>
  );
});

function Preloader() {
  const [isVisible, setIsVisible] = useState(() => !hasSeenPreloader());
  const [loadPercent, setLoadPercent] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const progress = useMotionValue(0);
  const percentage = useTransform(progress, (value) => `${Math.round(value).toString().padStart(2, '0')}%`);
  const prefersReducedMotion = useReducedMotion();
  const bootMessage = getBootMessage(loadPercent);

  useMotionValueEvent(progress, 'change', (value) => {
    setLoadPercent(Math.round(value));
  });

  useEffect(() => {
    if (!isVisible) return undefined;
    try {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Continue normally if session storage is unavailable.
    }

    let readyTimer;
    const controls = animate(progress, 100, {
      duration: prefersReducedMotion ? 0.15 : 1.4,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        setLoadPercent(100);
        setIsReady(true);
        readyTimer = window.setTimeout(() => setIsVisible(false), prefersReducedMotion ? 0 : 150);
      },
    });

    return () => {
      controls.stop();
      window.clearTimeout(readyTimer);
    };
  }, [isVisible, prefersReducedMotion, progress]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          aria-label="Loading Sohail Alam portfolio"
          aria-live="polite"
          className="portfolio-preloader"
          exit={{ y: '-100%' }}
          initial={{ y: 0 }}
          role="status"
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="preloader-badge">SOHAIL ALAM <i /> PORTFOLIO</span>
          <div className="preloader-boot-console">
            <PixelRobot prefersReducedMotion={prefersReducedMotion} ready={isReady} />
            <motion.span className="preloader-counter">{percentage}</motion.span>
            <div aria-live="polite" className="preloader-boot-log">
              <span className="preloader-log-prompt">&gt;</span>
              <span key={bootMessage}>{bootMessage.slice(2)}</span>
              {loadPercent < 100 && <i aria-hidden="true" className="preloader-log-cursor" />}
            </div>
            <div aria-label={`Loading progress ${loadPercent}%`} className="preloader-segmented-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={loadPercent}>
              {Array.from({ length: SEGMENT_COUNT }, (_, index) => (
                <i className={loadPercent >= ((index + 1) / SEGMENT_COUNT) * 100 ? 'is-filled' : ''} key={index} />
              ))}
            </div>
            <span className="preloader-console-foot">SOHAIL_OS <i /> BUILD {loadPercent.toString().padStart(3, '0')} / 100</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
