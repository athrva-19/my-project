import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

function AdminServices() {
  const [services, setServices] = useState([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const res = await axios.get('http://localhost:5000/api/services');
    setServices(res.data);
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/services', {
        title,
        description: desc,
      });
      setTitle('');
      setDesc('');
      fetchServices();
    } catch (err) {
      alert('Error adding service');
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    await axios.delete(`http://localhost:5000/api/services/${id}`);
    fetchServices();
  };

  return (
      <AdminLayout>
        <div style={{ padding: 40 }}>
      <h2>Manage Services</h2>

      <form onSubmit={handleAddService}>
        <input
          type="text"
          placeholder="Service Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          required
        ></textarea>
        <br />
        <button type="submit">Add Service</button>
      </form>

      <hr />

      <h3>All Services</h3>
      <ul>
        {services.map((s) => (
          <li key={s._id}>
            <strong>{s.title}</strong> - {s.description}
            <button onClick={() => deleteService(s._id)} style={{ marginLeft: 10 }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      </div>
      </AdminLayout>
    
  );
}

export default AdminServices;
