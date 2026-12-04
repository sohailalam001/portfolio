import Contact from '../components/Contact.jsx';
import FAQ from '../components/FAQ.jsx';
import PageIntro from './PageIntro.jsx';
import './DedicatedPage.css';
import './ContactPage.css';
import ScrollReveal from '../components/ScrollReveal.jsx';

function ContactPage() {
  return (
    <>
      <PageIntro
        description="Tell me what you are planning to build, where you need support, and what a successful launch looks like. I’ll reply with a practical next step."
        eyebrow="START A CONVERSATION"
        title="LET'S WORK TOGETHER."
      />
      <ScrollReveal><section aria-label="Availability and response details" className="contact-facts-section">
        <article><span>01 / RESPONSE</span><h2>Response Time: &lt; 24 Hours</h2><p>Typical response time for new inquiries.</p></article>
        <article><span>02 / LOCATION</span><h2>Location: India (IST)</h2><p>Remote Worldwide.</p></article>
      </section></ScrollReveal>
      <ScrollReveal><Contact /></ScrollReveal>
      <ScrollReveal><FAQ /></ScrollReveal>
    </>
  );
}

export default ContactPage;
