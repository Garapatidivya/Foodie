import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-container">
        {/* Logo and Side Text */}
        <div className="nav-logo">
          <h1>
            <Link to="/">Foodie</Link>
          </h1>
          <span className="nav-side-text">Delicious meals, fast delivery!</span>
        </div>

        {/* Nav Links */}
        <ul className="nav-links">
          {["/", "/about", "/menu", "/contact"].map((path, i) => {
            const names = ["Home", "About", "Menu", "Contact"];
            return (
              <li key={i}>
                <Link
                  to={path}
                  className={`nav-link ${
                    location.pathname === path ? "active" : ""
                  }`}
                >
                  {names[i]}
                  <span className="hover-line"></span>
                </Link>
              </li>
            );
          })}
           {/* Order Button */}
            <li>
              <Link to="/order" className="nav-link order-btn">Order Now</Link></li>

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
