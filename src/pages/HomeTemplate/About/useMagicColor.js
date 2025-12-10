import { useEffect, useState } from "react";

// CUSTOM HOOK

const useMagicColor = () => {
  const [color, setColor] = useState("red");

  useEffect(() => {
    const interval = setInterval(() => {
      const color = Math.floor(Math.random() * 999999);
      setColor(`#${color}`);
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  // KHI GỌI HÀM SẼ DẪN ĐẾN GIÁ TRỊ TRẢ VỀ
  return color;
};

export { useMagicColor };
