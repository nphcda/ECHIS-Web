// components/ProtectedRoute.tsx
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import useStore from "@/lib/store";
import PageLoader from "../PageLoader";
import { useEffect, useState } from "react";

const ProtectedRoute = () => {
  const [isLoading, setIsLoading] = useState(true);
  const auth = useStore((state) => state.auth);
  const navigate = useNavigate();
  useEffect(() => {
    if (!auth?.accessToken) {
      navigate("/national/login", { replace: true });
    } else {
      setIsLoading(false);
    }
  }, [auth, navigate]);

  return <>{isLoading ? <PageLoader /> : <Outlet />}</>;
};

export default ProtectedRoute;
