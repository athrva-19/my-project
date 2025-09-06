import React from 'react';
import { Link } from 'react-router-dom';

function AdminLayout({ children }) {
  return (
    <div className="admin-layout">
      <header className="admin-header">
        <h1>Admin Panel</h1>
        <nav>
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/services">Services</Link>
          <Link to="/admin/blogs">Blogs</Link>
          <Link to="/admin/requests">Requests</Link>
          <Link to="/admin/login" onClick={() => localStorage.removeItem('isAdmin')}>Logout</Link>
        </nav>
      </header>
      <main className="admin-content">
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;
