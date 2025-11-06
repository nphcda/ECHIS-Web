import React from "react";
import { Route, Routes } from "react-router-dom";
import NationalApp from "../screens/national";
import NationalLogin from "@/components/Login";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import DashboardLayout from "@/layouts/DashboardLayout";
import LoginLayout from "@/layouts/LoginLayout";

type Props = {};

const NationalRoutes = (props: Props) => {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="*" element={<NationalApp />} />
        </Route>
      </Route>
      <Route element={<LoginLayout />}>
        <Route path="login" element={<NationalLogin />} />
      </Route>
    </Routes>
  );
};

export default NationalRoutes;
