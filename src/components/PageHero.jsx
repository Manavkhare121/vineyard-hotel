import { PageHero as copy } from "../data/interfaceData";
import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { images } from '../data/images';
import './PageHero.css';

gsap.registerPlugin(ScrollTrigger);

const PageHero = ({ heading, subheading, imageKey, overlay = 'dark' }) => {
  const imgSrc = images[imageKey];
  const heroRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current && heroRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="page-hero" ref={heroRef}>
      <img alt=""
        ref={bgRef}
        className="page-hero__bg"
        src={imgSrc}
      />
      <div className={`page-hero__overlay page-hero__overlay--${overlay}`} />
      <div className="container page-hero__content">
        <motion.span
          className="eyebrow eyebrow--light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >{copy.theVineyardHotel}</motion.span>
        <motion.h1
          className="page-hero__heading"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {heading}
        </motion.h1>
        {subheading && (
          <motion.p
            className="page-hero__subheading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            {subheading}
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
