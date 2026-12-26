import { GraduationCap, Code2, Lightbulb, Briefcase } from "lucide-react";
import Tilt3DCard from "../components/Tilt3DCard";
import "./about.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-heading">
          <p className="about-label">GET TO KNOW ME</p>
          <h2>
            About <span>Me</span>
          </h2>
        </div>
      </div>

      <div className="about-content">
        <Tilt3DCard className="about-description" maxTilt={5} lift={8}>
          <p className="depth-sm">
            Dedicated Software Engineer with practical experience designing and developing
            scalable full-stack web applications, RESTful APIs, and AI-enabled software
            solutions using Python, JavaScript, Java, React.js, Node.js, and Django. Skilled
            in relational and NoSQL database management with MySQL and MongoDB, modular
            software architecture, and agile SDLC execution.
          </p>
        </Tilt3DCard>

        <div className="about-cards">
          <Tilt3DCard className="about-card" maxTilt={10} lift={12}>
            <div className="card-icon depth-lg">
              <Code2 size={24} />
            </div>
            <h3 className="depth-md">Full Stack Dev</h3>
            <p className="depth-sm">
              Building scalable web apps and RESTful APIs with React.js, Django, Node.js, and Python.
            </p>
          </Tilt3DCard>

          <Tilt3DCard className="about-card" maxTilt={10} lift={12}>
            <div className="card-icon depth-lg">
              <Briefcase size={24} />
            </div>
            <h3 className="depth-md">Internship · SOFZENIX</h3>
            <p className="depth-sm">
              Full-Stack Python Intern (Oct 2025 – Jan 2026) — shipped APIs, sprint fixes, and features across agile SDLC.
            </p>
          </Tilt3DCard>

          <Tilt3DCard className="about-card" maxTilt={10} lift={12}>
            <div className="card-icon depth-lg">
              <GraduationCap size={24} />
            </div>
            <h3 className="depth-md">Education</h3>
            <p className="depth-sm">
              M.C.A. Computer Applications — Sathyabama (2024–2026) · B.Sc. Computer Science — RKM Vivekananda (2021–2024).
            </p>
          </Tilt3DCard>

          <Tilt3DCard className="about-card" maxTilt={10} lift={12}>
            <div className="card-icon depth-lg">
              <Lightbulb size={24} />
            </div>
            <h3 className="depth-md">Applied AI & Problem Solving</h3>
            <p className="depth-sm">
              Designing practical LLM, RAG, and NLP workflows for resume analysis and conversational guidance.
            </p>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}

export default About;
