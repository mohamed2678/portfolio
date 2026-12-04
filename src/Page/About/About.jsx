import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">
      <div className="container">
        <header className="about-header">
          <Link to="/" className="back-link">← Back to portfolio</Link>
          <p className="section-kicker">A LITTLE ABOUT ME</p>
          <h1>Building with curiosity.<br /><span>Solving with purpose.</span></h1>
          <p className="lead">Mohamed Mostafa · MIS Graduate · Full-Stack Developer</p>
          <nav className="toc" aria-label="About page sections">
            <a href="#journey">My approach</a>
            <a href="#skills">Technical skills</a>
            <a href="#education">Education</a>
            <a href="#connect">Connect</a>
          </nav>
        </header>

        <section className="content" id="journey">
          <div className="content-wrapper">
            <h2>My approach</h2>
            <p>
              I'm Mohamed Mostafa, a Management Information Systems graduate and
              developer interested in building practical, reliable web applications.
              I enjoy turning requirements into clear interfaces and maintainable
              solutions, from the first component to the data behind it.
            </p>
            <p>
              My experience spans front-end development with React and Vue, working
              with APIs and databases, and learning the operational side of technology.
              I value clear communication, continuous learning, and solving the
              problem behind the request—not just writing code.
            </p>
          </div>
        </section>

        <section className="content" id="skills">
          <div className="content-wrapper">
            <h2>Technical toolkit</h2>
            <div className="skills-grid">
              <div className="skill-category">
                <h3>Frontend</h3>
                <ul>
                  <li>JavaScript (ES6+), HTML5, CSS3</li>
                  <li>React, Vue.js, Nuxt</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS, Bootstrap, Vuetify</li>
                  <li>Pinia, Vuex</li>
                </ul>
              </div>
              <div className="skill-category">
                <h3>Backend & Data</h3>
                <ul>
                  <li>Node.js, Express</li>
                  <li>PHP, Python, Flask</li>
                  <li>MySQL, SQL Server, MongoDB</li>
                  <li>REST APIs and integrations</li>
                  <li>Firebase</li>
                </ul>
              </div>
              <div className="skill-category">
                <h3>Tools & Practices</h3>
                <ul>
                  <li>Git & GitHub</li>
                  <li>Linux command line and Bash fundamentals</li>
                  <li>Responsive UI development</li>
                  <li>Debugging and troubleshooting</li>
                  <li>Component-based architecture</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="content" id="education">
          <div className="content-wrapper">
            <h2>Education</h2>
            <h3>Bachelor's Degree in Management Information Systems (MIS)</h3>
            <p>Modern Academy for Engineering and Technology · Graduated 2024</p>
            <p>Graduation project: a web platform concept connecting students in Cairo and Giza with apartment and job opportunities. Project grade: Excellent.</p>
          </div>
        </section>

        <section className="content" id="connect">
          <div className="content-wrapper">
            <h2>Let's connect</h2>
            <p>
              Interested in working together, discussing a project, or sharing an
              opportunity? I'd be glad to hear from you.
            </p>
            <div className="contact-links">
              <a href="mailto:mohamed.galal2729@gmail.com" className="btn-link">Email ↗</a>
              <a href="https://linkedin.com/in/mohamed-mostafa-541b56247/" target="_blank" rel="noreferrer" className="btn-link">LinkedIn ↗</a>
              <a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer" className="btn-link">GitHub ↗</a>
            </div>
            <div className="footer-cta">
              <Link to="/" className="cta-button">Back to portfolio home</Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default About;
