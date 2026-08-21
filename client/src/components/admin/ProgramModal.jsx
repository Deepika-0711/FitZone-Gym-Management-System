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
    difficulty: "Beginner",
    trainer: "",
    price: "",
    image: "",
  });

  useEffect(() => {
    if (editingProgram) {
      setFormData({
        title: editingProgram.title || "",
        description: editingProgram.description || "",
        duration: editingProgram.duration || "",
        difficulty: editingProgram.difficulty || "Beginner",
        trainer: editingProgram.trainer || "",
        price: editingProgram.price !== undefined ? editingProgram.price : "",
        image: editingProgram.image || "",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        duration: "",
        difficulty: "Beginner",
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
    onSave({
      ...formData,
      price: Number(formData.price) || 0,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="program-modal">
        <h2>{editingProgram ? "Edit Program" : "Add Program"}</h2>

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
            placeholder="Program Description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            required
          />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <input
              name="duration"
              placeholder="Duration (e.g. 8 Weeks)"
              value={formData.duration}
              onChange={handleChange}
              required
            />

            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              style={{
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #334155",
                background: "#0f172a",
                color: "#fff",
              }}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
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
              placeholder="Price (₹)"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          <input
            name="image"
            placeholder="Image URL (optional)"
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
              {editingProgram ? "Update Program" : "Save Program"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProgramModal;