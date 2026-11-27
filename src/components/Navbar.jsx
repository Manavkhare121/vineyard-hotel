import { Navbar as copy } from "../data/interfaceData";
import { brand } from '../data/mediaAssets';
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiChevronRight } from 'react-icons/fi';
import { navigation } from '../data/content';
import '../styles/navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSub, setOpenMobileSub] = useState(null);
  const [menu, setMenu] = useState(null);
  const location = useLocation();

  const heroPages = ['/', '/stay', '/eat-and-drink', '/relax-and-play', '/meetings-and-events', '/gardens-and-art', '/about', '/contact'];
  const hasHero = heroPages.includes(location.pathname) || heroPages.some(p => p !== '/' && location.pathname.startsWith(p + '/')) || location.pathname === '/book';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenu(null);
    setMobileOpen(false);
    setOpenMobileSub(null);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isLight = hasHero && !scrolled && !mobileOpen;

  return (
    <>
      <header className={`navbar ${isLight ? 'navbar--transparent' : 'navbar--scrolled'}`}>
        <div className="navbar__inner">
          
          <Link to="/" className="navbar__logo" aria-label={copy.theVineyardHotel}><img src={brand.crest} alt="" /><img src={brand.wordmark} alt="" /></Link>

          <nav className="navbar__nav" aria-label={copy.mainNavigation}>
            {navigation.mainLinks.map(item => (
              <div key={item.path} className="nav-item" onPointerEnter={() => setMenu(item.path)} onPointerLeave={() => setMenu(null)} onFocus={() => setMenu(item.path)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(null); }} onClick={() => setMenu(null)} onKeyDown={e => { if (e.key === "Escape") { e.currentTarget.querySelector("a").focus(); setMenu(null); } }}>
                <NavLink
                  to={item.path} aria-expanded={menu === item.path}
                  className={({ isActive }) =>
                    `nav-item__link ${isLight ? 'nav-item__link--light' : 'nav-item__link--dark'}${isActive ? ' nav-item__link--active' : ''}`
                  }
                >
                  <span>{item.label}</span>
                  {item.dropdown && <FiChevronDown size={12} />}
                </NavLink>
                {item.dropdown && menu === item.path && (
                  <div className="nav-dropdown" role="menu">
                    {item.dropdown.map(sub => (
                      <Link key={sub.path} to={sub.path} className="nav-dropdown__link" role="menuitem">
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="navbar__cta">
            <Link to="/book" className={`btn ${isLight ? 'btn-outline-white' : 'btn-primary'}`}>
              <span>{copy.bookNow}</span>
            </Link>
          </div>

          <button
            className="navbar__hamburger"
            onClick={() => setMobileOpen(v => !v)}
            aria-label={copy.toggleMenu}
            aria-expanded={mobileOpen}
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className={`hamburger-line ${isLight && !mobileOpen ? 'hamburger-line--light' : 'hamburger-line--dark'} ${mobileOpen ? 'hamburger-line--open' : ''}`}
              />
            ))}
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`} role="dialog" aria-modal="true">
        {navigation.mainLinks.map(item => (
          <div key={item.path}>
            <button
              className="mobile-menu__link"
              onClick={() => setOpenMobileSub(openMobileSub === item.path ? null : item.path)}
            >
              <span>{item.label}</span>
              <motion.span
                animate={{ rotate: openMobileSub === item.path ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <FiChevronRight size={20} />
              </motion.span>
            </button>
            <AnimatePresence>
              {openMobileSub === item.path && item.dropdown && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mobile-menu__sub"
                >
                  {item.dropdown.map(sub => (
                    <Link key={sub.path} to={sub.path} className="mobile-menu__sublink">
                      {sub.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
        <div className="mobile-menu__cta">
          <Link to="/book" className="btn btn-gold">
            <span>{copy.bookNow}</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
