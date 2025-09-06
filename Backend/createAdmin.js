const mongoose = require("mongoose");
const Admin = require("./models/Admin");

mongoose.connect("mongodb://localhost:27017/YOUR_DB_NAME", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function createAdmin() {
  const exists = await Admin.findOne({ email: "admin@example.com" });
  if (exists) {
    console.log("Admin already exists");
    return;
  }

  await Admin.create({ email: "admin@example.com", password: "admin123" });
  console.log("Admin created with email: admin@example.com and password: admin123");
  process.exit();
}

createAdmin();


