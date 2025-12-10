import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/services/api";
// import api from "../../../services/api";

const initialState = {
  loading: false,
  data: null,
  error: null,
};

export const addUserService = createAsyncThunk(
  "addUser/addUserService",
  async (user, { rejectedWithValue }) => {
    try {
      const response = await api.post("QuanLyNguoiDung/ThemNguoiDung", user);
      return response.data;
    } catch (error) {
      return rejectedWithValue(error);
    }
  }
);

const addUserSlice = createSlice({
  name: "addUser",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addUserService.pending, (state) => {
        state.loading = true;
      })
      .addCase(addUserService.fulfilled, (state, action) => {
        state.loading = false;
        action.payload;
      })
      .addCase(addUserService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default addUserSlice.reducer;
