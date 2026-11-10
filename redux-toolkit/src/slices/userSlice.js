import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  return response.json();
});

const usersSlice = createSlice({
  name: "users",
  initialState: {
    loading: false,
    data: [],
    error: null,
  },
  reducers: {},
  // We don't need parentheses around the function body.
  // we don't need to return anything because extraReducers uses the builder callback to register case reducers.
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state) => {
      state.loading = false;
    });

    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
      state.error = "";
    });

    builder.addCase(fetchUsers.rejected, (state) => {
      state.loading = false;
      state.data = [];
      state.error = "Oops! something went wrong while we fetch user info";
    });
  },
});

export default usersSlice.reducer;
export { fetchUsers };
