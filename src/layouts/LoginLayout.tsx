import React, { useEffect, useState } from "react";
import PageLoader from "../components/PageLoader";
import { Outlet, useNavigate } from "react-router-dom";
import useStore from "@/lib/store";

type Props = {};

const LoginLayout = (props: Props) => {
  const [isLoading, setIsLoading] = useState(true);
  const auth = useStore((state) => state.auth);
  const navigate = useNavigate();
  useEffect(() => {
    if (auth?.accessToken) {
      navigate("/national", { replace: true });
    } else {
      setIsLoading(false);
    }
  }, [auth, navigate]);
  return <>{isLoading ? <PageLoader /> : <Outlet />}</>;
};

export default LoginLayout;
