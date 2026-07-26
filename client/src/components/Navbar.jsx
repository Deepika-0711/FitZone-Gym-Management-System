import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes, FaDumbbell } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Navbar.css";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  setMenuOpen(false);
  window.location.href = "/";
};
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Link to="/" className="logo">
        <FaDumbbell />
        <span>🏋
             FITZONE
        </span>
      </Link>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/membership" onClick={() => setMenuOpen(false)}>
            Membership
          </NavLink>
        </li>

        <li>
          <NavLink to="/trainers" onClick={() => setMenuOpen(false)}>
            Trainers
          </NavLink>
        </li>

        <li>
          <NavLink to="/gallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </NavLink>
        </li>

        <li>
          <NavLink to="/booking" onClick={() => setMenuOpen(false)}>
            Free Trial
          </NavLink>
        </li>

        <li>
           <NavLink to="/calorie-calculator" onClick={() => setMenuOpen(false)}>
             Calories
           </NavLink>
          </li> 
          
        <li>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </li>

        {user ? (
  <>

    <li>
      <button
        className="logout-btn"
        onClick={logout}
      >
        Logout
      </button>
    </li>
  </>
) : (
  <li>
    <NavLink
      to="/login"
      className="login-btn"
      onClick={() => setMenuOpen(false)}
    >
      Login
    </NavLink>
  </li>
)}
      </ul>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </motion.nav>
  );
}

export default Navbar;