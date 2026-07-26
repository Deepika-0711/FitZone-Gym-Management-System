import { useEffect, useState } from "react";
import "./ProgramModal.css";

function ProgramModal({
  isOpen,
  onClose,
  onSave,
  editingProgram,
}) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    duration: "",
    trainer: "",
    price: "",
    image: "",
  });

  useEffect(() => {
    if (editingProgram) {
      setFormData(editingProgram);
    } else {
      setFormData({
        title: "",
        description: "",
        duration: "",
        trainer: "",
        price: "",
        image: "",
      });
    }
  }, [editingProgram]);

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
      <div className="program-modal">

        <h2>
          {editingProgram ? "Edit Program" : "Add Program"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            name="title"
            placeholder="Program Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            required
          />

          <input
            name="duration"
            placeholder="Duration"
            value={formData.duration}
            onChange={handleChange}
            required
          />

          <input
            name="trainer"
            placeholder="Trainer Name"
            value={formData.trainer}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            name="image"
            placeholder="Image URL"
            value={formData.image}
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
              {editingProgram ? "Update" : "Save"}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default ProgramModal;