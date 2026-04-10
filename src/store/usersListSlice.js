import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchUsersWithAxios } from "../api/usersApi";

/**
 * createAsyncThunk — API call Redux ke through (pending/fulfilled/rejected)
 * Ye slice sirf "Redux wala demo page" use karta hai; baseline ApiFetch.jsx se alag file.
 */
export const loadUsersFromApi = createAsyncThunk(
  "usersList/loadUsersFromApi",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchUsersWithAxios();
    } catch (err) {
      const msg =
        err?.response?.data?.message ?? err?.message ?? "Request failed";
      return rejectWithValue(String(msg));
    }
  },
);

const usersListSlice = createSlice({
  name: "usersList",
  initialState: {
    items: [],
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    search: "", // filter text bhi isi slice mein — pure Redux flow demo
  },
  reducers: {
    setUsersSearch: (state, action) => {
      state.search = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadUsersFromApi.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadUsersFromApi.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(loadUsersFromApi.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Unknown error";
      });
  },
});

export const { setUsersSearch } = usersListSlice.actions;
export default usersListSlice.reducer;
