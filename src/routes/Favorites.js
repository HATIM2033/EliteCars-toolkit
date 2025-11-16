import React from "react";
import "../styles/Favorites.css";
import sampleCars from "../data/cars"; // or your cars source

export default function Favorites({ goTo, favorites = [] }) {
  // for demo: use first two if favorites empty
  const list = favorites.length ? sampleCars.filter(c => favorites.includes(c.id)) : sampleCars.slice(0,2);

  return (
    <div className="fav-page">
      <div className="fav-hero">
        <div className="heart-circle">❤</div>
        <h2>Your Favorite</h2>
        <h3>Dream Cars</h3>
        <p>Start building your collection of dream vehicles</p>
      </div>

      <div className="fav-list-wrap">
        {list.map(car => (
          <div key={car.id} className="fav-card">
            <div className="car-image"><img src={car.image} alt={car.name} /></div>

            <div className="car-content">
              <div className="car-title-row">
                <div>
                  <div className="car-title">{car.name}</div>
                  <div className="car-year">{car.year}</div>
                </div>
                <div className="car-price">${car.price.toLocaleString()}</div>
              </div>

              <div className="car-meta">
                <div className="meta-item">📅 {car.year}</div>
                <div className="meta-item">⚙️ {car.transmission}</div>
                <div className="meta-item">⛽ {car.fuel}</div>
              </div>

              <div className="card-bottom">
                <button className="favorite-btn">♡</button>
                <button className="view-details-btn" onClick={() => goTo && goTo('details', {car})}>View Details</button>
              </div>
            </div>
          </div>
        ))}

        <div className="fav-footer-space" />
      </div>
    </div>
  );
}
