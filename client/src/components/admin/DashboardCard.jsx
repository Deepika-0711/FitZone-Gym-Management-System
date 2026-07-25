import "./DashboardCard.css";

function DashboardCard({ title, value, icon, color }) {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <div
          className="card-icon"
          style={{ background: color }}
        >
          {icon}
        </div>

        <span className="card-menu">⋮</span>
      </div>

      <div className="card-content">
        <h2>{value}</h2>
        <p>{title}</p>
      </div>

      <div className="progress">
        <div className="progress-fill"></div>
      </div>
    </div>
  );
}

export default DashboardCard;