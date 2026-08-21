import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Topbar.css";

function Topbar() {
  const [adminUser, setAdminUser] = useState({ fullName: "Admin User", role: "admin" });

  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) {
        setAdminUser(JSON.parse(stored));
      }
    } catch (e) {}
  }, []);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h2>
          <span>FitZone</span> Admin Panel
        </h2>
      </div>

      <div className="topbar-right">
        <Link
          to="/"
          style={{
            color: "#94a3b8",
            fontSize: "0.85rem",
            textDecoration: "none",
            marginRight: "15px",
            border: "1px solid #334155",
            padding: "6px 12px",
            borderRadius: "6px",
          }}
        >
          🌐 View Website
        </Link>

        <div className="profile">
          <img
            src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(adminUser.fullName || "Admin")}&backgroundColor=ff4d4d`}
            alt="Profile Avatar"
          />

          <div>
            <h4>{adminUser.fullName || "Admin"}</h4>
            <p style={{ textTransform: "capitalize" }}>{adminUser.role || "Admin"}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;