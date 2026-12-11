import { GraduationCap, Code2, Lightbulb } from "lucide-react";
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
            Aspiring Software Engineer with a solid foundation in front-end and back-end
            technologies, specifically Python, React, and Django. Passionate about creating
            responsive web applications, solving complex problems, and collaborating
            effectively to deliver innovative, high-quality digital solutions.
          </p>
        </Tilt3DCard>

        <div className="about-cards">
          <Tilt3DCard className="about-card" maxTilt={10} lift={12}>
            <div className="card-icon depth-lg">
              <Code2 size={24} />
            </div>
            <h3 className="depth-md">Full Stack Dev</h3>
            <p className="depth-sm">
              Crafting robust, responsive applications with React, Python, and Django.
            </p>
          </Tilt3DCard>

          <Tilt3DCard className="about-card" maxTilt={10} lift={12}>
            <div className="card-icon depth-lg">
              <GraduationCap size={24} />
            </div>
            <h3 className="depth-md">Strong Foundation</h3>
            <p className="depth-sm">
              Solid principles in software engineering, modern architecture, and clean code.
            </p>
          </Tilt3DCard>

          <Tilt3DCard className="about-card" maxTilt={10} lift={12}>
            <div className="card-icon depth-lg">
              <Lightbulb size={24} />
            </div>
            <h3 className="depth-md">Problem Solver</h3>
            <p className="depth-sm">
              Analytical mindset focused on delivering practical, scalable, and innovative solutions.
            </p>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}

export default About;
