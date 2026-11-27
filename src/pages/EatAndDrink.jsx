import RollLabel from '../components/RollLabel';
import { EatAndDrink as copy } from "../data/interfaceData";
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiClock } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { eatAndDrinkPage } from '../data/content';
import { images } from '../data/images';
import './EatAndDrink.css';

const VenueCard = ({ venue, index }) => (
  <ScrollReveal delay={index * 0.1}>
    <div id={venue.id} className="venue-card">
      <div className="venue-card__image img-hover-zoom">
        <img src={images[venue.imageKey]} alt={venue.name} loading="lazy" />
        <div className="venue-card__overlay" />
        <div className="venue-card__cuisine">{venue.cuisine}</div>
      </div>
      <div className="venue-card__body">
        <h3 className="venue-card__name">{venue.name}</h3>
        <p className="venue-card__tagline">{venue.tagline}</p>
        <p className="venue-card__desc">{venue.description}</p>

        <div className="venue-card__hours">
          <span className="venue-card__hours-label"><FiClock size={12} />{copy.hours}</span>
          {venue.hours.allDay && <span>{venue.hours.allDay}</span>}
          {venue.hours.breakfast && <span>{copy.breakfast}{venue.hours.breakfast}</span>}
          {venue.hours.lunch && <span>{copy.lunch}{venue.hours.lunch}</span>}
          {venue.hours.dinner && <span>{copy.dinner}{venue.hours.dinner}</span>}
          {venue.hours.afternoonTea && <span>{copy.afternoonTea}{venue.hours.afternoonTea}</span>}
        </div>

        <div className="venue-card__features">
          {venue.features.map((f, i) => (
            <span key={i} className="venue-feature-tag">{f}</span>
          ))}
        </div>

        <Link to={venue.cta.path} className="btn btn-outline">
          <span><RollLabel>{venue.cta.label}</RollLabel></span>
        </Link>
      </div>
    </div>
  </ScrollReveal>
);

const EatAndDrink = () => {
  const { pathname } = useLocation();
  const { hero, intro, venues } = eatAndDrinkPage;

  useEffect(() => {
    const slug = pathname.replace('/eat-and-drink/', '');
    if (slug && slug !== '/eat-and-drink') {
      setTimeout(() => {
        const el = document.getElementById(slug);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 200);
    }
  }, [pathname]);

  return (
    <main>
      <PageHero heading={hero.heading} subheading={hero.subheading} imageKey={hero.imageKey} />

      <section className="dining-intro">
        <div className="container">
          <div className="dining-intro__inner">
            <ScrollReveal>
              <span className="eyebrow">{copy.ourRestaurantsBars}</span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="dining-intro__heading">{intro.heading}</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="divider divider--gold" />
            </ScrollReveal>
            <ScrollReveal delay={0.25}>
              <p className="dining-intro__body">{intro.body}</p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="venues-section">
        <div className="container">
          <div className="venues-list">
            {venues.map((venue, i) => (
              <VenueCard key={venue.id} venue={venue} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow eyebrow--light">{copy.makeAReservation}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="cta-band__heading">{copy.reserveYourTable}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="cta-band__body">{copy.contactUsToReserveYourTable}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <Link to="/contact" className="btn btn-gold">
              <span><RollLabel>{copy.contactUs}</RollLabel></span>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default EatAndDrink;
