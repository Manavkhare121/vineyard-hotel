import RollLabel from '../components/RollLabel';
import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import BookingBar from '../components/BookingBar';
import { booking } from '../data/bookingData';
export default function Book() {
  const [params] = useSearchParams();
  return <main><PageHero heading={booking.title} imageKey="hero1" /><BookingBar />{params.has("arrive") && <section className="stay-summary" aria-live="polite"><h2>{booking.summary}</h2><p>{params.get("arrive")} &ndash; {params.get("depart")}</p><p>{booking.adults} {params.get("adult")} &middot; {booking.children} {params.get("child")}</p><p>{booking.note}</p><Link className="btn btn-outline" to="/stay/rooms"><span><RollLabel>{booking.rooms}</RollLabel></span></Link></section>}</main>;
}