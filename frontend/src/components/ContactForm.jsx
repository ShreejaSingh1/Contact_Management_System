import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/contacts";

export default function ContactForm({ fetchContacts, editing, setEditing }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);
  const validate = () => {
  if (!/^[A-Za-z ]{3,}$/.test(form.name)) {
    return "Name must contain only letters (min 3 characters)";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    return "Enter a valid email address";
  }

  if (!/^[0-9]{10}$/.test(form.phone)) {
    return "Phone number must be exactly 10 digits";
  }

  if (form.message.length > 200) {
    return "Message cannot exceed 200 characters";
  }

  return null;
};


  const submit = async (e) => {
  e.preventDefault();

  const error = validate();
  if (error) {
    alert(error);
    return;
  }

  const payload = {
    name: form.name,
    email: form.email,
    phone: form.phone,
    message: form.message,
  };

  try {
    if (editing) {
      await axios.put(`${API}/${editing._id}`, payload);
      setEditing(null);
    } else {
      await axios.post(API, payload);
    }

    setForm({ name: "", email: "", phone: "", message: "" });
    fetchContacts();
  } catch (err) {
    alert(
      err.response?.data?.error?.join("\n") || "Operation failed"
    );
  }
};


  return (
    <form className="card" onSubmit={submit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <input
        placeholder="Message (optional)"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />

      <button type="submit">
        {editing ? "Update" : "Add"} Contact
      </button>
    </form>
  );
}
