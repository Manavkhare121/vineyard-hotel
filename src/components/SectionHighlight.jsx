import RollLabel from './RollLabel';
import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import ScrollReveal from './ScrollReveal';
import { images } from '../data/images';
import './SectionHighlight.css';

const SectionHighlight = ({ eyebrow, heading, body, cta, imageKey, imagePosition = 'right', dark = false }) => {
  const imgSrc = images[imageKey];

  return (
    <section className={`section-highlight ${dark ? 'section-highlight--dark' : ''}`}>
      <div className="section-highlight__inner">
        
        <div
          className={`section-highlight__text ${imagePosition === 'left' ? 'section-highlight__text--right' : ''}`}
        >
          <ScrollReveal delay={0.1}>
            <span className={`eyebrow ${dark ? 'eyebrow--light' : ''}`}>{eyebrow}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <h2 className="section-highlight__heading">{heading}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="divider" />
          </ScrollReveal>
          <ScrollReveal delay={0.35}>
            <p className="section-highlight__body">{body}</p>
          </ScrollReveal>
          {cta && (
            <ScrollReveal delay={0.45}>
              <Link to={cta.path} className={`btn-arrow ${dark ? 'btn-arrow--white' : ''}`}>
                <RollLabel>{cta.label}</RollLabel>
                <FiArrowRight size={14} />
              </Link>
            </ScrollReveal>
          )}
        </div>

        <div
          className={`section-highlight__image img-hover-zoom ${imagePosition === 'left' ? 'section-highlight__image--left' : ''}`}
        >
          <ScrollReveal delay={0} direction={imagePosition === 'left' ? 'right' : 'left'} duration={0.9}>
            <img src={imgSrc} alt={heading} loading="lazy" />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default SectionHighlight;
