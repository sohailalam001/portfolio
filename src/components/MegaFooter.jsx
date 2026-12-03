import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile.js';
import { getSafeLinkProps } from '../utils/url.js';
import './Contact.css';

const tickerText = "LET'S BUILD TOGETHER — FULL-STACK ENGINEERING — UI/UX DESIGN — OPEN FOR WORK —";
const footerLinks = [
  ['Home', '/'],
  ['Work', '/work'],
  ['Services', '/services'],
  ['About', '/about'],
  ['FAQ & Contact', '/contact'],
  ['Free Tools ↗', '/tools'],
];

function MegaFooter() {
  const [localTime, setLocalTime] = useState('');
  const github = getSafeLinkProps(profile.githubUrl);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateTime = () => setLocalTime(new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date()));
    updateTime();
    const timer = window.setInterval(updateTime, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="mega-footer">
      <div aria-hidden="true" className="mega-footer-ticker">
        <div className="mega-footer-ticker-track">
          {[0, 1, 2, 3].map((copy) => <span key={copy}>{tickerText}</span>)}
        </div>
      </div>

      <div className="mega-footer-grid">
        <div className="mega-footer-status">
          <p className="mega-footer-label">LOCAL TIME <span>{'\u2022'}</span> INDIA</p>
          <p aria-label="Local time in India" className="mega-footer-clock">{localTime || '--:-- --'} <span>IST</span></p>
          <p className="mega-footer-location"><i /> Based in India {'\u2022'} Available Worldwide</p>
        </div>

        <nav aria-label="Footer navigation" className="mega-footer-navigation">
          <p className="mega-footer-label">EXPLORE</p>
          <div>{footerLinks.map(([label, to]) => <Link to={to} key={label}>{label}</Link>)}</div>
        </nav>

        <div className="mega-footer-socials">
          <p className="mega-footer-label">ELSEWHERE</p>
          <div>
            {github && <motion.a {...github} whileHover={{ y: -4, scale: 1.04 }} transition={{ type: 'spring', stiffness: 360, damping: 18 }}>GitHub <span aria-hidden="true">↗</span></motion.a>}
            {profile.linkedinUrl && <motion.a href={profile.linkedinUrl} rel="noopener noreferrer" target="_blank" whileHover={{ y: -4, scale: 1.04 }} transition={{ type: 'spring', stiffness: 360, damping: 18 }}>LinkedIn <span aria-hidden="true">↗</span></motion.a>}
            <motion.a href={`mailto:${profile.email}`} whileHover={{ y: -4, scale: 1.04 }} transition={{ type: 'spring', stiffness: 360, damping: 18 }}>Email</motion.a>
            <Link to="/tools">Free Tools <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>

      <motion.div aria-label="Sohail Alam" className="mega-footer-wordmark" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={{ visible: { transition: { staggerChildren: 0.045 } } }}>
        {'SOHAIL ALAM.'.split('').map((letter, index) => (
          <motion.span
            aria-hidden="true"
            key={`${letter}-${index}`}
            style={letter === ' ' ? { width: '0.28em' } : undefined}
            variants={{ hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 60 }, visible: { opacity: 1, y: 0, transition: { duration: prefersReducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] } } }}
            whileHover={letter === ' ' ? undefined : { y: -14, color: '#F46A25' }}
            transition={{ type: 'spring', stiffness: 420, damping: 14 }}
          >{letter === ' ' ? '\u00a0' : letter}</motion.span>
        ))}
      </motion.div>

      <div className="mega-footer-bottom">
        <p>© {new Date().getFullYear()} Sohail Alam. Designed &amp; Engineered from scratch.</p>
        <Link to="/">BACK TO HOME <span aria-hidden="true">↑</span></Link>
      </div>
    </footer>
  );
}

export default MegaFooter;
