import User from "../models/User.js";
import Booking from "../models/Booking.js";
import Membership from "../models/Membership.js";
import Program from "../models/Program.js";
import Trainer from "../models/Trainer.js";
import Contact from "../models/Contact.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalMembers = await User.countDocuments({ role: "member" });
    const totalBookings = await Booking.countDocuments();
    const totalMemberships = await Membership.countDocuments();
    const totalPrograms = await Program.countDocuments();
    const totalTrainers = await Trainer.countDocuments();
    const totalContacts = await Contact.countDocuments();

    const latestMembers = await User.find({ role: "member" })
      .sort({ createdAt: -1 })
      .limit(5);

    const latestBookings = await Booking.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      stats: {
        totalMembers,
        totalBookings,
        totalMemberships,
        totalPrograms,
        totalTrainers,
        totalContacts,
      },
      latestMembers,
      latestBookings,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};