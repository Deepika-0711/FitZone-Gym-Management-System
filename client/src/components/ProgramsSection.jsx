import "./ProgramsSection.css";

const programs = [
  {
    id: 1,
    title: "Strength Training",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
    duration: "12 Weeks",
    level: "Beginner",
  },
  {
    id: 2,
    title: "Cardio Fitness",
    image:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800",
    duration: "8 Weeks",
    level: "Intermediate",
  },
  {
    id: 3,
    title: "Yoga & Flexibility",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800",
    duration: "6 Weeks",
    level: "Beginner",
  },
];

function ProgramsSection() {
  return (
    <section className="programs">
      <h2>Our Programs</h2>

      <div className="program-container">
        {programs.map((program) => (
          <div className="program-card" key={program.id}>
            <img src={program.image} alt={program.title} />

            <div className="program-content">
              <h3>{program.title}</h3>

              <p>⏱ {program.duration}</p>

              <p>🔥 {program.level}</p>

              <button>Join Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProgramsSection;