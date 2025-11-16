import React, { useState } from "react";

export default function SellForm({ onSubmit }) {
  const [form, setForm] = useState({ brand:'', model:'', year:'', price:'', km:'', location:'', transmission:'', fuel:'', seats:'', features:'', images:'' });

  function change(k, v){ setForm(prev => ({...prev, [k]: v})); }

  function submit(e){
    e.preventDefault();
    if (onSubmit) onSubmit(form);
    alert('Listing submitted!');
  }

  return (
    <form className="sell-form" onSubmit={submit}>
      <h3>Sell your car</h3>
      <label>Brand<input value={form.brand} onChange={e=>change('brand', e.target.value)} required /></label>
      <label>Model<input value={form.model} onChange={e=>change('model', e.target.value)} required /></label>
      <label>Year<input value={form.year} onChange={e=>change('year', e.target.value)} /></label>
      <label>Price<input value={form.price} onChange={e=>change('price', e.target.value)} /></label>
      <label>Kilometrage<input value={form.km} onChange={e=>change('km', e.target.value)} /></label>
      <label>Location<input value={form.location} onChange={e=>change('location', e.target.value)} /></label>
      <label>Transmission<input value={form.transmission} onChange={e=>change('transmission', e.target.value)} /></label>
      <label>Fuel<input value={form.fuel} onChange={e=>change('fuel', e.target.value)} /></label>
      <label>Seats<input value={form.seats} onChange={e=>change('seats', e.target.value)} /></label>
      <label>Features<input value={form.features} onChange={e=>change('features', e.target.value)} /></label>
      <label>Images (URLs)<input value={form.images} onChange={e=>change('images', e.target.value)} /></label>
      <button type="submit">Submit Listing</button>
    </form>
  );
}
