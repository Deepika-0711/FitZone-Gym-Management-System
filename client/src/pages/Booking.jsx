import { useState } from "react";
import { toast } from "react-toastify";
import API from "../services/api";
import "./Booking.css";

function Booking() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    fitnessGoal: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await API.post("/bookings", formData);

      toast.success(res.data.message || "Free Trial Booked Successfully!");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        preferredDate: "",
        preferredTime: "",
        fitnessGoal: "",
        message: "",
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking Failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="booking-page">
      <div className="booking-container">
        <div className="booking-left">
          <span className="booking-tag">FREE TRIAL</span>

          <h1>Book Your First Workout Today</h1>

          <p>
            Join hundreds of members transforming their lives with expert
            trainers, premium equipment and personalized fitness plans.
          </p>

          <div className="booking-features">
            <p>✅ Certified Master Trainers</p>
            <p>✅ Personalized Workout & Diet Consultation</p>
            <p>✅ Flexible Early Morning & Evening Timings</p>
            <p>✅ Full Access to Cardio & Strength Zones</p>
            <p>⭐ 500+ Active & Satisfied Members</p>
          </div>
        </div>

        <div className="booking-right">
          <h2>Book Your Free Trial</h2>
          <p className="form-text">
            Start your fitness journey by scheduling your first complimentary session.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div>
                <label style={{ fontSize: "0.75rem", color: "#94a3b8", display: "block", marginBottom: "4px" }}>
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: "0.75rem", color: "#94a3b8", display: "block", marginBottom: "4px" }}>
                  Preferred Time
                </label>
                <input
                  type="time"
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <select
              name="fitnessGoal"
              value={formData.fitnessGoal}
              onChange={handleChange}
              required
            >
              <option value="">Select Fitness Goal</option>
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Cardio</option>
              <option>Yoga</option>
              <option>CrossFit</option>
              <option>General Fitness</option>
            </select>

            <textarea
              rows="3"
              name="message"
              placeholder="Any specific goals or injury history?"
              value={formData.message}
              onChange={handleChange}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Booking Session..." : "Confirm Free Trial"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Booking;