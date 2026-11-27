import { TestimonialsSection as copy } from "../data/interfaceData";
import React from 'react';
import { FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import './TestimonialsSection.css';

const Stars = ({ count = 5 }) => (
  <div className="stars" aria-label={`${count} stars`}>
    {Array.from({ length: count }).map((_, i) => (
      <FiStar key={i} size={14} fill="currentColor" />
    ))}
  </div>
);

const TestimonialsSection = ({ heading, items }) => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section className="testimonials" ref={ref}>
      <div className="container">
        <motion.div
          className="testimonials__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">{copy.whatOurGuestsSay}</span>
          <h2 className="testimonials__heading">{heading}</h2>
          <div className="divider divider--center divider--gold" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={32}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="testimonials__swiper"
          >
            {items.map(item => (
              <SwiperSlide key={item.id}>
                <div className="testimonial-card">
                  <Stars count={item.rating} />
                  <blockquote className="testimonial-card__quote">{copy.symbol}{item.quote}{copy.symbol}</blockquote>
                  <footer className="testimonial-card__footer">
                    <span className="testimonial-card__author">{item.author}</span>
                    <span className="testimonial-card__location">{item.location}</span>
                  </footer>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
