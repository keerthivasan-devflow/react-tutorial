import { buildCreateSlice, asyncThunkCreator } from "@reduxjs/toolkit";

const createAppSlice = buildCreateSlice({
  creators: { asyncThunk: asyncThunkCreator },
});

const bankSlice = createAppSlice({
  name: "bank",
  initialState,

  reducers: (create) => ({
    // Synchronous case reducers
    depositMoney: create.reducer((state, action) => {
      state.accountBalance += action.payload;
      state.totalDeposits += action.payload;
      state.errorMessage = null;
    }),

    withdrawMoney: create.reducer((state, action) => {
      if (action.payload <= state.accountBalance) {
        state.accountBalance -= action.payload;
        state.totalWithdrawals += action.payload;
        state.errorMessage = null;
      } else {
        state.errorMessage = "Insufficient account balance!";
      }
    }),

    resetAccount: create.reducer((state) => {
      state.accountBalance = 0;
      state.totalDeposits = 0;
      state.totalWithdrawals = 0;
      state.errorMessage = null;
    }),

    // Asynchronous thunk case reducer
    fetchAccountBalance: create.asyncThunk(
      async (accountId) => {
        const response = await fetch(`/api/accounts/${accountId}`);

        if (!response.ok) {
          throw new Error("Failed to fetch account balance");
        }

        return response.json();
      },
      {
        pending: (state) => {
          state.loading = true;
          state.errorMessage = null;
        },

        fulfilled: (state, action) => {
          state.loading = false;
          state.accountBalance = action.payload.balance;
        },

        rejected: (state, action) => {
          state.loading = false;
          state.errorMessage = action.error.message ?? "Something went wrong";
        },
      },
    ),
  }),
});

export const {
  depositMoney,
  withdrawMoney,
  resetAccount,
  fetchAccountBalance,
} = bankSlice.actions;

export default bankSlice.reducer;
