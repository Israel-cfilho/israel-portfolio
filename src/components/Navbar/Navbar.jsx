import { useState } from "react";
import "./Navbar.css";

const items = [
  { label: "HOME", href: "#inicio" },
  { label: "SOBRE", href: "#sobre" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJETOS", href: "#projetos" },
  { label: "CONTATO", href: "#contato" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("#inicio");

  function handleNavigation(href) {
    setActiveItem(href);
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* BRAND */}
        <a
          href="#inicio"
          className="navbar-brand"
          onClick={() => handleNavigation("#inicio")}
        >
          <span className="brand-symbol">IL</span>
          <span className="brand-divider"></span>
          <span className="brand-text">
            ISRAEL
            <small>DEVELOPER</small>
          </span>
        </a>

        {/* DESKTOP MENU */}
        <div className="navbar-menu">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`navbar-link ${
                activeItem === item.href ? "active" : ""
              }`}
              onClick={() => handleNavigation(item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* STATUS */}
        <div className="navbar-status">
          <span className="navbar-status-dot"></span>
          <span>AVAILABLE FOR PROJECTS</span>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className={`navbar-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div className={`navbar-mobile ${menuOpen ? "show" : ""}`}>
        {items.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => handleNavigation(item.href)}
            className={activeItem === item.href ? "active" : ""}
          >
            <span>0{index + 1}</span>
            {item.label}
          </a>
        ))}

        <div className="mobile-status">
          <span className="navbar-status-dot"></span>
          AVAILABLE FOR PROJECTS
        </div>
      </div>
    </nav>
  );
}
