import React from "react";

export default function Header({ goTo }) {
  return (
    <header className="header">
      <div className="logo-area" onClick={()=> goTo ? goTo('home') : null}>
        <img src="/images/logon.png" alt="EliteCars Logo" />
        <div className="brand-name">ELITECARS</div>
      </div>

      <nav className="nav">
        <a href="#" onClick={e=>{e.preventDefault(); goTo && goTo('home');}}>Home</a>
        <a href="#" onClick={e=>{e.preventDefault(); goTo && goTo('cars');}}>Cars</a>
        <a href="#" onClick={e=>{e.preventDefault(); goTo && goTo('sell');}}>Sell Your Car</a>
        <a href="#" onClick={e=>{e.preventDefault(); goTo && goTo('favorites');}}>Favorites</a>
        <a href="#" onClick={e=>{e.preventDefault(); goTo && goTo('account');}}>Account</a>
      </nav>
    </header>
  );
}
