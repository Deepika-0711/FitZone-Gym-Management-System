import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>FitZone</h2>

      <nav>
        <Link to="/admin">🏠 Dashboard</Link>
        <Link to="/admin/members">👥 Members</Link>
        <Link to="/admin/bookings">📅 Bookings</Link>
        <Link to="/admin/programs">🏋️ Programs</Link>
        <Link to="/admin/trainers">💪 Trainers</Link>
        <Link to="/admin/gallery">🖼 Gallery</Link>
        <Link to="/admin/contacts">📩 Contacts</Link>
      </nav>
    </div>
  );
}

export default Sidebar;