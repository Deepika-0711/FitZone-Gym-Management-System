import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";
import DashboardCard from "../../components/admin/DashboardCard";
import "./Dashboard.css";

function Dashboard() {
  return (
    <>
      <Sidebar />
      <Topbar />

      <div className="dashboard-content">
        <div className="cards">

          <DashboardCard
            title="Total Members"
            value="250"
            icon="👥"
          />

          <DashboardCard
            title="Bookings"
            value="84"
            icon="📅"
          />

          <DashboardCard
            title="Programs"
            value="12"
            icon="🏋️"
          />

          <DashboardCard
            title="Revenue"
            value="₹1.25L"
            icon="💰"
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