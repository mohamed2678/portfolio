import React, { useContext } from "react";
import "./header.css";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ThemeContext } from "../../ThemeContext";

function Header() {
  const [shoMoadl, setShowModal] = React.useState(false);
  const { isDark, toggleTheme } = useContext(ThemeContext);
  // route 
  const location = useLocation();
  return (
    <header className="flex">
      <button
        onClick={() => {
          setShowModal(!shoMoadl);
        }}
        className="menu flex icon-menu"
      />
      <div />

      <nav>
        <ul className="flex">
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
          <li>
            <a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer">GitHub</a>
          </li>
        </ul>
      </nav>

      <button className="mode flex" onClick={toggleTheme} title="Toggle Theme">
        <span className={isDark ? "icon-moon-o" : "icon-sun"} />
      </button>

      {shoMoadl && (
        <div className="fixed">
          <ul className="model">
            <li>
              <button
                className="icon-clear"
                onClick={() => setShowModal(false)}
              />
            </li>
            <li>
              <Link to="/about" onClick={() => setShowModal(false)}>About</Link>
            </li>
            <li>
              <a href="#projects" onClick={() => setShowModal(false)}>Projects</a>
            </li>
            <li>
              <a href="#contact" onClick={() => setShowModal(false)}>Contact</a>
            </li>
            <li>
              <a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer">GitHub</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
