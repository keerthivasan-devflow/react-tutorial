import { createSlice } from "@reduxjs/toolkit";
import { orderCake } from "./cakeSlice.js";


// In your code, if you order a cake, one book will be deducted from the book stock. 
// But if you order a book, no cake will be deducted or gifted by this code.
const bookSlice = createSlice({
  name: "book",
  initialState: {
    numberOfBooks: 300,
    error: null,
  },
  reducers: {
    orderBook: (state, action) => {
      const quantity = Number(action.payload);
      if (quantity > state.numberOfBooks) {
        state.error = "Insufficient Stocks!";
        return;
      }
      state.numberOfBooks = state.numberOfBooks - quantity;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(orderCake, (state) => {
      state.numberOfBooks -= 1;
    });
  },
});

export default bookSlice.reducer;
export const { orderBook } = bookSlice.actions;
