import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../../theme-context.js";
import "./header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useContext(ThemeContext);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Mohamed Mostafa home">
        <span className="brand-mark">M<span>.</span></span>
        <span className="brand-name">Mohamed Mostafa<small>Developer Portfolio</small></span>
      </Link>

      <nav className={menuOpen ? "site-nav open" : "site-nav"} aria-label="Main navigation">
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <Link to="/about" onClick={closeMenu}>About</Link>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub ↗</a>
      </nav>

      <div className="header-actions">
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"} title="Toggle theme">
          {isDark ? "☼" : "☾"}
        </button>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export default Header;
