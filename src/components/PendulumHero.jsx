import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import './PendulumHero.css';

const slides = [
  {
    category: 'Full-Stack',
    badge: 'FS',
    headline: 'I BUILD\nFOR THE WEB.',
    subtext: 'END-TO-END WEB SOLUTIONS • SCALABLE & FAST',
    bg: '#EAE5DC',
    textColor: '#18181B',
    fontFamily: 'display',
  },
  {
    category: 'Frontend',
    badge: 'FE',
    headline: 'INTERFACES\nWITH IMPACT.',
    subtext: 'REACT • VITE • INTERACTIVE UI & MOTION',
    bg: '#EAE5DC',
    textColor: '#18181B',
    fontFamily: 'rounded',
  },
  {
    category: 'Backend',
    badge: 'BE',
    headline: 'SYSTEMS\nTHAT SCALE.',
    subtext: 'APIS • DATABASES • HIGH-PERFORMANCE ARCHITECTURE',
    bg: '#EAE5DC',
    textColor: '#18181B',
    fontFamily: 'technical',
  },
  {
    category: 'Design',
    badge: 'UX',
    headline: 'DESIGN\nTHAT FEELS RIGHT.',
    subtext: 'INTUITIVE INTERFACES • THOUGHTFUL USER EXPERIENCE',
    bg: '#EAE5DC',
    textColor: '#18181B',
    fontFamily: 'editorial',
  },
  {
    category: 'Projects',
    badge: '20+',
    headline: 'IDEAS MADE\nINTO PRODUCTS.',
    subtext: 'PRODUCTION APPS • PROVEN TRACK RECORD',
    bg: '#EAE5DC',
    textColor: '#18181B',
    fontFamily: 'pixel',
  },
];

const slideStyle = (slide) => ({
  '--slide-bg': slide.bg,
  '--slide-text': slide.textColor,
});

function Slide({ slide }) {
  return (
    <section aria-label={`${slide.category} portfolio slide`} className="pendulum-slide" data-font={slide.fontFamily} style={slideStyle(slide)}>
      <h1 className="pendulum-headline">{slide.headline}</h1>
      <p className="pendulum-subtext">{slide.subtext}</p>
    </section>
  );
}

function PendulumHero() {
  const [transition, setTransition] = useState({ activeIndex: 0, nextIndex: 1, direction: 1 });
  const transitionRef = useRef(transition);
  const [viewport, setViewport] = useState({ width: 1440, height: 900 });
  const swingPhase = useMotionValue(68);
  const rotation = useTransform(swingPhase, (value) => `${-value}deg`);
  const clipPath = useTransform(swingPhase, (value) => {
    const radians = (value * Math.PI) / 180;
    const aspect = viewport.width / viewport.height;
    const bottomX = 50 - (Math.tan(radians) * 100) / aspect;
    return transitionRef.current.direction > 0
      ? `polygon(0% 0%, 50% 0%, ${bottomX}% 100%, 0% 100%)`
      : `polygon(50% 0%, 100% 0%, 100% 100%, ${bottomX}% 100%)`;
  });
  const incomingOpacity = useTransform(swingPhase, (value) => {
    const { direction } = transitionRef.current;
    const progress = direction > 0 ? (68 - value) / 136 : (value + 68) / 136;
    return Math.min(1, Math.max(0, progress / 0.12));
  });

  useEffect(() => {
    const updateViewport = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let controls;

    const swing = () => {
      if (cancelled) return;
      const { direction: currentDirection, nextIndex } = transitionRef.current;
      const from = currentDirection > 0 ? 68 : -68;
      const to = -from;
      controls = animate(swingPhase, to, {
        type: 'tween',
        duration: 3.4,
        ease: 'easeInOut',
        onComplete: () => {
          if (cancelled) return;
          const updatedTransition = {
            activeIndex: nextIndex,
            nextIndex: (nextIndex + 1) % slides.length,
            direction: -currentDirection,
          };
          transitionRef.current = updatedTransition;
          setTransition(updatedTransition);
          swingPhase.set(to + (currentDirection > 0 ? 0.01 : -0.01));
          swing();
        },
      });
    };

    swingPhase.set(transitionRef.current.direction > 0 ? 68 : -68);
    swing();
    return () => {
      cancelled = true;
      controls?.stop();
    };
  }, [swingPhase]);

  return (
    <main aria-label="Interactive portfolio hero" className="pendulum-hero" id="top">
      <div className="pendulum-layer pendulum-base" key={`base-${transition.activeIndex}`}>
        <Slide slide={slides[transition.activeIndex]} />
      </div>
      <motion.div className="pendulum-layer pendulum-incoming" style={{ clipPath, opacity: incomingOpacity }}>
        <Slide slide={slides[transition.nextIndex]} />
      </motion.div>
      <motion.div aria-hidden="true" className="pendulum-string" style={{ rotate: rotation }}>
        <span className="pendulum-rope" />
        <span className="pendulum-badge">{slides[transition.nextIndex].badge}</span>
      </motion.div>
      <span className="pendulum-sr-only" aria-live="polite">{slides[transition.activeIndex].category}</span>
    </main>
  );
}

export default PendulumHero;
