import { createSlice } from "@reduxjs/toolkit";

/**
 * Redux Toolkit slice — "global state" jo app ke kisi bhi component se read/write ho sakta hai.
 * Interview: Redux tab use karo jab bahut components ko same state chahiye ya time-travel / middleware wagaira.
 */
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1; // Immer ke through "mutation" safe hai — asli state immutable rehti hai
    },
    decrement: (state) => {
      if (state.value > 0) state.value -= 1;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;
