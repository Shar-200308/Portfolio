import { useState } from "react";
import { LayoutGrid, Orbit } from "lucide-react";
import "devicon/devicon.min.css";
import Tilt3DCard from "../components/Tilt3DCard";
import SkillOrbit3D from "../components/SkillOrbit3D";
import "./Skills.css";

const skills = [
  {
    name: "HTML5",
    icon: "devicon-html5-plain colored",
    category: "Frontend Markup",
    summary: "Semantic document architecture, accessible landmarks, and clean responsive structure.",
    highlights: ["Semantic DOM", "Accessibility", "SEO Markup"],
  },
  {
    name: "CSS3",
    icon: "devicon-css3-plain colored",
    category: "Styling & 3D Layout",
    summary: "Modern Grid, Flexbox, CSS variables, keyframe motion, and 3D perspective transforms.",
    highlights: ["CSS Grid & Flex", "3D Transforms", "Responsive Design"],
  },
  {
    name: "JavaScript",
    icon: "devicon-javascript-plain colored",
    category: "Core Language",
    summary: "Interactive client logic, async workflows, DOM orchestration, and modern ES6+ patterns.",
    highlights: ["ES6+ Async", "Web APIs", "State & Events"],
  },
  {
    name: "React",
    icon: "devicon-react-original colored",
    category: "Frontend Framework",
    summary: "Component-driven single page applications with hooks, client routing, and modular UI.",
    highlights: ["Hooks & State", "React Router", "SPA Architecture"],
  },
  {
    name: "Python",
    icon: "devicon-python-plain colored",
    category: "Backend & AI",
    summary: "Clean server-side engineering, scripting, data handling, and AI workflow integration.",
    highlights: ["Backend Logic", "LangChain / LLM", "Automation"],
  },
  {
    name: "Django",
    icon: "devicon-django-plain",
    category: "Backend Framework",
    summary: "RESTful API backends, ORM data modeling, authentication, and scalable web services.",
    highlights: ["Django REST", "ORM Models", "API Security"],
  },
  {
    name: "Node.js",
    icon: "devicon-nodejs-plain colored",
    category: "Backend Runtime",
    summary: "Server-side JavaScript runtime for building fast APIs and modular backend services.",
    highlights: ["REST APIs", "Async I/O", "Modular Services"],
  },
  {
    name: "Java",
    icon: "devicon-java-plain colored",
    category: "OOP & Systems",
    summary: "Strong object-oriented design, data structures, and reliable application foundations.",
    highlights: ["Core Java", "OOP Principles", "Problem Solving"],
  },
  {
    name: "MySQL",
    icon: "devicon-mysql-plain colored",
    category: "Relational Database",
    summary: "Structured relational schemas, optimized queries, and reliable persistence for web apps.",
    highlights: ["Schema Design", "SQL Queries", "Django Integration"],
  },
  {
    name: "MongoDB",
    icon: "devicon-mongodb-plain colored",
    category: "NoSQL Database",
    summary: "Document-oriented modeling and flexible data storage for modern full-stack projects.",
    highlights: ["Document Store", "Aggregations", "CRUD Pipelines"],
  },
  {
    name: "Firebase",
    icon: "devicon-firebase-plain colored",
    category: "Auth & Cloud",
    summary: "Secure user authentication, role-based access control, and cloud app services.",
    highlights: ["Authentication", "RBAC", "Cloud Integration"],
  },
  {
    name: "REST APIs",
    icon: "devicon-fastapi-plain colored",
    category: "API Architecture",
    summary: "Clean endpoint contracts, validation, authentication, and scalable client-server integration.",
    highlights: ["HTTP / JSON", "Auth Flows", "Modular Endpoints"],
  },
  {
    name: "Git",
    icon: "devicon-git-plain colored",
    category: "Version Control",
    summary: "Branching workflows, clean commit history, conflict resolution, and team collaboration.",
    highlights: ["Branching", "Rebase & Merge", "Code History"],
  },
  {
    name: "GitHub",
    icon: "devicon-github-original",
    category: "Collaboration",
    summary: "Repository hosting, pull requests, issue tracking, and collaborative project delivery.",
    highlights: ["Pull Requests", "Open Source", "Project Hosting"],
  },
  {
    name: "AI / LLM / RAG",
    icon: "devicon-python-plain colored",
    category: "AI Technologies",
    summary: "Applied Large Language Models, Retrieval-Augmented Generation, and NLP pipelines.",
    highlights: ["LLM Workflows", "RAG Chatbots", "NLP Parsing"],
  },
];

function Skills() {
  const [viewMode, setViewMode] = useState("grid");

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <div className="skills-heading">
          <p className="skills-label">MY TECHNOLOGIES</p>
          <h2>
            Technical <span>Skills</span>
          </h2>
        </div>

        <div className="skills-view-toggle" role="tablist" aria-label="Skills display mode">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "grid"}
            className={`skills-toggle-btn ${viewMode === "grid" ? "active" : ""}`}
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid size={16} />
            <span>3D Tile Grid</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "orbit"}
            className={`skills-toggle-btn ${viewMode === "orbit" ? "active" : ""}`}
            onClick={() => setViewMode("orbit")}
          >
            <Orbit size={16} />
            <span>3D Sphere Orbit</span>
          </button>
        </div>

        {viewMode === "orbit" ? (
          <SkillOrbit3D skills={skills} />
        ) : (
          <div className="skills-grid">
            {skills.map((skill) => (
              <Tilt3DCard
                className="skill-item"
                key={skill.name}
                maxTilt={14}
                lift={14}
              >
                <div className="skill-top-accent" aria-hidden="true" />
                <i className={`${skill.icon} depth-lg`} aria-hidden="true" />
                <span className="skill-name depth-md">{skill.name}</span>
                <small className="skill-cat depth-sm">{skill.category}</small>
              </Tilt3DCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Skills;
