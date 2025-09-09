import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import homeBg from "../assets/foodie.jpg"; // Your background image
import Footer from "./Footer";

function Home() {
  const navigate = useNavigate();

  const handleOrderClick = () => {
    navigate("/order"); // Navigate to the order page
  };

  return (
    <>
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Hero / Info Section */}
      <section
        className="home-hero"
        style={{
          backgroundImage: `url(${homeBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "#fff",
          padding: "0 20px",
        }}
      >
        <h1
          style={{
            fontSize: "5rem",
            fontWeight: "bold",
            marginBottom: "20px",
            color: "yellow",
          }}
        >
          Welcome to Foodie
        </h1>
        <p style={{ fontSize: "2.0rem", maxWidth: "700px" ,color:"black",fontWeight:"bold",backgroundColor:"white"
        }}>
          Foodie is your go-to platform for ordering delicious meals from your favorite restaurants.
          Fresh, fast, and right at your doorstep!
        </p>
        <button
          onClick={handleOrderClick} // Navigate when clicked
          style={{
            marginTop: "30px",
            padding: "15px 30px",
            fontSize: "2rem",
            fontWeight: "bold",
            backgroundColor: "#ff4d4d",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Order Now
        </button>
      </section>

      {/* Extra Info Section */}
      <section
        style={{
          padding: "60px 20px",
          backgroundColor: "#fff",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>Why Choose Foodie?</h2>
        <p style={{ maxWidth: "800px", margin: "0 auto", fontSize: "1.2rem", color: "#555" }}>
          We partner with the best restaurants in town to ensure you get your favorite meals,
          delivered quickly and safely. Our platform is easy to use, secure, and reliable. Enjoy
          fresh, hot meals every day without leaving your home!
        </p>
      </section>
    </div>
    <Footer />
    </>
  );
}

export default Home;
