import API from "./api";

// Create Contact Message
export const createContact = async (contactData) => {
  const res = await API.post("/contact", contactData);
  return res.data;
};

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