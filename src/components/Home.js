import React from 'react';
import menuIcon from './assets/icon/menu.png'; // adjust path as needed
import { Link } from 'react-router-dom';

<Link to="/blog" className="nav-link">Blog</Link>


const Navbar = () => {
  return (
    <nav className="navbar custom-navitems navbar-expand-lg navbar-dark fixed-top shadow-sm">
      <div className="container">
        <div className="row w-100 align-items-center">
          <div className="col-3 d-flex align-items-center justify-content-start">
            <a className="navbar-brand d-flex align-items-center fw-bold" href="#">
              <svg
                fill="#f2b01e"
                height="30"
                viewBox="0 0 24 24"
                width="30"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path>
              </svg>
              <span className="ms-2">BuildGo</span>
            </a>
          </div>

          {/* Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="col-5 d-flex justify-content-center">
            <div
              className="collapse navbar-collapse justify-content-evenly px-2"
              id="navbarNav"
              style={{ flexWrap: 'nowrap' }}
            >
              <ul className="navbar-nav gap-3">
                <li className="nav-item">
                  <Link className="nav-link dropdown" to="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <a className="nav-link dropdown" href="#">
                    Pages
                  </a>
                </li>
                <li className="nav-item">
                    <Link className="nav-link dropdown" to="/services">Services</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link dropdown" to="/blog">Blog</Link>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#Contact">
                    ContactUs
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-4 d-flex justify-content-end align-items-center gap-3">
            <button
              className="btn-search btn-rounded-circle d-flex align-items-center justify-content-center"
              type="button"
              aria-label="Search"
            >
              <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"
                  fill="#ffffff"
                ></path>
              </svg>
            </button>

            <form className="d-flex align-items-center" style={{ width: '30%' }}>
              <a
                className="btn-get d-flex gap-2 rounded-pill align-items-center justify-content-center"
                role="button"
                href="#get-started"
              >
                Get Started
                <div
                  style={{
                    backgroundColor: 'rgb(94, 91, 91)',
                    borderRadius: '50%',
                  }}
                >
                  <svg
                    className="lucide lucide-arrow-up-right"
                    fill="none"
                    height="22"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    style={{ padding: '3px' }}
                    viewBox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M7 7h10v10"></path>
                    <path d="M7 17 17 7"></path>
                  </svg>
                </div>
              </a>
            </form>

            <div className="btn-app rounded-circle d-flex align-items-center justify-content-center">
              <img src={menuIcon} alt="menu" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
