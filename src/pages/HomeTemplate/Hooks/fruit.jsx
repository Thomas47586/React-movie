import { memo } from "react";

function Fruit(props) {
  const { data, onDelete } = props;
  console.log(`Fruit component rendered: ${data.id}`);
  return (
    <div>
      Id: {data.id} - Name: {data.name}
      <button onClick={() => onDelete(data.id)}>Delete</button>
    </div>
  );
}

// Dùng memo để khi delete không cần render lại
export default memo(Fruit);
