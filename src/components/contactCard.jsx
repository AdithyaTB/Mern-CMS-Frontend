export default function ContactCard({ contact, onDelete }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition flex justify-between items-center">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          {contact.name}
        </h3>
        <p className="text-sm text-gray-500">{contact.email}</p>
        <p className="text-sm text-gray-500">{contact.phone}</p>
      </div>

      <button
        onClick={() => onDelete(contact._id)}
        className="btn-danger"
      >
        Delete
      </button>
    </div>
  );
}
