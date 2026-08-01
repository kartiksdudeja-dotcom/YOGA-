import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.jpg";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar glass">
      <div className="container nav-container">
        <Link to="/" className="logo">
          <img src={logo} alt="Trikaya Yoga logo" className="logo-image" />
          <span className="logo-text">Trikaya Yoga</span>
        </Link>

        <div className={`nav-links ${isOpen ? "active" : ""}`}>
          <Link to="/#home" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="/#about" onClick={() => setIsOpen(false)}>
            About Us
          </Link>
          <Link to="/#blogs" onClick={() => setIsOpen(false)}>
            Blogs
          </Link>
          <Link to="/#conditions" onClick={() => setIsOpen(false)}>
            Health Conditions
          </Link>
          <Link to="/#library" onClick={() => setIsOpen(false)}>
            Yoga Library
          </Link>
          <Link to="/#contact" onClick={() => setIsOpen(false)}>
            Contact
          </Link>
          <Link
            to="/appointments"
            className="btn btn-primary nav-btn"
            onClick={() => setIsOpen(false)}
          >
            Book Appointment
          </Link>
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
