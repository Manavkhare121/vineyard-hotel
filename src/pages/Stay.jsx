import RollLabel from '../components/RollLabel';
import { StayOptions } from '../data/interfaceData';
import { Stay as copy } from "../data/interfaceData";
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiUsers, FiMaximize2 } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { stayPage } from '../data/content';
import { images } from '../data/images';
import './Stay.css';


const RoomCard = ({ room, index, highlighted }) => (
  <ScrollReveal delay={index * 0.1}>
    <div id={room.id} className={`room-card img-hover-zoom ${highlighted ? 'room-card--highlighted' : ''}`}>
      <div className="room-card__image">
        <img src={images[room.imageKey]} alt={room.name} loading="lazy" />
        <div className="room-card__overlay" />
        <span className="badge room-card__badge">{room.view}</span>
      </div>
      <div className="room-card__body">
        <div className="room-card__meta">
          <span><FiMaximize2 size={12} /> {room.size}</span>
          <span><FiUsers size={12} /> {room.guests}</span>
        </div>
        <h3 className="room-card__name">{room.name}</h3>
        <p className="room-card__desc">{room.description}</p>
        <ul className="room-card__amenities">
          {room.amenities.slice(0, 4).map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
        <div className="room-card__footer">
          <span className="room-card__price">{room.price}</span>
          <Link to="/book" className="btn btn-primary btn--sm">
            <span><RollLabel>{copy.bookNow}</RollLabel></span>
          </Link>
        </div>
      </div>
    </div>
  </ScrollReveal>
);


const OfferCard = ({ offer, index }) => (
  <ScrollReveal delay={index * 0.1}>
    <div className="special-offer-card img-hover-zoom">
      <div className="special-offer-card__image">
        <img src={images[offer.imageKey]} alt={offer.title} loading="lazy" />
        <div className="special-offer-card__overlay" />
      </div>
      <div className="special-offer-card__body">
        {offer.validUntil !== 'Ongoing' && (
          <span className="special-offer-card__valid">{copy.validUntil}{offer.validUntil}</span>
        )}
        <h3 className="special-offer-card__title">{offer.title}</h3>
        <p className="special-offer-card__desc">{offer.description}</p>
        <ul className="special-offer-card__features">
          {offer.features.map((f, i) => (
            <li key={i}>
              <span className="feature-dot" />
              {f}
            </li>
          ))}
        </ul>
        <Link to={offer.cta.path} className="btn btn-outline">
          <span><RollLabel>{offer.cta.label}</RollLabel></span>
        </Link>
      </div>
    </div>
  </ScrollReveal>
);


const Stay = () => {
  const { pathname } = useLocation();
  const [activeTab, setActiveTab] = useState(
    pathname === '/stay/special-offers' ? 'offers' : 'rooms'
  );
  const { hero, intro, roomCategories, amenitiesGlobal, specialOffers } = stayPage;

  useEffect(() => {
    if (pathname === '/stay/special-offers') {
      setActiveTab('offers');
      const tabsEl = document.getElementById('stay-tabs');
      if (tabsEl) setTimeout(() => tabsEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    } else {
      setActiveTab('rooms');
      const targetId =
        pathname === '/stay/garden-rooms' ? 'garden-room' :
        pathname === '/stay/apartments' ? 'apartment' :
        pathname === '/stay/rooms' ? 'classic-room' : null;
      if (targetId) {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 200);
      }
    }
  }, [pathname]);

  const highlightedId =
    pathname === '/stay/garden-rooms' ? 'garden-room' :
    pathname === '/stay/apartments' ? 'apartment' : null;

  return (
    <main>
      <PageHero heading={hero.heading} subheading={hero.subheading} imageKey={hero.imageKey} />

      <section className="stay-intro">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow">{copy.accommodation}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="stay-intro__heading">{intro.heading}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="divider divider--gold" />
          </ScrollReveal>
          <ScrollReveal delay={0.25}>
            <p className="stay-intro__body">{intro.body}</p>
          </ScrollReveal>
        </div>
      </section>

      <section id="stay-tabs" className="stay-tabs">
        <div className="container">
          <div className="tabs-nav" role="tablist">
            {StayOptions.map(tab => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'tab-btn--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <RollLabel>{tab.label}</RollLabel>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'rooms' && (
              <motion.div
                key="rooms"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="rooms-grid"
              >
                {roomCategories.map((room, i) => (
                  <RoomCard
                    key={room.id}
                    room={room}
                    index={i}
                    highlighted={highlightedId === room.id}
                  />
                ))}
              </motion.div>
            )}

            {activeTab === 'offers' && (
              <motion.div
                key="offers"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="offers-grid-2"
              >
                {specialOffers.map((offer, i) => (
                  <OfferCard key={offer.id} offer={offer} index={i} />
                ))}
              </motion.div>
            )}

            {activeTab === 'amenities' && (
              <motion.div
                key="amenities"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="amenities-grid"
              >
                {amenitiesGlobal.map((amenity, i) => (
                  <ScrollReveal key={i} delay={i * 0.06}>
                    <div className="amenity-item">
                      <span className="amenity-item__icon">{copy.symbol}</span>
                      <span>{amenity.label}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow eyebrow--light">{copy.readyToExperienceTheVineyard}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="cta-band__heading">{copy.bookYourStayDirect}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="cta-band__body">{copy.bookDirectlyWithUsForThe}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <Link to="/book" className="btn btn-gold">
              <span><RollLabel>{copy.bookNow}</RollLabel></span>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default Stay;
