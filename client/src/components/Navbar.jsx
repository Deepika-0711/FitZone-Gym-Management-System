import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaBars, FaTimes, FaDumbbell, FaUserShield, FaSignOutAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const checkUser = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (e) {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    checkUser();

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("storage", checkUser);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("storage", checkUser);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setMenuOpen(false);
    toast.info("Logged out successfully");
    navigate("/");
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Link to="/" className="logo">
        <FaDumbbell className="logo-icon" />
        <span>FITZONE</span>
      </Link>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/programs" onClick={() => setMenuOpen(false)}>
            Programs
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
            Calculator
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </li>

        {user ? (
          <li className="user-nav-item">
            {user.role === "admin" && (
              <NavLink
                to="/admin"
                className="admin-link-badge"
                onClick={() => setMenuOpen(false)}
                style={{
                  background: "#ff4d4d",
                  color: "#fff",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontWeight: "600",
                  fontSize: "0.85rem",
                  textDecoration: "none",
                  marginRight: "8px",
                }}
              >
                <FaUserShield /> Admin Panel
              </NavLink>
            )}

            <button className="logout-btn" onClick={logout} title="Logout">
              <FaSignOutAlt /> Logout ({user.fullName?.split(" ")[0] || "User"})
            </button>
          </li>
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

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </motion.nav>
  );
}

export default Navbar;