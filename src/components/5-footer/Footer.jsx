import React from "react";
import "./footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex">
      <ul className="flex">
        <li><a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer">GitHub</a></li>
        <li><a href="https://linkedin.com/in/mohamed-mostafa-541b56247/" target="_blank" rel="noreferrer">LinkedIn</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#projects">Projects</a></li>
      </ul>

      <p>© {currentYear} Mohamed Mostafa. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
