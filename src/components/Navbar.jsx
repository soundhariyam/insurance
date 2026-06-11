import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.jpg";

function Navbar({ onOpenQuote }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo Section */}
      <div className="logo">
        <img src={logo} alt="Trust Care Pro" className="logo-img" />
        <div>
          <h3 style={{ margin: 0 }}>TRUST CARE PRO</h3>
          <p style={{ margin: 0, fontSize: "12px", color: "#C9A24E", letterSpacing: "1px" }}>
            RELIABLE &amp; SECURE
          </p>
        </div>
      </div>

      {/* Nav Links */}
      <ul className={open ? "nav-links active" : "nav-links"}>
        <li><a href="#hero"     onClick={() => setOpen(false)}>Home</a></li>
        <li><a href="#plans"    onClick={() => setOpen(false)}>Insurance</a></li>
        <li><a href="#about"    onClick={() => setOpen(false)}>About</a></li>
        <li><a href="#features" onClick={() => setOpen(false)}>Claims</a></li>
        <li><a href="#contact"  onClick={() => setOpen(false)}>Contact</a></li>
      </ul>

      {/* Quote Button */}
      <button className="quote-btn" onClick={onOpenQuote}>
        Get a Quote
      </button>

      {/* Mobile Menu Toggle */}
      <div className="menu-toggle" onClick={() => setOpen(!open)}>
        {open ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
}

export default Navbar;