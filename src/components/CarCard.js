import React from "react";

export default function CarCard({ car, onView, favorites, toggleFavorite }) {
  const isFav = favorites && favorites.includes(car.id);
  return (
    <div className="car-card">
      <img src={car.image} alt={car.name} />
      <div className="car-info">
        <h3>{car.name}</h3>
        <div className="meta">{car.year} • {car.transmission} • {car.fuel}</div>
        <div className="price">${car.price.toLocaleString()}</div>
        <div style={{marginTop:10}}>
          <button onClick={() => toggleFavorite && toggleFavorite(car.id)} style={{marginRight:8}}>
            {isFav ? '♥' : '♡'}
          </button>
          <button className="view-btn" onClick={() => onView && onView(car)}>View Details</button>
        </div>
      </div>
    </div>
  );
}
