import { useState } from "react";

const links = [
  ["experience", "Experience"],
  ["projects", "Work"],
  ["about", "About"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar" aria-label="Main navigation" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        event.currentTarget.querySelector(".nav-menu-toggle")?.focus();
      }
    }}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="navbar-inner">
        <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
          Lukshan Sadeepa
        </a>

        <div id="portfolio-navigation" className={menuOpen ? "nav-links nav-links-open" : "nav-links"}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </div>

        <div className="nav-controls">
          <button className="theme-toggle" type="button" onClick={toggleTheme}>
            {theme === "dark" ? "Light mode" : "Dark mode"}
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
