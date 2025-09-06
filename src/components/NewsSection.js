import React from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Ensure Bootstrap Icons are installed

const NewsSection = () => {
  return (
    <section
      aria-label="Latest news and blog posts"
      className="news-section"
      id="news"
    >
      <small className="tag-get">Industry Insights</small>
      <h2 className="news-title">Update News &amp; Blogs</h2>

      <div className="news-row">
        <article className="news-card" tabIndex="0">
          <div className="news-image position-relative">
            <div aria-label="Post date August 20th" className="news-date">
              20 Aug
            </div>
            <img
              alt="Construction workers laying steel reinforcement bars at a site"
              loading="lazy"
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/31efa9cb-96c2-42e3-9a80-13d205cc1498.png"
            />
          </div>
          <div className="news-content">
            <div className="blog-meta d-flex justify-content-start gap-3 mt-2">
              <div><i className="bi bi-person"></i> wpboss</div>
              <div><i className="bi bi-chat"></i> Comment (0)</div>
            </div>
            <h3 className="news-title-small">
              Key Steps to Ensure a Smooth Building Process
            </h3>
          </div>
        </article>

        <article className="news-card" tabIndex="0">
          <div className="news-image position-relative">
            <div aria-label="Post date August 25th" className="news-date">
              25 Aug
            </div>
            <img
              alt="Heavy construction machinery working on site under cloudy sky"
              loading="lazy"
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d068b434-b32c-43ca-afd6-a81030c9371b.png"
            />
          </div>
          <div className="news-content">
            <div className="blog-meta d-flex justify-content-start gap-3 mt-2">
              <div><i className="bi bi-person"></i> wpboss</div>
              <div><i className="bi bi-chat"></i> Comment (0)</div>
            </div>
            <h3 className="news-title-small">
              How Weather Can Impact a Construction Project
            </h3>
          </div>
        </article>

        <article className="news-card" tabIndex="0">
          <div className="news-image position-relative">
            <div aria-label="Post date August 26th" className="news-date">
              26 Aug
            </div>
            <img
              alt="Yellow bulldozer working on a construction site preparing the ground"
              loading="lazy"
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6607d112-8bb7-4f91-abf3-aba5c1552b78.png"
            />
          </div>
          <div className="news-content">
            <div className="blog-meta d-flex justify-content-start gap-3 mt-2">
              <div><i className="bi bi-person"></i> wpboss</div>
              <div><i className="bi bi-chat"></i> Comment (0)</div>
            </div>
            <h3 className="news-title-small">
              How to Choose the Perfect Construction Company
            </h3>
          </div>
        </article>
      </div>
    </section>
  );
};

export default NewsSection;
