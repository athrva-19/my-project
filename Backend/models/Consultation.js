const mongoose = require("mongoose");

const ConsultationSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    message: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Consultation", ConsultationSchema);
