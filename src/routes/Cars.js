import React from "react";
import "../styles/Cars.css";
import sampleCars from "../data/cars"; // ensure this exists and images paths ok

export default function Cars({ goTo, toggleFavorite = ()=>{}, favorites = [] }) {
  const list = sampleCars; // or prop

  return (
    <div className="cars-page">
      <div className="cars-container">
        <div className="cars-list">
          {list.map(car => (
            <div key={car.id} className="car-card">
              <div className="car-thumb"><img src={car.image} alt={car.name} /></div>

              <div className="car-info">
                <div className="title-row">
                  <div>
                    <div className="car-name">{car.name}</div>
                    <div className="car-year">{car.year}</div>
                  </div>
                  <div className="car-price">${car.price.toLocaleString()}</div>
                </div>

                <div className="meta-row">
                  <div className="meta-item">📅 {car.year}</div>
                  <div className="meta-item">⚙️ {car.transmission}</div>
                  <div className="meta-item">⛽ {car.fuel}</div>
                </div>

                <div className="bottom-row">
                  <div style={{display:'flex', gap:10, alignItems:'center'}}>
                    <button className="heart-btn" onClick={()=>toggleFavorite(car.id)}>{favorites.includes(car.id) ? '♥' : '♡'}</button>
                  </div>

                  <div>
                    <button className="view-btn" onClick={() => goTo && goTo('details', {car})}>View Details</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="load-more-wrap">
          <button className="load-more">Load More Vehicles</button>
        </div>

        <div className="cars-footer-space" />
      </div>
    </div>
  );
}
