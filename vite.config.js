import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Tên bí danh
    alias: {
      // Từ ổ đĩa __dirname => truy cập vàp thư mục src => Đại diện bằng @
      "@": path.resolve(__dirname, "src"),
    },
  },
});
