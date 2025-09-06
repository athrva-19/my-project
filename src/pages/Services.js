import React, { useEffect, useState } from "react";
import Navbar from '../components/Home'; 
import Footer from '../components/Footer';
import JoinCommunity from '../components/JoinCommunity';
import "./service.css"



const Services = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error("Error fetching services:", err));
  }, []);

  return (

    <>
      
      <Navbar />

    <section className="services-page-section py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-uppercase">Our Services</h2>
          <p className="text-muted">
            Explore the range of services we offer to meet your needs.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="card h-100 border-0 shadow-sm">
                
                <div className="card-body">
                  <h5 className="card-title fw-semibold">{service.title}</h5>
                  <p className="card-text text-muted">{service.description}</p>
                  <a href="#" className="btn btn-primary rounded-pill px-4">
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          ))}

          {services.length === 0 && (
            <p className="text-center text-muted">No services available</p>
          )}
        </div>
      </div>
    </section>

      <JoinCommunity />
      <Footer />

      </>
      );
};

export default Services;
