import RollLabel from '../components/RollLabel';
import { mapEmbed } from '../data/mediaAssets';
import { ContactOptions } from '../data/interfaceData';
import { Contact as copy } from "../data/interfaceData";
import React, { useState } from 'react';
import { FiPhone, FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { contactPage } from '../data/content';
import './Contact.css';

const Contact = () => {
  const { hero, departments, directions, form } = contactPage;
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main>
      <PageHero heading={hero.heading} subheading={hero.subheading} imageKey={hero.imageKey} />

      <section className="contact-depts">
        <div className="container">
          <ScrollReveal>
            <span className="eyebrow">{copy.contactDepartments}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="contact-depts__heading">{copy.howCanWeHelp}</h2>
          </ScrollReveal>
          <div className="depts-grid">
            {departments.map((dept, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="dept-card">
                  <h3 className="dept-card__name">{dept.name}</h3>
                  <div className="dept-card__contacts">
                    <a href={`tel:${dept.phone}`} className="dept-card__link">
                      <FiPhone size={13} />
                      {dept.phone}
                    </a>
                    <a href={`mailto:${dept.email}`} className="dept-card__link">
                      <FiMail size={13} />
                      {dept.email}
                    </a>
                  </div>
                  <span className="dept-card__hours">{dept.hours}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-main">
        <div className="container">
          <div className="contact-main__inner">
            
            <div className="contact-form-wrap">
              <ScrollReveal>
                <span className="eyebrow">{copy.sendAMessage}</span>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="contact-form__heading">{form.heading}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form__row">
                    
                    <div className="form-group">
                      <label className="form-label">{copy.firstName}</label>
                      <input type="text" name="firstName" value={formData.firstName || ''} className="form-input" onChange={handleChange} required />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">{copy.lastName}</label>
                      <input type="text" name="lastName" value={formData.lastName || ''} className="form-input" onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="contact-form__row">
                    <div className="form-group">
                      <label className="form-label">{copy.emailAddress}</label>
                      <input type="email" name="email" value={formData.email || ''} className="form-input" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{copy.phoneNumber}</label>
                      <input type="tel" name="phone" value={formData.phone || ''} className="form-input" onChange={handleChange} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">{copy.enquiryType}</label>
                    <select name="enquiryType" value={formData.enquiryType || ''} className="form-input form-select" onChange={handleChange} required>
                      <option value="">{copy.selectEnquiryType}</option>
                      {ContactOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div className="contact-form__row">
                    <div className="form-group">
                      <label className="form-label">{copy.checkInDate}</label>
                      <input type="date" name="checkIn" value={formData.checkIn || ''} className="form-input" onChange={handleChange} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{copy.checkOutDate}</label>
                      <input type="date" name="checkOut" value={formData.checkOut || ''} className="form-input" onChange={handleChange} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">{copy.yourMessage}</label>
                    <textarea name="message" value={formData.message || ''} className="form-input form-textarea" rows={5} onChange={handleChange} required />
                  </div>

                  {submitted && (
                    <div className="form-success">{copy.thankYouYourMessageHasBeen}</div>
                  )}

                  <button type="submit" className="btn btn-primary">
                    <span><RollLabel>{copy.sendMessage}</RollLabel></span>
                    <FiSend size={14} />
                  </button>
                </form>
              </ScrollReveal>
            </div>

            <div className="contact-info">
              <ScrollReveal>
                <span className="eyebrow">{copy.gettingHere}</span>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="contact-info__heading">{directions.heading}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="directions">
                  <div className="direction-item">
                    <FiMapPin size={16} className="direction-item__icon" />
                    <div>
                      <h4>{copy.byRoad}</h4>
                      <p>{directions.byRoad}</p>
                    </div>
                  </div>
                  <div className="direction-item">
                    <span className="direction-item__icon">{copy.symbol}</span>
                    <div>
                      <h4>{copy.shuttleService}</h4>
                      <p>{directions.byShuttle}</p>
                    </div>
                  </div>
                  <div className="direction-item">
                    <span className="direction-item__icon">{copy.symbolText}</span>
                    <div>
                      <h4>{copy.parking}</h4>
                      <p>{directions.parking}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="map-placeholder">
                  <iframe
                    title={copy.theVineyardHotelLocation}
                    src={mapEmbed}
                    width="100%"
                    height="300"

                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
