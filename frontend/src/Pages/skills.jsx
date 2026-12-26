import { useState } from "react";
import "devicon/devicon.min.css";
import { SKILL_GROUPS } from "../data/profile";
import "./Skills.css";

const SHORT_LABELS = {
  languages: "Languages",
  backend: "Back-End & APIs",
  frontend: "Front-End",
  databases: "Databases & Tools",
  ai: "AI Tech",
};

function Skills() {
  const [activeGroup, setActiveGroup] = useState("all");

  const totalSkills = SKILL_GROUPS.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  const visibleGroups =
    activeGroup === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeGroup);

  const visibleSkillsCount = visibleGroups.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  return (
    <section id="skills" className="page-section skills-page">
      <div className="container">
        <header className="page-header">
          <p className="eyebrow">02 / CAPABILITIES</p>
          <h1 className="display-title">
            Technical <em>Skills</em>
          </h1>
          <p className="lead-text">
            Core languages, web frameworks, relational &amp; NoSQL databases,
            and applied AI workflows used across my production projects.
          </p>
        </header>

        {/* Interactive Category Filter Bar */}
        <div className="skills-toolbar">
          <div
            className="skills-filters"
            role="tablist"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === "all"}
              className={`skill-filter-pill ${activeGroup === "all" ? "active" : ""}`}
              onClick={() => setActiveGroup("all")}
            >
              <span>All</span>
              <span className="pill-count">{totalSkills}</span>
            </button>

            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeGroup === group.id}
                className={`skill-filter-pill ${activeGroup === group.id ? "active" : ""}`}
                onClick={() => setActiveGroup(group.id)}
              >
                <span>{SHORT_LABELS[group.id] || group.title}</span>
                <span className="pill-count">{group.items.length}</span>
              </button>
            ))}
          </div>

          <p className="skills-summary-meta">
            Showing <strong>{visibleSkillsCount}</strong> capabilities across{" "}
            <strong>{visibleGroups.length}</strong>{" "}
            {visibleGroups.length === 1 ? "domain" : "domains"}
          </p>
        </div>

        {/* Editorial Bento Matrix */}
        <div
          className={`skills-bento ${activeGroup !== "all" ? "is-filtered" : ""}`}
        >
          {visibleGroups.map((group) => {
            const isAiGroup = group.id === "ai";
            return (
              <article
                key={group.id}
                className={`ed-card skill-group-card ${isAiGroup ? "is-ai-wide" : ""}`}
              >
                <div className="skill-group-head">
                  <div className="skill-group-title-row">
                    <span className="skill-group-index">{group.index}</span>
                    <h2 className="skill-group-title">{group.title}</h2>
                  </div>
                  <span className="skill-group-count">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <p className="skill-group-desc">{group.description}</p>

                <div className="skill-tiles">
                  {group.items.map((item) => {
                    const isMonochrome =
                      Boolean(item.icon) && !item.icon.includes("colored");
                    return (
                      <div
                        className={`skill-tile ${!item.icon ? "is-monogram-tile" : ""}`}
                        key={`${group.id}-${item.name}`}
                      >
                        <div className="skill-tile-visual" aria-hidden="true">
                          {item.icon ? (
                            <i
                              className={`${item.icon} ${isMonochrome ? "skill-icon-mono" : ""}`}
                            />
                          ) : (
                            <span className="skill-monogram">
                              {item.badgeText || item.name}
                            </span>
                          )}
                        </div>
                        <div className="skill-tile-info">
                          <span className="skill-tile-name">{item.name}</span>
                          <span className="skill-tile-level">{item.level}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
