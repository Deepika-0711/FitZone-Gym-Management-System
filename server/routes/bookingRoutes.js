import express from "express";
import {
  createBooking,
  getBookings,
} from "../controllers/bookingController.js";

const router = express.Router();

// Create Booking
router.post("/", createBooking);

// Get All Bookings
router.get("/", getBookings);

export default router;