import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaStar,
  FaDumbbell,
  FaAppleAlt,
  FaUsers,
  FaLock,
} from "react-icons/fa";

import "./Membership.css";

const plans = [
  {
    id: 1,
    name: "Basic",
    price: "₹999",
    duration: "/month",
    features: [
      "Unlimited Gym Access",
      "Cardio Zone",
      "Locker Facility",
      "Free Fitness Assessment",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "Premium",
    price: "₹1999",
    duration: "/month",
    features: [
      "Everything in Basic",
      "Personal Trainer",
      "Customized Diet Plan",
      "Yoga & Zumba Classes",
      "Steam Bath Access",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "Elite",
    price: "₹2999",
    duration: "/month",
    features: [
      "Unlimited Gym Access",
      "1-on-1 Coaching",
      "Advanced Nutrition Plan",
      "All Group Classes",
      "Supplement Guidance",
      "VIP Support",
    ],
    popular: false,
  },
];

function Membership() {
  return (
    <section className="membership">

      <div className="membership-header">

        <span className="section-tag">
          MEMBERSHIP PLANS
        </span>

        <h1>Choose Your Perfect Plan</h1>

        <p>
          Whether you're just starting your fitness journey or you're an experienced athlete,
          FitZone has the perfect membership for you.
        </p>

      </div>

      <div className="membership-container">

        {plans.map((plan) => (

          <div
            className={`membership-card ${
              plan.popular ? "popular" : ""
            }`}
            key={plan.id}
          >

            {plan.popular && (
              <div className="popular-badge">
                <FaStar /> Most Popular
              </div>
            )}

            <h2>{plan.name}</h2>

            <div className="price">

              <span>{plan.price}</span>

              <small>{plan.duration}</small>

            </div>

            <div className="features">

              {plan.features.map((feature, index) => (

                <div key={index}>

                  <FaCheckCircle />

                  <span>{feature}</span>

                </div>

              ))}

            </div>

            <Link
              to="/booking"
              className="membership-btn"
            >
              Join Now
            </Link>

          </div>

        ))}

      </div>

      <div className="membership-benefits">

        <h2>Why Choose FitZone?</h2>

        <div className="benefits-grid">

          <div>
            <FaDumbbell />
            <h3>Modern Equipment</h3>
            <p>Train with world-class fitness machines.</p>
          </div>

          <div>
            <FaUsers />
            <h3>Expert Trainers</h3>
            <p>Certified trainers to guide every workout.</p>
          </div>

          <div>
            <FaAppleAlt />
            <h3>Nutrition Support</h3>
            <p>Personalized meal and diet recommendations.</p>
          </div>

          <div>
            <FaLock />
            <h3>Flexible Membership</h3>
            <p>Affordable plans with no hidden charges.</p>
          </div>

        </div>

      </div>

      <div className="membership-cta">

        <h2>Ready To Transform Your Body?</h2>

        <p>
          Join hundreds of members achieving their fitness goals at FitZone.
        </p>

        <Link
          to="/booking"
          className="cta-btn"
        >
          Book Free Trial
        </Link>

      </div>

    </section>
  );
}

export default Membership;