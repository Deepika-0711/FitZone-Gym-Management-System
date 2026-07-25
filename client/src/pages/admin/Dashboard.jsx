import { useEffect, useState } from "react";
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
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchStats();
  }, []);

  const chartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],

    datasets: [
      {
        label: "Bookings",
        data: [12, 18, 15, 25, 20, 30, 28],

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

            <h1>
              Welcome Back 👋
            </h1>

            <p>
              Here's what's happening at FitZone today.
            </p>

          </div>

          <button className="add-member-btn">
            + Add Member
          </button>

        </div>

        <div className="cards">

          <DashboardCard
            title="Members"
            value={stats.totalMembers}
            icon={<FaUsers />}
            color="#2563eb"
          />

          <DashboardCard
            title="Bookings"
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

        </div>

        <div className="analytics">

          <div className="chart-card">

            <div className="card-title">

              <h2>Monthly Bookings</h2>

              <span>
                <FaArrowUp /> 18%
              </span>

            </div>

            <Line
              data={chartData}
              options={chartOptions}
            />

          </div>

            <div className="activity-card">

            <h2>Today's Activity</h2>

            <ul>

              <li>
                <span>👥 New Members</span>
                <strong>+12</strong>
              </li>

              <li>
                <span>📅 Trial Bookings</span>
                <strong>8</strong>
              </li>

              <li>
                <span>🏋 Programs Running</span>
                <strong>5</strong>
              </li>

              <li>
                <span>💳 Membership Renewals</span>
                <strong>4</strong>
              </li>

            </ul>

          </div>

        </div>

        <div className="recent-bookings">

          <div className="table-header">

            <h2>Recent Bookings</h2>

            <button className="view-all-btn">
              View All
            </button>

          </div>

          <table>

            <thead>

              <tr>

                <th>Member</th>
                <th>Program</th>
                <th>Date</th>
                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              <tr>

                <td>

                  <div className="user-info">

                    <img
                      src="https://i.pravatar.cc/45?img=11"
                      alt="Rahul"
                    />

                    Rahul Sharma

                  </div>

                </td>

                <td>Strength Training</td>

                <td>23 Jul 2026</td>

                <td>

                  <span className="status confirmed">
                    Confirmed
                  </span>

                </td>

              </tr>

              <tr>

                <td>

                  <div className="user-info">

                    <img
                      src="https://i.pravatar.cc/45?img=12"
                      alt="Ananya"
                    />

                    Ananya Patel

                  </div>

                </td>

                <td>Yoga</td>

                <td>22 Jul 2026</td>

                <td>

                  <span className="status pending">
                    Pending
                  </span>

                </td>

              </tr>

              <tr>

                <td>

                  <div className="user-info">

                    <img
                      src="https://i.pravatar.cc/45?img=13"
                      alt="Rohan"
                    />

                    Rohan Kumar

                  </div>

                </td>

                <td>Cardio</td>

                <td>21 Jul 2026</td>

                <td>

                  <span className="status confirmed">
                    Confirmed
                  </span>

                </td>

              </tr>
                          <tr>

                <td>

                  <div className="user-info">

                    <img
                      src="https://i.pravatar.cc/45?img=15"
                      alt="Sneha"
                    />

                    Sneha Reddy

                  </div>

                </td>

                <td>Zumba</td>

                <td>20 Jul 2026</td>

                <td>

                  <span className="status confirmed">
                    Confirmed
                  </span>

                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </AdminLayout>
  );
}

export default Dashboard;