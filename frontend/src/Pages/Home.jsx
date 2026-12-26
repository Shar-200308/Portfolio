import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Eye,
  GraduationCap,
  Mail,
} from "lucide-react";
import {
  EDUCATION,
  EXPERIENCE,
  HIGHLIGHTS,
  PROFILE,
  PROJECTS,
} from "../data/profile";
import "./Home.css";

function GitHubIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function Home() {
  const walfo = PROJECTS.find((p) => p.id === "walfo");
  const experience = EXPERIENCE[0];

  return (
    <div className="home-page">
      {/* ===== Hero Bento Spread ===== */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="chip chip-live hero-status">
                {PROFILE.availability} · Chennai, IN
              </span>

              <h1 className="hero-name">{PROFILE.name}</h1>

              <p className="hero-headline">
                Software Engineer crafting scalable web &amp; <em>AI</em>{" "}
                systems.
              </p>

              <p className="hero-bio">{PROFILE.shortBio}</p>

              <div className="hero-cta-row">
                <Link to="/projects" className="btn btn-primary">
                  <span>Explore Projects</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <Eye size={16} />
                  <span>View Resume</span>
                </a>
                {walfo && (
                  <a
                    href={walfo.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-accent"
                  >
                    <span>WALFO Live</span>
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>

              <div className="hero-socials" aria-label="Direct contact links">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                >
                  <LinkedInIcon size={15} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hero-social-link"
                >
                  <Mail size={15} />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </div>

            <aside className="hero-media" aria-label="Portrait and focus summary">
              <figure className="portrait-card ed-card">
                <div className="portrait-frame">
                  <img
                    src={PROFILE.photo}
                    alt={`${PROFILE.name}, ${PROFILE.role}`}
                    className="portrait-img"
                  />
                </div>
                <figcaption className="portrait-caption">
                  <span className="portrait-degree">M.C.A. &apos;26 · Sathyabama</span>
                  <span className="portrait-location">Chennai, IN</span>
                </figcaption>
              </figure>

              <div className="portrait-stats">
                <div className="portrait-stat ed-card">
                  <span className="portrait-stat-label">Full-Stack</span>
                  <span className="portrait-stat-value">
                    Python · Django · React
                  </span>
                </div>
                <div className="portrait-stat ed-card">
                  <span className="portrait-stat-label">Applied AI</span>
                  <span className="portrait-stat-value">LLM · RAG · NLP</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ===== Highlights Metrics Strip ===== */}
      <section className="metrics-section" aria-label="Key milestones">
        <div className="container">
          <div className="metrics-grid">
            {HIGHLIGHTS.map((item, idx) => (
              <div key={item.label} className="metric-card ed-card">
                <span className="metric-index">0{idx + 1}</span>
                <p className="metric-value">{item.value}</p>
                <p className="metric-label">{item.label}</p>
                <p className="metric-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Featured Work Spotlight ===== */}
      <section className="home-band" aria-labelledby="featured-work-heading">
        <div className="container">
          <div className="band-header">
            <div>
              <span className="eyebrow">01 / Selected Work</span>
              <h2 id="featured-work-heading" className="band-title">
                Featured <em>Projects</em>
              </h2>
            </div>
            <Link to="/projects" className="band-link">
              <span>All Projects</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="work-bento-grid">
            {PROJECTS.map((project, idx) => (
              <article key={project.id} className="work-card ed-card">
                <div className="work-card-top">
                  <span className="work-number">{project.number}</span>
                  <div className="work-badges">
                    <span className="chip chip-live">{project.status}</span>
                    <span className="chip">{project.category}</span>
                  </div>
                </div>

                <div className="work-card-body">
                  <h3 className="work-title">{project.title}</h3>
                  <p className="work-subtitle">{project.subtitle}</p>
                  <p className="work-summary">{project.summary}</p>
                </div>

                <div className="work-tech-row">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="chip">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                <div className="work-card-actions">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn btn-sm ${
                      idx === 0 ? "btn-accent" : "btn-primary"
                    }`}
                  >
                    <span>Live Demo</span>
                    <span className="work-live-domain">
                      · {project.liveLabel}
                    </span>
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <Code2 size={14} />
                    <span>Code</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Experience & Education Band ===== */}
      <section className="home-band" aria-labelledby="background-heading">
        <div className="container">
          <div className="band-header">
            <div>
              <span className="eyebrow">02 / Background</span>
              <h2 id="background-heading" className="band-title">
                Experience &amp; <em>Education</em>
              </h2>
            </div>
            <Link to="/about" className="band-link">
              <span>Full Profile</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="background-grid">
            {experience && (
              <article className="bg-card ed-card">
                <div className="bg-card-head">
                  <span className="bg-card-kicker">
                    <Briefcase size={14} />
                    <span>{experience.type}</span>
                  </span>
                  <span className="bg-period">{experience.period}</span>
                </div>

                <h3 className="bg-role">{experience.role}</h3>
                <p className="bg-org">{experience.company}</p>

                <ul className="bg-bullets">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="bg-tags">
                  {experience.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            )}

            <div className="edu-column">
              {EDUCATION.map((edu, idx) => (
                <article key={edu.degree} className="edu-card ed-card">
                  <div className="bg-card-head">
                    <span className="bg-card-kicker">
                      <GraduationCap size={14} />
                      <span>0{idx + 1} · Degree</span>
                    </span>
                    <span className="bg-period">{edu.period}</span>
                  </div>
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <p className="edu-institution">{edu.institution}</p>
                  <div className="edu-footer">
                    <span className="chip chip-accent">{edu.status}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Bottom Callout Band ===== */}
      <section className="callout-section">
        <div className="container">
          <div className="callout-panel">
            <div className="callout-copy">
              <span className="eyebrow">03 / Next Step</span>
              <h2 className="callout-title">
                Hiring for a <em>Software Engineer</em>?
              </h2>
              <p className="callout-text">
                Review the latest single-page resume or reach out directly to
                discuss full-stack web and AI engineering roles.
              </p>
            </div>
            <div className="callout-actions">
              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Eye size={16} />
                <span>View Resume PDF</span>
              </a>
              <Link to="/contact" className="btn btn-outline">
                <span>Get in Touch</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
