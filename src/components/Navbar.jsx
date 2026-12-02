import { useEffect, useId, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { createLiquidGlassDataUrl } from '../utils/liquidGlassMap.js';

const sectionLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function Navbar({ onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const { scrollY } = useScroll();
  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const filterId = `liquid-glass-${generatedId}`;
  const menuButtonRef = useRef(null);
  const navbarRef = useRef(null);
  const filterRef = useRef(null);
  const mapImageRef = useRef(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest < 80) {
      setIsVisible(true);
    } else if (latest > previous && latest > 100) {
      setIsVisible(false);
    } else if (latest < previous) {
      setIsVisible(true);
    }
  });

  useEffect(() => {
    const navbar = navbarRef.current;
    const filter = filterRef.current;
    const mapImage = mapImageRef.current;
    if (!navbar || !filter || !mapImage) return undefined;

    const isChromium = /Chrome|Chromium|Edg/.test(navigator.userAgent);
    const supportsSvgBackdrop = typeof CSS !== 'undefined'
      && typeof CSS.supports === 'function'
      && CSS.supports('backdrop-filter', `url(#${filterId})`)
      && isChromium;
    if (!supportsSvgBackdrop) return undefined;

    const transparencyPreference = window.matchMedia?.(
      '(prefers-reduced-transparency: reduce)',
    );
    let resizeObserver;
    let previousSize = '';

    function updateOpticalMap() {
      if (transparencyPreference?.matches) {
        navbar.style.removeProperty('backdrop-filter');
        navbar.style.removeProperty('-webkit-backdrop-filter');
        previousSize = '';
        return;
      }

      const width = Math.round(navbar.getBoundingClientRect().width);
      const height = Math.round(navbar.getBoundingClientRect().height);
      if (width < 1 || height < 1) return;
      const pixelRatio = Math.min(Math.max(window.devicePixelRatio || 1, 1), 2);
      const sizeKey = `${width}x${height}@${pixelRatio}`;
      if (sizeKey === previousSize) return;

      const mapWidth = Math.round(width * pixelRatio);
      const mapHeight = Math.round(height * pixelRatio);
      const dataUrl = createLiquidGlassDataUrl(mapWidth, mapHeight, {
        bezel: mapHeight * 0.14,
        strength: 0.58,
      });
      if (!dataUrl) return;

      filter.setAttribute('width', String(width));
      filter.setAttribute('height', String(height));
      mapImage.setAttribute('width', String(width));
      mapImage.setAttribute('height', String(height));
      mapImage.setAttribute('href', dataUrl);
      navbar.style.setProperty(
        'backdrop-filter',
        `blur(1px) url(#${filterId}) brightness(1.06)`,
      );
      navbar.style.setProperty(
        '-webkit-backdrop-filter',
        `blur(1px) url(#${filterId}) brightness(1.06)`,
      );
      previousSize = sizeKey;
    }

    updateOpticalMap();
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(updateOpticalMap);
      resizeObserver.observe(navbar);
    } else {
      window.addEventListener('resize', updateOpticalMap);
    }
    transparencyPreference?.addEventListener('change', updateOpticalMap);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateOpticalMap);
      transparencyPreference?.removeEventListener('change', updateOpticalMap);
    };
  }, [filterId]);

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 8);
    }

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleMenuKeyDown(event) {
    if (event.key === 'Escape') {
      closeMenu();
      menuButtonRef.current?.focus();
    }
  }

  return (
    <motion.header
      animate={{ y: isVisible ? '0%' : '-130%', opacity: isVisible ? 1 : 0 }}
      className="site-header"
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg
        aria-hidden="true"
        className="liquid-glass-definitions"
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
          height="46"
          id={filterId}
          primitiveUnits="userSpaceOnUse"
          ref={filterRef}
          width="1"
          x="0"
          y="0"
        >
          <feImage
            height="46"
            preserveAspectRatio="none"
            ref={mapImageRef}
            result="displacement-map"
            width="1"
            x="0"
            y="0"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="displacement-map"
            scale="24"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div
        className="navbar-shell glass-surface"
        data-scrolled={isScrolled ? 'true' : 'false'}
        ref={navbarRef}
      >
        <a aria-label="Sohail.dev home" className="navbar-brand" href="/#top" onClick={(event) => {
          if (onNavigate) {
            event.preventDefault();
            onNavigate('/');
          }
        }}>
          <span className="navbar-brand-desktop">Sohail.dev</span>
          <span className="navbar-brand-mobile">SOHAIL</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className={`navbar-navigation${isMenuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          onKeyDown={handleMenuKeyDown}
        >
          {sectionLinks.map(({ label, href }) => (
            <a
              className="navbar-link"
              href={`/${href}`}
              key={label}
              onClick={closeMenu}
            >
              <span className="navbar-link-mask">
                <span className="navbar-link-roller">
                  <span>{label}</span>
                  <span aria-hidden="true" className="navbar-link-duplicate">{label}</span>
                </span>
              </span>
            </a>
          ))}
          <a
            className="navbar-link"
            href="/tools"
            onClick={(event) => {
              closeMenu();
              if (onNavigate) {
                event.preventDefault();
                onNavigate('/tools');
              }
            }}
          >
            <span className="navbar-link-mask">
              <span className="navbar-link-roller">
                <span>Tools</span>
                <span aria-hidden="true" className="navbar-link-duplicate">Tools</span>
              </span>
            </span>
          </a>
        </nav>

        <div className="navbar-actions">
          <a className="navbar-cta navbar-contact-cta" href="/#contact" onClick={closeMenu}>
            Let&apos;s Talk
          </a>
          <button
            aria-controls="primary-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="navbar-menu-toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            ref={menuButtonRef}
            type="button"
          >
            <span aria-hidden="true" className="navbar-menu-icon" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}

export default Navbar;
