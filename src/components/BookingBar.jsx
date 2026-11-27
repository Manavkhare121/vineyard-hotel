import RollLabel from './RollLabel';
import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { booking } from '../data/bookingData';
import './BookingBar.css';

function localDate(date) {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}
function nextDay(value) {
  const date = new Date(value + 'T12:00:00');
  date.setDate(date.getDate() + 1);
  return localDate(date);
}
export default function BookingBar() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const today = localDate(new Date());
  const [arrival, setArrival] = useState(params.get("arrive") || today);
  const [departure, setDeparture] = useState(params.get("depart") || nextDay(today));
  const earliest = nextDay(arrival || today);
  function changeArrival(value) {
    setArrival(value);
    if (value && departure <= value) setDeparture(nextDay(value));
  }
  return <form className="booking-bar" action={booking.url} method="get" onSubmit={event => { event.preventDefault(); navigate(booking.url + "?" + new URLSearchParams(new FormData(event.currentTarget))); }} aria-label={booking.title}>

    <label>{booking.arrival}<input required name="arrive" type="date" min={today} value={arrival} onChange={e => changeArrival(e.target.value)} /></label>
    <label>{booking.departure}<input required name="depart" type="date" min={earliest} value={departure} onChange={e => setDeparture(e.target.value)} /></label>
    <label>{booking.adults}<select name="adult" defaultValue={params.get("adult") || "2"}>{[1,2,3,4].map(n => <option key={n}>{n}</option>)}</select></label>
    <label>{booking.children}<select name="child" defaultValue={params.get("child") || "0"}>{[0,1,2,3,4].map(n => <option key={n}>{n}</option>)}</select></label>
    <label>{booking.promo}<input name="promo" defaultValue={params.get("promo") ?? booking.defaultPromo} /></label>
    <button className="booking-bar__submit"><RollLabel>{booking.submit}</RollLabel></button>
  </form>;
}