import React from "react";
import "../App.css";

const AppointmentForm = ({ formType, onClose }) => {
  return (
    <div className="appointment-overlay">
      <div className="appointment-container">
        <button className="close-btn" onClick={onClose}>✖</button>

        <div className="appointment-image">
          <img src="/images/audi abt.jpg" alt="car" />
        </div>

        <form className="appointment-form">
          <h2>Buy it by Yourself</h2>
          <p>Book the car you want to {formType === "buy" ? "buy" : "test drive"}</p>

          <input type="date" placeholder="Choose the date" required />
          <select required>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>

          <textarea placeholder="Letter (the information of the car you want to buy...)" required />

          <input type="text" placeholder="Full name" required />
          <input type="email" placeholder="Enter your Email" required />
          <input type="tel" placeholder="Enter your Phone Number" required />

          <div className="form-footer">
            <label>
              <input type="checkbox" required /> I agree to the terms and privacy policy
            </label>
            <button type="submit" className="send-btn">Send</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentForm;
