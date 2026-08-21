import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaClock, FaFire, FaUserTie, FaDumbbell } from "react-icons/fa";
import { getPrograms } from "../services/programApi";
import "./Programs.css";

const fallbackPrograms = [
  {
    _id: "1",
    title: "Strength & Muscle Building",
    description: "Build raw muscular power and sculpted definition with progressive overload resistance training.",
    duration: "12 Weeks",
    difficulty: "Intermediate",
    trainer: "Rahul Sharma",
    price: 1499,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
  },
  {
    _id: "2",
    title: "High Intensity Cardio & Fat Loss",
    description: "Torch calories, build cardiovascular stamina, and shred body fat with high-energy interval training.",
    duration: "8 Weeks",
    difficulty: "Beginner",
    trainer: "Priya Nair",
    price: 999,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800",
  },
  {
    _id: "3",
    title: "Yoga, Flexibility & Mindfulness",
    description: "Enhance mobility, core balance, joint health, and mental wellness through guided asanas and breathwork.",
    duration: "6 Weeks",
    difficulty: "Beginner",
    trainer: "Anjali Verma",
    price: 799,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800",
  },
  {
    _id: "4",
    title: "CrossFit & Functional Conditioning",
    description: "Athletic conditioning incorporating olympic lifting, plyometrics, kettlebells, and bodyweight agility.",
    duration: "10 Weeks",
    difficulty: "Advanced",
    trainer: "Arjun Mehta",
    price: 1999,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
  },
];

function Programs() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDifficulty, setFilterDifficulty] = useState("All");

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    try {
      setLoading(true);
      const data = await getPrograms();
      if (data && data.length > 0) {
        setPrograms(data);
      } else {
        setPrograms(fallbackPrograms);
      }
    } catch (error) {
      console.warn("Using fallback programs:", error.message);
      setPrograms(fallbackPrograms);
    } finally {
      setLoading(false);
    }
  };

  const filteredPrograms = programs.filter((p) => {
    if (filterDifficulty === "All") return true;
    return p.difficulty === filterDifficulty;
  });

  return (
    <section className="programs-page">
      <div className="programs-page-header">
        <span className="section-tag">FITNESS PROGRAMS</span>
        <h1>Engineered For Maximum Results</h1>
        <p>
          Choose from elite, coach-led training programs designed for all fitness levels.
          Transform your body, mind, and performance with FitZone.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "20px" }}>
          {["All", "Beginner", "Intermediate", "Advanced"].map((level) => (
            <button
              key={level}
              onClick={() => setFilterDifficulty(level)}
              style={{
                background: filterDifficulty === level ? "#ff4d4d" : "#1e293b",
                color: "#fff",
                border: "1px solid " + (filterDifficulty === level ? "#ff4d4d" : "#334155"),
                padding: "8px 18px",
                borderRadius: "20px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "0.85rem",
                transition: "all 0.3s ease",
              }}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <div className="programs-grid">
        {filteredPrograms.map((program) => (
          <div className="program-card-item" key={program._id || program.title}>
            <div className="program-card-img-wrapper">
              <img
                src={program.image || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800"}
                alt={program.title}
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800";
                }}
              />
              <span className="program-difficulty-badge">
                {program.difficulty || "All Levels"}
              </span>
            </div>

            <div className="program-card-body">
              <h3>{program.title}</h3>
              <p className="desc">{program.description}</p>

              <div className="program-meta">
                <span>
                  <FaClock style={{ color: "#ff4d4d" }} /> {program.duration}
                </span>
                <span>
                  <FaUserTie style={{ color: "#38bdf8" }} /> {program.trainer}
                </span>
              </div>

              <div className="program-card-footer">
                <div className="program-price">
                  {program.price ? `₹${program.price}` : "Included"}
                </div>
                <Link to="/booking" className="program-join-btn">
                  Join Program
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Programs;