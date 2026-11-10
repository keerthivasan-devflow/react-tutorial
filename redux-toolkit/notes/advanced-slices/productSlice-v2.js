import { asyncThunkCreator, buildCreateSlice } from "@reduxjs/toolkit";

const createProductSlice = buildCreateSlice({
  creators: {
    asyncThunk: asyncThunkCreator,
  },
});

const productSlice = createProductSlice({
  name: "products",
  initialState: {
    loading: false,
    products: [],
    error: null,
  },
  reducers: (create) => ({
    fetchProducts: create.asyncThunk(
      async () => {
        const response = await fetch("https://fakestoreapi.com/products");
        return response.json();
      },
      {
        pending: (state, action) => {
          state.loading = true;
        },
        fulfilled: (state, action) => {
          state.loading = false;
          state.products = action.payload;
          state.error = "";
        },
        rejected: (state, action) => {
          state.loading = false;
          state.product = [];
          state.error = "Something went wrong";
        },
      },
    ),
  }),
});

export default productSlice.reducer;
export const { fetchProducts } = productSlice.actions;
