import { useEffect, useState } from "react";
import "./MembershipModal.css";

function MembershipModal({
  isOpen,
  onClose,
  onSave,
  editingMembership,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    plan: "Basic",
    duration: "1 Month",
    amount: "",
    paymentStatus: "Pending",
  });

  useEffect(() => {
    if (editingMembership) {
      setFormData(editingMembership);
    } else {
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        plan: "Basic",
        duration: "1 Month",
        amount: "",
        paymentStatus: "Pending",
      });
    }
  }, [editingMembership]);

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

      <div className="membership-modal">

        <h2>
          {editingMembership
            ? "Edit Membership"
            : "Add Membership"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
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

          <select
            name="plan"
            value={formData.plan}
            onChange={handleChange}
          >
            <option>Basic</option>
            <option>Standard</option>
            <option>Premium</option>
          </select>

          <select
            name="duration"
            value={formData.duration}
            onChange={handleChange}
          >
            <option>1 Month</option>
            <option>3 Months</option>
            <option>6 Months</option>
            <option>12 Months</option>
          </select>

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            required
          />

          <select
            name="paymentStatus"
            value={formData.paymentStatus}
            onChange={handleChange}
          >
            <option>Pending</option>
            <option>Paid</option>
          </select>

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
              {editingMembership ? "Update" : "Save"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default MembershipModal;