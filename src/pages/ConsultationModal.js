import React from 'react';

const ConsultationModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h4>Free Consultation</h4>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert('Form submitted!');
            onClose();
          }}
        >
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Your Name"
              type="text"
              required
            />
          </div>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Your Email"
              type="email"
              required
            />
          </div>
          <div className="mb-3">
            <textarea
              className="form-control"
              placeholder="Message"
              rows="3"
              required
            ></textarea>
          </div>
          <div className="d-flex justify-content-between">
            <button className="btn btn-secondary" type="submit">Submit</button>
            <button className="btn btn-secondary" type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ConsultationModal;
