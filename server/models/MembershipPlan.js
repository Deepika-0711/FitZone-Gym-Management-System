import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema(
  {
    planName: String,
    price: Number,
    duration: String,
    benefits: [String],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("MembershipPlan", membershipSchema);