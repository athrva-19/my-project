const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin");

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin || admin.password !== password) {
    return res.status(401).json({ msg: "Invalid credentials" });
  }
  res.json({ msg: "Login successful" }); // No JWT, simple login success
});

module.exports = router;
