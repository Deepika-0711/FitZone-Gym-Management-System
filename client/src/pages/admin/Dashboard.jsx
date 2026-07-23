import { useEffect, useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";
import DashboardCard from "../../components/admin/DashboardCard";
import "./Dashboard.css";
import { getDashboardStats } from "../../services/dashboardApi";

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
    } catch (error) {
      console.log(error);
    }
  };

  fetchStats();
}, []);
  return (
    <>
      <Sidebar />
      <Topbar />

      <div className="dashboard-content">
        <div className="cards">

          <DashboardCard
             title="Total Members"
             value={stats.totalMembers}
             icon="👥"
         />

            <DashboardCard
              title="Bookings"
             value={stats.totalBookings}
             icon="📅"
         />

            <DashboardCard
             title="Programs"
             value={stats.totalPrograms}
             icon="🏋️"
         />

            <DashboardCard
             title="Memberships"
             value={stats.totalMemberships}
             icon="💳"
         />

        </div>

        <div className="recent-bookings">
          <h2>Recent Bookings</h2>

          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Program</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>Rahul</td>
                <td>Strength</td>
                <td>23 Jul</td>
                <td>Confirmed</td>
              </tr>

              <tr>
                <td>Ananya</td>
                <td>Yoga</td>
                <td>22 Jul</td>
                <td>Pending</td>
              </tr>

              <tr>
                <td>Rohan</td>
                <td>Cardio</td>
                <td>21 Jul</td>
                <td>Confirmed</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default Dashboard;