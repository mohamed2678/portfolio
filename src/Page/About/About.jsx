import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">
      <div className="container">
        <header className="about-header">
          <Link to="/" className="back-link">← Back to Home</Link>
          <h1>About Me</h1>
          <p className="lead">Frontend Developer | Full Stack Developer | Problem Solver</p>
          <nav className="toc">
            <a href="#journey">My Journey</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Get in Touch</a>
          </nav>
        </header>

        <section className="content" id="journey">
          <div className="content-wrapper">
            <h2>My Journey</h2>
            <p>
              I'm Mohamed Mostafa, a passionate web developer with expertise in creating beautiful, 
              functional, and user-friendly web applications. With a strong background in JavaScript, 
              React, Vue.js, and TypeScript, I've built diverse projects ranging from e-commerce platforms 
              to real-time applications.
            </p>
            <p>
              My journey in web development has equipped me with the skills to translate complex requirements 
              into elegant solutions. I'm committed to writing clean, maintainable code and staying current with 
              the latest web technologies.
            </p>
          </div>
        </section>

        <section className="content" id="skills">
          <div className="content-wrapper">
            <h2>Technical Skills</h2>
            <div className="skills-grid">
              <div className="skill-category">
                <h3>Frontend</h3>
                <ul>
                  <li>React.js & React Hooks</li>
                  <li>Vue.js & Nuxt</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>HTML5 & CSS3</li>
                </ul>
              </div>
              <div className="skill-category">
                <h3>Backend & Tools</h3>
                <ul>
                  <li>Node.js</li>
                  <li>JavaScript ES6+</li>
                  <li>Git & GitHub</li>
                  <li>RESTful APIs</li>
                  <li>Firebase</li>
                </ul>
              </div>
              <div className="skill-category">
                <h3>Specializations</h3>
                <ul>
                  <li>Responsive Design</li>
                  <li>State Management</li>
                  <li>Component Architecture</li>
                  <li>Performance Optimization</li>
                  <li>UI/UX Implementation</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="content" id="experience">
          <div className="content-wrapper">
            <h2>Featured Projects</h2>
            <p>
              I've built 20+ projects showcasing various technologies and concepts:
            </p>
            <ul className="projects-list">
              <li><strong>Kanban Board</strong> - Task management with drag & drop (React, TypeScript)</li>
              <li><strong>Weather App</strong> - Real-time weather tracking (Vue, Tailwind CSS)</li>
              <li><strong>Admin Dashboard</strong> - Comprehensive analytics platform (JavaScript)</li>
              <li><strong>E-Commerce Platforms</strong> - Complete shopping solutions (JavaScript, Vue)</li>
              <li><strong>Prayer Times App</strong> - Islamic prayer tracker for any location</li>
            </ul>
            <p>
              Check out my <a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer" className="link">GitHub profile</a> 
              to see all my projects and contributions.
            </p>
          </div>
        </section>

        <section className="content" id="contact">
          <div className="content-wrapper">
            <h2>Let's Connect</h2>
            <p>
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>
            <div className="contact-links">
              <a href="mailto:mohamed.galal2729@gmail.com" className="btn-link">📧 Email</a>
              <a href="https://linkedin.com/in/mohamed-mostafa-541b56247/" target="_blank" rel="noreferrer" className="btn-link">💼 LinkedIn</a>
              <a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer" className="btn-link">🐙 GitHub</a>
            </div>
            <div className="footer-cta">
              <Link to="/" className="cta-button">Back to Portfolio Home</Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default About;
