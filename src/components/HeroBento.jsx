import { profile } from '../data/profile.js';
import { getSafeLinkProps } from '../utils/url.js';

function HeroBento() {
  const githubLink = getSafeLinkProps(profile.githubUrl);
  const resumeLink = getSafeLinkProps(profile.resumePath);
  const linkedinLink = getSafeLinkProps(profile.linkedinUrl);

  return (
    <section aria-labelledby="hero-heading" className="hero-bento">
      <div className="hero-intro bento-card">
        <p className="eyebrow">{profile.role}</p>
        <h1 id="hero-heading">I build web experiences from interface to server.</h1>
        <p className="hero-summary">
          I'm {profile.name}, a developer based in {profile.location}.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore Projects
          </a>
          {resumeLink && (
            <a className="button button-secondary" download href={resumeLink.href}>
              Download Resume
            </a>
          )}
        </div>
      </div>

      <aside aria-label="Profile summary" className="hero-profile bento-card">
        <span className="availability-pill">
          <span aria-hidden="true" className="availability-indicator" />
          {profile.availability}
        </span>
        <div className="profile-monogram" aria-hidden="true">SA</div>
        <p className="profile-name">{profile.name}</p>
        <p className="profile-role">{profile.role}</p>
        <p className="profile-location">{profile.location}</p>
        <div aria-label="Social links" className="profile-links" role="group">
          {githubLink && (
            <a {...githubLink} className="text-link">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
          {linkedinLink && (
            <a {...linkedinLink} className="text-link">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </aside>
    </section>
  );
}

export default HeroBento;
