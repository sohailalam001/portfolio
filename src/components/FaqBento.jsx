import { frequentlyAskedQuestions } from '../data/faq.js';

function FaqBento() {
  return (
    <section aria-labelledby="faq-heading" className="content-section" id="faq">
      <div className="section-heading">
        <p className="eyebrow">A few useful details</p>
        <h2 id="faq-heading">Frequently asked questions</h2>
      </div>
      <div className="faq-list">
        {frequentlyAskedQuestions.map((item) => (
          <details className="faq-item" key={item.id}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default FaqBento;
