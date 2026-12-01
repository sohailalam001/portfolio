import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile.js';
import { contactInputLimits, inquiryTypes, sanitizeContactInput } from '../utils/sanitize.js';

const EMAIL = profile.email;
const COOLDOWN_SECONDS = 30;

function validateContact(input) {
  const sanitized = sanitizeContactInput(input);
  if (!sanitized) {
    return {
      values: null,
      errors: {
        name: 'Enter your name.',
        email: 'Enter a valid email address.',
        inquiryType: 'Choose an inquiry type.',
        message: 'Add a short message.',
      },
    };
  }

  const errors = {};
  if (!sanitized.name) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sanitized.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!sanitized.message) errors.message = 'Add a short message.';

  return { values: sanitized, errors };
}

function ContactBento() {
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    inquiryType: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [copyStatus, setCopyStatus] = useState('');
  const cooldownTimer = useRef(null);

  useEffect(() => () => window.clearInterval(cooldownTimer.current), []);

  function updateField(event) {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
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

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting || cooldown > 0) return;

    const result = validateContact(formValues);
    setErrors(result.errors);
    if (Object.keys(result.errors).length > 0) {
      setStatus('Please correct the highlighted fields.');
      return;
    }

    if (result.values.website) {
      setStatus('Thanks. Your message could not be sent.');
      return;
    }

    setIsSubmitting(true);
    setStatus('Sending your message…');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.values),
      });

      if (response.status === 429) {
        const retryAfter = Number(response.headers.get('Retry-After')) || 60;
        const cooldownSeconds = beginCooldown(retryAfter);
        setStatus(`Please wait ${cooldownSeconds} seconds before trying again.`);
        return;
      }

      if (!response.ok) {
        setStatus('Your message could not be sent. Please try again or email me directly.');
        return;
      }

      setFormValues({ name: '', email: '', inquiryType: '', message: '', website: '' });
      beginCooldown();
      setStatus('Message sent. Thank you for reaching out.');
    } catch {
      setStatus('Connection issue. Please try again or email me directly.');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus('Copy unavailable. Select the email address to copy it.');
    }
  }

  const fieldError = (field) => errors[field]
    ? <span className="field-error" id={`${field}-error`}>{errors[field]}</span>
    : null;

  return (
    <section aria-labelledby="contact-heading" className="content-section" id="contact">
      <div className="section-heading">
        <p className="eyebrow">Get in touch</p>
        <h2 id="contact-heading">Have a project or role in mind?</h2>
      </div>
      <div className="contact-layout">
        <aside aria-label="Contact details" className="contact-details">
          <p>
            I'm open to internships, full-time roles, and freelance conversations.
          </p>
          <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button className="button button-secondary copy-button" onClick={copyEmail} type="button">
            Copy email
          </button>
          <p aria-live="polite" className="form-status copy-status">{copyStatus}</p>
          <p className="contact-location">{profile.location}</p>
        </aside>

        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <p className="contact-privacy-note">
            Your message is sent to Sohail by email. Please don't include sensitive personal information.
          </p>
          <div aria-hidden="true" className="honeypot-field">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input
              autoComplete="off"
              id="contact-website"
              name="website"
              onChange={updateField}
              tabIndex={-1}
              value={formValues.website}
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-name">Name</label>
            <input
              autoComplete="name"
              aria-describedby={errors.name ? 'name-error' : undefined}
              aria-invalid={Boolean(errors.name)}
              id="contact-name"
              maxLength={contactInputLimits.name}
              name="name"
              onChange={updateField}
              required
              value={formValues.name}
            />
            {fieldError('name')}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email</label>
            <input
              autoComplete="email"
              aria-describedby={errors.email ? 'email-error' : undefined}
              aria-invalid={Boolean(errors.email)}
              id="contact-email"
              maxLength={contactInputLimits.email}
              name="email"
              onChange={updateField}
              required
              type="email"
              value={formValues.email}
            />
            {fieldError('email')}
          </div>

          <div className="form-field">
            <label htmlFor="contact-inquiry">Inquiry Type</label>
            <select
              aria-describedby={errors.inquiryType ? 'inquiryType-error' : undefined}
              aria-invalid={Boolean(errors.inquiryType)}
              id="contact-inquiry"
              name="inquiryType"
              onChange={updateField}
              required
              value={formValues.inquiryType}
            >
              <option value="">Choose a type</option>
              {inquiryTypes.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
            {fieldError('inquiryType')}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              aria-describedby={errors.message ? 'message-error' : undefined}
              aria-invalid={Boolean(errors.message)}
              id="contact-message"
              maxLength={contactInputLimits.message}
              name="message"
              onChange={updateField}
              required
              rows="5"
              value={formValues.message}
            />
            {fieldError('message')}
          </div>

          <button className="button button-primary" disabled={isSubmitting || cooldown > 0} type="submit">
            {isSubmitting ? 'Sending…' : cooldown > 0 ? `Try again in ${cooldown}s` : 'Send message'}
          </button>
          <p aria-live="polite" className="form-status" role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}

export default ContactBento;
