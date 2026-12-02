import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { profile } from '../data/profile.js';
import { contactInputLimits, sanitizeContactInput } from '../utils/sanitize.js';
import { getSafeLinkProps } from '../utils/url.js';
import './Contact.css';
import ScrollReveal from './ScrollReveal.jsx';

const EMAIL = profile.email;
const WEB3FORMS_ACCESS_KEY = '962c229e-57df-483d-a110-b31937394c02';
const COOLDOWN_SECONDS = 30;
const contactNeeds = ['Full-Stack App', 'Frontend UI', 'Backend API', 'UI/UX Design'];
const tickerText = "LET'S BUILD TOGETHER — FULL-STACK ENGINEERING — UI/UX DESIGN — OPEN FOR WORK —";
const footerLinks = [
  ['Work', '#work'],
  ['Services', '#services'],
  ['Toolkit', '#stack'],
  ['About', '#about'],
  ['FAQ', '#faq'],
  ['Free Tools \u2197', '/tools'],
];

function validateContact(input) {
  const values = sanitizeContactInput(input);
  if (!values) {
    return { values: null, errors: { inquiryType: 'Choose what you need.' } };
  }
  const errors = {};
  if (!values.name) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address.';
  if (!values.message) errors.message = 'Tell me a little about your project.';
  return { values, errors };
}

