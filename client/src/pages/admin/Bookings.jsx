import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import {
  getBookings,
  updateBooking,
  deleteBooking,
} from "../../services/bookingApi";

import {
  FaSearch,
  FaTrash,
  FaCheckCircle,
} from "react-icons/fa";

import Swal from "sweetalert2";
import { toast } from "react-toastify";

import "./Bookings.css";

function Bookings() {

  const [bookings, setBookings] = useState([]);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("All");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {

      const data = await getBookings();

      setBookings(data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleStatus = async (id, bookingStatus) => {

    try {

      await updateBooking(id, {
        status: bookingStatus,
      });

      toast.success("Status Updated");

      fetchBookings();

    } catch {

      toast.error("Update Failed");

    }

  };

  const handleDelete = async (id) => {

    const result = await Swal.fire({
      title: "Delete Booking?",
      text: "You cannot undo this action.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff4d4d",
    });

    if (result.isConfirmed) {

      await deleteBooking(id);

      toast.success("Booking Deleted");

      fetchBookings();

    }

  };

  const filteredBookings = bookings.filter((booking) => {

    const matchSearch =
      booking.fullName
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchStatus =
      status === "All" ||
      booking.status === status;

    return matchSearch && matchStatus;

  });

  return (

    <AdminLayout>

      <div className="bookings-page">

        <div className="booking-header">

          <h1>Bookings Management</h1>

          <div className="filters">

            <div className="search-box">

              <FaSearch />

              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
              />

            </div>

            <select
              value={status}
              onChange={(e)=>setStatus(e.target.value)}
            >

              <option>All</option>

              <option>Pending</option>

              <option>Approved</option>

              <option>Completed</option>

              <option>Cancelled</option>

            </select>

          </div>

        </div>
                <div className="bookings-table">

          <table>

            <thead>

              <tr>
                <th>Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Fitness Goal</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredBookings.length > 0 ? (

                filteredBookings.map((booking) => (

                  <tr key={booking._id}>

                    <td>{booking.fullName}</td>

                    <td>
                      {new Date(
                        booking.preferredDate
                      ).toLocaleDateString()}
                    </td>

                    <td>{booking.preferredTime}</td>

                    <td>{booking.fitnessGoal}</td>

                    <td>

                      <span
                        className={`status-badge ${booking.status.toLowerCase()}`}
                      >
                        {booking.status}
                      </span>

                    </td>

                    <td>

                      <button
                        className="approve-btn"
                        onClick={() =>
                          handleStatus(
                            booking._id,
                            "Approved"
                          )
                        }
                      >
                        <FaCheckCircle />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDelete(booking._id)
                        }
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    className="no-data"
                  >
                    No Bookings Found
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

export default Bookings;