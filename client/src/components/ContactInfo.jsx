import { useState } from "react";
import { toast } from "react-toastify";
import { createContact } from "../services/contactApi";
import "./ContactInfo.css";

function ContactInfo() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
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
      const res = await createContact(formData);
      toast.success(res?.message || "Message sent successfully! Our team will contact you soon.");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        subject: "General Inquiry",
        message: "",
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-page">
      <div className="contact-header">
        <span>GET IN TOUCH</span>
        <h1>We're Here To Help You</h1>
        <p>
          Have questions about memberships or training? We'd love to hear from
          you. Reach out and our team will get back to you as soon as possible.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-details">
          <div className="info-card">
            <h3>📍 Address</h3>
            <p>FitZone Gym, Fitness Boulevard</p>
            <p>Bengaluru, Karnataka 560001</p>
          </div>

          <div className="info-card">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
            <p>+91 98765 01000</p>
          </div>

          <div className="info-card">
            <h3>📧 Email</h3>
            <p>support@fitzone.com</p>
            <p>membership@fitzone.com</p>
          </div>

          <div className="info-card">
            <h3>🕒 Working Hours</h3>
            <p>Mon - Sat : 6:00 AM - 10:00 PM</p>
            <p>Sunday : 7:00 AM - 8:00 PM</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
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
            type="text"
            name="subject"
            placeholder="Subject (e.g. Personal Training inquiry)"
            value={formData.subject}
            onChange={handleChange}
          />

          <textarea
            rows="5"
            name="message"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactInfo;