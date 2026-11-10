import { configureStore } from "@reduxjs/toolkit";
import { createLogger } from "redux-logger";
import cakeReducer, { orderCake, restockCake } from "../slices/cakeSlice.js";
import bookReducer, { orderBook } from "../slices/bookSlice.js";
import userReducer from "../slices/userSlice.js";
import productReducer from "../slices/productSlice.js";

const logger = createLogger();

export const store = configureStore({
  reducer: {
    cake: cakeReducer,
    book: bookReducer,
    users: userReducer,
    products: productReducer,
  },
  // middleware: (getDefaultMiddleware) =>
  //   getDefaultMiddleware({ serializableCheck: false }).concat(logger),
});

// console.log("Initial State : ", store.getState());
// // store.subscribe(() => console.log("Updated State: ", store.getState()));
// store.subscribe(() => console.log({}));

// store.dispatch(orderCake(5));
// store.dispatch(orderCake(10));
// store.dispatch(restockCake(100));

// store.dispatch(orderBook(5));
// store.dispatch(orderBook(10));
// store.dispatch(orderBook(20));

// store.dispatch(fetchUsers());
