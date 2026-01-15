import { useState } from "react";
import axios from "axios";

export default function ContactForm({ fetchContacts }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const submit = async (e) => {
    e.preventDefault();
    await axios.post("https://cms-backend-7gp3.onrender.com/api/contacts", form);
    setForm({ name: "", email: "", phone: "" });
    fetchContacts();
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        Add New Contact
      </h2>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="input"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          className="input"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          className="input"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />

        <button className="btn-primary w-full">
          ➕ Add Contact
        </button>
      </form>
    </div>
  );
}
