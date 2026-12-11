import { Link } from "react-router-dom";
import { ArrowRight, Eye, Box, Layers, Cpu } from "lucide-react";
import Tilt3DCard from "../components/Tilt3DCard";
import "./Home.css";

function Home() {
  return (
    <section id="home" className="home">
      <div className="home-container">
        <div className="home-content">
          <p className="home-tag">Hello, I'm</p>
          <h1>Sharan M</h1>
          <h2>Full Stack Developer & Software Engineer</h2>

          <p className="home-description">
            Building scalable web applications and interactive digital experiences
            with Python, React, Django, and modern 3D web craft.
          </p>

          <div className="home-tech-pills">
            <span className="home-pill">
              <Cpu size={14} /> Python & Django
            </span>
            <span className="home-pill">
              <Layers size={14} /> React & UI Systems
            </span>
            <span className="home-pill">
              <Box size={14} /> 3D WebGL
            </span>
          </div>

          <div className="home-buttons">
            <Link to="/projects" className="btn primary">
              Explore my work <ArrowRight size={18} />
            </Link>
            <a
              href="/Sharan M Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="secondary-btn"
            >
              View Resume <Eye size={18} />
            </a>
          </div>
        </div>

        <div className="home-visual">
          <Tilt3DCard className="home-portrait-card" maxTilt={11} lift={14}>
            <div className="home-gyro-stage">
              <span className="home-gyro-orbit orbit-1" aria-hidden="true" />
              <span className="home-gyro-orbit orbit-2" aria-hidden="true" />
              <div className="home-img-wrapper depth-lg">
                <img src="/Sharan M.jpeg" alt="Sharan M" />
              </div>
            </div>

            <div className="home-card-footer depth-md">
              <div className="home-card-status">
                <span className="status-dot" />
                <span>Open to SWE Roles</span>
              </div>
              <span className="home-card-stack">Chennai, India</span>
            </div>
          </Tilt3DCard>

          <div className="home-stage-hint">
            <Box size={14} />
            <span>Move cursor or drag backdrop to orbit 3D core</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
