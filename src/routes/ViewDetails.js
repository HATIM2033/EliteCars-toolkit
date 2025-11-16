// src/routes/ViewDetails.js
import React, { useState } from "react";
import AppointmentForm from "../components/AppointmentForm";
import "../styles/ViewDetails.css"; // تأكد أن الملف هذا موجود ومساره صحيح

export default function ViewDetails({ car = {}, goTo, requireAuth }) {
  // local UI state
  const [showAppointment, setShowAppointment] = useState(false);
  const [appointmentType, setAppointmentType] = useState(null); // 'purchase'|'testdrive'|'info'

  // gallery (if car.gallery provided)
  const images = car.gallery && car.gallery.length ? car.gallery : [car.image];

  // Open booking but require auth first
  function openBooking(type) {
    // define action to open form after login
    const action = () => {
      setAppointmentType(type);
      setShowAppointment(true);
    };
    // requireAuth will either run action now (if logged) or open Auth and save action
    requireAuth(action);
  }

  function closeAppointment() {
    setShowAppointment(false);
    setAppointmentType(null);
  }

  function handleAppointmentSubmit(payload) {
    // demo: show alert and close
    alert("Appointment request sent:\n" + JSON.stringify(payload, null, 2));
    closeAppointment();
    // maybe navigate back to cars or show success state
    // goTo && goTo('cars');
  }

  return (
    <div className="vd-page">
      <div className="vd-container">
        {/* LEFT: gallery + basic */}
        <div className="vd-left">
          <div className="vd-gallery">
            <div className="vd-main-image">
              <img src={images[0]} alt={car.name} />
            </div>
            <div className="vd-thumbs">
              {images.map((g, i) => (
                <div key={i} className="vd-thumb">
                  <img src={g} alt={`thumb-${i}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="vd-basic">
            <div className="vd-title">
              <div className="vd-year">{car.year}</div>
              <h2 className="vd-name">{car.name}</h2>
            </div>

            <div className="vd-row">
              <div className="vd-location">📍 {car.location || "—"}</div>
              <div className="vd-price">{car.price ? `$${car.price.toLocaleString()}` : "—"}</div>
            </div>

            <div className="vd-badges">
              <span className="badge">{car.year || "—"}</span>
              <span className="badge">{car.km || "—"}</span>
              <span className="badge">{car.fuel || "—"}</span>
              <span className="badge">{car.transmission || "—"}</span>
              <span className="badge">{car.color || "—"}</span>
              <span className="badge">{car.seats ? `${car.seats} seats` : "—"}</span>
            </div>
          </div>
        </div>

        {/* RIGHT: features + booking */}
        <div className="vd-right">
          <div className="vd-features-grid">
            <div className="feature-box">
              <h4>Technology</h4>
              <ul>
                <li>Adaptive cruise control</li>
                <li>Automatic Parking</li>
                <li>Apple CarPlay</li>
                <li>Bluetooth, Hands-Free</li>
                <li>Navigation</li>
              </ul>
            </div>

            <div className="feature-box">
              <h4>Safety</h4>
              <ul>
                <li>Backup Camera</li>
                <li>Blind Spot Monitor</li>
                <li>Lane Departure Warning</li>
                <li>Brake Assist</li>
                <li>Security System</li>
              </ul>
            </div>

            <div className="feature-box">
              <h4>Interior</h4>
              <ul>
                <li>Cooled Seats</li>
                <li>Heated Seats</li>
                <li>Leather Seats</li>
                <li>Sunroof / Moonroof</li>
              </ul>
            </div>

            <div className="feature-box">
              <h4>Exterior</h4>
              <ul>
                <li>Keyless Entry</li>
                <li>Fog Lights</li>
                <li>Trailer Hitch</li>
                <li>Premium Wheels</li>
              </ul>
            </div>
          </div>

          <div className="vd-booking">
            <div className="booking-row">
              <button className="btn-outline" onClick={() => openBooking("purchase")}>Booking for Buy</button>
              <button className="btn-outline" onClick={() => openBooking("testdrive")}>Booking for test Drive</button>
            </div>

            <div className="booking-form">
              <input type="text" placeholder="Ask for More information here ..." />
              <button className="btn-send" onClick={() => openBooking("info")}>Send</button>
            </div>
          </div>
        </div>
      </div>

      {/* appointment overlay (uses existing AppointmentForm component) */}
      {showAppointment && (
        <div className="appointment-overlay-wrapper">
          <div className="appointment-overlay-backdrop" onClick={closeAppointment} />
          <div className="appointment-overlay-card">
            <button className="close-btn" onClick={closeAppointment}>✖</button>
            <AppointmentForm
              car={car}
              onSubmit={handleAppointmentSubmit}
            />
          </div>
        </div>
      )}
    </div>
  );
}
