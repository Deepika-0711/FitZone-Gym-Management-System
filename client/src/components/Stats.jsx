import "./Stats.css";

function Stats() {
  const stats = [
    { number: "500+", label: "Happy Members" },
    { number: "25+", label: "Professional Trainers" },
    { number: "50+", label: "Modern Equipment" },
    { number: "10+", label: "Years Experience" },
  ];

  return (
    <section className="stats">
      <div className="stats-container">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <h2>{item.number}</h2>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;