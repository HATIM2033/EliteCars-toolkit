import React from "react";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import Newsletter from "../components/Newsletter";

export default function Home({ goTo }) {
  return (
    <div className="home-page">
      <Hero />
      <SearchBar />
      <Newsletter />
    </div>
  );
}
