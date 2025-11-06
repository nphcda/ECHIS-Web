import { useState } from "react";
import "./App.css";
import AppRoutes from "./routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { NotificationProvider } from "@/context/NotificationContext";

function App() {
  const queryClient = new QueryClient();
  return (
    <>
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <AppRoutes />
          <Toaster position="top-right" />
        </QueryClientProvider>
      </NotificationProvider>
    </>
  );
}

export default App;
