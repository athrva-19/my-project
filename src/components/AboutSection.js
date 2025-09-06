import React, { useEffect, useRef } from 'react';

const AboutSection = () => {
  const reviewsRef = useRef(null);
  const teamRef = useRef(null);
  const projectsRef = useRef(null);
  const statsRef = useRef(null); // <-- ref for the entire stats section

  useEffect(() => {
    const animateNumber = (el, target) => {
      let count = 0;
      const step = Math.ceil(target / 100);
      const interval = setInterval(() => {
        count += step;
        if (count >= target) {
          count = target;
          clearInterval(interval);
        }
        if (el) el.textContent = `${count}+`;
      }, 20);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateNumber(reviewsRef.current, 635);
          animateNumber(teamRef.current, 120);
          animateNumber(projectsRef.current, 678);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section container" id="about">
      <div className="row align-items-center gy-3">
        <div className="col-md-4">
          <img
            alt="Female construction engineer wearing pink helmet inspecting site"
            className="img-fluid shadow-sm"
            src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/bbe7e86d-cc74-4a69-8280-4728a0ca1f4b.png"
          />
        </div>
        <div className="col-md-8">
          <small className="tag-badge">ABOUT OUR COMPANY</small>
          <h2 className="about-title">
            Leading Construction Innovation With Digital Consulting
          </h2>
          <p className="about-description">
            We combine expert consulting with superior project delivery
            solutions, tailored to meet client goals using state-of-the-art
            construction technologies.
          </p>

          <button
            aria-label="Our Story"
            className="btn-get d-flex gap-2 rounded-pill justify-content-center align-items-center"
            style={{
              height: '80%',
              width: '20%',
              backgroundColor: 'rgb(18, 232, 18)',
              border: 'none',
              boxShadow: '2px',
              padding: '16px 30px px 30px',
            }}
          >
            OUR STORY
            <div
              style={{
                backgroundColor: 'rgb(61, 212, 92)',
                height: '70%',
                width: '25%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2px',
                borderRadius: '50%',
                marginLeft: '-1.8px',
              }}
            >
              <svg
                fill="none"
                height="21"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="21"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17L17 7" />
              </svg>
            </div>
          </button>

          {/* Stats Section */}
          <div
            ref={statsRef}
            className="stats d-flex flex-wrap justify-content-between mt-4"
          >
            <div className="stat-item text-center">
              <div className="stat-number" id="client-reviews" ref={reviewsRef}>
                0
              </div>
              <div className="stat-label">Client Reviews</div>
            </div>
            <div className="stat-item text-center">
              <div className="stat-number" id="team-members" ref={teamRef}>
                0
              </div>
              <div className="stat-label">Team Members</div>
            </div>
            <div className="stat-item text-center">
              <div className="stat-number" id="complete-projects" ref={projectsRef}>
                0
              </div>
              <div className="stat-label">Complete Projects</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
