import React from "react";
import "./Footer.css"; // We'll style it next

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3>🍴 Foodie</h3>
        <p>Delicious meals delivered fast to your doorstep.</p>
        <div className="social-links">
          <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Foodie. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
