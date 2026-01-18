import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = "http://localhost:8000/api/snacks";

export const fetchSnacks = createAsyncThunk(
  "snacks/fetchSnacks",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const addSnack = createAsyncThunk(
  "snacks/addSnack",
  async (snackData, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, snackData, {
        headers: {
            "Content-Type": "multipart/form-data",
        }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const snacksSlice = createSlice({
  name: "snacks",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSnacks.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchSnacks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchSnacks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
        toast.error(action.payload?.message || "Failed to fetch snacks");
      })
      .addCase(addSnack.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        toast.success("Snack added successfully!");
      })
      .addCase(addSnack.rejected, (state, action) => {
        toast.error(action.payload?.message || "Failed to add snack");
      });
  },
});

export default snacksSlice.reducer;
