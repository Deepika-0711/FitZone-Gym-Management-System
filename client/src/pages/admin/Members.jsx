import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import MemberModal from "../../components/admin/MemberModal";
import {
  getUsers,
  addUser,
  updateUser,
  deleteUser,
} from "../../services/userApi";

import { FaPlus, FaSearch, FaEdit, FaTrash } from "react-icons/fa";

import Swal from "sweetalert2";
import { toast } from "react-toastify";

import "./Members.css";

function Members() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");

  const [isOpen, setIsOpen] = useState(false);

  const [editingMember, setEditingMember] = useState(null);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const data = await getUsers();
      setMembers(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSave = async (member) => {
    try {
      if (editingMember) {
        await updateUser(editingMember._id, member);

        toast.success("Member Updated Successfully");
      } else {
        await addUser(member);

        toast.success("Member Added Successfully");
      }

      fetchMembers();

      setEditingMember(null);

    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    setIsOpen(true);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete Member?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff4d4d",
    });

    if (result.isConfirmed) {
      await deleteUser(id);

      toast.success("Member Deleted");

      fetchMembers();
    }
  };

  const filteredMembers = members.filter((member) =>
    member.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>

      <div className="members-page">

        <div className="members-header">

          <h1>Members Management</h1>

          <button
            className="add-btn"
            onClick={() => {
              setEditingMember(null);
              setIsOpen(true);
            }}
          >
            <FaPlus />
            Add Member
          </button>

        </div>

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search Member..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>
                <div className="members-table">

          <table>

            <thead>

              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredMembers.length > 0 ? (

                filteredMembers.map((member) => (

                  <tr key={member._id}>

                    <td>{member.fullName}</td>

                    <td>{member.email}</td>

                    <td>{member.phone}</td>

                    <td>
                      <span className="role-badge">
                        {member.role}
                      </span>
                    </td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(member)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(member._id)}
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="5" className="no-data">
                    No Members Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        <MemberModal
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            setEditingMember(null);
          }}
          onSave={handleSave}
          editingMember={editingMember}
        />

      </div>

    </AdminLayout>
  );
}

export default Members;