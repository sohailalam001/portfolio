import { profile } from '../data/profile.js';
import { getSafeLinkProps } from '../utils/url.js';

function Footer() {
  const github = getSafeLinkProps(profile.githubUrl);

  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a className="footer-brand" href="#top">Sohail.dev</a>
        <p>Designed and built by {profile.name}.</p>
        {github && <a {...github} className="text-link">GitHub <span aria-hidden="true">↗</span></a>}
      </div>
    </footer>
  );
}

export default Footer;
