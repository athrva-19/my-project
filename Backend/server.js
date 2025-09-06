const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const adminRoutes = require('./routes/adminRoutes');
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log(" MongoDB connected"))
  .catch((err) => console.error(" MongoDB connection error:", err));

// API ROUTES
app.use('/api/admin', adminRoutes);
app.use("/api/blogs", require("./routes/blogRoutes"));        
app.use("/api/services", require("./routes/serviceRoutes"));  
app.use("/api/consultations", require("./routes/consultationRoutes")); 

app.use('/uploads', express.static('uploads'));


// Start Server
app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});
