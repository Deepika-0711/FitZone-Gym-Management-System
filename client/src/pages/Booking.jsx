import { useState } from "react";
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/bookings", formData);

      alert(res.data.message);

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
      alert(err.response?.data?.message || "Booking Failed");
    }
  };

  return (
    <section className="booking-page">

      <div className="booking-container">

        <div className="booking-left">

          <span className="booking-tag">
            FREE TRIAL
          </span>

          <h1>Book Your First Workout Today</h1>

          <p>
            Join hundreds of members transforming their lives with expert
            trainers, premium equipment and personalized fitness plans.
          </p>

          <div className="booking-features">
            <p>✅ Certified Trainers</p>
            <p>✅ Personalized Workout Plan</p>
            <p>✅ Flexible Timings</p>
            <p>✅ Diet Consultation</p>
            <p>⭐ 500+ Happy Members</p>
          </div>

        </div>

        <div className="booking-right">
          
          <h2>Book Your Free Trial</h2>
            <p className="form-text">
               Start your fitness journey by scheduling your first session.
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

            <input
              type="date"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              required
            />

            <input
              type="time"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
              required
            />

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
              rows="4"
              name="message"
              placeholder="Additional Message"
              value={formData.message}
              onChange={handleChange}
            />

            <button type="submit">
              Book Free Trial
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Booking;