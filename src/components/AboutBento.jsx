import { profile } from '../data/profile.js';

function AboutBento() {
  return (
    <section aria-labelledby="about-heading" className="content-section" id="about">
      <article className="about-card">
        <div>
          <p className="eyebrow">A little about me</p>
          <h2 id="about-heading">Frontend, backend, and the work between them.</h2>
        </div>
        <div className="about-copy">
          <p>
            I'm {profile.name}, a {profile.role.toLowerCase()} based in {profile.location}.
            I build web applications across frontend interfaces, backend services, and data layers.
          </p>
          <p>
            I'm open to internships, full-time roles, and freelance work. My current
            projects include React interfaces, Node.js services, and MongoDB-backed applications.
          </p>
        </div>
      </article>
    </section>
  );
}

export default AboutBento;
