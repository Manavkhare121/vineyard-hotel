import RollLabel from './RollLabel';
import { Footer as copy } from "../data/interfaceData";
import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi';
import { footer, siteConfig } from '../data/content';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      
      <div className="footer__top">
        <div className="container">
          <div className="footer__top-inner">
            
            <div className="footer__brand">
              <div className="footer__logo">
                <span className="footer__logo-name">{copy.theVineyard}</span>
                <span className="footer__logo-sub">{copy.hotelCapeTown}</span>
              </div>
              <p className="footer__tagline">{footer.tagline}</p>
              <a className="footer__newsletter" href={footer.newsletter.href}><RollLabel>{footer.newsletter.label}</RollLabel></a>
              <div className="footer__social">
                <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label={copy.instagram}>
                  <FiInstagram size={18} />
                </a>
                <a href={siteConfig.socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label={copy.facebook}>
                  <FiFacebook size={18} />
                </a>
                <a href={siteConfig.socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label={copy.twitter}>
                  <FiTwitter size={18} />
                </a>
              </div>
            </div>

            <div className="footer__links">
              <h4 className="footer__heading">{copy.explore}</h4>
              <ul>
                {footer.quickLinks.map(link => (
                  <li key={link.path}>
                    <Link to={link.path}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__contact">
              <h4 className="footer__heading">{copy.getInTouch}</h4>
              <address>
                <p>{siteConfig.address.street}</p>
                <p>{siteConfig.address.suburb}{copy.symbol}{siteConfig.address.city}</p>
                <p>{siteConfig.address.postalCode}{copy.symbol}{siteConfig.address.country}</p>
              </address>
              <a href={`tel:${siteConfig.phone}`} className="footer__phone">{siteConfig.phone}</a>
              <a href={`mailto:${siteConfig.email}`} className="footer__email">{siteConfig.email}</a>
            </div>

            <div className="footer__awards">
              <h4 className="footer__heading">{copy.recognition}</h4>
              <ul className="footer__awards-list">
                {footer.awards.map((award, i) => (
                  <li key={i}>
                    <span className="footer__award-dot" />
                    {award}
                  </li>
                ))}
              </ul>
              <div className="footer__book">
                <Link to="/book" className="btn btn-outline-white btn--sm">
                  <span><RollLabel>{copy.bookDirect}</RollLabel></span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-inner">
            <p className="footer__copy">{footer.copyright}</p>
            <ul className="footer__policies">
              {footer.policies.map(p => (
                <li key={p.path}>
                  <Link to={p.path}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
