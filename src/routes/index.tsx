import { Routes, Route, BrowserRouter } from "react-router-dom";
import NotFoundPage from "../screens/shared/NotFoundPage";
import NationalRoutes from "./NationalRoutes";
import { Suspense } from "react";
import LandingPage from "@/components/common/LandingPage";
import PageLoader from "@/components/PageLoader";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/national/*" element={<NationalRoutes />} />

        <Route path="/" element={<LandingPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
