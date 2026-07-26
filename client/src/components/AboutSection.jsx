import { Link } from "react-router-dom";
import "./AboutSection.css";
import { FaDumbbell, FaUsers,FaHeartbeat, FaMedal,} from "react-icons/fa";

function AboutSection() {
  return (
    <section className="about">
      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900"
            alt="Gym"
          />
        </div>

        <div className="about-content">
          <span className="about-tag">ABOUT FITZONE</span>

          <h2>Become The Strongest Version Of Yourself</h2>

          <p>
            At FitZone, we combine certified trainers, modern equipment,
            personalized workout plans, and a motivating environment to help
            you achieve your fitness goals.
          </p>
          <p className="about-highlight">

             Trusted by 500+ fitness enthusiasts across the city.
          </p>
          
          <div className="about-features">

  <div>
    <FaUsers />
    <span>Certified Trainers</span>
  </div>

  <div>
    <FaDumbbell />
    <span>Modern Equipment</span>
  </div>

  <div>
    <FaHeartbeat />
    <span>Personalized Plans</span>
  </div>

  <div>
    <FaMedal />
    <span>Flexible Membership</span>
  </div>

</div>

          <Link to="/membership" className="about-btn">
            Join Today
          </Link>

          <Link to="/booking" className="trial-btn">
              Free Trial
           </Link>
        
        </div>

      </div>
    </section>
  );
}

export default AboutSection;