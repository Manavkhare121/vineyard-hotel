import RollLabel from '../components/RollLabel';
import { GardensAndArt as copy } from "../data/interfaceData";
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { gardensAndArtPage } from '../data/content';
import { images } from '../data/images';
import './GardensAndArt.css';

const GardensAndArt = () => {
  const { pathname } = useLocation();
  const { hero, gardens, art } = gardensAndArtPage;

  useEffect(() => {
    const targetId =
      pathname === '/gardens-and-art/gardens' ? 'gardens' :
      pathname === '/gardens-and-art/art' ? 'art' : null;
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

      <section id="gardens" className="gardens-section">
        <div className="container">
          <div className="gardens-inner">
            
            <div className="gardens-text">
              <ScrollReveal>
                <span className="eyebrow">{gardens.eyebrow}</span>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="gardens-title">{gardens.heading}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="divider divider--gold" />
              </ScrollReveal>
              <ScrollReveal delay={0.25}>
                <p className="gardens-body">{gardens.body}</p>
              </ScrollReveal>
            </div>

            <div className="gardens-highlights">
              {gardens.highlights.map((h, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="garden-highlight">
                    <h3 className="garden-highlight__title">{h.title}</h3>
                    <p className="garden-highlight__desc">{h.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="gardens-image-strip">
        <div className="gardens-image-strip__inner">
          <div className="gardens-image-strip__item img-hover-zoom">
            <img src={images['gardens_overview']} alt={copy.hotelGardens} loading="lazy" />
          </div>
          <div className="gardens-image-strip__item img-hover-zoom">
            <img src={images['gardens_feature']} alt={copy.gardenPathways} loading="lazy" />
          </div>
          <div className="gardens-image-strip__item img-hover-zoom">
            <img src={images['about_story']} alt={copy.liesbeekRiver} loading="lazy" />
          </div>
        </div>
      </section>

      <section id="art" className="art-section">
        <div className="container">
          <div className="art-inner">
            <div className="art-image img-hover-zoom">
              <ScrollReveal direction="right" delay={0} duration={0.9}>
                <img src={images[art.imageKey]} alt={copy.artCollection} loading="lazy" />
              </ScrollReveal>
            </div>
            <div className="art-text">
              <ScrollReveal>
                <span className="eyebrow">{art.eyebrow}</span>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="art-heading">{art.heading}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="divider divider--gold" />
              </ScrollReveal>
              <ScrollReveal delay={0.25}>
                <p className="art-body">{art.body}</p>
              </ScrollReveal>
              {art.collection.map((item, i) => (
                <ScrollReveal key={i} delay={0.35 + i * 0.1}>
                  <div className="art-collection-item">
                    <span className="art-collection-item__medium">{item.medium}</span>
                    <p className="art-collection-item__desc">{item.description}</p>
                  </div>
                </ScrollReveal>
              ))}
              <ScrollReveal delay={0.5}>
                <Link to={art.cta.path} className="btn btn-outline">
                  <span><RollLabel>{art.cta.label}</RollLabel></span>
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow eyebrow--light">{copy.exploreTheGardens}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="cta-band__heading">{copy.discoverYourSanctuary}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="cta-band__body">{copy.ourGardensAreOpenToAll}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <Link to="/book" className="btn btn-gold">
              <span><RollLabel>{copy.bookAStay}</RollLabel></span>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default GardensAndArt;