function Contact() {
  const [values, setValues] = useState({ name: '', email: '', inquiryType: '', message: '', website: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [isCopied, setIsCopied] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const cooldownTimer = useRef(null);
  const copyTimer = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const github = getSafeLinkProps(profile.githubUrl);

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

  useEffect(() => () => {
    window.clearInterval(cooldownTimer.current);
    window.clearTimeout(copyTimer.current);
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus('');
  }

  function beginCooldown(seconds = COOLDOWN_SECONDS) {
    window.clearInterval(cooldownTimer.current);
    const duration = Math.max(1, Math.min(Math.ceil(seconds), 3600));
    setCooldown(duration);
    cooldownTimer.current = window.setInterval(() => {
      setCooldown((current) => {
        if (current <= 1) {
          window.clearInterval(cooldownTimer.current);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return duration;
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setIsCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setIsCopied(false), 2500);
    } catch {
      setStatus('Clipboard unavailable. Select the email address to copy it.');
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting || cooldown > 0) return;
    const result = validateContact(values);
    setErrors(result.errors);
    if (Object.keys(result.errors).length) {
      setStatus('Please correct the highlighted fields.');
      return;
    }
    if (result.values.website) {
      setStatus('Thanks. Your message could not be sent.');
      return;
    }

    setIsSubmitting(true);
    setStatus('Sending your message...');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: result.values.name,
          email: result.values.email,
          subject: `Portfolio inquiry: ${result.values.inquiryType}`,
          inquiry_type: result.values.inquiryType,
          message: result.values.message,
          botcheck: result.values.website,
        }),
      });
      const delivery = await response.json();
      if (!response.ok || !delivery.success) {
        setStatus('Your message could not be sent. Please try again or email me directly.');
      } else {
        setValues({ name: '', email: '', inquiryType: '', message: '', website: '' });
        beginCooldown();
        setStatus("Message sent! I'll get back to you soon.");
      }
    } catch {
      setStatus('Connection issue. Please try again or email me directly.');
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldError = (field) => errors[field]
    ? <span className="contact-error" id={`contact-${field}-error`}>{errors[field]}</span>
    : null;

  return (
    <section aria-labelledby="contact-heading" className="contact-section" id="contact">
      <div className="contact-inner">
        <ScrollReveal className="contact-cta-reveal" yOffset={40} scale={0.95}><div className="contact-cta-card">
          <div className="contact-pitch">
            <span className="contact-availability"><i /> AVAILABLE FOR PROJECTS &amp; ROLES</span>
            <motion.h2
              id="contact-heading"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              LET&apos;S BUILD SOMETHING GREAT.
            </motion.h2>
            <p className="contact-intro">
              Have a project in mind, need a full-stack developer, or just want to say hi? Drop a message or copy my email below.
            </p>
            <button aria-live="polite" className="contact-copy-email" onClick={copyEmail} type="button">
              <span>{isCopied ? 'Copied to Clipboard! ✓' : EMAIL}</span>
              <span aria-hidden="true">{isCopied ? '✓' : '▢'}</span>
            </button>
          </div>

          <form className="contact-form-card" noValidate onSubmit={handleSubmit}>
            <div aria-hidden="true" className="contact-honeypot">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input autoComplete="off" id="contact-website" name="website" onChange={updateField} tabIndex={-1} value={values.website} />
            </div>
            <div className="contact-fields-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input autoComplete="name" aria-describedby={errors.name ? 'contact-name-error' : undefined} aria-invalid={Boolean(errors.name)} id="contact-name" maxLength={contactInputLimits.name} name="name" onChange={updateField} placeholder="Name" required value={values.name} />
                {fieldError('name')}
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">Your Email</label>
                <input autoComplete="email" aria-describedby={errors.email ? 'contact-email-error' : undefined} aria-invalid={Boolean(errors.email)} id="contact-email" maxLength={contactInputLimits.email} name="email" onChange={updateField} placeholder="you@example.com" required type="email" value={values.email} />
                {fieldError('email')}
              </div>
            </div>

            <fieldset className="contact-inquiry-field">
              <legend>What do you need?</legend>
              <div className="contact-inquiry-pills">
                {contactNeeds.map((type) => (
                  <label className={`contact-inquiry-pill${values.inquiryType === type ? ' is-selected' : ''}`} key={type}>
                    <input checked={values.inquiryType === type} name="inquiryType" onChange={updateField} type="radio" value={type} />
                    {type}
                  </label>
                ))}
              </div>
              {fieldError('inquiryType')}
            </fieldset>

            <div className="contact-field">
              <label htmlFor="contact-message">Tell me about your project...</label>
              <textarea aria-describedby={errors.message ? 'contact-message-error' : undefined} aria-invalid={Boolean(errors.message)} id="contact-message" maxLength={contactInputLimits.message} name="message" onChange={updateField} placeholder="A few details about what you're working on..." required rows="4" value={values.message} />
              {fieldError('message')}
            </div>

            <button className="contact-submit" disabled={isSubmitting || cooldown > 0} type="submit">
              {isSubmitting ? 'Sending...' : cooldown > 0 ? `Try again in ${cooldown}s` : <>Send Message {'\u2197'}</>}
            </button>
            <AnimatePresence mode="wait">
              {status && (
                <motion.p
                  aria-live="polite"
                  animate={{ opacity: 1, y: 0 }}
                  className="contact-form-status"
                  exit={{ opacity: 0, y: -5 }}
                  initial={{ opacity: 0, y: 5 }}
                  key={status}
                  role="status"
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                >{status}</motion.p>
              )}
            </AnimatePresence>
          </form>
        </div></ScrollReveal>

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
              <div>
                {footerLinks.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
              </div>
            </nav>

            <div className="mega-footer-socials">
              <p className="mega-footer-label">ELSEWHERE</p>
              <div>
                {github && (
                  <motion.a {...github} whileHover={{ y: -4, scale: 1.04 }} transition={{ type: 'spring', stiffness: 360, damping: 18 }}>
                    GitHub <span aria-hidden="true">{'\u2197'}</span>
                  </motion.a>
                )}
                {profile.linkedinUrl && (
                  <motion.a href={profile.linkedinUrl} rel="noreferrer" target="_blank" whileHover={{ y: -4, scale: 1.04 }} transition={{ type: 'spring', stiffness: 360, damping: 18 }}>
                    LinkedIn <span aria-hidden="true">{'\u2197'}</span>
                  </motion.a>
                )}
                <motion.a href={`mailto:${EMAIL}`} whileHover={{ y: -4, scale: 1.04 }} transition={{ type: 'spring', stiffness: 360, damping: 18 }}>Email</motion.a>
                <motion.a href="/tools" whileHover={{ y: -4, scale: 1.04 }} transition={{ type: 'spring', stiffness: 360, damping: 18 }}>
                  Free Tools <span aria-hidden="true">{'\u2197'}</span>
                </motion.a>
              </div>
            </div>
          </div>

          <motion.div aria-label="Sohail Alam" className="mega-footer-wordmark" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={{ visible: { transition: { staggerChildren: 0.045 } } }}>
            {'SOHAIL ALAM.'.split('').map((letter, index) => (
              <motion.span
                aria-hidden="true"
                key={`${letter}-${index}`}
                style={letter === ' ' ? { width: '0.28em' } : undefined}
                variants={{ hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0, transition: { duration: prefersReducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] } } }}
                whileHover={letter === ' ' ? undefined : { y: -14, color: '#F46A25' }}
                transition={{ type: 'spring', stiffness: 420, damping: 14 }}
              >{letter === ' ' ? '\u00a0' : letter}</motion.span>
            ))}
          </motion.div>

          <div className="mega-footer-bottom">
            <p>{'\u00a9'} {new Date().getFullYear()} Sohail Alam. Designed &amp; Engineered from scratch.</p>
            <a href="#top">
              BACK TO TOP <span aria-hidden="true">{'\u2191'}</span>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
