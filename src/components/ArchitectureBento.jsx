import { useState } from 'react';

const requestFlow = [
  {
    title: 'React + Vite Client',
    detail: 'The DevSprint browser interface.',
  },
  {
    title: 'Same-Origin Vercel Serverless API (/api)',
    detail: 'Requests stay on the app origin.',
  },
  {
    title: 'Auth Middleware (JWT + Google OAuth)',
    detail: 'Handles authentication before protected data access.',
  },
  {
    title: 'MongoDB Atlas (sprint DB)',
    detail: 'Stores sprint application data.',
  },
];

const engineeringCases = [
  {
    title: 'Eliminating cross-origin CORS',
    detail: 'The client calls a same-origin serverless API instead of a separate API host.',
  },
  {
    title: 'Shimmer skeleton loaders',
    detail: 'Loading placeholders keep page structure visible while content is being fetched.',
  },
  {
    title: 'LocalStorage-to-cloud progress sync',
    detail: 'Progress can move between local browser storage and the cloud-backed app.',
  },
];

function ArchitectureBento() {
  const [selectedStep, setSelectedStep] = useState(0);

  return (
    <section aria-labelledby="architecture-heading" className="content-section" id="architecture">
      <div className="section-heading">
        <p className="eyebrow">DevSprint · under the hood</p>
        <h2 id="architecture-heading">A request path with clear boundaries.</h2>
      </div>
      <div className="architecture-card">
        <h3 className="architecture-title">Request flow</h3>
        <ol aria-label="DevSprint request flow" className="architecture-flow">
          {requestFlow.map((step, index) => (
            <li className="architecture-step" key={step.title}>
              <button
                aria-pressed={selectedStep === index}
                className={`architecture-node${selectedStep === index ? ' is-selected' : ''}`}
                onClick={() => setSelectedStep(index)}
                type="button"
              >
                <strong>{step.title}</strong>
                <span>{step.detail}</span>
              </button>
            </li>
          ))}
        </ol>
        <p aria-live="polite" className="architecture-selection" role="status">
          Selected step: <strong>{requestFlow[selectedStep].title}</strong>
        </p>
        <h3 className="architecture-title engineering-title">Engineering details</h3>
        <div className="engineering-cases">
          {engineeringCases.map((item) => (
            <article className="engineering-case" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ArchitectureBento;
