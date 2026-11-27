import RollLabel from '../components/RollLabel';
import { LegalPage as copy } from "../data/interfaceData";
import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { legalPages } from '../data/content';
import './LegalPage.css';

const LegalPage = ({ type }) => {
  const page = legalPages[type] || legalPages.privacy;

  return (
    <main>
      <PageHero
        heading={page.heading}
        subheading={page.subheading}
        imageKey="about_hero"
      />
      <section className="legal-section">
        <div className="container">
          <div className="legal-content">
            <ScrollReveal>
              <span className="eyebrow">{copy.legalCompliance}</span>
              <h2 className="legal-title">{page.heading}</h2>
              <div className="divider divider--gold" />
              <p className="legal-updated">{copy.lastUpdated}{page.lastUpdated}</p>
            </ScrollReveal>

            {page.sections.map((sec, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.06}>
                <div className="legal-block">
                  <h3>{sec.title}</h3>
                  <p>{sec.body}</p>
                </div>
              </ScrollReveal>
            ))}

            <div className="legal-back">
              <Link to="/" className="btn btn-outline">
                <span><RollLabel>{copy.returnHome}</RollLabel></span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LegalPage;
