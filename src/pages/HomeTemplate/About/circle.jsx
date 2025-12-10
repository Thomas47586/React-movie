import { useEffect, useState } from "react";
import { useMagicColor } from "./useMagicColor";

export default function Circle() {
  const color = useMagicColor();

  // Dùng Style inline và truyền vào state color
  return (
    <div className="w-20 h-20 rounded-full" style={{ backgroundColor: color }}>
      Circle
    </div>
  );
}
