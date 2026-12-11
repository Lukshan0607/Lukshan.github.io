import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const links = [
  ["home", "Home"],
  ["work", "Work"],
  ["about", "About"],
  ["contact", "Contact"],
];

function Navbar({ page, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const themeLabel = theme === "dark" ? "Light mode" : "Dark mode";

  return (
    <nav className="navbar" aria-label="Main navigation" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        event.currentTarget.querySelector(".nav-menu-toggle")?.focus();
      }
    }}>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        setMenuOpen(false);
        document.getElementById("main-content")?.focus();
      }}>Skip to content</a>
      <div className="navbar-inner">
        <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
          Lukshan Sadeepa
        </a>

        <div id="portfolio-navigation" className={menuOpen ? "nav-links nav-links-open" : "nav-links"}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={page === id ? "page" : undefined} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </div>

        <div className="nav-controls">
          <button className="theme-toggle" type="button" aria-label={themeLabel} onClick={toggleTheme}>
            {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
            <span>{themeLabel}</span>
          </button>
          <button
            className="nav-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="portfolio-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
