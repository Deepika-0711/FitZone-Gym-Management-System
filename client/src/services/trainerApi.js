import API from "./api";

// Get All Trainers
export const getTrainers = async () => {
  const res = await API.get("/trainers");
  return res.data.trainers;
};

// Add Trainer
export const addTrainer = async (trainer) => {
  const res = await API.post("/trainers", trainer);
  return res.data;
};

// Update Trainer
export const updateTrainer = async (id, trainer) => {
  const res = await API.put(`/trainers/${id}`, trainer);
  return res.data;
};

// Delete Trainer
export const deleteTrainer = async (id) => {
  const res = await API.delete(`/trainers/${id}`);
  return res.data;
};