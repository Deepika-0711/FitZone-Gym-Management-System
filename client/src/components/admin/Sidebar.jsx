import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.info("Logged out from Admin Panel");
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>🏋️ FITZONE</h2>
        <p>Admin Control Center</p>
      </div>

      <nav className="sidebar-menu">
        <NavLink to="/admin" end className={({ isActive }) => (isActive ? "active" : "")}>
          <span>🏠</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin/members" className={({ isActive }) => (isActive ? "active" : "")}>
          <span>👥</span>
          <span>Members</span>
        </NavLink>

        <NavLink to="/admin/bookings" className={({ isActive }) => (isActive ? "active" : "")}>
          <span>📅</span>
          <span>Bookings</span>
        </NavLink>

        <NavLink to="/admin/programs" className={({ isActive }) => (isActive ? "active" : "")}>
          <span>🏋️</span>
          <span>Programs</span>
        </NavLink>

        <NavLink to="/admin/trainers" className={({ isActive }) => (isActive ? "active" : "")}>
          <span>💪</span>
          <span>Trainers</span>
        </NavLink>

        <NavLink to="/admin/memberships" className={({ isActive }) => (isActive ? "active" : "")}>
          <span>💳</span>
          <span>Memberships</span>
        </NavLink>

        <NavLink to="/admin/contact-messages" className={({ isActive }) => (isActive ? "active" : "")}>
          <span>📩</span>
          <span>Messages</span>
        </NavLink>

        <NavLink to="/" target="_blank" rel="noopener noreferrer">
          <span>🌐</span>
          <span>View Website</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          🚪 <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;