import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

const partnerLogos = [
  {
    alt: 'LOCO company logo black text on white background',
    src: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f79f1271-3c9d-489e-9f3c-b3080cc5ba9a.png',
  },
  {
    alt: 'IPSUM company logo black text on white background',
    src: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/64b3b212-68e0-4ca1-b74c-e06eb32a5adb.png',
  },
  {
    alt: 'BOGO company logo black text on white background',
    src: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a66bb43e-8cc8-4c11-b55c-90fbc3c4e5c1.png',
  },
  {
    alt: 'Building icon logo in dark style',
    src: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/32d49113-1556-4cf1-95d5-ac929090e07b.png',
  },
  {
    alt: 'LOGOPUSUM company logo black text on white background',
    src: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/00f56219-328a-4fbe-8cfb-209b6407a670.png',
  },
];

const PartnersSection = () => {
  return (
    <section className="partners d-flex justify-content-right">
      <div className="container">
        <div className="area-box">
          <div className="row align-items-center">
            <div className="col-lg-2 ">
              <div className="partners-text">
                Our Trusted <br /> Partners
              </div>
            </div>
            <div className="col-lg-10 ps-4">
              <Swiper
                modules={[Autoplay]}
                spaceBetween={30}
                slidesPerView={4}
                loop={true}
                autoplay={{ delay: 2000 }}
                className="partner-logos"
              >
                {partnerLogos.map((logo, index) => (
                  <SwiperSlide key={index}>
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      onError={(e) => (e.target.style.display = 'none')}
                      style={{ maxHeight: '60px', maxWidth: '100%' }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
