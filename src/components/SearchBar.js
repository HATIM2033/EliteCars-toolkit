import React from "react";

export default function SearchBar() {
  return (
    <section className="search-bar">
      <div className="filters">
        <button>BRANDS</button>
        <button>MODEL</button>
        <button>PRICE RANGE</button>
        <button>YEAR</button>
      </div>
      <button className="search-btn">🔍 Search Elite Vehicles</button>
    </section>
  );
}
