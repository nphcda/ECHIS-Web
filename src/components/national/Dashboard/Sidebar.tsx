import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "@/assets/icons/Logo.svg";
import Home from "@/assets/icons/Home.svg?react";
import Bag from "@/assets/icons/Bag.svg?react";
import Document from "@/assets/icons/Document.svg?react";
import Chart from "@/assets/icons/Chart.svg?react";
import Users from "@/assets/icons/Users.svg?react";
import Profile from "@/assets/icons/Profile.svg?react";
import Setting from "@/assets/icons/Setting.svg?react";
import Logout from "@/assets/icons/Logout.svg?react";
import useStore from "@/lib/store";

const Sidebar = () => {
  const { logout } = useStore((state) => state);
  const location = useLocation();
  const [active, setActive] = useState("Dashboard");

  useEffect(() => {
    const currentPath = location.pathname;
    const currentNavItem = navItems.find((item) => item.path === currentPath);
    if (currentNavItem) {
      setActive(currentNavItem.name);
    }
  }, [location.pathname]);

  const navItems = [
    { name: "Dashboard", icon: <Home />, path: "/national" },
    { name: "Submission", icon: <Document />, path: "/national/submissions" },
    { name: "Analytics", icon: <Chart />, path: "/national/analytics" },
    { name: "Bank Records", icon: <Bag />, path: "/national/bank-records" },
    { name: "Teams", icon: <Users />, path: "/national/teams" },
    { name: "Users", icon: <Profile />, path: "/national/users" },
    { name: "Settings", icon: <Setting />, path: "/national/settings" },
  ];

  return (
    <div className="w-[237px] sticky top-0 overflow-hidden max-h-screen bg-white text-[#5a5b5c] flex flex-col  shadow-md  px-5">
      <div className="flex items-center gap-3 mb-6 mt-9">
        <img src={logo} alt="eCHIS logo" className="" />
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 mt-10">
        {navItems.map((item) => {
          const isActive =
            location.pathname === item.path ||
            (item.path === "/national" && location.pathname === "") ||
            (item.path !== "/national" &&
              location.pathname.startsWith(item.path));

          return (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setActive(item.name)}
              className={`flex items-center text-base font-poppins gap-3 p-3 rounded-lg transition duration-300 ${
                isActive
                  ? "bg-primary text-white"
                  : "hover:bg-gray-100 hover:text-[black] text-[#929BAB]"
              }`}
            >
              {item.icon} {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-16">
        <button
          onClick={logout}
          className="flex items-center gap-3 p-3 w-full text-left text-base text-[#FF0000] font-medium hover:bg-gray-100 rounded-lg cursor-pointer"
        >
          <Logout /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
