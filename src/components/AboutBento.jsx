import { profile } from '../data/profile.js';

function AboutBento() {
  return (
    <section aria-labelledby="about-heading" className="content-section" id="about">
      <article className="about-card">
        <div>
          <p className="eyebrow">A little about me</p>
          <h2 id="about-heading">I work across the whole stack.</h2>
        </div>
        <div className="about-copy">
          <p>
            I'm {profile.name}, a {profile.role.toLowerCase()} based in {profile.location}.
            I work with React and Vite in the browser, Node.js and Express on the server,
            and MongoDB Atlas for data.
          </p>
          <p>
            DevSprint brings those pieces together in a coding-learning platform with
            course paths, short lessons, OAuth sign-in, and cloud-backed progress. I'm
            open to internships, full-time roles, and freelance projects.
          </p>
        </div>
      </article>
    </section>
  );
}

export default AboutBento;
