import React from 'react';

const GallerySection = () => {
  return (
    <section className="gallery-cta-wrapper" id="gallery">
      <div className="container">
        <div className="gallery-scroll">
          <div className="gallery-item">
            <img
              alt="Historic Restoration"
              className="image-fluid"
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/38767a2a-939e-436e-b9ec-6132c799f092.png"
            />
            <div className="gallery-caption">Historic Restoration</div>
          </div>
          <div className="gallery-item">
            <img
              alt="Cranes and workers"
              className="image-fluid"
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/327ac153-980c-4caa-8f7c-5f7c84379056.png"
            />
          </div>
          <div className="gallery-item">
            <img
              alt="Construction worker"
              className="image-fluid"
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b1f08116-c3ae-4f5a-8334-5232198ec254.png"
            />
          </div>
          <div className="gallery-item">
            <img
              alt="Bulldozer at site"
              className="image-fluid"
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/31efa9cb-96c2-42e3-9a80-13d205cc1498.png"
            />
          </div>
        </div>

        <div className="journey-cta d-flex flex-column flex-md-row justify-content-between align-items-center container">
          <div className="fs-5 fw-semibold text-dark mb-3 mb-md-0">
            Get Expert Construction Advice <br />and a Free Quote
          </div>
          <a
            className="btn-pill btn-yellow d-flex align-items-center gap-2"
            href="#"
          >
            Start a Journey
            <svg
              fill="none"
              height="22"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              style={{ backgroundColor: 'rgb(187, 182, 24)', borderRadius: '50%' }}
              viewBox="0 0 24 24"
              width="22"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
