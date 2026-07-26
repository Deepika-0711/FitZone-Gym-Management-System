import { motion } from "framer-motion";
import "./Gallery.css";

const galleryImages = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900",
    title: "Strength Training",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900",
    title: "Modern Gym",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900",
    title: "Yoga Session",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=900",
    title: "Cardio Workout",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900",
    title: "Personal Training",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900",
    title: "Fitness Motivation",
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=900",
    title: "Weight Lifting",
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=900",
    title: "Workout Zone",
  },
];

function Gallery() {
  return (
    <section className="gallery">

      <div className="gallery-header">

        <span className="section-tag">
          GALLERY
        </span>

        <h1>Inside FitZone</h1>

        <p>
          Explore our world-class gym, professional trainers,
          modern equipment, and inspiring workout environment.
        </p>

      </div>

      <div className="gallery-grid">

        {galleryImages.map((item) => (

          <motion.div
            key={item.id}
            className="gallery-card"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >

            <img
              src={item.image}
              alt={item.title}
            />

            <div className="gallery-overlay">

              <h3>{item.title}</h3>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Gallery;