import axios from "axios";

const api = axios.create({
  // Link url gốc
  baseURL: "https://movienew.cybersoft.edu.vn/api",
});

api.interceptors.request.use((config) => {
  // Lấy user từ localStorage
  const user = localStorage.getItem("USER_ADMIN");
  // Check user tồn tại => Lấy Authorization nếu không thì null
  const accessToken = user ? JSON.parse(user).accessToken : "";

  config.headers = {
    //clone những config đang có
    ...config.headers,
    // khai báo Token
    TokenCybersoft:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA5MCIsIkhldEhhblN0cmluZyI6IjI5LzA1LzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc4MDAxMjgwMDAwMCIsIm5iZiI6MTc1MzAzMDgwMCwiZXhwIjoxNzgwMTYwNDAwfQ.KkGRtLpEsgoM4M_TapjOZIzvAwbay3QvXIwwN8XUqWk",
    // BE cung cấp từ khóa giải thuật => Bearer, và mình phải nhập đúng
    // Bỏ access Token Authorization phía sau bearer
    Authorization: `Bearer ${accessToken}`,
  };
  return config;
});

export default api;
