function Footer() {
  return (
    <footer className="site-footer">
      <a href="#up" className="footer-brand">Mohamed Mostafa<span>.</span></a>
      <p>Designed & built with care · © {new Date().getFullYear()}</p>
      <a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer">GitHub ↗</a>
    </footer>
  );
}

export default Footer;
