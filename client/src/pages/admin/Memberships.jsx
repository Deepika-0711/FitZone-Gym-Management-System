import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import MembershipModal from "../../components/admin/MembershipModal";

import {
  getMemberships,
  addMembership,
  updateMembership,
  deleteMembership,
} from "../../services/membershipApi";

import { FaPlus, FaSearch, FaEdit, FaTrash } from "react-icons/fa";

import Swal from "sweetalert2";
import { toast } from "react-toastify";

import "./Memberships.css";

function Memberships() {

  const [memberships, setMemberships] = useState([]);
  const [search, setSearch] = useState("");

  const [isOpen, setIsOpen] = useState(false);

  const [editingMembership, setEditingMembership] = useState(null);

  useEffect(() => {
    fetchMemberships();
  }, []);

  const fetchMemberships = async () => {
    try {
      const data = await getMemberships();
      setMemberships(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSave = async (membership) => {
    try {

      if (editingMembership) {

        await updateMembership(
          editingMembership._id,
          membership
        );

        toast.success("Membership Updated");

      } else {

        await addMembership(membership);

        toast.success("Membership Added");

      }

      fetchMemberships();

      setEditingMembership(null);

    } catch {

      toast.error("Operation Failed");

    }
  };

  const handleEdit = (membership) => {

    setEditingMembership(membership);

    setIsOpen(true);

  };

  const handleDelete = async (id) => {

    const result = await Swal.fire({
      title: "Delete Membership?",
      text: "This cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff4d4d",
    });

    if (result.isConfirmed) {

      await deleteMembership(id);

      toast.success("Membership Deleted");

      fetchMemberships();

    }

  };

  const filteredMemberships = memberships.filter((item) =>
    item.fullName
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (

    <AdminLayout>

      <div className="memberships-page">

        <div className="memberships-header">

          <h1>Membership Management</h1>

          <button
            className="add-btn"
            onClick={() => {
              setEditingMembership(null);
              setIsOpen(true);
            }}
          >
            <FaPlus />
            Add Membership
          </button>

        </div>

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search Member..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>
                <div className="memberships-table">

          <table>

            <thead>

              <tr>
                <th>Name</th>
                <th>Plan</th>
                <th>Duration</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredMemberships.length > 0 ? (

                filteredMemberships.map((membership) => (

                  <tr key={membership._id}>

                    <td>{membership.fullName}</td>

                    <td>{membership.plan}</td>

                    <td>{membership.duration}</td>

                    <td>₹{membership.amount}</td>

                    <td>

                      <span
                        className={`payment-badge ${membership.paymentStatus.toLowerCase()}`}
                      >
                        {membership.paymentStatus}
                      </span>

                    </td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(membership)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(membership._id)}
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="6" className="no-data">
                    No Memberships Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        <MembershipModal
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            setEditingMembership(null);
          }}
          onSave={handleSave}
          editingMembership={editingMembership}
        />

      </div>

    </AdminLayout>

  );
}

export default Memberships;