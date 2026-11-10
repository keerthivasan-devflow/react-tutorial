import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  return response.json();
});

const productSlice = createSlice({
  name: "products",
  initialState: {
    loading: true,
    products: [],
    error: null,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload;
      state.error = "";
    });
    builder.addCase(fetchProducts.rejected, (state) => {
      state.loading = false;
      state.error = "Something went wrong while we fetch info";
      state.products = [];
    });
    builder.addDefaultCase((state) => {
      state.loading = false;
      state.products = [
        { id: 1, title: "apple" },
        { id: 2, title: "banana" },
        { id: 3, title: "dates" },
      ];
    });
  },
});

export default productSlice.reducer;
export { fetchProducts };
