import { profile } from '../data/profile.js';
import { getSafeLinkProps } from '../utils/url.js';

function HeroBento() {
  const githubLink = getSafeLinkProps(profile.githubUrl);
  const resumeLink = getSafeLinkProps(profile.resumePath);
  const linkedinLink = getSafeLinkProps(profile.linkedinUrl);

  return (
    <section aria-labelledby="hero-heading" className="hero-bento">
      <div className="hero-tile bento-card">
        <div className="hero-intro">
          <div className="hero-kicker">
            <p className="eyebrow">{profile.role}</p>
            <p className="hero-script">
              <span className="hero-script-english">Sohail Alam</span>
              <span aria-hidden="true" className="hero-script-japanese" lang="ja">
                ソハイル・アラム
              </span>
            </p>
          </div>
          <h1 id="hero-heading">
            I build web experiences <span>from interface to server.</span>
          </h1>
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

        <aside aria-label="Profile summary" className="hero-profile">
          <img
            alt="Portrait of Sohail Alam in a cinematic fantasy setting"
            className="hero-profile-image"
            fetchPriority="high"
            src="/assets/sohail-alam-portrait.jpeg"
          />
          <div className="hero-profile-content">
            <span className="availability-pill">
              <span aria-hidden="true" className="availability-indicator" />
              {profile.availability}
            </span>
            <div className="hero-profile-meta">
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
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default HeroBento;
