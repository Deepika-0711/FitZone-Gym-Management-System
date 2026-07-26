import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-content">
          <p className="hero-tag">
  💪 #1 Premium Fitness Center
         </p>

          <h1>
            Transform Your Body,
            <br />
            Transform Your Life
          </h1>

          <p>
            Build strength, improve fitness, and achieve your goals with
            professional trainers and world-class equipment.
          </p>

          <div className="hero-buttons">
            <Link to="/membership" className="join-btn">
              Join Now
            </Link>

            <Link to="/booking" className="trial-btn">
              Book Free Trial
            </Link>

          </div>
        </div>
      </div>
      <div className="scroll-down">
     </div>
    </section>
  );
}

export default Hero;