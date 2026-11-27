import RollLabel from '../components/RollLabel';
import { About as copy } from "../data/interfaceData";
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { aboutPage } from '../data/content';
import { images } from '../data/images';
import './About.css';

const About = () => {
  const { pathname } = useLocation();
  const { hero, story, sustainability, awards } = aboutPage;

  useEffect(() => {
    const targetId =
      pathname === '/about/our-story' ? 'our-story' :
      pathname === '/about/sustainability' ? 'sustainability' :
      pathname === '/about/awards' ? 'awards' : null;
    if (targetId) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    }
  }, [pathname]);

  return (
    <main>
      <PageHero heading={hero.heading} subheading={hero.subheading} imageKey={hero.imageKey} />

      <section id="our-story" className="about-story">
        <div className="container">
          <div className="about-story__inner">
            <div className="about-story__image img-hover-zoom">
              <ScrollReveal direction="right" delay={0} duration={0.9}>
                <img src={images[story.imageKey]} alt={copy.theVineyardHotelHistory} loading="lazy" />
              </ScrollReveal>
            </div>
            <div className="about-story__text">
              <ScrollReveal>
                <span className="eyebrow">{story.eyebrow}</span>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="about-story__heading">{story.heading}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="divider divider--gold" />
              </ScrollReveal>
              {story.body.map((para, i) => (
                <ScrollReveal key={i} delay={0.25 + i * 0.1}>
                  <p className="about-story__para">{para}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="awards" className="awards-section">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow">{copy.recognition}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="awards-heading">{awards.heading}</h2>
          </ScrollReveal>
          <div className="awards-grid">
            {awards.items.map((award, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="award-card">
                  <span className="award-card__year">{award.year}</span>
                  <h3 className="award-card__title">{award.title}</h3>
                  <span className="award-card__source">{award.source}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="sustainability" className="sustainability-section">
        <div className="container">
          <div className="sustain-header">
            <ScrollReveal>
              <span className="eyebrow">{sustainability.eyebrow}</span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="sustain-heading">{sustainability.heading}</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="divider divider--gold" />
            </ScrollReveal>
            <ScrollReveal delay={0.25}>
              <p className="sustain-body">{sustainability.body}</p>
            </ScrollReveal>
          </div>

          <div className="initiatives-grid">
            {sustainability.initiatives.map((initiative, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="initiative-card">
                  <h3 className="initiative-card__category">{initiative.category}</h3>
                  <ul>
                    {initiative.items.map((item, j) => (
                      <li key={j}>
                        <span className="feature-dot" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="certs-section">
        <div className="container">
          <div className="certs-grid">
            {sustainability.certifications.map((cert, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="cert-card">
                  {cert.year && <span className="cert-card__year">{copy.since}{cert.year}</span>}
                  <h3 className="cert-card__name">{cert.name}</h3>
                  <p className="cert-card__desc">{cert.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow eyebrow--light">{copy.experienceTheVineyard}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="cta-band__heading">{copy.bePartOfOurStory}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="cta-band__body">{copy.joinUsAtTheVineyardHotel}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <Link to="/book" className="btn btn-gold">
              <span><RollLabel>{copy.bookYourStay}</RollLabel></span>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default About;
