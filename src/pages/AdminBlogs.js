import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [image, setImage] = useState(null); // ✅ Image state

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const res = await axios.get('http://localhost:5000/api/blogs');
    setBlogs(res.data);
  };

  const handleAddBlog = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", desc);
    if (image) {
      formData.append("image", image);
    }

    try {
      await axios.post('http://localhost:5000/api/blogs', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setTitle('');
      setDesc('');
      setImage(null);
      fetchBlogs();
    } catch (err) {
      alert('Error adding blog');
    }
  };

  const deleteBlog = async (id) => {
    if (!window.confirm('Delete this blog?')) return;
    await axios.delete(`http://localhost:5000/api/blogs/${id}`);
    fetchBlogs();
  };

  return (
    <AdminLayout>
      <h2>Manage Blogs</h2>

      <form onSubmit={handleAddBlog} encType="multipart/form-data">
        <input
          type="text"
          placeholder="Blog Title"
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
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />
        <br />
        <button type="submit">Add Blog</button>
      </form>

      <hr />

      <h3>All Blogs</h3>
      <ul>
        {blogs.map((b) => (
          <li key={b._id} style={{ marginBottom: "20px" }}>
            <strong>{b.title}</strong> - {b.description}
            {b.image && (
              <div>
                <img
                  src={`http://localhost:5000/uploads/${b.image}`}
                  alt={b.title}
                  width="120"
                  style={{ display: "block", marginTop: "8px", borderRadius: "6px" }}
                />
              </div>
            )}
            <button
              onClick={() => deleteBlog(b._id)}
              style={{ marginLeft: 10, background: 'red', color: 'white' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </AdminLayout>
  );
}

export default AdminBlogs;
