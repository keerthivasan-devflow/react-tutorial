// Cart Slice: Handles adding and removing cart items using createReducer()

import { createReducer } from "@reduxjs/toolkit";

const initialState = {
  cartItemCount: 0,
};

const cartReducer = createReducer(initialState, (builder) => {
  builder
    .addCase("cart/addItem", (state) => {
      state.cartItemCount += 1;
    })
    .addCase("cart/removeItem", (state) => {
      state.cartItemCount -= 1;
    });
});

export default cartReducer;

// Note: You can directly dispatch the following action creators.
// 1. dispatch({ type: 'cart/addItem' }) // cartItemCount: 1
// 2. dispatch({ type: 'cart/addItem' }) // cartItemCount: 2
// 3. dispatch({ type: 'cart/removeItem' }) // cartItemCount: 1
