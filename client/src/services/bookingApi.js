import API from "./api";

// Get All Bookings
export const getBookings = async () => {
  const res = await API.get("/bookings");
  return res.data.bookings;
};

// Update Booking
export const updateBooking = async (id, booking) => {
  const res = await API.put(`/bookings/${id}`, booking);
  return res.data;
};

// Delete Booking
export const deleteBooking = async (id) => {
  const res = await API.delete(`/bookings/${id}`);
  return res.data;
};