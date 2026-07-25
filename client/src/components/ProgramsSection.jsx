import "./ProgramsSection.css";
import { FaClock, FaFire, FaUserTie } from "react-icons/fa";

const programs = [
  {
    id: 1,
    title: "Strength Training",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
    duration: "12 Weeks",
    level: "Beginner",
    trainer: "Rahul Sharma",
    description:
      "Build muscle strength with structured workouts and expert guidance.",
  },
  {
    id: 2,
    title: "Cardio Fitness",
    image:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800",
    duration: "8 Weeks",
    level: "Intermediate",
    trainer: "Anjali Verma",
    description:
      "Improve endurance, stamina, and overall cardiovascular health.",
  },
  {
    id: 3,
    title: "Yoga & Flexibility",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800",
    duration: "6 Weeks",
    level: "Beginner",
    trainer: "Priya Nair",
    description:
      "Enhance flexibility, balance, and mental wellness through yoga.",
  },
];

function ProgramsSection() {
  return (
    <section className="programs">

      <span className="section-tag">OUR PROGRAMS</span>

      <h2>Train Smarter, Become Stronger</h2>

      <p className="program-subtitle">
        Discover world-class fitness programs designed by certified trainers
        to help you achieve your goals faster.
      </p>

      <div className="program-container">
        {programs.map((program) => (
          <div className="program-card" key={program.id}>

            <img src={program.image} alt={program.title} />

            <div className="program-content">

              <h3>{program.title}</h3>

              <p className="desc">{program.description}</p>

              <div className="program-info">

                <span>
                  <FaClock /> {program.duration}
                </span>

                <span>
                  <FaFire /> {program.level}
                </span>

                <span>
                  <FaUserTie /> {program.trainer}
                </span>

              </div>

              <button>Join Program</button>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default ProgramsSection;