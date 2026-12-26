import { useState } from "react";
import { Award, FileText, ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS } from "../data/profile";
import "./certifications.css";

function Certifications() {
  const [filter, setFilter] = useState("all");

  const resumeCount = CERTIFICATIONS.filter((cert) => cert.onResume).length;
  const visibleCerts =
    filter === "resume"
      ? CERTIFICATIONS.filter((cert) => cert.onResume)
      : CERTIFICATIONS;

  return (
    <section id="certificate" className="page-section certs-page">
      <div className="container">
        <header className="page-header">
          <p className="eyebrow">04 / CREDENTIALS</p>
          <h1 className="display-title">
            Verified <em>Certifications</em>
          </h1>
          <p className="lead-text">
            Completed technical certifications spanning Python data science,
            JavaScript, MongoDB, Git workflows, Core Java, and machine learning.
          </p>
        </header>

        {/* Subtle Filter Toolbar */}
        <div className="certs-toolbar">
          <div
            className="certs-filter-tabs"
            role="tablist"
            aria-label="Filter certifications"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={`cert-filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All ({CERTIFICATIONS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "resume"}
              className={`cert-filter-btn ${filter === "resume" ? "active" : ""}`}
              onClick={() => setFilter("resume")}
            >
              On Resume ({resumeCount})
            </button>
          </div>
          <span className="certs-providers-meta">NPTEL · Udemy</span>
        </div>

        {/* Architectural Ledger Grid */}
        <div className="certs-grid">
          {visibleCerts.map((cert, idx) => (
            <article className="ed-card cert-card" key={cert.id}>
              <div className="cert-card-top">
                <span className="cert-index">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="cert-badges">
                  {cert.onResume && (
                    <span className="chip chip-accent">On Resume</span>
                  )}
                  <span className="cert-year">{cert.year}</span>
                </div>
              </div>

              <div className="cert-card-body">
                <span className="cert-icon-well" aria-hidden="true">
                  <Award size={20} />
                </span>
                <div>
                  <h2 className="cert-title">{cert.title}</h2>
                  <p className="cert-provider">{cert.provider}</p>
                </div>
              </div>

              <div className="cert-card-footer">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-pdf-link"
                >
                  <span className="cert-pdf-label">
                    <FileText size={15} aria-hidden="true" />
                    <span>View Certificate PDF</span>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
