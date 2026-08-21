import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../../components/admin/AdminLayout";
import DashboardCard from "../../components/admin/DashboardCard";
import { getDashboardStats } from "../../services/dashboardApi";
import "./Dashboard.css";

import {
  FaUsers,
  FaCalendarCheck,
  FaDumbbell,
  FaCreditCard,
  FaArrowUp,
  FaUserTie,
  FaEnvelope,
} from "react-icons/fa";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

function Dashboard() {
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalBookings: 0,
    totalPrograms: 0,
    totalMemberships: 0,
    totalTrainers: 0,
    totalContacts: 0,
  });
  const [latestBookings, setLatestBookings] = useState([]);
  const [latestMembers, setLatestMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await getDashboardStats();
      if (res && res.stats) {
        setStats(res.stats);
        setLatestBookings(res.latestBookings || []);
        setLatestMembers(res.latestMembers || []);
      } else if (res) {
        setStats(res);
      }
    } catch (err) {
      console.error("Failed to load dashboard stats:", err);
    } finally {
      setLoading(false);
    }
  };

  const chartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Bookings",
        data: [12, 18, 15, 25, 20, 30, Math.max(stats.totalBookings, 28)],
        fill: true,
        borderColor: "#ff4d4d",
        backgroundColor: "rgba(255,77,77,.15)",
        tension: 0.4,
        pointBackgroundColor: "#ff4d4d",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <AdminLayout>
      <div className="dashboard-content">
        <div className="welcome-section">
          <div>
            <h1>Welcome Back 👋</h1>
            <p>Here's what's happening at FitZone today.</p>
          </div>

          <Link to="/admin/members" className="add-member-btn">
            + Manage Members
          </Link>
        </div>

        <div className="cards">
          <DashboardCard
            title="Total Members"
            value={stats.totalMembers}
            icon={<FaUsers />}
            color="#2563eb"
          />

          <DashboardCard
            title="Trial Bookings"
            value={stats.totalBookings}
            icon={<FaCalendarCheck />}
            color="#22c55e"
          />

          <DashboardCard
            title="Programs"
            value={stats.totalPrograms}
            icon={<FaDumbbell />}
            color="#f97316"
          />

          <DashboardCard
            title="Memberships"
            value={stats.totalMemberships}
            icon={<FaCreditCard />}
            color="#8b5cf6"
          />

          <DashboardCard
            title="Trainers"
            value={stats.totalTrainers || 0}
            icon={<FaUserTie />}
            color="#ec4899"
          />

          <DashboardCard
            title="Inquiries"
            value={stats.totalContacts || 0}
            icon={<FaEnvelope />}
            color="#06b6d4"
          />
        </div>

        <div className="analytics">
          <div className="chart-card">
            <div className="card-title">
              <h2>Monthly Engagement</h2>
              <span>
                <FaArrowUp /> Active
              </span>
            </div>

            <Line data={chartData} options={chartOptions} />
          </div>

          <div className="activity-card">
            <h2>Overview Summary</h2>

            <ul>
              <li>
                <span>👥 Active Members</span>
                <strong>{stats.totalMembers}</strong>
              </li>

              <li>
                <span>📅 Trial Sessions</span>
                <strong>{stats.totalBookings}</strong>
              </li>

              <li>
                <span>🏋 Programs Active</span>
                <strong>{stats.totalPrograms}</strong>
              </li>

              <li>
                <span>💳 Paid Plans</span>
                <strong>{stats.totalMemberships}</strong>
              </li>

              <li>
                <span>💪 Expert Trainers</span>
                <strong>{stats.totalTrainers || 0}</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="recent-bookings">
          <div className="table-header">
            <h2>Recent Free Trial Bookings</h2>

            <Link to="/admin/bookings" className="view-all-btn">
              View All
            </Link>
          </div>

          <table>
            <thead>
              <tr>
                <th>Member</th>
                <th>Goal</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {latestBookings.length > 0 ? (
                latestBookings.map((b) => (
                  <tr key={b._id}>
                    <td>
                      <div className="user-info">
                        <img
                          src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(b.fullName)}`}
                          alt={b.fullName}
                        />
                        <div>
                          <div>{b.fullName}</div>
                          <small style={{ color: "#94a3b8", fontSize: "0.75rem" }}>{b.email}</small>
                        </div>
                      </div>
                    </td>

                    <td>{b.fitnessGoal || "General Fitness"}</td>

                    <td>
                      {b.preferredDate ? new Date(b.preferredDate).toLocaleDateString() : "N/A"}
                    </td>

                    <td>{b.preferredTime || "N/A"}</td>

                    <td>
                      <span className={`status ${(b.status || "Pending").toLowerCase()}`}>
                        {b.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-data" style={{ textAlign: "center", padding: "20px" }}>
                    {loading ? "Loading bookings..." : "No recent bookings found"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Dashboard;