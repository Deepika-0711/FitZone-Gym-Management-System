import express from "express";
import {
  createBooking,
  getBookings,
  updateBooking,
  deleteBooking,
} from "../controllers/bookingController.js";

const router = express.Router();

// ================== BOOKINGS ==================

// Create Booking
router.post("/", createBooking);

// Get All Bookings
router.get("/", getBookings);

// Update Booking
router.put("/:id", updateBooking);

// Delete Booking
router.delete("/:id", deleteBooking);

export default router;