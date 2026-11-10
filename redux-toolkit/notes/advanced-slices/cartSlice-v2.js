// Cart Slice : Handles adding and removing cart items using createReducer() | createAction()

// 1. createAction() creates action creators for you.
// 2. createReducer() defines how the state changes when those actions are dispatched.
// 3. addCase() connects each action creator to its corresponding case reducer

import { createAction, createReducer } from "@reduxjs/toolkit";

const addItem = createAction("cart/addItem");
const removeItem = createAction("cart/removeItem");

const initialState = {
  cartItemCount: 0,
};

const cartReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(addItem, (state) => {
      state.cartItemCount += 1;
    })
    .addCase(removeItem, (state) => {
      state.cartItemCount -= 1;
    });
});

export default cartReducer;

// Note: You can directly dispatch the following action creators.
// 1. dispatch(addItem())
// 2. dispatch(removeItem())
