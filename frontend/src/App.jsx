import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PageProgressBar from "./components/PageProgressBar";
import Home from "./Pages/Home";
import About from "./Pages/about";
import Skills from "./Pages/skills";
import Projects from "./Pages/projects";
import Certifications from "./Pages/certifications";
import Contact from "./Pages/Contact";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="page-wrapper page-transition">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/certificate" element={<Certifications />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("portfolio_theme");
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return "light";
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  function handleToggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <Router>
      <ScrollToTop />
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
      <PageProgressBar />
      <main>
        <AnimatedRoutes />
      </main>
      <Footer />
    </Router>
  );
}

export default App;
