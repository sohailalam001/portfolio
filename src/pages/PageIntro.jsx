import ScrollReveal from '../components/ScrollReveal.jsx';

function PageIntro({ eyebrow, title, description }) {
  return (
    <ScrollReveal className="dedicated-page-intro-reveal">
    <header className="dedicated-page-intro">
      <p className="dedicated-page-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="dedicated-page-description">{description}</p>}
    </header>
    </ScrollReveal>
  );
}

export default PageIntro;
