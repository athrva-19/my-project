const Consultation = require("../models/Consultation");
const { sendConsultationConfirmation } = require("../mailer");

const handleConsultationRequest = async (req, res) => {
  const { name, email, phone, message } = req.body;

  try {
    const consultation = new Consultation({ name, email, phone, message });
    await consultation.save();

    // Send confirmation email
    await sendConsultationConfirmation(email, name);

    res.status(201).json({ message: "Consultation submitted and email sent." });
  } catch (error) {
    console.error("Error submitting consultation:", error);
    res.status(500).json({ message: "Failed to submit consultation" });
  }
};

const getAllConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find().sort({ createdAt: -1 });
    res.json(consultations);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch consultations" });
  }
};

module.exports = { handleConsultationRequest, getAllConsultations };