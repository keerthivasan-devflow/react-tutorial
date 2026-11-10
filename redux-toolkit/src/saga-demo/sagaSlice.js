import { createSlice } from "@reduxjs/toolkit";

const sagaSlice = createSlice({
  name: "user",
  initialState: { loading: false, data: null, error: null },
  reducers: {
    fetchUserRequest: (state) => {
      state.loading = true;
    },
    fetchUserSuccess: (state, action) => {
      state.loading = false;
      state.data = action.payload;
    },
    fetchUserFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchUserRequest, fetchUserSuccess, fetchUserFailure} = sagaSlice.actions
export default sagaSlice.reducer