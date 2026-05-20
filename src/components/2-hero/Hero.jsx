import "./hero.css";

function Hero() {
  return (
    <section className="hero flex">
      <div className="left-section">
        <div className="parent-avatar">
          <img src="https://avatars.githubusercontent.com/u/167251907?v=4" className="avatar" alt="my-photo" />
          <span className="icon-verified" />
        </div>
        <h1 className="title">Frontend Developer & Full Stack Developer</h1>
        <p className="subTitle">
          I am a passionate software developer specialized in building beautiful and
          functional web applications. With expertise in React, Vue.js, TypeScript, and modern
          JavaScript, I create scalable solutions with exceptional user experiences. Always eager
          to learn new technologies and contribute to impactful projects.
        </p>
        <div className="all-icons flex">
          <a href="https://linkedin.com/in/mohamed-mostafa-541b56247/" target="_blank" rel="noreferrer">
            <div className="icon icon-social-linkedin" />
          </a>
          <a href="#" target="_blank" rel="noreferrer">
            <div className="icon icon-facebook" />
          </a>
          <a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer">
            <div className="icon icon-github" />
          </a>
          <a href="#" target="_blank" rel="noreferrer">
            <div className="icon icon-instagram" />
          </a>
        </div>
      </div>
      <div className="right-section animation">💻 Web Developer</div>
    </section>
  );
}

export default Hero;
