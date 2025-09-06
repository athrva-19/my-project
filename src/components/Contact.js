import React from 'react';

const Contact = () => {
  return (
    <section className="py-5" id="Contact">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5 mb-4 mb-lg-0">
            <img
              alt="Heavy Equipment"
              className="img-fluid"
              src="https://media.istockphoto.com/id/1323030556/photo/construction-tower-cranes-on-a-building-site.webp?a=1&b=1&s=612x612&w=0&k=20&c=nKv9t0fegnSgIbFBxMDX4w1B_J0i4o2nCI7GlOSHWdE="
            />
            <div className="row text-center mt-4">
              <div className="col-6 icon-box">
                <i className="bi bi-easel2"></i>
                <h6>Custom Designs</h6>
                <p>
                  Tailored building solutions that reflect your vision style
                </p>
              </div>
              <div className="col-6 icon-box border-start-custom">
                <i className="bi bi-rulers"></i>
                <h6>Interior Plans</h6>
                <p>
                  Creating aesthetically pleasing functional interior spaces
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-6" style={{ position: 'relative', bottom: '90px' }}>
            <span className="tag-badge">INDUSTRY CERTIFICATIONS</span>
            <h2 className="fw-bold">
              We Drive Client <br />Success with Creative <br />Building Designs
            </h2>
            <p className="mt-3 text-muted">
              At BuildGo, we pride ourselves on transforming our clients' visions
              into reality. Our innovative and client-focused designs ensure that
              every project stands out.
            </p>
            <button className="btn btn-custom mt-4 rounded-pill"
              style={{backgroundColor:'orange'}}
              >
              CONTACT US
              <svg
                className="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"
                fill="none"
                height="25"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                style={{
                  backgroundColor: 'rgb(187, 182, 24)',
                  borderRadius: '100%',
                  marginLeft: '5px',
                }}
                viewBox="0 0 24 24"
                width="25"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
