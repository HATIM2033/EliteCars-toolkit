import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">
          <img src="/images/logo.png" alt="logo" />
          <p>
            The world's premier marketplace for luxury and exotic vehicles.
            Connecting discerning buyers with exceptional automobiles since 2025.
          </p>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>Elite Cars</p>
          <p>contact@elitecars.com</p>
          <p>@Elite_Cars</p>
          <p>080000 0008</p>
        </div>

        <div className="footer-location">
          <h4>Our location</h4>
          <iframe title="map" src="https://www.google.com/maps?q=33.3459,-7.5710&z=14&output=embed"></iframe>
        </div>
      </div>
    </footer>
  );
}
