import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { getContacts, deleteContact } from "../../services/contactApi";

import { FaSearch, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

import "./ContactMessages.css";

function ContactMessages() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const data = await getContacts();
      setContacts(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete Message?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff4d4d",
    });

    if (result.isConfirmed) {
      await deleteContact(id);
      toast.success("Message Deleted");
      fetchContacts();
    }
  };

  const filteredContacts = contacts.filter((contact) =>
    contact.fullName.toLowerCase().includes(search.toLowerCase()) ||
    contact.email.toLowerCase().includes(search.toLowerCase()) ||
    contact.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>

      <div className="contacts-page">

        <div className="contacts-header">
          <h1>Contact Messages</h1>
        </div>

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search by Name, Email or Subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>
                <div className="contacts-table">

          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredContacts.length > 0 ? (

                filteredContacts.map((contact) => (

                  <tr key={contact._id}>

                    <td>{contact.fullName}</td>

                    <td>{contact.email}</td>

                    <td>{contact.phone}</td>

                    <td>{contact.subject}</td>

                    <td className="message-cell">
                      {contact.message}
                    </td>

                    <td>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(contact._id)}
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="6" className="no-data">
                    No Contact Messages Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </AdminLayout>

  );
}

export default ContactMessages;