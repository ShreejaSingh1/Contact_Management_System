import axios from "axios";
const API = "http://localhost:5000/api/contacts";


export default function ContactList({ contacts, fetchContacts, setEditing }) {
  const del = async (id) => {
  if (!window.confirm("Delete this contact?")) return;

  try {
    await axios.delete(`${API}/${id}`);
    fetchContacts();
  } catch (err) {
    alert("Failed to delete contact");
  }
};


  if (!contacts.length) return <p>No contacts found.</p>;

  return contacts.map(c => (
    <div className="card" key={c._id}>
      <h3>{c.name}</h3>
      <p>{c.email}</p>
      <p>{c.phone}</p>
      <button onClick={() => setEditing(c)}>Edit</button>
      <button className="danger" onClick={() => del(c._id)}>Delete</button>
    </div>
  ));
}
