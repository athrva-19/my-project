import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/admin.css';


import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminServices from './pages/AdminServices';
import AdminBlogs from './pages/AdminBlogs';
import AdminRequests from './pages/AdminRequests';

import Navbar from './components/Home';
import HeroSection from './components/HeroSection';
import PartnersSection from './components/PartnersSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import AdvisorySection from './components/AdvisorySection';
import GallerySection from './components/GallerySection';
import Contact from './components/Contact';
import Services from './pages/Services';
import ConsultingSection from './components/ConsultingSection';
import NewsSection from './components/NewsSection';
import JoinCommunity from './components/JoinCommunity';
import ScrollToTopButton from './components/ScrollToTopButton';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal'; 
import Blog from './pages/Blog'


function App() {
  return (

    <Router>
       <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <HeroSection />
              <PartnersSection />
              <AboutSection />
              <ServicesSection />
              <AdvisorySection />
              <GallerySection />
              <Contact />
              <ConsultingSection />
              <NewsSection />
              <JoinCommunity />
              <ConsultationModal />
              <ScrollToTopButton />
              <Footer />
            </>
          }
        />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/services" element={<AdminServices />} />
        <Route path="/admin/blogs" element={<AdminBlogs />} />
        <Route path="/admin/requests" element={<AdminRequests />} />
        <Route path="/ConsultationModal" element={<ConsultationModal />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/Services" element={<Services />} />
      </Routes>
    </Router>
  );
}

export default App;
