// src/App.js
import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./routes/Home";
import Cars from "./routes/Cars";
import ViewDetails from "./routes/ViewDetails";
import SellYourCar from "./routes/SellYourCar";
import Favorites from "./routes/Favorites";
import Account from "./routes/Account";
import Auth from "./routes/Auth";

import sampleCars from "./data/cars";
import "./App.css";

export default function App() {
  // simple router using state
  const [route, setRoute] = useState("home"); // 'home'|'cars'|'details'|'sell'|'favorites'|'account'
  const [selectedCar, setSelectedCar] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // auth state
  const [user, setUser] = useState(null); // null = not authenticated
  const [showAuth, setShowAuth] = useState(false);
  const [postAuthAction, setPostAuthAction] = useState(null);

  // navigation helper
  function goTo(page, opts = {}) {
    if (page === "details" && opts.car) {
      setSelectedCar(opts.car);
    }
    setRoute(page);
  }

  function toggleFavorite(carId) {
    setFavorites(prev => (prev.includes(carId) ? prev.filter(id => id !== carId) : [...prev, carId]));
  }

  // requireAuth: if user logged -> run action; else open auth modal and remember action
  function requireAuth(actionAfter = null) {
    if (user) {
      if (typeof actionAfter === "function") actionAfter();
      return true;
    }
    setPostAuthAction(() => actionAfter); // save callback
    setShowAuth(true);
    return false;
  }

  function handleAuthSuccess(loggedUser) {
    // loggedUser provided by Auth.onSuccess
    setUser(loggedUser || { name: "User", email: "user@example.com" });
    setShowAuth(false);

    // run saved action after a tiny delay to let modal close
    if (postAuthAction) {
      try {
        // call and then clear
        postAuthAction();
      } catch (e) {
        console.error("postAuthAction failed:", e);
      } finally {
        setPostAuthAction(null);
      }
    }
  }

  // shared props passed to pages
  const sharedProps = {
    goTo,
    toggleFavorite,
    favorites,
    user,
    requireAuth,
  };

  return (
    <div className="app-root">
      <Header goTo={goTo} user={user} />

      <main className="container">
        {route === "home" && <Home {...sharedProps} />}
        {route === "cars" && <Cars {...sharedProps} cars={sampleCars} />}
        {route === "details" && selectedCar && (
          <ViewDetails car={selectedCar} {...sharedProps} />
        )}
        {route === "sell" && <SellYourCar {...sharedProps} />}
        {route === "favorites" && <Favorites {...sharedProps} cars={sampleCars} />}
        {route === "account" && <Account {...sharedProps} />}
      </main>

      <Footer />

      {showAuth && (
        <Auth
          onClose={() => setShowAuth(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}
