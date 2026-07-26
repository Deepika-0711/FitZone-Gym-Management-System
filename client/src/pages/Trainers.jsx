import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaStar,
} from "react-icons/fa";

import "./Trainers.css";

const trainers = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Strength Coach",
    experience: "8 Years Experience",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Anjali Verma",
    role: "Yoga Instructor",
    experience: "6 Years Experience",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Priya Nair",
    role: "Cardio Specialist",
    experience: "7 Years Experience",
    image:
      "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 4,
    name: "Vikram Singh",
    role: "Personal Trainer",
    experience: "10 Years Experience",
    image:
      "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
  id: 5,
  name: "Arjun Mehta",
  role: "CrossFit Coach",
  experience: "9 Years Experience",
  image:
    "https://randomuser.me/api/portraits/men/52.jpg",
},
];

function Trainers() {
  return (
    <section className="trainers">

      <div className="trainers-header">

        <span className="section-tag">
          OUR TRAINERS
        </span>

        <h1>Meet Our Professional Trainers</h1>

        <p>
          Our certified fitness experts are dedicated to helping
          you achieve your goals with personalized training,
          motivation, and expert guidance.
        </p>

      </div>

      <div className="trainer-container">

        {trainers.map((trainer) => (

          <div
            className="trainer-card"
            key={trainer.id}
          >

            <div className="trainer-image">

              <img
                src={trainer.image}
                alt={trainer.name}
              />

            </div>

            <div className="trainer-content">

              <h2>{trainer.name}</h2>

              <span className="trainer-role">
                {trainer.role}
              </span>

              <div className="trainer-rating">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p>{trainer.experience}</p>

              <div className="trainer-social">

                <a href="#">
                  <FaFacebookF />
                </a>

                <a href="#">
                  <FaInstagram />
                </a>

                <a href="#">
                  <FaLinkedinIn />
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="trainer-cta">

        <h2>Ready To Train With Professionals?</h2>

        <p>
          Join FitZone today and work with certified trainers
          who will guide you throughout your fitness journey.
        </p>

        <Link
          to="/membership"
          className="trainer-btn"
        >
          Join FitZone
        </Link>

      </div>

    </section>
  );
}

export default Trainers;