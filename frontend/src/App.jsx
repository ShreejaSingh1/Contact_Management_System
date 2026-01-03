import { useEffect, useState } from "react";
import axios from "axios";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import SearchBar from "./components/SearchBar";
import "./App.css";

const API = "http://localhost:5000/api/contacts";

function App() {
  const [contacts, setContacts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");

  const fetchContacts = async () => {
    const res = await axios.get(API);
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const filtered = contacts.filter((c) =>
  [c.name, c.email, c.phone]
    .join(" ")
    .toLowerCase()
    .includes(search.toLowerCase())
);


  return (
    <div className="container">
      <h1>📇 Contact Manager</h1>
      <SearchBar setSearch={setSearch} />
      <ContactForm
        fetchContacts={fetchContacts}
        editing={editing}
        setEditing={setEditing}
      />
      <ContactList
        contacts={filtered}
        fetchContacts={fetchContacts}
        setEditing={setEditing}
      />
    </div>
  );
}

export default App;
