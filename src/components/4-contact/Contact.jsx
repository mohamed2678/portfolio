import React, { useState } from "react";
import "./contact.css";

function Contact() {
  const [formData, setFormData] = useState({ email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Send to email
    const mailtoLink = `mailto:mohamed.galal2729@gmail.com?subject=Portfolio Contact&body=From: ${formData.email}%0A%0AMessage:%0A${formData.message}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ email: "", message: "" });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <section id="contact" className="contact-us">
      <h1 className="title">
        <span className="icon-email"></span>
      Get In Touch
      </h1>
      <p className="sub-title">
        Have a question or project in mind? Feel free to reach out!
      </p>

      <div className="flex">
        <form onSubmit={handleSubmit}>
          <div className="flex">
            <label htmlFor="email">Email address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              placeholder="your@email.com" 
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex" style={{marginTop: "24px"}} >
            <label htmlFor="message">Message</label>
            <textarea 
              required 
              id="message" 
              name="message" 
              placeholder="Tell me about your project or inquiry..."
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            {submitted ? "✓ Sent Successfully" : "Send Message"}
          </button>
        </form>
        <div className="animation"></div>
      </div>
    </section>
  );
}

export default Contact;
