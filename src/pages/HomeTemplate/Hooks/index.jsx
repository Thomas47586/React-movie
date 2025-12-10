import React, { useEffect, useState, useMemo, useCallback } from "react";
import Child from "./child";
import Fruit from "./fruit";

export default function Hooks() {
  const [count, setCount] = useState(0);
  const [fruits, setFruits] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Orange" },
  ]);

  //=== 1.use Effect===
  // Use Effect có 2 đối số là object và array
  const getListData = () => {
    console.log("Get data from sever");
  };
  useEffect(() => {
    // console.log(
    //   "useEffect chạy sau khi component render xong - và chạy 1 lần duy nhất nếu array rỗng"
    // );
    getListData();
  }, []);

  const getListDataByCount = () => {
    console.log("Request toi Server lay data theo count:", { count });
  };
  useEffect(() => {
    // console.log(
    //   "useEffect chạy sau khi component render xong - và chạy mỗi khi count thay đổi"
    // );
    getListDataByCount();
  }, [count]);

  //   SetInterval có 2 đối số là: object, mỗi giây => Mỗi giây nó sẽ thực hiện hoạt động trong object
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("a");
    }, 1000);

    return () => {
      // Hủy theo dõi interval
      clearInterval(interval);
      console.log("component destroy");
    };
  }, []);

  //=== 2. useMemo ===
  const renderCountUp = () => {
    let i = 0;
    while (i < 1000) {
      i++;
    }
    console.log("Sau 1000 lần lặp => có được số:" + i);
    return i;
  };

  const memoizedCountUp = useMemo(() => renderCountUp(), []);

  //=== 3. useCallback ===
  const renderNoti = () => {
    console.log("renderNoti called");
  };

  const memoizedRenderNoti = useCallback(renderNoti, []);

  const handleDeleteFruit = (id) => {
    // Nếu cứ gọi fruits sẽ bị bất đồng bộ vì lúc nào cũng gọi ra 3 fruits
    // const newFruit = fruits.filter((fruit) => fruit.id !== id);
    // setFruits(newFruit);

    // XỬ LÝ BẤT ĐỒNG BỘ
    // Sau khi xóa 1 cái thì preFuits còn 2 => tương tự vậy cho các lần sau
    setFruits((prevFruits) => prevFruits.filter((fruit) => fruit.id !== id));
  };

  // Dùng use Callback để cache hàm lại để không re-render => Chạy đúng 1 lần đầu tiên
  // Dependencies rỗng để không render lại
  const memoizedRenderFruit = useCallback(handleDeleteFruit, []);

  // VẤN ĐỀ BỊ BẤT ĐỒNG BỘ KHI XÓA 1 FRUIT NÓ VẪN LẤY DANH SÁCH BAN ĐẦU
  // Nên lúc nào cũng xuất hiện 2 fruits
  return (
    <div>
      <h1>*Hooks</h1>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>

      <h2>Count Up: {memoizedCountUp}</h2>

      <hr />
      <Child renderNoti={memoizedRenderNoti} />

      <hr />

      {fruits.map((fruit) => (
        <Fruit key={fruit.id} data={fruit} onDelete={memoizedRenderFruit} />
      ))}
    </div>
  );
}
