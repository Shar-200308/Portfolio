import {
  Mail,
  Phone,
  MapPin,
  FileText,
  Download,
  Briefcase,
  GraduationCap,
  Code2,
  Database,
  Cpu,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE, EXPERIENCE, EDUCATION, PILLARS } from "../data/profile";
import "./about.css";

const PILLAR_ICONS = {
  "01": Code2,
  "02": Database,
  "03": Cpu,
};

function About() {
  return (
    <section id="about" className="page-section about-page">
      <div className="container">
        <header className="page-header">
          <p className="eyebrow">01 / ABOUT</p>
          <h1 className="display-title">
            About <em>Sharan</em>
          </h1>
          <p className="lead-text">
            Software Engineer focused on full-stack web applications, RESTful
            APIs, and applied AI systems — built with clarity, reliability, and
            maintainable architecture.
          </p>
        </header>

        {/* Intro Bio + Quick Snapshot */}
        <div className="about-intro-grid">
          <article className="ed-card about-bio-card">
            <span className="about-card-kicker">PROFILE</span>
            <p className="about-bio-pull">
              Designing pragmatic software from database schema and API layer to
              responsive, editorial front-end interfaces.
            </p>
            <p className="about-bio-copy">{PROFILE.summary}</p>
            <div className="about-bio-chips">
              <span className="chip">Full-Stack Web</span>
              <span className="chip">RESTful APIs</span>
              <span className="chip">Relational &amp; NoSQL</span>
              <span className="chip chip-accent">Applied AI / RAG</span>
            </div>
          </article>

          <aside className="ed-card about-snapshot-card" aria-label="Profile Snapshot">
            <div className="about-snapshot-head">
              <span className="about-card-kicker">PROFILE SNAPSHOT</span>
              <span className="chip chip-live">Open to Work</span>
            </div>

            <dl className="about-snapshot-list">
              <div className="snapshot-row">
                <dt>Role</dt>
                <dd>{PROFILE.role}</dd>
              </div>
              <div className="snapshot-row">
                <dt>
                  <MapPin size={13} aria-hidden="true" />
                  Location
                </dt>
                <dd>{PROFILE.location}</dd>
              </div>
              <div className="snapshot-row">
                <dt>
                  <Mail size={13} aria-hidden="true" />
                  Email
                </dt>
                <dd>
                  <a href={`mailto:${PROFILE.email}`} className="snapshot-link">
                    <span>{PROFILE.email}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="snapshot-row">
                <dt>
                  <Phone size={13} aria-hidden="true" />
                  Phone
                </dt>
                <dd>
                  <a href={PROFILE.phoneHref} className="snapshot-link">
                    <span>{PROFILE.phone}</span>
                  </a>
                </dd>
              </div>
              <div className="snapshot-row">
                <dt>Status</dt>
                <dd className="snapshot-status">{PROFILE.availability}</dd>
              </div>
            </dl>

            <div className="snapshot-actions">
              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FileText size={16} aria-hidden="true" />
                <span>View Resume</span>
              </a>
              <a
                href={PROFILE.resumePdf}
                download="Sharan M Resume.pdf"
                className="btn btn-outline"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download</span>
              </a>
            </div>
          </aside>
        </div>

        {/* Internship Experience */}
        <div className="about-block">
          <div className="about-block-header">
            <div className="about-block-title-group">
              <span className="about-block-index">01</span>
              <h2 className="about-block-title">Internship Experience</h2>
            </div>
            <span className="about-block-meta">Industry · Agile SDLC</span>
          </div>

          <div className="exp-timeline">
            {EXPERIENCE.map((item, idx) => (
              <article
                className="ed-card exp-card"
                key={`${item.company}-${item.role}`}
              >
                <div className="exp-card-top">
                  <div className="exp-role-wrap">
                    <div className="exp-icon-box" aria-hidden="true">
                      <Briefcase size={18} />
                    </div>
                    <div>
                      <div className="exp-meta-inline">
                        <span className="exp-index">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="chip">{item.type}</span>
                      </div>
                      <h3 className="exp-role">{item.role}</h3>
                      <p className="exp-company">{item.company}</p>
                    </div>
                  </div>
                  <span className="exp-period">{item.period}</span>
                </div>

                <ul className="exp-bullets">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {item.tags.map((tag) => (
                    <span className="chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="about-block">
          <div className="about-block-header">
            <div className="about-block-title-group">
              <span className="about-block-index">02</span>
              <h2 className="about-block-title">Education</h2>
            </div>
            <span className="about-block-meta">Academic Foundation</span>
          </div>

          <div className="edu-grid">
            {EDUCATION.map((edu, idx) => (
              <article className="ed-card edu-card" key={edu.degree}>
                <div className="edu-card-top">
                  <span className="edu-index">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="edu-top-badges">
                    <span className="edu-period">{edu.period}</span>
                    <span className="edu-status">{edu.status}</span>
                  </div>
                </div>
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-institution">{edu.institution}</p>
                <div className="edu-card-footer">
                  <GraduationCap size={15} aria-hidden="true" />
                  <span>Full-time Degree Program</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Core Focus Pillars */}
        <div className="about-block">
          <div className="about-block-header">
            <div className="about-block-title-group">
              <span className="about-block-index">03</span>
              <h2 className="about-block-title">Core Focus Pillars</h2>
            </div>
            <span className="about-block-meta">Engineering Principles</span>
          </div>

          <div className="pillars-grid">
            {PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.index] || Code2;
              return (
                <article className="ed-card pillar-card" key={pillar.index}>
                  <div className="pillar-card-top">
                    <span className="pillar-index">{pillar.index}</span>
                    <span className="pillar-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
