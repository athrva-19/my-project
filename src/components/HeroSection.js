import React, { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const HeroSection = () => {
  const swiperRef = useRef(null);

  const slides = [
    {
      img: './assets/slide 1.jpg',
      subtitle: 'EXPERT SOLUTIONS',
      title: 'SHAPING FUTURE',
      secondWord: 'Architecture',
    },
    {
      img: './assets/Slide 2.jpg',
      subtitle: 'INNOVATIVE IDEAS',
      title: 'BUILDING VISION',
      secondWord: 'Engineering',
    },
    {
      img: './assets/slide 3.jpg',
      subtitle: 'SMART PLANNING',
      title: 'URBAN DESIGNS',
      secondWord: 'Construction',
    },
  ];

  const animateActiveSlide = () => {
  // First, remove all previous animation classes
  document.querySelectorAll('.hero-subtitle, .hero-title, .second-word').forEach((el) => {
    el.classList.remove('hero-animated', 'delay-1', 'delay-2', 'delay-3');
  });

  // Wait for slide transition to complete (mimic animateIn timing)
  setTimeout(() => {
    const activeSlide = document.querySelector('.swiper-slide-active .hero-content');
    if (activeSlide) {
      activeSlide.querySelector('.hero-subtitle')?.classList.add('hero-animated', 'delay-1');
      activeSlide.querySelector('.hero-title')?.classList.add('hero-animated', 'delay-2');
      activeSlide.querySelector('.second-word')?.classList.add('hero-animated', 'delay-3');
    }
  }, 100); // wait for DOM to be ready (~100ms is good)
};


  useEffect(() => {
    animateActiveSlide();
  }, []);

  return (
    <section
      aria-label="Construction site background with crane and workers"
      id="Home"
    >
      <Swiper
        className="hero-carousel"
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChangeTransitionStart={animateActiveSlide}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="hero-bg"
              style={{
                background: `url('${slide.img}') center center/cover no-repeat`,
                width: '100%',
                height: '100%',
              }}
            >
              <div className="container">
                <div className="hero-content" data-aos="fade-up">
                  <div className="hero-subtitle">{slide.subtitle}</div>
                  <div className="hero-title">{slide.title}</div>
                  <div className="second-word">{slide.secondWord}</div>

                  <div style={{ height: '60px', marginTop: '0.5%' }}>
                    <a
                      className="btn-get d-flex gap-2 rounded-pill align-items-center justify-content-center"
                      role="button"
                      style={{
                        height: '80%',
                        width: '15%',
                        backgroundColor: '#f2b01e',
                        border: 'none',
                        padding: '5px 6px 5px 20px',
                      }}
                    >
                      START TODAY
                      <div
                        style={{
                          backgroundColor: '#edb640ff',
                          height: '80%',
                          width: '25%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '50%',
                          marginLeft: '2px',
                        }}
                      >
                        <svg
                          className="lucide lucide-arrow-up-right-icon"
                          fill="none"
                          height="22"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          width="22"
                        >
                          <path d="M7 7h10v10"></path>
                          <path d="M7 17 17 7"></path>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroSection;
