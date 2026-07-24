import { useEffect, useState } from "react";
import API from "../services/api";
import ProgramsSection from "../components/ProgramsSection";

function Programs() {
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    try {
      const res = await API.get("/programs");
      setPrograms(res.data.programs);
    } catch (error) {
      console.error(error);
    }
  };

  return (
  
    <div style={{ padding: "40px" }}>
      <h1>Workout Programs</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {programs.map((program) => (
          <div
            key={program._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={program.image}
              alt={program.title}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />

            <h2>{program.title}</h2>

            <p>{program.description}</p>

            <p>
              <strong>Duration:</strong> {program.duration}
            </p>

            <p>
              <strong>Difficulty:</strong> {program.difficulty}
            </p>

            <p>
              <strong>Trainer:</strong> {program.trainer}
            </p>
          </div>
        ))}
      </div>
    </div>
    
  );
}

export default Programs;