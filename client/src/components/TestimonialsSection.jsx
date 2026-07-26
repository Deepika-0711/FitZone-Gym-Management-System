import "./TestimonialsSection.css";

const testimonials = [
  {
    id: 1,
    name: "Ananya Patel",
    role: "Software Engineer",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "FitZone completely transformed my fitness journey. The trainers are incredibly supportive and the equipment is world-class.",
    rating: "★★★★★",
  },
  {
    id: 2,
    name: "Rohit Kumar",
    role: "Business Owner",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Excellent atmosphere, professional trainers, and flexible membership plans. I enjoy every workout session.",
    rating: "★★★★★",
  },
  {
    id: 3,
    name: "Sneha Reddy",
    role: "Marketing Executive",
    image:
      "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "I lost 12 kg in just 5 months. The personalized workout plans and nutrition guidance made all the difference.",
    rating: "★★★★★",
  },
];

function TestimonialsSection() {
  return (
    <section className="testimonials">

      <span className="testimonial-tag">
        TESTIMONIALS
      </span>

      <h2>What Our Members Say</h2>

      <p className="testimonial-subtitle">
        Hundreds of members have transformed their lives with FitZone.
        Here's what they have to say about their fitness journey.
      </p>

      <div className="testimonial-container">

        {testimonials.map((item) => (

          <div
            className="testimonial-card"
            key={item.id}
          >

            <div className="testimonial-rating">
              {item.rating}
            </div>

            <p className="testimonial-review">
              "{item.review}"
            </p>

            <div className="testimonial-user">

              <img
                src={item.image}
                alt={item.name}
              />

              <div>

                <h3>{item.name}</h3>

                <span>{item.role}</span>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default TestimonialsSection;