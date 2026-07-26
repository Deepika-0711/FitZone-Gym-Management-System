import { useState } from "react";
import "./CalorieCalculator.css";

function CalorieCalculator() {
  const [formData, setFormData] = useState({
    age: "",
    gender: "male",
    height: "",
    weight: "",
    activity: "1.2",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const calculateCalories = (e) => {
    e.preventDefault();

    const age = Number(formData.age);
    const height = Number(formData.height);
    const weight = Number(formData.weight);
    const activity = Number(formData.activity);

    let bmr = 0;

    if (formData.gender === "male") {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const maintenance = Math.round(bmr * activity);

    setResult({
      bmr: Math.round(bmr),
      maintain: maintenance,
      lose: maintenance - 500,
      gain: maintenance + 500,
    });
  };

  return (
    <div className="calorie-container">

      <div className="calorie-card">

        <h1>Calorie Calculator</h1>

        <form onSubmit={calculateCalories}>

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <input
            type="number"
            name="height"
            placeholder="Height (cm)"
            value={formData.height}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="weight"
            placeholder="Weight (kg)"
            value={formData.weight}
            onChange={handleChange}
            required
          />

          <select
            name="activity"
            value={formData.activity}
            onChange={handleChange}
          >
            <option value="1.2">Sedentary</option>
            <option value="1.375">Light Exercise</option>
            <option value="1.55">Moderate Exercise</option>
            <option value="1.725">Heavy Exercise</option>
            <option value="1.9">Athlete</option>
          </select>

          <button type="submit">
            Calculate
          </button>

        </form>

        {result && (
          <div className="result-box">

            <h2>Your Results</h2>

            <p><strong>BMR:</strong> {result.bmr} kcal/day</p>

            <p><strong>Maintenance:</strong> {result.maintain} kcal/day</p>

            <p><strong>Weight Loss:</strong> {result.lose} kcal/day</p>

            <p><strong>Weight Gain:</strong> {result.gain} kcal/day</p>

          </div>
        )}

      </div>

    </div>
  );
}

export default CalorieCalculator;