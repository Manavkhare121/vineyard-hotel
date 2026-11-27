import RollLabel from '../components/RollLabel';
import { MeetingsAndEventsOptions } from '../data/interfaceData';
import { MeetingsAndEvents as copy } from "../data/interfaceData";
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMaximize2, FiArrowRight } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { meetingsPage } from '../data/content';
import { images } from '../data/images';
import './MeetingsAndEvents.css';

const SpaceCard = ({ space, index }) => (
  <ScrollReveal delay={index * 0.1}>
    <div className="space-card img-hover-zoom">
      <div className="space-card__image">
        <img src={images[space.imageKey]} alt={space.name} loading="lazy" />
        <div className="space-card__overlay" />
        <div className="space-card__size">
          <FiMaximize2 size={12} /> {space.size}
        </div>
      </div>
      <div className="space-card__body">
        <h3 className="space-card__name">{space.name}</h3>
        <p className="space-card__desc">{space.description}</p>

        <div className="capacity-table">
          <span className="capacity-table__label">{copy.capacity}</span>
          <div className="capacity-grid">
            {Object.entries(space.capacity).map(([layout, count]) => (
              <div key={layout} className="capacity-item">
                <span className="capacity-item__count">{count}</span>
                <span className="capacity-item__layout">{layout}</span>
              </div>
            ))}
          </div>
        </div>

        <ul className="space-features">
          {space.features.map((f, i) => (
            <li key={i}>
              <span className="feature-dot" /> {f}
            </li>
          ))}
        </ul>

        <Link to="/contact" className="btn btn-outline">
          <span><RollLabel>{copy.enquireNow}</RollLabel></span>
        </Link>
      </div>
    </div>
  </ScrollReveal>
);

const MeetingsAndEvents = () => {
  const { pathname } = useLocation();
  const { hero, intro, spaces, weddings, packages } = meetingsPage;

  useEffect(() => {
    const targetId =
      pathname === '/meetings-and-events/conference' ? 'conference' :
      pathname === '/meetings-and-events/weddings' ? 'weddings' :
      pathname === '/meetings-and-events/special-occasions' ? 'packages' : null;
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

      <section id="conference" className="events-intro">
        <div className="container">
          <div className="events-intro__inner">
            <div>
              <ScrollReveal>
                <span className="eyebrow">{copy.conferenceCentre}</span>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="events-intro__heading">{intro.heading}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="divider divider--gold" />
              </ScrollReveal>
              <ScrollReveal delay={0.25}>
                <p className="events-intro__body">{intro.body}</p>
              </ScrollReveal>
            </div>
            <div className="events-stats">
              {MeetingsAndEventsOptions.map((stat, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="event-stat">
                    <span className="event-stat__number">{stat.number}</span>
                    <span className="event-stat__label">{stat.label}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="spaces-section">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow">{copy.ourVenues}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="spaces-heading">{copy.eventSpaces}</h2>
          </ScrollReveal>
          <div className="spaces-grid">
            {spaces.map((space, i) => (
              <SpaceCard key={space.id} space={space} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="weddings" className="weddings-section">
        <div className="container">
          <div className="weddings-inner">
            <div className="weddings-image img-hover-zoom">
              <ScrollReveal direction="right" delay={0} duration={0.9}>
                <img src={images[weddings.imageKey]} alt={copy.weddingsAtTheVineyardHotel} loading="lazy" />
              </ScrollReveal>
            </div>
            <div className="weddings-text">
              <ScrollReveal>
                <span className="eyebrow">{weddings.eyebrow}</span>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="weddings-heading">{weddings.heading}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="divider divider--gold" />
              </ScrollReveal>
              <ScrollReveal delay={0.25}>
                <p className="weddings-body">{weddings.body}</p>
              </ScrollReveal>
              <ul className="weddings-features">
                {weddings.features.map((f, i) => (
                  <ScrollReveal key={i} delay={0.3 + i * 0.07}>
                    <li>
                      <span className="feature-dot" />
                      {f}
                    </li>
                  </ScrollReveal>
                ))}
              </ul>
              <ScrollReveal delay={0.5}>
                <Link to={weddings.cta.path} className="btn btn-outline">
                  <span><RollLabel>{weddings.cta.label}</RollLabel></span>
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className="packages-section">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow">{copy.conferencePackages}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="packages-heading">{copy.tailoredEventPackages}</h2>
          </ScrollReveal>
          <div className="packages-grid">
            {packages.map((pkg, i) => (
              <ScrollReveal key={pkg.id} delay={i * 0.1}>
                <div className="package-card img-hover-zoom">
                  <div className="package-card__image">
                    <img src={images[pkg.imageKey]} alt={pkg.name} loading="lazy" />
                    <div className="package-card__overlay" />
                  </div>
                  <div className="package-card__body">
                    <h3 className="package-card__name">{pkg.name}</h3>
                    <p className="package-card__desc">{pkg.description}</p>
                    <Link to={pkg.cta.path} className="btn-arrow">
                      <RollLabel>{pkg.cta.label}</RollLabel> <FiArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow eyebrow--light">{copy.letSPlanYourEvent}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="cta-band__heading">{copy.getInTouch}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="cta-band__body">{copy.ourDedicatedEventsTeamIsReady}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <Link to="/contact" className="btn btn-gold">
              <span><RollLabel>{copy.contactEventsTeam}</RollLabel></span>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default MeetingsAndEvents;
