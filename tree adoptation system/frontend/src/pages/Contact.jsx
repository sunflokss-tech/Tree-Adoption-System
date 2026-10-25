import { useState } from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import "./Contact.css";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is a prototype form - wire it up to a real endpoint or emailing
    // service (e.g. a /api/contact route) when you're ready to go live.
    setSent(true);
  };

  return (
    <div className="contact-page section">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="eyebrow">Get in touch</span>
          <h1>Questions about an adoption?</h1>
          <p>We're happy to help you pick a tree, understand your certificate, or report one that needs care.</p>

          <div className="contact-detail"><FiMapPin /> Aarey Colony, Mumbai, Maharashtra</div>
          <div className="contact-detail"><FiMail /> hello@rootandring.org</div>
          <div className="contact-detail"><FiPhone /> +91 98765 43210</div>
        </div>

        <form className="card contact-form" onSubmit={handleSubmit}>
          {sent ? (
            <div className="alert alert-success">
              Thanks for reaching out — we'll get back to you within a couple of days.
            </div>
          ) : (
            <>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" required />
              </div>
              <div className="field">
                <label htmlFor="msg">Message</label>
                <textarea id="msg" rows={5} required />
              </div>
              <button type="submit" className="btn btn-primary btn-block">Send message</button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
