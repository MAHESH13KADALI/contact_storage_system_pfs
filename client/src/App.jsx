import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  // Fetch contacts on load
  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/contacts');
      setContacts(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add Contact
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return alert("Name and Email are required");

    try {
      await axios.post('http://localhost:5000/api/contacts', form);
      setForm({ name: '', email: '', phone: '' }); // Reset form
      fetchContacts(); // Refresh list
    } catch (error) {
      console.error("Error adding contact:", error);
    }
  };

  // Delete Contact
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/contacts/${id}`);
      fetchContacts(); // Refresh list
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };

  return (
    <div className="container">
      <h1>📇 Contact Manager</h1>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="contact-form">
        <input 
          type="text" name="name" placeholder="Name" 
          value={form.name} onChange={handleChange} 
        />
        <input 
          type="email" name="email" placeholder="Email" 
          value={form.email} onChange={handleChange} 
        />
        <input 
          type="text" name="phone" placeholder="Phone" 
          value={form.phone} onChange={handleChange} 
        />
        <button type="submit">Add Contact</button>
      </form>

      {/* List Section */}
      <div className="contact-list">
        {contacts.map(contact => (
          <div key={contact.id} className="card">
            <div className="info">
              <h3>{contact.name}</h3>
              <p>{contact.email}</p>
              <small>{contact.phone}</small>
            </div>
            <button className="delete-btn" onClick={() => handleDelete(contact.id)}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
