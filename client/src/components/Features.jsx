import "../styles/Features.css";

function Features() {
  return (
    <section className="features">

      <h2>Why Choose FitZone?</h2>

      <div className="feature-container">

        <div className="feature-card">
          <h3>🏋️ Modern Equipment</h3>
          <p>Latest fitness machines for effective workouts.</p>
        </div>

        <div className="feature-card">
          <h3>👨‍🏫 Certified Trainers</h3>
          <p>Experienced trainers to guide your fitness journey.</p>
        </div>

        <div className="feature-card">
          <h3>🥗 Nutrition Plans</h3>
          <p>Customized diet plans for every fitness goal.</p>
        </div>

        <div className="feature-card">
          <h3>🕒 Flexible Timings</h3>
          <p>Morning and evening batches for your convenience.</p>
        </div>

      </div>

    </section>
  );
}

export default Features;