import { Link } from "react-router-dom";
import { FaDumbbell, FaHeart } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "8px" }}>
        <FaDumbbell style={{ color: "#ff4d4d", fontSize: "1.5rem" }} />
        <h2 style={{ margin: 0 }}>FitZone Gym</h2>
      </div>

      <p>Train Hard • Stay Healthy • Live Strong</p>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/programs">Programs</Link>
        <Link to="/membership">Membership</Link>
        <Link to="/trainers">Trainers</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/calorie-calculator">Calculator</Link>
        <Link to="/booking">Free Trial</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <hr />

      <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
        © 2026 FitZone Gym. Built with <FaHeart style={{ color: "#ff4d4d", fontSize: "0.85rem" }} /> for fitness enthusiasts.
      </p>
    </footer>
  );
}

export default Footer;