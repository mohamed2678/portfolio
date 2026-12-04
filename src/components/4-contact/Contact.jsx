import { useState } from "react";
import "./contact.css";

function Contact() {
  const [formData, setFormData] = useState({ email: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent("Portfolio inquiry");
    const body = encodeURIComponent(`From: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:mohamed.galal2729@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-intro">
        <p className="section-kicker">GET IN TOUCH</p>
        <h2 id="contact-title">Have a project in <span>mind?</span></h2>
        <p>I'm open to discussing web development projects, collaboration, and new opportunities. Tell me a little about what you're working on.</p>
        <a className="contact-email" href="mailto:mohamed.galal2729@gmail.com">mohamed.galal2729@gmail.com <span aria-hidden="true">↗</span></a>
        <div className="contact-socials">
          <a href="https://linkedin.com/in/mohamed-mostafa-541b56247/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/mohamed2678" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Your email</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
        <label htmlFor="message">How can I help?</label>
        <textarea id="message" name="message" placeholder="Tell me about your idea or opportunity..." rows="5" value={formData.message} onChange={handleChange} required />
        <button type="submit" className="button button-primary">Open email to send <span aria-hidden="true">↗</span></button>
        <p className="form-note">Your email app will open with your message ready to send.</p>
      </form>
    </section>
  );
}

export default Contact;
