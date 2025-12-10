import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../../services/api";

// Lấy data user từ local Storage
const userInfoString = localStorage.getItem("USER_ADMIN");
// Nếu userInfoString có thì parse lại thành json, ngược lại thì null
const data = userInfoString ? JSON.parse(userInfoString) : null;

const initialState = {
  loading: false,
  data, // Cập nhật user data từ local Storage => data:data,
  error: null,
};

// Fetch là lấy data xuống, nhưng lần này là đẩy data lên nên đặt tên khác
// Export hàm để qua component sử dụng
export const authService = createAsyncThunk(
  "auth/login",
  // Truyền thông tin user mà người dùng đã thao tác trên web => hứng vào object user
  // user có mật khẩu và tài khoản
  async (user, { rejectWithValue }) => {
    try {
      // Giao thức API lúc này là post để đẩy data lên
      const response = await api.post(
        // Đối số thứ 1 là phần cuối của API
        "QuanLyNguoiDung/DangNhap",

        // Đối số 2 là thông tin user nhập
        user
      );

      /**
       * CHECK USER ROLE
       * - if "KhachHang" -> Prevent Login
       * - if "QuanTri" -> allow login
       */

      const roles = response.data.content.maLoaiNguoiDung;
      if (roles === "KhachHang") {
        // Khách hàng không phải admin nên return về reject
        return rejectWithValue({
          // Response là object nên hứng bằng object
          response: {
            data: {
              content: "Bạn không có quyền truy cập vào trang này",
            },
          },
        });
      }

      // Local storage => store user info
      const userInfoString = JSON.stringify(response.data.content);
      localStorage.setItem("USER_ADMIN", userInfoString);

      // Không có cái roles KhachHang thì code sẽ tự chạy xuống đây => return về data user
      return response.data.content;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(authService.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(authService.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });
    builder.addCase(authService.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export default authSlice.reducer;
