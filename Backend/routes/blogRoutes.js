const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getBlogs, createBlog, deleteBlog } = require('../controllers/blogController');

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// Routes
router.get('/', getBlogs);
router.post('/', upload.single('image'), createBlog); // ✅ Handle image upload
router.delete('/:id', deleteBlog);

module.exports = router;
