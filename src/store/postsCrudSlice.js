import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createPostExample,
  deletePostExample,
  replacePostExample,
} from "../api/httpMethodsExamples";

/**
 * REDUX way — POST/PUT/DELETE createAsyncThunk se; API call axios helpers mein (same JSONPlaceholder).
 */
export const reduxPostCreate = createAsyncThunk(
  "postsCrud/reduxPostCreate",
  async (_, { rejectWithValue }) => {
    try {
      return await createPostExample();
    } catch (e) {
      return rejectWithValue(e?.message ?? "POST failed");
    }
  },
);

export const reduxPutReplace = createAsyncThunk(
  "postsCrud/reduxPutReplace",
  async (_, { rejectWithValue }) => {
    try {
      return await replacePostExample(1);
    } catch (e) {
      return rejectWithValue(e?.message ?? "PUT failed");
    }
  },
);

export const reduxDeletePost = createAsyncThunk(
  "postsCrud/reduxDeletePost",
  async (_, { rejectWithValue }) => {
    try {
      return await deletePostExample(1);
    } catch (e) {
      return rejectWithValue(e?.message ?? "DELETE failed");
    }
  },
);

const postsCrudSlice = createSlice({
  name: "postsCrud",
  initialState: {
    last: null, // { method, data } ya null
    status: "idle",
    error: null,
  },
  reducers: {
    clearPostsCrudDemo: (state) => {
      state.last = null;
      state.error = null;
      state.status = "idle";
    },
  },
  extraReducers: (builder) => {
    const loading = (state) => {
      state.status = "loading";
      state.error = null;
    };
    const fail = (state, action) => {
      state.status = "failed";
      state.error = action.payload ?? action.error?.message ?? "Error";
    };

    builder
      .addCase(reduxPostCreate.pending, loading)
      .addCase(reduxPostCreate.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.last = { method: "POST", data: action.payload };
      })
      .addCase(reduxPostCreate.rejected, fail)
      .addCase(reduxPutReplace.pending, loading)
      .addCase(reduxPutReplace.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.last = { method: "PUT", data: action.payload };
      })
      .addCase(reduxPutReplace.rejected, fail)
      .addCase(reduxDeletePost.pending, loading)
      .addCase(reduxDeletePost.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.last = { method: "DELETE", data: action.payload };
      })
      .addCase(reduxDeletePost.rejected, fail);
  },
});

export const { clearPostsCrudDemo } = postsCrudSlice.actions;
export default postsCrudSlice.reducer;
