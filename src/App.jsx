import { useEffect, useState } from "react";
import axios from "axios";
import ContactForm from "./components/contactForm";
import ContactList from "./components/contactList";

function App() {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const res = await axios.get("https://cms-backend-7gp3.onrender.com/api/contacts");
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-6 shadow">
        <h1 className="text-3xl font-bold text-center">
          📞 Contact Management System
        </h1>
        <p className="text-center text-sm mt-1 opacity-90">
          MERN Stack CRUD Application
        </p>
      </header>

      <main className="max-w-3xl mx-auto p-6">
        <ContactForm fetchContacts={fetchContacts} />
        <ContactList contacts={contacts} fetchContacts={fetchContacts} />
      </main>
    </div>
  );
}

export default App;
