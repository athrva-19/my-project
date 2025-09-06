import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';

const ConsultingSection = () => {
  const marqueeItems = [
    '❃ RESIDENTIAL',
    '❃ ARCHITECTURE',
    '❃ COMMUNITY',
    '❃ HEALTHCARE',
    '❃ SUSTAINABLE',
    '❃ RESIDENTIAL',
    '❃ ARCHITECTURE',
    '❃ COMMUNITY',
    '❃ HEALTHCARE',
    '❃ SUSTAINABLE',
  ];

  return (
    <section className="consulting-section" id="consulting">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-lg-5 mb-4 mb-lg-0">
            <span className="tag-badge">Construction Design</span>
            <h2 className="consulting-section-title fw-bold">
              Digital Consulting<br />The Key to Smarter <br />Building
            </h2>
          </div>

          <div className="col-lg-4 text-center">
            <img
              alt="Construction Worker"
              className="worker-image"
              src="https://images.unsplash.com/photo-1587582423116-ec07293f0395?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29uc3RydWN0aW9uJTIwd29ya2VyfGVufDB8fDB8fHww"
            />
          </div>

          <div className="col-12 mt-5">
            <Swiper
              modules={[Autoplay, FreeMode]}
              spaceBetween={30}
              slidesPerView={2}
              loop={true}
              freeMode={true}
              speed={8000}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              breakpoints={{
                576: { slidesPerView: 3 },
                768: { slidesPerView: 5 },
                1200: { slidesPerView: 6 },
              }}
              allowTouchMove={true}
              className="scrolling-carousel"
            >
              {marqueeItems.map((item, index) => (
                <SwiperSlide key={index}>
                  <span className="marquee-item">{item}</span>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultingSection;
