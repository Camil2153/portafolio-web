import { profile } from "../../data/profile";
import "./site-footer.scss";

const SiteFooter = ({ variant = "default" }) => {
  return (
    <footer className={`site-footer site-footer--${variant}`}>
      <div className="site-footer__inner">
        <div className="site-footer__line" />
        <div className="site-footer__lead">
          <span className="site-footer__eyebrow">Cierre</span>
          <p>{profile.footerTagline || "Interfaces con criterio visual, técnico y humano."}</p>
        </div>
        <div className="site-footer__links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.cvUrl}>CV</a>
        </div>
        <p className="site-footer__copyright">
          © {new Date().getFullYear()} {profile.shortName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default SiteFooter;
