import { useEffect, useState } from "react";
import useStore from "@/lib/store";

const useAuth = () => {
  const { auth } = useStore((state) => state); // Access the whole auth state
  let isAuthenticated;
  useEffect(() => {
    const checkAuthentication = () => {
      if (auth && auth.accessToken && auth.refreshToken) {
        console.log("my auth", auth);
        // If both accessToken and refreshToken are available, assume authenticated
        isAuthenticated = true;
      } else {
        isAuthenticated = false;
      }
    };

    // Check authentication status on component mount or whenever `auth` changes
    checkAuthentication();
  }, [auth]);

  return { isAuthenticated };
};

export default useAuth;
