import API from "./api";

// Get All Memberships
export const getMemberships = async () => {
  const res = await API.get("/memberships");
  return res.data.memberships;
};

// Add Membership
export const addMembership = async (membership) => {
  const res = await API.post("/memberships", membership);
  return res.data;
};

// Update Membership
export const updateMembership = async (id, membership) => {
  const res = await API.put(`/memberships/${id}`, membership);
  return res.data;
};

// Delete Membership
export const deleteMembership = async (id) => {
  const res = await API.delete(`/memberships/${id}`);
  return res.data;
};