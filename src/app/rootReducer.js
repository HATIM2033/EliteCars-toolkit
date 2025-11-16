import { combineReducers } from "@reduxjs/toolkit";
import carsReducer from "../redux/slices/carsSlice";

export default combineReducers({
  cars: carsReducer,
});
