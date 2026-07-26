import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h2>FITZONE</h2>
        <p>Admin Panel</p>
      </div>

      <nav className="sidebar-menu">

        <NavLink to="/admin" end>
          <span>🏠</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin/members">
          <span>👥</span>
          <span>Members</span>
        </NavLink>

        <NavLink to="/admin/bookings">
          <span>📅</span>
          <span>Bookings</span>
        </NavLink>

        <NavLink to="/admin/programs">
          <span>🏋️</span>
          <span>Programs</span>
        </NavLink>

        <NavLink to="/admin/trainers">
          <span>💪</span>
          <span>Trainers</span>
        </NavLink>

        <NavLink to="/admin/contact">
          <span>📩</span>
          <span>Contact</span>
        </NavLink>

      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn">
          🚪 <span>Logout</span>
        </button>
      </div>

       <Link to="/admin/contact-messages">
          Contact Messages
       </Link>

    </aside>
  );
}

export default Sidebar;