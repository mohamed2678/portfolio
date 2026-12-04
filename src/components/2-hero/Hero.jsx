import "./hero.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="availability"><span className="availability-dot" /> Open to opportunities</div>
        <p className="eyebrow">HELLO, I'M MOHAMED MOSTAFA</p>
        <h1 id="hero-title">I build digital products that are <span>useful, thoughtful, and reliable.</span></h1>
        <p className="hero-description">
          Full-stack developer focused on creating responsive web applications,
          clean user experiences, and dependable solutions. I work across modern
          JavaScript technologies and bring a practical, problem-solving mindset
          shaped by real-world IT operations.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
          <a className="button button-secondary" href="#contact">Let's talk</a>
          <Link className="text-link" to="/about">More about me <span aria-hidden="true">→</span></Link>
        </div>
        <div className="hero-socials" aria-label="Social links">
          <a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/mohamed-mostafa-541b56247/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:mohamed.galal2729@gmail.com">Email</a>
        </div>
      </div>
      <aside className="hero-card" aria-label="Developer profile">
        <div className="hero-card-top"><span>PROFILE / 01</span><span className="card-status">AVAILABLE</span></div>
        <img
          className="hero-avatar"
          src="https://avatars.githubusercontent.com/u/167251907?v=4"
          alt="Mohamed Mostafa's GitHub profile avatar"
          loading="eager"
        />
        <h2>Mohamed Mostafa</h2>
        <p className="hero-card-role">Full-Stack Developer</p>
        <div className="hero-card-divider" />
        <div className="hero-card-row"><span>Based in</span><strong>Cairo, Egypt</strong></div>
        <div className="hero-card-row"><span>Focus</span><strong>Web Development</strong></div>
        <div className="hero-card-row"><span>Approach</span><strong>Build · Learn · Improve</strong></div>
        <div className="hero-card-bottom"><span className="code-mark">{"</>"}</span><span>Turning ideas into working software.</span></div>
      </aside>
    </section>
  );
}

export default Hero;