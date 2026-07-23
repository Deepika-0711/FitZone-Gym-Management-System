import { useState } from "react";
import API from "../services/api";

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
  console.log(err);
  console.log(err.response);

  alert(err.response?.data?.message || "Booking Failed");
}
  };

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto" }}>
      <h2>Book Your Free Trial</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="date"
          name="preferredDate"
          value={formData.preferredDate}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="time"
          name="preferredTime"
          value={formData.preferredTime}
          onChange={handleChange}
          required
        />
        <br /><br />

        <select
          name="fitnessGoal"
          value={formData.fitnessGoal}
          onChange={handleChange}
          required
        >
          <option value="">Select Fitness Goal</option>
          <option value="Weight Loss">Weight Loss</option>
          <option value="Muscle Gain">Muscle Gain</option>
          <option value="Cardio">Cardio</option>
          <option value="Yoga">Yoga</option>
          <option value="CrossFit">CrossFit</option>
          <option value="General Fitness">General Fitness</option>
        </select>

        <br /><br />

        <textarea
          name="message"
          placeholder="Additional Message"
          value={formData.message}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Book Free Trial
        </button>

      </form>
    </div>
  );
}

export default Booking;