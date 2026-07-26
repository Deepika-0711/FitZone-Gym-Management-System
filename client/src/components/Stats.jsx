import "./Stats.css";
import {
  FaUsers,
  FaDumbbell,
  FaMedal,
  FaAward,
} from "react-icons/fa";

function Stats() {
  const stats = [
    {
      icon: <FaUsers />,
      number: "500+",
      label: "Happy Members",
    },
    {
      icon: <FaDumbbell />,
      number: "25+",
      label: "Expert Trainers",
    },
    {
      icon: <FaMedal />,
      number: "50+",
      label: "Fitness Programs",
    },
    {
      icon: <FaAward />,
      number: "10+",
      label: "Years Experience",
    },
  ];

  return (
    <section className="stats">
      <div className="stats-container">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon">
              {item.icon}
            </div>

            <h2>{item.number}</h2>

            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;