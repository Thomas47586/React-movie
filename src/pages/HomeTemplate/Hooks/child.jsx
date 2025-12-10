import { memo } from "react";

function Child() {
  console.log("Child component rendered");
  return (
    <div>
      <h1>*Chid</h1>
    </div>
  );
}

export default memo(Child);
