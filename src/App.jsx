// src/App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Menu from "./components/Menu";
import Contact from "./components/Contact";
import Order from "./components/Order";

function App() {
  const [cart, setCart] = useState([]); // shared cart

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/menu"
          element={<Menu cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/order" element={<Order cart={cart} clearCart={clearCart} />} />
      </Routes>
    </Router>
  );
}

export default App;
