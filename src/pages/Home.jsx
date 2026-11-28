import RollLabel from '../components/RollLabel';
import React, { useState, useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowDown, FiArrowRight } from 'react-icons/fi';
import gsap from 'gsap';
import EstateFilm from '../components/EstateFilm';
import { images } from '../data/mediaAssets';
import { estate, collection } from '../data/landingData';
import { homePage } from '../data/homeData';
import { offers } from '../data/offersData';
import BookingBar from '../components/BookingBar';
import ScrollReveal from '../components/ScrollReveal';
import './Home.css';

function Story({ data }) {
  return <div className="estate-story">
    <span className="estate-label">{data.eyebrow}</span>
    <h2>{data.heading}</h2><p>{data.body}</p>
    <Link className="estate-link" to={data.cta.path}><RollLabel>{data.cta.label}</RollLabel><FiArrowRight /></Link>
  </div>;
}

export default function Home() {
  const [selected, select] = useState(0);
  const stage = useRef(null);
  const gallery = useRef(null);

  useLayoutEffect(() => {
    const track = gallery.current;
    const measure = () => {
      const first = track.firstElementChild;
      const copy = track.children[estate.photos.length];
      const cycle = copy.offsetLeft - first.offsetLeft;
      track.style.setProperty('--gallery-shift', -cycle + 'px');
      track.style.setProperty('--gallery-duration', cycle / 24 + 's');
    };
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    measure();
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({scrollTrigger:{trigger:stage.current, start:'top top', end:'bottom bottom',scrub:true}})
        .to(stage.current.querySelector('.estate-hero'), {scale:.58, y:'6vh',duration:1,ease:'power1.inOut'})
        .fromTo(stage.current.querySelector('.hero-intro'), {autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:.5});
    });
    return () => media.revert();
  }, []);
  const room = collection.rooms[selected];
  return <main className="estate">
    <div className="hero-stage" ref={stage}><div className="hero-pin"><section className="estate-hero">
      <EstateFilm />
      <div className="estate-hero-copy"><span className="estate-label">{estate.location}</span><h1>{estate.heading}</h1><p>{estate.subtitle}</p></div>
      <a className="estate-scroll" href="#arrival" aria-label={estate.scroll}><FiArrowDown /></a>
    </section><div className="hero-intro"><h2>{homePage.intro.heading}</h2><p>{estate.introduction}</p></div></div></div>
    <div className="estate-booking" id="arrival"><BookingBar /></div>
    <section className="estate-rooms">
      <span className="estate-label">{collection.eyebrow}</span><h2>{collection.heading}</h2>
      <div className="estate-tabs">{collection.rooms.map((item,i) => <button key={item.name} aria-pressed={selected === i} onClick={() => select(i)}><RollLabel>{item.name}</RollLabel></button>)}</div>
      <div className="estate-room" key={room.name}><img src={images[room.image]} alt={room.name} loading="lazy" /><div><span className="estate-label">{room.spec}</span><h3>{room.name}</h3><p>{room.body}</p><Link className="estate-link" to={room.path}><RollLabel>{collection.explore}</RollLabel><FiArrowRight /></Link></div></div>
    </section>
    {homePage.highlights.slice(1).map(item => <ScrollReveal className={'estate-split '+item.id} key={item.id}><img loading="lazy" src={images[item.imageKey]} alt={item.heading} /><Story data={item} /></ScrollReveal>)}
    <section className="estate-offers"><span className="estate-label">{estate.offers}</span><h2>{offers.heading}</h2><div className="estate-cards">{offers.items.map(item => <Link to={item.cta.path} key={item.id}><img loading="lazy" src={images[item.imageKey]} alt="" /><div><h3>{item.title}</h3><p>{item.description}</p><FiArrowRight /></div></Link>)}</div></section>
    <section className="gallery-section" aria-label={estate.gallery}><div className="estate-gallery" ref={gallery}>{[0, 1].map(copy => estate.photos.map(photo => (
        <img key={copy + photo.key} loading="lazy" src={images[photo.key]}
          alt={copy ? '' : photo.alt} aria-hidden={copy ? true : undefined} />
      )))}</div></section>
  </main>;
}