import { useEffect, useState } from "react";
import "./MemberModal.css";

function MemberModal({
  isOpen,
  onClose,
  onSave,
  editingMember,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  useEffect(() => {
    if (editingMember) {
      setFormData({
        fullName: editingMember.fullName,
        email: editingMember.email,
        phone: editingMember.phone,
        password: "",
      });
    } else {
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        password: "",
      });
    }
  }, [editingMember]);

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

      <div className="member-modal">

        <h2>
          {editingMember ? "Edit Member" : "Add Member"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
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
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          {!editingMember && (
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          )}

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
              {editingMember ? "Update" : "Save"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default MemberModal;