import { useEffect } from "react";
import Movie from "./Movie";
import { fetchListMovie } from "./slice";
import { useDispatch, useSelector } from "react-redux";
import Loader from "@/components/Loader";

export default function ListMovie() {
  const dispatch = useDispatch();
  // dùng useSelector để lấy xuống
  const state = useSelector((state) => state.listMovieReducer);
  // Dùng dispatch để gửi lên
  useEffect(() => {
    dispatch(fetchListMovie());
  }, []);

  const renderListMovie = () => {
    // Lưu ý: data lần đầu là null nên map sẽ bị lỗi => phải kiểm tra trước
    // Bốc data từ state
    const { data } = state;
    return data?.map((movie) => <Movie key={movie.maPhim} data={movie} />);
  };

  if (state.loading) return <Loader />;

  return (
    <div className="container mx-auto grid grid-cols-4 gap-10">
      {renderListMovie()}
    </div>
  );
}
