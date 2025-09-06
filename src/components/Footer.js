import React from "react";
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <div
        className="footer-top container d-flex flex-wrap justify-content-between"
        id="footer"
      >
        <div className="footer-col">
          <svg
            fill="#f2b01e"
            height="30"
            viewBox="0 0 24 24"
            width="30"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path>
          </svg>
          <a className="footer-logo" href="#">
            BuildGo
          </a>
          <p>We're Solutions for all construction.</p>
        </div>
        <div className="footer-col">
          <h5>Address</h5>
          <address>
            2784 Franklin Street,
            <br />
            Melbourne, FL 32904
            <br />
            <a aria-label="Phone number +1 234 567 890" href="tel:+1234567890">
              +1 234 567 890
            </a>
          </address>
        </div>
        <div className="footer-col">
          <h5>Quick links</h5>
          <ul>
            <li>
              <a aria-label="About Us link" href="#about">
                About Us
              </a>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
             <li>
                <Link to="/blog">Blog</Link>
              </li>
            <li>
              <a aria-label="Contact Us link" href="#Contact">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>Support</h5>
          <ul>
            <li>
              <a aria-label="Terms & Conditions link" href="#">
                Terms &amp; Conditions
              </a>
            </li>
            <li>
              <a aria-label="Privacy Policy link" href="#">
                Privacy policy
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
