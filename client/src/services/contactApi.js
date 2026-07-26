import API from "./api";

// Get All Contacts
export const getContacts = async () => {
  const res = await API.get("/contact");
  return res.data.contacts;
};

// Delete Contact
export const deleteContact = async (id) => {
  const res = await API.delete(`/contact/${id}`);
  return res.data;
};