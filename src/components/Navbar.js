import { useState } from "react";

function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        Luxe Women Style
      </div>

      <div
        className={`nav-links ${
          menuOpen ? "active" : ""
        }`}
      >
        <a href="#home" onClick={closeMenu}>
          Home
        </a>

        <a
          href="#products"
          onClick={closeMenu}
        >
          Products
        </a>

        <a
          href="#reviews"
          onClick={closeMenu}
        >
          Reviews
        </a>

        <a
          href="#contact"
          onClick={closeMenu}
        >
          Contact
        </a>

        <a href="#cart" onClick={closeMenu}>
          🛒 {cartCount}
        </a>
      </div>

      <button
        className="menu-btn"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        ☰
      </button>
    </nav>
  );
}

export default Navbar;