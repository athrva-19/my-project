// Backend/mailer.js
require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587, 
  secure: false,
  auth: {
    user:  process.env.EMAIL_USER, //arthurmailer19@gmail.com    your Gmail
    pass: process.env.EMAIL_PASS,  // your App Password
  },
});

const sendConsultationConfirmation = async (userEmail, userName) => {

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: "Thanks for connecting with us!",
    text: `Hello ${userName},\n\nThank you for reaching out to us. Our team will connect with you shortly.\n\nBest Regards,\nTeam`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Confirmation email sent to", userEmail);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};



module.exports = { sendConsultationConfirmation };
