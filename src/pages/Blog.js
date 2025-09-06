import React, { useEffect, useState } from 'react';
import Navbar from '../components/Home'; 
import Footer from '../components/Footer';
import JoinCommunity from '../components/JoinCommunity';
import './Blog.css';
import App from '../App';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
  fetch("http://localhost:5000/api/blogs")
    .then((res) => res.json())
    .then((data) => {
      console.log("Fetched blogs:", data); // See EXACT shape
      if (Array.isArray(data)) {
        setBlogs(data);
      } else if (data.blogs) {
        setBlogs(data.blogs);
      } else {
        console.warn("Unexpected data format:", data);
      }
    })
    .catch((err) => console.error("Error fetching blogs:", err));
}, []);


  return (
    <>
      
    <Navbar />

    <section className="blog-section py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-uppercase">Latest Blog Posts</h2>
          <p className="text-muted">
            Insights, news, and trends in construction and design.
          </p>
        </div>

        <div className="row g-4">
          {blogs.map((blog, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="card h-100 border-0 shadow-sm">
                <img
                  src={`http://localhost:5000/uploads/${blog.image}`}
                  alt={blog.title}
                  className="card-img-top"
                />
                <div className="card-body">
                  <h5 className="card-title fw-semibold">{blog.title}</h5>
                  <p className="card-text text-muted">{blog.description}</p>
                  <a href="#" className="btn btn-primary rounded-pill px-4">
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}

          {blogs.length === 0 && (
            <p className="text-center text-muted">No blogs available</p>
          )}
        </div>
      </div>
      </section>
    
      <JoinCommunity />
      <Footer />
    </>
    
      );
};

export default Blog;
