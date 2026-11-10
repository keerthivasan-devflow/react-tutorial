import { combineReducers, createStore, applyMiddleware } from "redux";
import reduxLogger from "redux-logger";
import { produce } from "immer";

const logger = reduxLogger.createLogger();

const BUY_CAKE = "BUY_CAKE";
const BUY_BOOK = "BUY_BOOK";
const UPDATE_ADDRESS = "UPDATE_ADDRESS";

const cake = {
  cakes: 10,
};

const book = {
  books: 10,
};

const address = {
  street: "Ashok Nagar",
  city: "Chennai",
  locality: {
    landmark: "DLF Tech Park",
    zipcode: 566003,
  },
};

function buyCake(qty) {
  return {
    type: BUY_CAKE,
    payload: qty,
  };
}

function buyBook(qty) {
  return {
    type: BUY_BOOK,
    payload: qty,
  };
}

function updateAddress(address) {
  return {
    type: UPDATE_ADDRESS,
    payload: address,
  };
}

const cakeReducer = async (state = cake, action) => {
  switch (action.type) {
    case BUY_CAKE: {
      return {
        ...state,
        cakes: state.cakes - action.payload,
      };
    }
    default:
      return state;
  }
};

const bookReducer = (state = book, action) => {
  switch (action.type) {
    case BUY_BOOK: {
      return {
        ...state,
        books: state.books - action.payload,
      };
    }
    default:
      return state;
  }
};

const addressReducer = (state = address, action) => {
  switch (action.type) {
    case UPDATE_ADDRESS: {
      // return {
      //   ...state,
      //   locality: {
      //     ...state.locality,
      //     landmark: action.payload,
      //   },
      // };
      return produce(state, (draft) => {
        draft.locality.landmark = "Hotel Grand Palace";
      });
    }
    default:
      return state;
  }
};

// Example 1: Modify Actions
const modifyMiddleware = (store) => (next) => (action) => {
  if (
    (action.type === "BUY_CAKE" && !action.payload) ||
    (action.type === "BUY_BOOK" && !action.payload)
  ) {
    const modifiedAction = { ...action, payload: 1 };
    return next(modifiedAction);
  }
  return next(action);
};

// Example 2: Block Actions
const blockMiddleware = (store) => (next) => (action) => {
  if (action.type === "BUY_CAKE" && store.getState().cake.numberOfCakes <= 0) {
    console.warn("No cakes left! Action blocked.");
    return; // Do not call next(action) → reducer never sees it
  }
  return next(action);
};

const rootReducer = combineReducers({
  cake: cakeReducer,
  book: bookReducer,
  address: addressReducer,
});

const store = createStore(
  rootReducer,
  applyMiddleware(modifyMiddleware, blockMiddleware, logger),
);

// console.log("Initial State: ", store.getState());
// const unsubscribe = store.subscribe(() => console.log(store.getState()));
const unsubscribe = store.subscribe(() => {});
store.dispatch(buyCake());
store.dispatch(buyCake(2));

store.dispatch(buyBook());
store.dispatch(buyBook(3));
store.dispatch(updateAddress("Ascendas IT Park"));
unsubscribe();
