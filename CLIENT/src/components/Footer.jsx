import { useState } from "react";
import axios from "axios";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import "./Footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const apiBase =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await axios.post(`${apiBase}/newsletter/subscribe`, {
        email,
      });
      setStatus({
        type: "success",
        message: response.data?.message || "Thank you for subscribing!",
      });
      setEmail("");
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          err.message ||
          "Unable to subscribe. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img
              src={logo}
              alt="Trikaya Yoga logo"
              className="footer-logo-image"
            />
            <span className="logo-text">Trikaya Yoga</span>
          </Link>
          <p className="footer-tagline">
            Heal Through Yoga. Empowering lives through mindful practices and
            medical-based yoga therapy.
          </p>
          <div className="social-links">
            <a
              href="https://www.youtube.com/@trikaya-d3k"
              target="_blank"
              rel="noreferrer"
              aria-label="Trikaya Yoga YouTube"
            >
              <FaYoutube size={20} />
            </a>
            <a
              href="https://www.instagram.com/trikaya_yoga_class3/"
              target="_blank"
              rel="noreferrer"
              aria-label="Trikaya Yoga Instagram"
            >
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        <div className="footer-links-col">
          <h3>Quick Links</h3>
          <Link to="/about">About Us</Link>
          <Link to="/blogs">Blogs</Link>
          <Link to="/library">Yoga Library</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-links-col">
          <h3>Conditions</h3>
          <Link to="/conditions/mental-health">Mental Health</Link>
          <Link to="/conditions/back-pain">Back Pain</Link>
          <Link to="/conditions/diabetes">Diabetes</Link>
          <Link to="/conditions/pcos">PCOS</Link>
        </div>

        <div className="footer-newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe to get health tips and updates.</p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Your email address"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
          {status.message && (
            <div
              className={`alert alert-${status.type === "success" ? "success" : "error"}`}
            >
              {status.message}
            </div>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container text-center">
          <p>
            &copy; {new Date().getFullYear()} Trikaya Yoga. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
