import { motion, useReducedMotion } from 'framer-motion';
import ToolsBento from './ToolsBento.jsx';
import './ToolsPage.css';

function ToolsPage({ onBack }) {
  const prefersReducedMotion = useReducedMotion();
  const backLink = (event) => {
    if (onBack) {
      event.preventDefault();
      onBack();
    }
  };

  return (
    <div className="tools-page">
      <header className="tools-page-header">
        <a aria-label="Sohail Alam home" className="tools-page-brand" href="/" onClick={backLink}>Sohail Alam<span>.</span></a>
        <a className="tools-page-back" href="/" onClick={backLink}>
          <span aria-hidden="true">{'\u2190'}</span> Back to Portfolio
        </a>
      </header>
      <motion.main
        className="tools-page-main"
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <section aria-labelledby="tools-page-heading" className="tools-page-intro">
          <p className="tools-page-eyebrow"><i /> 100% CLIENT-SIDE <span>•</span> ZERO DATA STORED</p>
          <h1 id="tools-page-heading">FREE BROWSER<br />TOOLS<span>.</span></h1>
          <p className="tools-page-subtitle">Fast, privacy-first utilities engineered for developers and creators.</p>
        </section>
        <ToolsBento />
      </motion.main>
      <footer className="tools-page-footer">
        <p>Built by Sohail Alam</p>
        <a href="/" onClick={backLink}>Back to Main Portfolio <span aria-hidden="true">{'\u2191'}</span></a>
      </footer>
    </div>
  );
}

export default ToolsPage;
