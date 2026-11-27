import RollLabel from './RollLabel';
import { HeroSlider as copy } from "../data/interfaceData";
import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { images } from '../data/images';
import BookingBar from './BookingBar';
import './HeroSlider.css';

const HeroSlider = ({ slides }) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback((idx) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  }, [current]);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent(c => (c + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent(c => (c - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  const bgVariants = {
    enter: (dir) => ({ scale: 1.1, opacity: 0, x: dir > 0 ? '5%' : '-5%' }),
    center: { scale: 1, opacity: 1, x: '0%', transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] } },
    exit: (dir) => ({ scale: 1.05, opacity: 0, x: dir > 0 ? '-5%' : '5%', transition: { duration: 0.6 } }),
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] } }),
    exit: { opacity: 0, y: -20, transition: { duration: 0.4 } },
  };

  return (
    <div className="hero-slider">
      
      <AnimatePresence initial={false} custom={direction}>
        <motion.img alt=""
          key={current}
          className="hero-slider__bg"
          custom={direction}
          variants={bgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          src={images[slide.imageKey]}
        />
      </AnimatePresence>

      <div className="hero-slider__overlay" />

      <div className="hero-slider__content">
        <div className="container">
          <AnimatePresence mode="wait">
            <div key={current} className="hero-slider__text">
              <motion.span
                className="eyebrow eyebrow--light"
                custom={0.1}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >{copy.theVineyardHotelNewlandsCapeTown}</motion.span>
              <motion.h1
                className="hero-slider__heading"
                custom={0.25}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {slide.heading}
              </motion.h1>
              <motion.p
                className="hero-slider__subheading"
                custom={0.4}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {slide.subheading}
              </motion.p>
              {slide.cta && (
                <motion.div
                  custom={0.55}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <Link to={slide.cta.path} className="btn btn-outline-white">
                    <span><RollLabel>{slide.cta.label}</RollLabel></span>
                  </Link>
                </motion.div>
              )}
            </div>
          </AnimatePresence>
        </div>
      </div>

      <div className="hero-slider__booking">
        <div className="container">
          <BookingBar />
        </div>
      </div>

      <div className="hero-slider__controls">
        <button className="hero-slider__arrow hero-slider__arrow--prev" onClick={prev} aria-label={copy.previousSlide}>
          <FiArrowLeft size={20} />
        </button>
        <div className="hero-slider__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`hero-slider__dot ${i === current ? 'hero-slider__dot--active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button className="hero-slider__arrow hero-slider__arrow--next" onClick={next} aria-label={copy.nextSlide}>
          <FiArrowRight size={20} />
        </button>
      </div>

      <div className="hero-slider__progress">
        <motion.div
          key={current}
          className="hero-slider__progress-bar"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 6, ease: 'linear' }}
        />
      </div>
    </div>
  );
};

export default HeroSlider;
