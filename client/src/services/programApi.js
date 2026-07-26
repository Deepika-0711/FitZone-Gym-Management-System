import API from "./api";

// Get All Programs
export const getPrograms = async () => {
  const res = await API.get("/programs");
  return res.data.programs;
};

// Add Program
export const addProgram = async (program) => {
  const res = await API.post("/programs", program);
  return res.data;
};

// Update Program
export const updateProgram = async (id, program) => {
  const res = await API.put(`/programs/${id}`, program);
  return res.data;
};

// Delete Program
export const deleteProgram = async (id) => {
  const res = await API.delete(`/programs/${id}`);
  return res.data;
};