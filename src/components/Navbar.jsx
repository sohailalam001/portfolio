import { useRef, useState } from 'react';
import ThemeToggle from './ThemeToggle.jsx';

const sectionLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Services', href: '#services' },
  { label: 'Stack', href: '#stack' },
  { label: 'Tools', href: '#tools' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

function Navbar({ theme, onThemeToggle }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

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
    <header className="site-header">
      <div className="navbar-shell glass-surface">
        <a aria-label="Sohail.dev home" className="navbar-brand" href="#top">
          Sohail.dev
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
              href={href}
              key={label}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <a
            className="navbar-cta navbar-navigation-cta"
            href="#contact"
            onClick={closeMenu}
          >
            Hire Me
          </a>
        </nav>

        <div className="navbar-actions">
          <ThemeToggle onToggle={onThemeToggle} theme={theme} />
          <button
            aria-controls="primary-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="navbar-menu-toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            ref={menuButtonRef}
            type="button"
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
