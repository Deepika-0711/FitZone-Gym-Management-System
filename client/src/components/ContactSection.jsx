import { Link } from "react-router-dom";
import "./ContactSection.css";

function ContactSection() {
  return (
    <section className="contact-section">

      <div className="contact-overlay">

        <span className="contact-tag">
          JOIN FITZONE TODAY
        </span>

        <h2>Start Your Fitness Journey Today</h2>

        <p>
          Achieve your dream physique with certified trainers, modern equipment,
          customized workout plans, and a motivating fitness community.
        </p>

        <div className="contact-buttons">
          <Link to="/booking" className="primary-btn">
            Book Free Trial
          </Link>

          <Link to="/contact" className="secondary-btn">
            Contact Us
          </Link>
        </div>

      </div>

    </section>
  );
}

export default ContactSection;