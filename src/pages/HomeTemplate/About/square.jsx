import { useEffect, useState } from "react";
import { useMagicColor } from "./useMagicColor";

export default function Square() {
  const color = useMagicColor();

  // Dùng Style inline và truyền vào state color
  return (
    <div className="w-20 h-20" style={{ backgroundColor: color }}>
      Square
    </div>
  );
}
