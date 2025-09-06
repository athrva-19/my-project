import React from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();

  // If not logged in, redirect
  if (localStorage.getItem('isAdmin') !== 'true') {
    navigate('/admin/login');
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Admin Dashboard</h2>
      <ul>
        <li><button onClick={() => navigate('/admin/services')}>Manage Services</button></li>
        <li><button onClick={() => navigate('/admin/blogs')}>Manage Blogs</button></li>
        <li><button onClick={() => navigate('/admin/requests')}>View Consultation Requests</button></li>
        <li><button onClick={() => {
          localStorage.removeItem('isAdmin');
          navigate('/admin/login');
        }}>Logout</button></li>
      </ul>
    </div>
  );
}

export default AdminDashboard;
