import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    plan: {
      type: String,
      enum: ["Basic", "Standard", "Premium"],
      required: true,
    },

    duration: {
      type: String,
      enum: ["1 Month", "3 Months", "6 Months", "12 Months"],
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Membership", membershipSchema);