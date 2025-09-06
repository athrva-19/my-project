import React from 'react';

const ServicesSection = () => {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="row align-items-center gy-6">
          {/* Left Text Column */}
          <div className="col-lg-6">
            <h4
              className="tag-badge mb-3 opacity-75"
              style={{
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'white',
              }}
            >
              OUR SERVICES
            </h4>
            <h2>
              Provide Quality
              <br />
              Services
            </h2>
            <a
              className="services-btn rounded-pill mt-3 d-inline-flex align-items-center gap-1"
              href="#"
              role="button"
            >
              More Service
              <svg
                fill="none"
                height="22"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                style={{
                  backgroundColor: 'rgb(187, 182, 24)',
                  borderRadius: '50%',
                }}
                viewBox="0 0 24 24"
                width="22"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17L17 7" />
              </svg>
            </a>
          </div>

          {/* Right Image Column */}
          <div className="col-lg-6" style={{ position: 'relative', bottom: '64px' }}>
            <img
              alt="Construction worker engineer inspecting site using tablet in reflective vest"
              className="img-fluid shadow-sm"
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/2b80acfb-4d0f-4e1c-8480-9dc9c86fb270.png"
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="services-grid mt-4">
          {/* Card 1 */}
          <div className="service-card text-center">
            <div className="service-icon">
              <svg
                className="icon icon-tabler icon-tabler-building"
                fill="none"
                height="36"
                stroke="#f2b01e"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="36"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M3 21v-14a2 2 0 0 1 2-2h3v16" />
                <rect height="14" rx="2" width="7" x="13" y="7" />
                <path d="M13 21h7" />
                <line x1="6" x2="6" y1="10" y2="10" />
                <line x1="6" x2="6" y1="14" y2="14" />
                <line x1="6" x2="6" y1="18" y2="18" />
              </svg>
            </div>
            <div className="service-title">Building Architecture</div>
            <div className="service-readmore">Read More &gt;</div>
          </div>

          {/* Card 2 */}
          <div className="service-card text-center">
            <div className="service-icon">
              <svg
                className="icon icon-tabler icon-tabler-paint"
                fill="none"
                height="36"
                stroke="#f2b01e"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="36"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M15 17a2 2 0 1 1 2-2" />
                <path d="M4 4l12 12" />
                <path d="M12.5 6L9 14" />
                <path d="M12.5 6l8 8" />
                <path d="M4 18s5 2 8 0" />
              </svg>
            </div>
            <div className="service-title">Interior Design</div>
            <div className="service-readmore">Read More &gt;</div>
          </div>

          {/* Card 3 */}
          <div className="service-card text-center">
            <div className="service-icon">
              <svg
                className="icon icon-tabler icon-tabler-home-gear"
                fill="none"
                height="36"
                stroke="#f2b01e"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="36"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M5 12v5h14v-8l-7-5-7 5v3" />
                <circle cx="19" cy="19" r="2" />
                <path d="M19 17v2h2" />
              </svg>
            </div>
            <div className="service-title">House Renovation</div>
            <div className="service-readmore">Read More &gt;</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
