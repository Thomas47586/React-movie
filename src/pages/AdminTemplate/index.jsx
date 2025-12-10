import { Outlet } from "react-router-dom";
import Navbar from "./_component/Navbar";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function AdminTemplate() {
  const authState = useSelector((state) => state.authReducer);
  const { data } = authState;

  if (!data) return <Navigate to="/auth" />;

  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  );
}
