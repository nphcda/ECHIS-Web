import useStore from "@/lib/store";
import { useLocation, Navigate, Outlet } from "react-router-dom";

const RequireNationalAuth = () => {
  const { auth } = useStore();
  const location = useLocation();
  const isComingFromSignin =
    location.state?.from?.pathname === "/national/login";

  return auth?.accessToken ? (
    !isComingFromSignin ? (
      <Outlet />
    ) : (
      <Navigate to="/" replace />
    )
  ) : (
    <Navigate to="/national/login" state={{ from: location }} replace />
  );
};

export default RequireNationalAuth;
