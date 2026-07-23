import "../styles/Testimonials.css";

function Testimonials() {
  const testimonials = [
    {
      name: "Rohit Kumar",
      review:
        "The trainers are amazing! I lost 12 kg in just 4 months. Highly recommended!",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Priya Sharma",
      review:
        "Excellent equipment, clean environment, and motivating trainers.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Ankit Verma",
      review:
        "The personalized workout and diet plans helped me gain muscle effectively.",
      rating: "⭐⭐⭐⭐⭐",
    },
  ];

  return (
    <section className="testimonials">
      <h2>What Our Members Say</h2>

      <div className="testimonial-container">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p className="rating">{item.rating}</p>
            <p className="review">"{item.review}"</p>
            <h3>- {item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;