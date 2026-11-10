import { buildCreateSlice, asyncThunkCreator } from "@reduxjs/toolkit";

// In this code, "creators" and "asyncThunk" are predefined property names, so you cannot change them arbitrarily.
const createAppSlice = buildCreateSlice({
  creators: { asyncThunk: asyncThunkCreator },
});

const asyncSlice = createAppSlice({
  name: "users",
  initialState: {
    data: [],
    loading: false,
  },
  // We need parentheses around the function body because we want to return the object implicitly.
  reducers: (create) => ({
    fetchUsers: create.asyncThunk(
      async () => {
        const response = await fetch("https://jsonplaceholder.org/users");
        return response.json();
      },
      {
        pending: (state) => {
          state.loading = true;
        },
        rejected: (state, action) => {
          state.loading = false;
        },
        fulfilled: (state, action) => {
          state.loading = false;
          state.data = action.payload;
        },
      },
    ),
  }),
});

export const { fetchUsers } = asyncSlice.actions;
export default asyncSlice.reducer;
