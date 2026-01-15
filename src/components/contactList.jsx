import axios from "axios";
import ContactCard from "./contactCard";

export default function ContactList({ contacts, fetchContacts }) {
  const remove = async (id) => {
    await axios.delete(`https://cms-backend-7gp3.onrender.com/api/contacts/${id}`);
    fetchContacts();
  };

  if (contacts.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-10">
        No contacts added yet 📭
      </p>
    );
  }

  return (
    <div className="grid gap-4">
      {contacts.map((contact) => (
        <ContactCard
          key={contact._id}
          contact={contact}
          onDelete={remove}
        />
      ))}
    </div>
  );
}
