import API from "./api";

// Get All Members
export const getUsers = async () => {
  const res = await API.get("/users");
  return res.data;
};

// Add Member
export const addUser = async (user) => {
  const res = await API.post("/users", user);
  return res.data;
};

// Update Member
export const updateUser = async (id, user) => {
  const res = await API.put(`/users/${id}`, user);
  return res.data;
};

// Delete Member
export const deleteUser = async (id) => {
  const res = await API.delete(`/users/${id}`);
  return res.data;
};