export const BUY_BOOK = "BUY_BOOK";
export const OUT_OF_STOCK = "OUT_OF_STOCK";

export const buyBook = (qty = 2) => {
  return {
    type: BUY_BOOK,
    payload: qty,
  };
};

export const outOfStock = () => ({
  type: OUT_OF_STOCK,
});

// Example: Thunk Action Creator
export const checkAndBuyBook = (quantity) => {
  return (dispatch, getState) => {
    const { numberOfBooks } = getState().book;
    if (numberOfBooks > 0) {
      dispatch(buyBook(quantity));
    } else {
      dispatch(outOfStock());
    }
  };
};
