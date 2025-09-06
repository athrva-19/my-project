import React, { useState } from "react";
import axios from 'axios';

const ConsultationModal = ({ isVisible, setIsVisible }) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  if (!isVisible) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });

      if (res.ok) {
        alert("Thank you for reaching out! We'll contact you soon.");
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setIsVisible(false);
      } else {
        alert("Something went wrong.");
      }
    } catch (err) {
      alert("Error connecting to server.");
    }
  };

  return (
    <div className="modal-overlay" id="consultationModal" style={{ display: "flex" }}>
      <div className="modal-box">
        <h4>Free Consultation</h4>
        <form id="consultationForm" onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Your Name"
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Your Email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Your Phone Number"
              required
              type="number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <textarea
              className="form-control"
              placeholder="Message"
              required
              rows="3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>
          <div className="d-flex justify-content-between">
            <button className="btn btn-secondary" type="submit">Submit</button>
            <button
              className="btn btn-secondary"
              id="closeModal"
              type="button"
              onClick={() => setIsVisible(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ConsultationModal;
