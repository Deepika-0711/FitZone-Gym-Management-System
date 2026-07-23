import "./TestimonialsSection.css";

const testimonials = [
  {
    id: 1,
    name: "Ananya Patel",
    review:
      "FitZone completely transformed my fitness journey. The trainers are very supportive!",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    id: 2,
    name: "Rohit Kumar",
    review:
      "Excellent equipment, clean environment, and flexible membership plans.",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    id: 3,
    name: "Sneha Reddy",
    review:
      "I lost 12 kg in 5 months with the guidance of FitZone trainers.",
    rating: "⭐⭐⭐⭐⭐",
  },
];

function TestimonialsSection() {
  return (
    <section className="testimonials">
      <h2>What Our Members Say</h2>

      <div className="testimonial-container">
        {testimonials.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <p>"{item.review}"</p>

            <h3>{item.name}</h3>

            <span>{item.rating}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TestimonialsSection;