import React from "react";
import "./About.css"; // import CSS
import Footer from "./Footer"; 

function About() {
  return (
    <>
    <section className="about-section">
      <div className="about-container">
        <h2 className="about-title">About Foodie</h2>
        <p className="about-text">
          Foodie is your go-to platform for ordering delicious meals from your favorite restaurants. 
          We are committed to bringing you fresh, fast, and tasty meals right at your doorstep.
        </p>

        <p className="about-text">
          At Foodie, we partner with a variety of local restaurants to ensure you have a wide range of cuisines to choose from. 
          Whether you crave traditional comfort food or international flavors, Foodie has something for everyone.
        </p>

        <p className="about-text">
          Our mission is to make your meal experience seamless and enjoyable. With real-time tracking, easy payment options, 
          and exceptional customer support, Foodie ensures that every order arrives hot and on time.
        </p>
      </div>
    

    </section>
     <Footer />
    </>
  );
}

export default About;
