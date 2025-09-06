const Blog = require('../models/Blog');

exports.getBlogs = async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
};

exports.createBlog = async (req, res) => {
  const { title, image, description, content} = req.body;
  const blog = new Blog({ title, image, description, content });
  await blog.save();
  res.status(201).json(blog);
};

exports.deleteBlog = async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: 'Blog deleted' });
};
