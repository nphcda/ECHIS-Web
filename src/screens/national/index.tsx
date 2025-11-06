import React, { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import Dashboard from "@/components/national/Dashboard/Home";
import SplashScreen from "@/components/common/ui/SplashScreen";
import { Route, Routes } from "react-router-dom";
import Home from "@/components/national/features/Home";
import Settings from "@/components/national/features/Settings";
import Users from "@/components/national/features/Users";
import Analytics from "@/components/national/features/Analytics";
import Submissions from "@/components/national/features/Submissions";
import Teams from "@/components/national/features/Teams";
import BankRecords from "@/components/national/features/BankRecords";

type Props = {};

const NationalApp = (props: Props) => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="submissions" element={<Submissions />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="users" element={<Users />} />
        <Route path="teams" element={<Teams />} />
        <Route path="bank-records" element={<BankRecords />} />
        <Route path="settings" element={<Settings />} />
      </Routes>
    </>
  );
};

export default NationalApp;
