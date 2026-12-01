import { services } from '../data/services.js';

function ServicesBento() {
  return (
    <section aria-labelledby="services-heading" className="content-section" id="services">
      <div className="section-heading">
        <p className="eyebrow">Ways to work together</p>
        <h2 id="services-heading">Freelance services</h2>
      </div>
      <div className="services-grid">
        {services.map((service, index) => (
          <article className="service-card" key={service.id}>
            <span aria-hidden="true" className="service-index">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ServicesBento;
