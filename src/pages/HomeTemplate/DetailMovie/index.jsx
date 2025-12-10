import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDetailMovie } from "./slice";

export default function DetailMovie() {
  const params = useParams();
  const { id } = params;

  const dispatch = useDispatch();
  const state = useSelector((state) => state.detailMovieReducer);

  // Gọi API song song => Hứng data bằng object do bên API trả về object
  // || {} => Giúp destructuring diễn ra an toàn dù state.data trả về gì
  const { detail, schedule } = state.data || {};

  // Use Effect gọi API 1 lần duy nhất
  useEffect(() => {
    dispatch(fetchDetailMovie(id));

    // Dependecies truyền ID vào vì mỗi lần click cũng chỉ là 1 id, không có sự thay đổi để re-render
  }, [id]);

  if (state.loading) return <div>Loading...</div>;

  return (
    <div>
      {/* <h1>Detail Movie - {state.data?.tenPhim}</h1> */}

      <h1>Detail Movie - {detail?.tenPhim}</h1>
    </div>
  );
}
