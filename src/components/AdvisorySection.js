import React, { useEffect, useRef } from 'react';

const AdvisorySection = () => {
  const buildRef = useRef(null);
  const designRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const animate = (bar, target) => {
      let width = 0;
      const interval = setInterval(() => {
        if (width >= target) {
          clearInterval(interval);
        } else {
          width++;
          bar.style.width = `${width}%`;
        }
      }, 10); // lower = faster
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate(buildRef.current, 80);
          animate(designRef.current, 75);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="advisory-section container" id="advice">
      <div className="row align-items-center gy-4">
        <div className="col-md-6">
          <small className="tag-badge text-uppercase text-warning fw-semibold">
            Construction Advice
          </small>
          <h2 className="advisory-title">
            Building Success <br />With Expert Advisory Services
          </h2>
          <p className="advisory-desc">
            With a focus on in-depth construction analysis, we help you create
            strategic plans for safer and more efficient project execution.
          </p>
          <a className="btn-pill btn-yellow rounded-pill" href="#">
            Get Advice
            <svg
              className="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"
              fill="none"
              height="22"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              style={{ backgroundColor: "rgb(187, 182, 24)", borderRadius: "50%" }}
              viewBox="0 0 24 24"
              width="22"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </a>
        </div>

        <div className="col-md-6">
          <img
            alt="Two construction professionals in safety vests reviewing building plans at site"
            className="img-fluid rounded shadow-sm"
            src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1287b74c-9cc7-48b8-9506-1f1ded0c02e2.png"
          />

          {/* Progress Bars */}
          <div className="progress-bars mt-3" ref={sectionRef}>
            <div className="progress-label d-flex justify-content-between">
              <span>Building Construction</span><span>80%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar progress-bar-build"
                role="progressbar"
                ref={buildRef}
                style={{ width: "0%" }} // initially 0%
                aria-valuenow="0"
                aria-valuemin="0"
                aria-valuemax="100"
              ></div>
            </div>

            <div className="progress-label d-flex justify-content-between">
              <span>Interior Design</span><span>75%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar progress-bar-design"
                role="progressbar"
                ref={designRef}
                style={{ width: "0%" }} // initially 0%
                aria-valuenow="0"
                aria-valuemin="0"
                aria-valuemax="100"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvisorySection;
