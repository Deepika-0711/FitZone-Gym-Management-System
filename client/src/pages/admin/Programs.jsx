import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import ProgramModal from "../../components/admin/ProgramModal";

import {
  getPrograms,
  addProgram,
  updateProgram,
  deleteProgram,
} from "../../services/programApi";

import { FaPlus, FaSearch, FaEdit, FaTrash } from "react-icons/fa";

import Swal from "sweetalert2";
import { toast } from "react-toastify";

import "./Programs.css";

function Programs() {
  const [programs, setPrograms] = useState([]);
  const [search, setSearch] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState(null);

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    try {
      const data = await getPrograms();
      setPrograms(data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = async (program) => {
    try {
      if (editingProgram) {
        await updateProgram(editingProgram._id, program);
        toast.success("Program Updated Successfully");
      } else {
        await addProgram(program);
        toast.success("Program Added Successfully");
      }

      fetchPrograms();
      setEditingProgram(null);
    } catch (error) {
      toast.error("Operation Failed");
    }
  };

  const handleEdit = (program) => {
    setEditingProgram(program);
    setIsOpen(true);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete Program?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff4d4d",
    });

    if (result.isConfirmed) {
      await deleteProgram(id);
      toast.success("Program Deleted");
      fetchPrograms();
    }
  };

  const filteredPrograms = programs.filter(
    (program) =>
      program.title?.toLowerCase().includes(search.toLowerCase()) ||
      program.trainer?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="programs-page">
        <div className="programs-header">
          <h1>Programs Management</h1>

          <button
            className="add-btn"
            onClick={() => {
              setEditingProgram(null);
              setIsOpen(true);
            }}
          >
            <FaPlus />
            Add Program
          </button>
        </div>

        <div className="search-box">
          <FaSearch />

          <input
            type="text"
            placeholder="Search Program by Title or Trainer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="programs-table">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Trainer</th>
                <th>Duration</th>
                <th>Difficulty</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPrograms.length > 0 ? (
                filteredPrograms.map((program) => (
                  <tr key={program._id}>
                    <td>
                      <strong>{program.title}</strong>
                    </td>
                    <td>{program.trainer}</td>
                    <td>{program.duration}</td>
                    <td>
                      <span
                        style={{
                          background: "#334155",
                          color: "#38bdf8",
                          padding: "3px 8px",
                          borderRadius: "4px",
                          fontSize: "0.8rem",
                        }}
                      >
                        {program.difficulty || "Beginner"}
                      </span>
                    </td>
                    <td>₹{program.price || 0}</td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(program)}
                        title="Edit"
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(program._id)}
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-data">
                    No Programs Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <ProgramModal
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            setEditingProgram(null);
          }}
          onSave={handleSave}
          editingProgram={editingProgram}
        />
      </div>
    </AdminLayout>
  );
}

export default Programs;