import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Order.css";
import BackImage from "../assets/back.jpg";
import Footer from "./Footer";

function Order({ cart, clearCart }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate(); // For navigation

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (!formData.name || !formData.email || !formData.address) {
      alert("⚠️ Please fill your details before placing the order!");
      return;
    }
    if (cart.length === 0) {
      alert("🛒 Your cart is empty!");
      return;
    }

    // ✅ Success
    setSuccess(true);
    clearCart();
  };

  return (
    <>
    <div className="order-container" style={{ backgroundImage: `url(${BackImage})` }}>
      <div className="overlay">
        <h2 className="order-title">🛍️ Checkout</h2>

        {/* Empty cart message with Menu button */}
        {cart.length === 0 && !success ? (
          <div className="empty-cart-card">
            <h3>🛒 Your Cart is Empty!</h3>
            <p>Looks like you haven’t added any items yet.</p>
            <button
              className="menu-btn"
              onClick={() => navigate("/menu")} // Navigate to menu
            >
              🍽️ Go to Menu
            </button>
          </div>
        ) : success ? (
          <div className="success-message">
            <h3>✅ Order Successful!</h3>
            <p>Your food is on the way 🚚🍴</p>
            <button className="menu-btn" onClick={() => navigate("/menu")}>
              🍽️ Order More
            </button>
          </div>
        ) : (
          <>
            <div className="cart-summary">
              <h3>🛒 Cart Summary</h3>
              <ul>
                {cart.map((item, idx) => (
                  <li key={idx}>
                    {item.name} - ₹{item.price}
                  </li>
                ))}
              </ul>
              <p>
                <strong>Total: ₹{totalAmount}</strong>
              </p>
            </div>

            {/* User Details */}
            <div className="order-form">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="address"
                placeholder="Delivery Address"
                value={formData.address}
                onChange={handleChange}
                required
              ></textarea>
              <button onClick={handlePlaceOrder} className="order-btn">
                🚀 Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
    <Footer />
    </>
  );
}

export default Order;
