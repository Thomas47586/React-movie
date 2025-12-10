import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import api from "./../../../services/api";

const initialState = {
  loading: false,
  data: null,
  error: null,
};

// Tạo hàm call API
export const fetchListMovie = createAsyncThunk(
  "listMovie/fetchListMovie",
  // Đối số 1 __ => không cần xài
  async (__, rejectWithValue) => {
    try {
      //   const result = await axios({
      //     url: "https://movienew.cybersoft.edu.vn/api/QuanLyPhim/LayDanhSachPhim?maNhom=GP01",
      //     method: "GET",
      //     // Truyền token vào thông qua headers
      //     headers: {
      //       TokenCybersoft:
      //         "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA5MCIsIkhldEhhblN0cmluZyI6IjI5LzA1LzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc4MDAxMjgwMDAwMCIsIm5iZiI6MTc1MzAzMDgwMCwiZXhwIjoxNzgwMTYwNDAwfQ.KkGRtLpEsgoM4M_TapjOZIzvAwbay3QvXIwwN8XUqWk",
      //     },
      //   });

      // Gọi API function
      // QuanLyPhim/LayDanhSachPhim?maNhom=GP01 => Truyền vào phần sau của url base thuộc về API
      const result = await api.get("QuanLyPhim/LayDanhSachPhim?maNhom=GP01");
      return result.data.content;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const listMovieSlice = createSlice({
  name: "listMovieSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Tình huống pending chờ dữ liệu
    // state đại diện cho initialState
    builder.addCase(fetchListMovie.pending, (state) => {
      state.loading = true;
    });

    // Tình huống thành công
    // fulfilled đại điện thành công
    // action hứng kết quả return từ API => action.payload lấy data return từ API
    builder.addCase(fetchListMovie.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });

    // Tình huống thất bại
    builder.addCase(fetchListMovie.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export default listMovieSlice.reducer;
