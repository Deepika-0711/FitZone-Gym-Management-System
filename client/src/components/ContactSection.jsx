import "./ContactSection.css";

function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-content">
        <h2>Start Your Fitness Journey Today</h2>

        <p>
          Join FitZone Gym and achieve your fitness goals with expert trainers,
          modern equipment, and personalized workout plans.
        </p>

        <div className="contact-buttons">
          <button>Book Free Trial</button>
          <button className="secondary">Contact Us</button>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;