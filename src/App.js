import "./App.css";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Reviews from "./components/Reviews";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  return (
    <>
      <Navbar cartCount={cart.length} />
      <Hero />
      <Products addToCart={addToCart} />
      <Cart cart={cart} removeFromCart={removeFromCart} />
      <Reviews />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default App;