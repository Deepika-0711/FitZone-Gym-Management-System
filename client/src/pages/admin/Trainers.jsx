import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import TrainerModal from "../../components/admin/TrainerModal";

import {
  getTrainers,
  addTrainer,
  updateTrainer,
  deleteTrainer,
} from "../../services/trainerApi";

import { FaPlus, FaSearch, FaEdit, FaTrash } from "react-icons/fa";

import Swal from "sweetalert2";
import { toast } from "react-toastify";

import "./Trainers.css";

function Trainers() {

  const [trainers, setTrainers] = useState([]);
  const [search, setSearch] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState(null);

  useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      const data = await getTrainers();
      setTrainers(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSave = async (trainer) => {

    try {

      if (editingTrainer) {

        await updateTrainer(
          editingTrainer._id,
          trainer
        );

        toast.success("Trainer Updated");

      } else {

        await addTrainer(trainer);

        toast.success("Trainer Added");

      }

      fetchTrainers();

      setEditingTrainer(null);

    } catch {

      toast.error("Operation Failed");

    }

  };

  const handleEdit = (trainer) => {

    setEditingTrainer(trainer);

    setIsOpen(true);

  };

  const handleDelete = async (id) => {

    const result = await Swal.fire({
      title: "Delete Trainer?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff4d4d",
    });

    if (result.isConfirmed) {

      await deleteTrainer(id);

      toast.success("Trainer Deleted");

      fetchTrainers();

    }

  };

  const filteredTrainers = trainers.filter((trainer) =>
    trainer.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (

    <AdminLayout>

      <div className="trainers-page">

        <div className="trainers-header">

          <h1>Trainer Management</h1>

          <button
            className="add-btn"
            onClick={() => {
              setEditingTrainer(null);
              setIsOpen(true);
            }}
          >
            <FaPlus />
            Add Trainer
          </button>

        </div>

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search Trainer..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

        </div>
                <div className="trainers-table">

          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredTrainers.length > 0 ? (

                filteredTrainers.map((trainer) => (

                  <tr key={trainer._id}>

                    <td>{trainer.name}</td>

                    <td>{trainer.specialization}</td>

                    <td>{trainer.experience} Years</td>

                    <td>{trainer.phone}</td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(trainer)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDelete(trainer._id)
                        }
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="no-data"
                  >
                    No Trainers Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        <TrainerModal
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            setEditingTrainer(null);
          }}
          onSave={handleSave}
          editingTrainer={editingTrainer}
        />

      </div>

    </AdminLayout>

  );
}

export default Trainers;