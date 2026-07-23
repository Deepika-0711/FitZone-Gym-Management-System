import User from "../models/User.js";
import Booking from "../models/Booking.js";
import Program from "../models/Program.js";
import Membership from "../models/Membership.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalMembers = await User.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalPrograms = await Program.countDocuments();
    const totalMemberships = await Membership.countDocuments();

    res.json({
      success: true,
      totalMembers,
      totalBookings,
      totalPrograms,
      totalMemberships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};