import { Link } from "react-router-dom";
import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import { PROFILE, PROJECTS } from "../data/profile";
import "./Footer.css";

function Footer() {
  const walfo = PROJECTS.find((p) => p.id === "walfo");
  const zenbot = PROJECTS.find((p) => p.id === "zenbot");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <span className="footer-monogram" aria-hidden="true">
                SM<span>.</span>
              </span>
              <div>
                <p className="footer-name">{PROFILE.name}</p>
                <p className="footer-meta">
                  {PROFILE.role} · {PROFILE.location}
                </p>
              </div>
            </div>
            <p className="footer-tagline">
              Designing reliable full-stack web applications, RESTful APIs, and
              applied AI systems.
            </p>
            <span className="chip chip-live">{PROFILE.availability}</span>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/skills">Skills</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/certificate">Certificates</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Live &amp; Connect</h3>
            <ul className="footer-list">
              {walfo && (
                <li>
                  <a href={walfo.liveDemo} target="_blank" rel="noopener noreferrer">
                    WALFO Live <ArrowUpRight size={13} />
                  </a>
                </li>
              )}
              {zenbot && (
                <li>
                  <a href={zenbot.liveDemo} target="_blank" rel="noopener noreferrer">
                    ZENBOT Live <ArrowUpRight size={13} />
                  </a>
                </li>
              )}
              <li>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a href={`mailto:${PROFILE.email}`}>
                  <Mail size={13} /> {PROFILE.email}
                </a>
              </li>
              <li>
                <a href={PROFILE.phoneHref}>
                  <Phone size={13} /> {PROFILE.phone}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.resumePdf}
                  download="Sharan M Resume.pdf"
                  className="footer-resume-link"
                >
                  <Download size={13} /> Download Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} {PROFILE.name}. All rights reserved.</p>
          <p className="footer-bottom-right">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
