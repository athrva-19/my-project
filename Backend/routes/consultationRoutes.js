const express = require('express');
const { handleConsultationRequest, getAllConsultations } = require("../controllers/consultationController");

const router = express.Router();

router.post('/consultations', handleConsultationRequest);

router.get('/consultations', getAllConsultations);

module.exports = router;
