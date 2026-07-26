import { useEffect, useState } from "react";
import "./TrainerModal.css";

function TrainerModal({
  isOpen,
  onClose,
  onSave,
  editingTrainer,
}) {
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    experience: "",
    certification: "",
    phone: "",
    email: "",
    image: "",
    bio: "",
  });

  useEffect(() => {
    if (editingTrainer) {
      setFormData(editingTrainer);
    } else {
      setFormData({
        name: "",
        specialization: "",
        experience: "",
        certification: "",
        phone: "",
        email: "",
        image: "",
        bio: "",
      });
    }
  }, [editingTrainer]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="trainer-modal">

        <h2>
          {editingTrainer ? "Edit Trainer" : "Add Trainer"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            name="name"
            placeholder="Trainer Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            name="specialization"
            placeholder="Specialization"
            value={formData.specialization}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="experience"
            placeholder="Experience (Years)"
            value={formData.experience}
            onChange={handleChange}
            required
          />

          <input
            name="certification"
            placeholder="Certification"
            value={formData.certification}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
          />

          <textarea
            name="bio"
            placeholder="Trainer Bio"
            rows="4"
            value={formData.bio}
            onChange={handleChange}
          />

          <div className="modal-buttons">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              {editingTrainer ? "Update" : "Save"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default TrainerModal;