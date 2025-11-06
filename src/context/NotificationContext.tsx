import React, { createContext, useContext, ReactNode } from "react";
import toast, { Toaster, ToastOptions } from "react-hot-toast";

type Status = "success" | "error" | "info" | "loading";

interface NotifyOptions {
  className?: string;
}

interface NotificationContextType {
  notify: (status: Status, message: string, options?: NotifyOptions) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const notify = (status: Status, message: string, options?: NotifyOptions) => {
    const baseStyle: ToastOptions = {
      className: `min-w-[300px] h-[80px] font-medium ${
        options?.className ?? ""
      }`,
    };

    switch (status) {
      case "success":
        toast.success(message, baseStyle);
        break;
      case "error":
        toast.error(message, baseStyle);
        break;
      case "loading":
        toast.loading(message, baseStyle);
        break;
      case "info":
      default:
        toast(message, baseStyle);
        break;
    }
  };

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <Toaster position="top-right" />
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotification must be used within a NotificationProvider"
    );
  }
  return context;
};
