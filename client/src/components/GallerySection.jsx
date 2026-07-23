import "./GallerySection.css";

const images = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
  "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800",
  "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800",
  "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800",
];

function GallerySection() {
  return (
    <section className="gallery">
      <h2>Gallery</h2>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className="gallery-item" key={index}>
            <img src={img} alt="Gym" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default GallerySection;