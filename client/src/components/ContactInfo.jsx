import "./ContactInfo.css";

function ContactInfo() {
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
            <p>FitZone Gym</p>
            <p>Bengaluru, Karnataka</p>
          </div>

          <div className="info-card">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-card">
            <h3>📧 Email</h3>
            <p>support@fitzone.com</p>
          </div>

          <div className="info-card">
            <h3>🕒 Working Hours</h3>
            <p>Mon - Sat : 6 AM - 10 PM</p>
            <p>Sunday : 7 AM - 8 PM</p>
          </div>

        </div>

        <form className="contact-form">

          <input type="text" placeholder="Full Name" />

          <input type="email" placeholder="Email Address" />

          <input type="text" placeholder="Phone Number" />

          <textarea
            rows="6"
            placeholder="Write your message..."
          ></textarea>

          <button>Send Message</button>

        </form>

      </div>

    </section>
  );
}

export default ContactInfo;