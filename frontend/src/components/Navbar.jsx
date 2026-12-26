import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/profile";
import "./Navbar.css";

const NAV_LINKS = [
  { name: "Home", path: "/", end: true },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Certificates", path: "/certificate" },
  { name: "Contact", path: "/contact" },
];

function Navbar({ theme, onToggleTheme }) {
  const [openPath, setOpenPath] = useState(null);
  const location = useLocation();
  const menuOpen = openPath === location.pathname;

  function closeMenu() {
    setOpenPath(null);
  }

  function toggleMenu() {
    setOpenPath((prev) => (prev === location.pathname ? null : location.pathname));
  }

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") setOpenPath(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const isDark = theme === "dark";

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <NavLink
          to="/"
          end
          className="nav-brand"
          onClick={closeMenu}
          aria-label="Sharan M — Home"
        >
          <span className="nav-monogram" aria-hidden="true">
            SM<span className="nav-monogram-dot">.</span>
          </span>
          <span className="nav-brand-name">{PROFILE.name}</span>
        </NavLink>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                `nav-link${isActive ? " is-active" : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-icon-btn"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm nav-resume-btn"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            className="nav-icon-btn nav-menu-btn"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-inner container">
          <nav className="mobile-nav-links" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, idx) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                tabIndex={menuOpen ? 0 : -1}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `mobile-nav-link${isActive ? " is-active" : ""}`
                }
              >
                <span className="mobile-nav-index">0{idx + 1}</span>
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mobile-drawer-footer">
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              className="btn btn-primary"
              onClick={closeMenu}
            >
              <span>View Resume PDF</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
