import { useState } from "react";
import { ExternalLink, Copy, Check, Code2 } from "lucide-react";
import { PROJECTS } from "../data/profile";
import "./projects.css";

const FILTER_TABS = ["All", "Full-Stack", "Python / Django", "AI / RAG"];

function GithubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [copiedId, setCopiedId] = useState(null);

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) =>
          (project.filterTags || []).includes(activeFilter)
        );

  async function handleCopyLink(projectId, url) {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopiedId(projectId);
    window.setTimeout(() => {
      setCopiedId((current) => (current === projectId ? null : current));
    }, 2000);
  }

  return (
    <section id="projects" className="page-section projects-page">
      <div className="container">
        <header className="page-header">
          <p className="eyebrow">03 / SELECTED WORK</p>
          <h1 className="display-title">
            Featured <em>Projects</em>
          </h1>
          <p className="lead-text">
            Production full-stack applications and applied AI systems built
            end-to-end — from database design and RESTful APIs to responsive
            front-end execution.
          </p>
        </header>

        {/* Filter Tabs */}
        <div className="projects-toolbar">
          <div
            className="projects-filters"
            role="tablist"
            aria-label="Filter projects by stack"
          >
            {FILTER_TABS.map((tab) => {
              const count =
                tab === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => (p.filterTags || []).includes(tab))
                      .length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === tab}
                  className={`project-filter-tab ${activeFilter === tab ? "active" : ""}`}
                  onClick={() => setActiveFilter(tab)}
                >
                  <span>{tab}</span>
                  <span className="filter-tab-count">{count}</span>
                </button>
              );
            })}
          </div>
          <p className="projects-count-label">
            {String(filteredProjects.length).padStart(2, "0")} case{" "}
            {filteredProjects.length === 1 ? "study" : "studies"}
          </p>
        </div>

        {/* Case Study Cards */}
        {filteredProjects.length === 0 ? (
          <div className="ed-card projects-empty">
            <Code2 size={28} aria-hidden="true" />
            <p>No projects match this filter yet.</p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setActiveFilter("All")}
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="projects-list">
            {filteredProjects.map((project) => {
              const isCopied = copiedId === project.id;
              return (
                <article
                  key={project.id}
                  className={`ed-card project-case-card ${project.id === "walfo" ? "is-primary-featured" : ""}`}
                >
                  {/* Top Bar */}
                  <div className="project-case-top">
                    <div className="project-case-id-group">
                      <span className="project-number">{project.number}</span>
                      <span className="chip chip-live">{project.status}</span>
                      <span className="chip">{project.category}</span>
                    </div>
                    {project.featured && (
                      <span className="chip chip-accent">Featured</span>
                    )}
                  </div>

                  {/* Main Split Content */}
                  <div className="project-case-body">
                    <div className="project-case-overview">
                      <h2 className="project-case-title">{project.title}</h2>
                      <p className="project-case-subtitle">{project.subtitle}</p>
                      <p className="project-case-summary">{project.summary}</p>

                      <div className="project-tech-block">
                        <span className="project-sub-kicker">TECH STACK</span>
                        <div className="project-tech-chips">
                          {project.technologies.map((tech) => (
                            <span className="chip" key={tech}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="project-case-highlights">
                      <span className="project-sub-kicker">
                        ENGINEERING HIGHLIGHTS
                      </span>
                      <ul className="project-highlight-list">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx}>
                            <span className="highlight-idx" aria-hidden="true">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Prominent Action Bar */}
                  <div className="project-case-actions">
                    <div className="project-live-group">
                      {project.liveDemo && (
                        <>
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`btn ${project.id === "walfo" ? "btn-accent" : "btn-primary"} project-live-btn`}
                            aria-label={`Open live demo of ${project.title}`}
                          >
                            <ExternalLink size={16} aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>

                          <div className="project-url-box">
                            <a
                              href={project.liveDemo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-url-text"
                            >
                              {project.liveLabel || project.liveDemo}
                            </a>
                            <button
                              type="button"
                              className={`project-copy-btn ${isCopied ? "is-copied" : ""}`}
                              onClick={() =>
                                handleCopyLink(project.id, project.liveDemo)
                              }
                              aria-label={`Copy live URL for ${project.title}`}
                            >
                              {isCopied ? (
                                <>
                                  <Check size={14} aria-hidden="true" />
                                  <span>Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy size={14} aria-hidden="true" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        </>
                      )}
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline project-source-btn"
                      aria-label={`View ${project.title} source code on GitHub`}
                    >
                      <GithubIcon />
                      <span>Source Code</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
