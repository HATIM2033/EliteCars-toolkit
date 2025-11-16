import React from "react";

export default function Newsletter() {
  return (
    <section className="newsletter">
      <h3>Stay Informed</h3>
      <p>Get exclusive access to new arrivals, private sales, and automotive insights</p>
      <div className="newsletter-input">
        <input type="email" placeholder="Enter your email" />
        <button>Subscribe</button>
      </div>
    </section>
  );
}
