function PageIntro({ eyebrow, title, description }) {
  return (
    <header className="dedicated-page-intro">
      <p className="dedicated-page-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="dedicated-page-description">{description}</p>}
    </header>
  );
}

export default PageIntro;
