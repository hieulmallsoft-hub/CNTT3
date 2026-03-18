import { useEffect, useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import { validateContact } from "./utils/validators";

const STORAGE_KEY = "contact_manager_items_v1";

const emptyForm = {
  name: "",
  phone: "",
  email: "",
};

function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `ct_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
}

function getInitialContacts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [contacts, setContacts] = useState(getInitialContacts);
  const [formValues, setFormValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(""), 2500);
    return () => clearTimeout(timer);
  }, [notice]);

  const isEditing = editingId !== null;

  function resetForm() {
    setFormValues(emptyForm);
    setErrors({});
    setEditingId(null);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateContact(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const cleanContact = {
      name: formValues.name.trim(),
      phone: formValues.phone.trim(),
      email: formValues.email.trim(),
    };

    if (isEditing) {
      setContacts((prev) =>
        prev.map((contact) =>
          contact.id === editingId ? { ...contact, ...cleanContact, updatedAt: Date.now() } : contact
        )
      );
      setNotice("Cap nhat lien he thanh cong.");
    } else {
      setContacts((prev) => [
        ...prev,
        {
          id: generateId(),
          ...cleanContact,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      ]);
      setNotice("Them lien he thanh cong.");
    }

    resetForm();
  }

  function handleEdit(contact) {
    setEditingId(contact.id);
    setFormValues({
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
    });
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id) {
    const shouldDelete = window.confirm("Ban co chac muon xoa lien he nay khong?");
    if (!shouldDelete) return;

    setContacts((prev) => prev.filter((contact) => contact.id !== id));
    if (editingId === id) {
      resetForm();
    }
    setNotice("Xoa lien he thanh cong.");
  }

  return (
    <main className="page-wrap py-4">
      <div className="container">
        <div className="title-box mb-3">
          <h1 className="h3 mb-2">Contact Manager</h1>
          <p className="mb-0 text-secondary">React Hooks + Bootstrap 5 + Local Storage.</p>
        </div>

        {notice && (
          <div className="alert alert-success py-2" role="alert">
            {notice}
          </div>
        )}

        <ContactForm
          values={formValues}
          errors={errors}
          isEditing={isEditing}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancelEdit={resetForm}
        />

        <ContactList contacts={contacts} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </main>
  );
}

export default App;
