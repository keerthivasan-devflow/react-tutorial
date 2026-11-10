import { BUY_BOOK, OUT_OF_STOCK } from "../actions/buyBook.js";

const books = {
  numberOfBooks: 250,
  message: "",
};

const buyBookReducer = (state = books, action) => {
  switch (action.type) {
    case BUY_BOOK:
      return {
        ...state,
        numberOfBooks: state.numberOfBooks - action.payload,
        message: "Book purchased!",
      };
    case OUT_OF_STOCK:
      return {
        ...state,
        message: "No books left!",
      };
    default:
      return state;
  }
};

export default buyBookReducer;
