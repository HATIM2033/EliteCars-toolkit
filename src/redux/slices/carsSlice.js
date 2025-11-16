import { createSlice } from "@reduxjs/toolkit";

const carsSlice = createSlice({
  name: "cars",
  initialState: {
    list: [],
  },
  reducers: {
    setCars(state, action) {
      state.list = action.payload;
    },
  },
});

export const { setCars } = carsSlice.actions;
export default carsSlice.reducer;
