import React from "react";
import "./Menu.css";
import Footer from "./Footer";

const menuData = {
  "Milk Shake & Ice Cream": [
    { name: "Vennila", price: 75 },
    { name: "Strawberry", price: 80 },
    { name: "Chocolate", price: 80 },
    { name: "Butter Scotch", price: 80 },
    { name: "Pista", price: 80 },
  ],
  Falooda: [
    { name: "Royal Falooda", price: 150 },
    { name: "Pista Falooda", price: 160 },
    { name: "Butter Falooda", price: 170 },
    { name: "MGS Special Falooda", price: 210 },
  ],
  Vegetarian: [
    { name: "Paneer Butter Masala", price: 180 },
    { name: "Veg Biryani", price: 120 },
    { name: "Mixed Veg Curry", price: 100 },
    { name: "Dal Tadka", price: 90 },
  ],
  "Non-Vegetarian": [
    { name: "Chicken Curry", price: 200 },
    { name: "Mutton Rogan Josh", price: 250 },
    { name: "Fish Fry", price: 180 },
    { name: "Egg Curry", price: 120 },
  ],
  "Desi Food": [
    { name: "Paratha", price: 50 },
    { name: "Chole Bhature", price: 120 },
    { name: "Aloo Puri", price: 80 },
    { name: "Rajma Chawal", price: 100 },
    { name: "Samosa", price: 30 },
  ],
  "Cool Drinks / Soda": [
    { name: "Coca Cola", price: 40 },
    { name: "Pepsi", price: 40 },
    { name: "Fanta", price: 40 },
    { name: "Sprite", price: 40 },
    { name: "Limca", price: 35 },
    { name: "Mountain Dew", price: 45 },
  ],
  "North Indian & Chinese": [
    { name: "Butter Chicken", price: 250 },
    { name: "Chicken Biryani", price: 220 },
    { name: "Paneer Tikka Masala", price: 180 },
    { name: "Hakka Noodles", price: 120 },
    { name: "Manchurian Dry", price: 130 },
    { name: "Spring Roll", price: 100 },
  ],
};

function Menu({ cart, addToCart, removeFromCart }) {
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <>
    <div className="menu-container">
      <h2 className="menu-heading">📋 Our Restaurant Menu</h2>

      {Object.keys(menuData).map((category, idx) => (
        <div key={idx} className="menu-category">
          <h3>{category}</h3>
          <div className="menu-items">
            {menuData[category].map((item, i) => (
              <div key={i} className="menu-card">
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
                <button onClick={() => addToCart(item)}>Add +</button>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Cart Section */}
      <div className="cart">
        <h3>🛒 Your Cart</h3>
        {cart.length === 0 ? (
          <p>No items yet</p>
        ) : (
          <>
            <ul>
              {cart.map((item, idx) => (
                <li key={idx}>
                  {item.name} - ₹{item.price}{" "}
                  <button onClick={() => removeFromCart(idx)}>❌</button>
                </li>
              ))}
            </ul>
            <p>
              <strong>Total: ₹{total}</strong>
            </p>
          </>
        )}
      </div>
    </div>
    <Footer />

    </>
  );
}

export default Menu;
