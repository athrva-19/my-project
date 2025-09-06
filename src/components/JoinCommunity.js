import React, { useState } from 'react';
import ConsultationModal from './ConsultationModal'; 

const JoinCommunity = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section
        aria-label="Join Our Community and Access Exclusive Insights"
        className="join-community"
        id="community"
        role="region"
      >
        <div className="join-content">
          Join Our Community and Access Exclusive Insights Today
          <br />
          <button
            onClick={() => setIsModalOpen(true)}
            className="join-btn" // keep original class
          >
            Free Consultation
            <svg
              className="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"
              fill="none"
              height="22"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              style={{
                backgroundColor: 'rgb(187, 182, 24)',
                borderRadius: '50%',
                marginLeft: '8px',
              }}
              viewBox="0 0 24 24"
              width="22"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M7 7h10v10"></path>
              <path d="M7 17 17 7"></path>
            </svg>
          </button>
        </div>
      </section>

      {/* Pass modal state */}
      <ConsultationModal isVisible={isModalOpen} setIsVisible={setIsModalOpen} />
    </>
  );
};

export default JoinCommunity;
