import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './FAQ.css';
import ScrollReveal from './ScrollReveal.jsx';

const faqs = [
  {
    question: 'Do you handle both UI/UX design and full-stack development?',
    answer: "Yes. I handle the complete product lifecycle—from wireframing and designing clean, modern interfaces to building the frontend in React and engineering the backend APIs and database. You don't need to hire a separate designer and developer.",
  },
  {
    question: 'What is your typical tech stack for building web applications?',
    answer: 'On the frontend, I specialize in React, Vite, modern JavaScript, and Framer Motion for smooth interactions. On the backend, I build scalable REST APIs using Node.js, Express, and databases like MongoDB and PostgreSQL.',
  },
  {
    question: 'Are you available for freelance projects or full-time roles?',
    answer: "I am currently open to select freelance projects, MVP builds, and full-time full-stack or frontend engineering opportunities. Feel free to reach out via the 'Let's Talk' section to discuss your timeline.",
  },
  {
    question: 'How long does it take to build a complete website or web app?',
    answer: 'A high-impact portfolio or landing page typically takes 1–2 weeks, while a full-stack web application with authentication, custom UI, and database integration usually takes 3–6 weeks depending on the scope.',
  },
  {
    question: 'Can you redesign or upgrade an existing website?',
    answer: "Absolutely. Whether your current site feels outdated, loads slowly, or lacks mobile responsiveness, I can revamp the UI/UX and rebuild it with clean, modern, and high-performance code.",
  },
  {
    question: 'How does our collaboration and communication process work?',
    answer: 'I keep things transparent and async-friendly. We start with a quick discovery call to align on goals, followed by design previews, weekly progress builds, and regular updates until launch.',
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const duration = prefersReducedMotion ? 0 : 0.35;

  return (
    <section aria-labelledby="faq-heading" className="faq-section" id="faq">
      <div className="faq-layout">
        <div className="faq-left-column">
          <header className="faq-header">
            <ScrollReveal><p className="faq-eyebrow">FAQ</p></ScrollReveal>
            <ScrollReveal className="scroll-reveal-mask" delay={0.1} yOffset={42}><motion.h2
              id="faq-heading"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              GOT QUESTIONS?
            </motion.h2></ScrollReveal>
            <ScrollReveal delay={0.18}><p className="faq-subtitle">Everything you need to know about my process, tech stack, and availability.</p></ScrollReveal>
          </header>

          <ScrollReveal scale={0.97}><aside className="faq-contact-card">
            <span aria-hidden="true" className="faq-contact-mark">?</span>
            <h3>Still have a specific question?</h3>
            <p>Let&apos;s chat about your project idea or role.</p>
            <Link
              className="faq-contact-link"
              to="/contact"
            >
              Let's Talk <span aria-hidden="true">↗</span>
            </Link>
          </aside></ScrollReveal>
        </div>

        <motion.div aria-label="Frequently asked questions" className="faq-accordion-list" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-answer-${index + 1}`;

            return (
              <motion.article
                variants={{ hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
                animate={{
                  borderColor: isOpen ? '#1D4ED8' : 'rgba(255, 255, 255, 0.12)',
                  backgroundColor: isOpen ? '#1b1f2a' : '#18181B',
                }}
                className={`faq-card${isOpen ? ' is-open' : ''}`}
                key={item.question}
                onHoverStart={() => setOpenIndex(index)}
                transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3>
                  <button
                    aria-controls={panelId}
                    aria-expanded={isOpen}
                    className="faq-question"
                    id={`faq-question-${index + 1}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    type="button"
                  >
                    <span className="faq-question-text">{item.question}</span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      className="faq-toggle"
                      transition={{ duration, ease: 'easeInOut' }}
                    >+</motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      animate={{ height: 'auto', opacity: 1 }}
                      className="faq-answer-wrap"
                      exit={{ height: 0, opacity: 0 }}
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      key={panelId}
                      aria-labelledby={`faq-question-${index + 1}`}
                      role="region"
                      transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="faq-answer">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default FAQ;
