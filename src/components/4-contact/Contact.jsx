import React from "react";
import "./contact.css";

function Contact() {
  return (
    <section className="contact-us">
      <h1 className="title">
        <span className="icon-verified"></span>
      contact us
      </h1>
      <p className="sub-title">
        For inquiries, please email us at
      </p>

      <div className="flex">
        <form action="">
        <div className="flex">
          <label htmlFor="email">Email address</label>
          <input type="email" id="email" name="email" placeholder="Enter your email" />
        </div>
        <div className="flex" style={{marginTop: "24px"}} >
          <label htmlFor="message">Message</label>
          <textarea required id="message" name="message" placeholder="Enter your message"></textarea>
        </div>

          <button type="submit" className="submit-btn">Submit</button>
        </form>
        <div className="animation"></div>
      </div>
    </section>
  )
}

export default Contact;
