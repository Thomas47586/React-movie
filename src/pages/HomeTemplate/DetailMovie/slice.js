import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { act } from "react";
import api from "../../../services/api";

const initialState = {
  loading: false,
  data: null,
  error: null,
};

export const fetchDetailMovie = createAsyncThunk(
  "detailMovie/fetchDetailMovie",
  // Đối số thứ nhất là id phim lấy từ component để truyền qua => Sau này có thể phát triển nó thành user
  async (id, rejectWithValue) => {
    try {
      //   const result = await axios({
      //     url: `https://movienew.cybersoft.edu.vn/api/QuanLyPhim/LayThongTinPhim?MaPhim=${id}`,
      //     method: "GET",
      //     // Truyền token vào thông qua headers
      //     headers: {
      //       TokenCybersoft:
      //         "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA5MCIsIkhldEhhblN0cmluZyI6IjI5LzA1LzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc4MDAxMjgwMDAwMCIsIm5iZiI6MTc1MzAzMDgwMCwiZXhwIjoxNzgwMTYwNDAwfQ.KkGRtLpEsgoM4M_TapjOZIzvAwbay3QvXIwwN8XUqWk",
      //     },
      //   });

      // Call API
      //   const result = await api.get(`QuanLyPhim/LayThongTinPhim?MaPhim=${id}`);

      // Call API Lấy thông tin lịch chiếu phim?MaPhim = id

      //   const schedule = await api.get(
      //     `QuanLyRap/LayThongTinLichChieuPhim?MaPhim=${id}`
      //   );

      // Call API song song
      // Những API này không phụ thuộc lẫn nhau
      const [resultDetail, resultSchedule] = await Promise.all([
        api.get(`QuanLyPhim/LayThongTinPhim?MaPhim=${id}`),
        api.get(`QuanLyRap/LayThongTinLichChieuPhim?MaPhim=${id}`),
      ]);

      const result = {
        detail: resultDetail.data.content,
        resultSchedule: resultSchedule.data.content,
      };
      return result;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const detailMovieSlice = createSlice({
  name: "detailMovieSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchDetailMovie.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchDetailMovie.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });
    builder.addCase(fetchDetailMovie.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export default detailMovieSlice.reducer;
