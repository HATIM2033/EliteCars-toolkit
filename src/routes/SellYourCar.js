import React from "react";
import SellForm from "../components/SellForm";

export default function SellYourCar({ goTo }) {
  function handleSubmit(data){
    alert("Listing submitted:\n" + JSON.stringify(data, null,2));
    goTo && goTo('cars');
  }

  return (
    <div className="page sell">
      <SellForm onSubmit={handleSubmit} />
    </div>
  );
}
