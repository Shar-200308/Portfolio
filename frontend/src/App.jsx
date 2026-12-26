import { Suspense, lazy, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import PageProgressBar from "./components/PageProgressBar";
import WelcomePortal from "./components/WelcomePortal";
import Home from "./Pages/Home";
import About from "./Pages/about";
import Skills from "./Pages/skills";
import Projects from "./Pages/projects";
import Certifications from "./Pages/certifications";
import Contact from "./Pages/Contact";
import "./App.css";

const Scene3DBackground = lazy(() => import("./components/Scene3DBackground"));

function resolveSceneMode(pathname, hasEntered) {
  if (!hasEntered) return "welcome";
  if (pathname === "/about") return "about";
  if (pathname === "/skills") return "skills";
  if (pathname === "/projects") return "projects";
  if (pathname === "/certificate") return "certificate";
  if (pathname === "/contact") return "contact";
  return "home";
}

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

function PortfolioShell({ hasEntered, isWarping, onStartUnlock, onEnter, onLock }) {
  const location = useLocation();
  const sceneMode = resolveSceneMode(location.pathname, hasEntered);

  return (
    <>
      <Suspense fallback={null}>
        <Scene3DBackground mode={sceneMode} warping={isWarping} />
      </Suspense>
      {!hasEntered ? (
        <WelcomePortal onStartUnlock={onStartUnlock} onEnter={onEnter} />
      ) : (
        <>
          <ScrollToTop />
          <Navbar onLock={onLock} />
          <PageProgressBar />
          <main>
            <AnimatedRoutes />
          </main>
        </>
      )}
    </>
  );
}

function App() {
  const [hasEntered, setHasEntered] = useState(() => {
    return sessionStorage.getItem("portfolio_entered") === "true";
  });
  const [isWarping, setIsWarping] = useState(false);

  function handleStartUnlock() {
    setIsWarping(true);
  }

  function handleEnter() {
    sessionStorage.setItem("portfolio_entered", "true");
    setIsWarping(false);
    setHasEntered(true);
  }

  function handleLock() {
    sessionStorage.removeItem("portfolio_entered");
    setIsWarping(false);
    setHasEntered(false);
  }

  return (
    <Router>
      <PortfolioShell
        hasEntered={hasEntered}
        isWarping={isWarping}
        onStartUnlock={handleStartUnlock}
        onEnter={handleEnter}
        onLock={handleLock}
      />
    </Router>
  );
}

export default App;
