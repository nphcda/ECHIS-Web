import React, { useEffect, useState } from "react";
import Sidebar from "../components/national/Dashboard/Sidebar";
import Navbar from "../components/national/Dashboard/Navbar";
import useAuth from "@/hooks/national/useAuth";
import { Outlet, useNavigate } from "react-router-dom";
import useStore from "@/lib/store";

const DashboardLayout = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-[#F8F9FA]">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
