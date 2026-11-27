import RollLabel from '../components/RollLabel';
import { RelaxAndPlay as copy } from "../data/interfaceData";
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { relaxAndPlayPage } from '../data/content';
import { images } from '../data/images';
import './RelaxAndPlay.css';

const RelaxAndPlay = () => {
  const { pathname } = useLocation();
  const { hero, angsanaSpa, pools, fitness } = relaxAndPlayPage;

  useEffect(() => {
    const targetId =
      pathname === '/relax-and-play/angsana-spa' ? 'angsana-spa' :
      pathname === '/relax-and-play/pools-fitness' ? 'pools-fitness' : null;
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

      <section id="angsana-spa" className="spa-section">
        <div className="container">
          <div className="spa-section__inner">
            
            <div className="spa-section__text">
              <ScrollReveal>
                <span className="eyebrow">{angsanaSpa.eyebrow}</span>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="spa-section__heading">{angsanaSpa.heading}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="divider divider--gold" />
              </ScrollReveal>
              <ScrollReveal delay={0.25}>
                <p className="spa-section__body">{angsanaSpa.body}</p>
              </ScrollReveal>

              <div className="spa-features">
                {angsanaSpa.features.map((f, i) => (
                  <ScrollReveal key={i} delay={0.3 + i * 0.08}>
                    <div className="spa-feature">
                      <span className="spa-feature__icon">{copy.symbol}</span>
                      <span>{f.label}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={0.5}>
                <Link to={angsanaSpa.cta.path} className="btn btn-outline">
                  <span><RollLabel>{angsanaSpa.cta.label}</RollLabel></span>
                </Link>
              </ScrollReveal>
            </div>

            <div className="spa-section__image img-hover-zoom">
              <ScrollReveal direction="left" delay={0} duration={0.9}>
                <img src={images[angsanaSpa.imageKey]} alt={copy.angsanaSpa} loading="lazy" />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="treatments-section">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow">{copy.signatureTreatments}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="treatments-heading">{copy.ourSpaMenu}</h2>
          </ScrollReveal>
          <div className="treatments-grid">
            {angsanaSpa.treatments.map((t, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="treatment-card">
                  <div className="treatment-card__header">
                    <h3 className="treatment-card__name">{t.name}</h3>
                    <span className="treatment-card__duration">{t.duration}</span>
                  </div>
                  <p className="treatment-card__desc">{t.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="pools-fitness" className="pools-section">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow">{pools.eyebrow}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="pools-heading">{pools.heading}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="pools-desc">{pools.description}</p>
          </ScrollReveal>
          <div className="pools-grid">
            {pools.facilities.map((pool, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="pool-card img-hover-zoom">
                  <div className="pool-card__image">
                    <img src={images[pool.imageKey]} alt={pool.name} loading="lazy" />
                  </div>
                  <div className="pool-card__body">
                    <h3 className="pool-card__name">{pool.name}</h3>
                    <p className="pool-card__desc">{pool.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="fitness-section">
        <div className="container">
          <div className="fitness-inner">
            <div className="fitness-text">
              <ScrollReveal>
                <span className="eyebrow">{fitness.eyebrow}</span>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="fitness-heading">{fitness.heading}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p className="fitness-desc">{fitness.description}</p>
              </ScrollReveal>
              <ul className="fitness-features">
                {fitness.features.map((f, i) => (
                  <ScrollReveal key={i} delay={0.25 + i * 0.07}>
                    <li>
                      <span className="feature-dot" />
                      {f}
                    </li>
                  </ScrollReveal>
                ))}
              </ul>
            </div>
            <div className="fitness-image img-hover-zoom">
              <ScrollReveal direction="left" delay={0} duration={0.9}>
                <img src={images[fitness.imageKey]} alt={copy.fitnessCentre} loading="lazy" />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow eyebrow--light">{copy.yourWellnessJourneyAwaits}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="cta-band__heading">{copy.bookASpaTreatment}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="cta-band__body">{copy.contactOurSpaTeamToArrange}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <Link to="/contact" className="btn btn-gold">
              <span><RollLabel>{copy.bookATreatment}</RollLabel></span>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default RelaxAndPlay;
