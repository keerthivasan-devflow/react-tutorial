import { createStore, combineReducers, applyMiddleware } from "redux";
import buyCakeReducer from "../reducers/buyCakeReducer.js";
import buyBookReducer from "../reducers/buyBookReducer.js";
import fetchUserReducer from "../reducers/fetchUserReducer.js";
import { composeWithDevTools } from "@redux-devtools/extension";
import { createLogger } from "redux-logger";
import { thunk } from "redux-thunk";
import { buyMobileReducer } from "../reducers/buyMobileReducer.js";

const logger = createLogger();

const rootReducers = combineReducers({
  cake: buyCakeReducer,
  book: buyBookReducer,
  mobile: buyMobileReducer,
  fetchUser: fetchUserReducer,
});

export const store = createStore(
  rootReducers,
  composeWithDevTools(applyMiddleware(thunk, logger)),
);
