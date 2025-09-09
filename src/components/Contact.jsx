import React, { useState } from "react";
import "./Contact.css";
import Footer from "./Footer";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add your API call here if needed
    setSubmitted(true);
    // Optionally, reset form fields
    e.target.reset();
  };

  return (
    <>
    <section className="contact-section">
      <div className="contact-card">
        {!submitted ? (
          <>
            <h2>🍔 Contact Foodie</h2>
            <p>Have questions, feedback, or want to place an order? Reach out to us!</p>
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message" required></textarea>
              <button type="submit">Send Message</button>
            </form>
          </>
        ) : (
          <div className="thank-you-message">
            <h2>🎉 Thank You!</h2>
            <p>We’ve received your feedback. We’ll get back to you soon!</p>
            <button onClick={() => setSubmitted(false)}>Send Another Feedback</button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="contact-footer">
        <div className="footer-left">
          <h3>Foodie</h3>
          <p>Delicious meals, delivered fast 🍕</p>
        </div>
        <div className="footer-right">
          <h4>Follow us</h4>
          <div className="social-icons">
            <a href="#"><span>🐦</span></a>
            <a href="#"><span>📘</span></a>
            <a href="#"><span>📸</span></a>
          </div>
        </div>
      </footer>
    </section>
    <Footer />
    </>

  );
}

export default Contact;
