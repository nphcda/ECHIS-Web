import React, { useEffect, useState } from "react";
import logo from "@/assets/icons/navbar/logo.svg";
import { MdKeyboardArrowRight } from "react-icons/md";
import backgroundImage from "/images/login.jpeg";
import { useLogin } from "@/queries/auth";
import toast from "react-hot-toast";
import { LoginRequest } from "@/interfaces/requests/auth.interface";
import useStore from "@/lib/store";
import { setupAuthTimers } from "@/lib/AuthTimers";
import { useNavigate } from "react-router-dom";
import { useNotification } from "@/context/NotificationContext";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const NationalLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { notify } = useNotification();
  const { login, logginIn } = useLogin({
    onSuccess: (res) => {
      notify("success", res.message);
      if (res.result) {
        const { accessToken, refreshToken, ...rest } = res.result;
        loginState(rest, res.result.accessToken, res.result.refreshToken);
        setTimeout(() => {
          setupAuthTimers(accessToken, refreshToken);
          navigate("/national");
        }, 1000);
      }
    },
    onError: (message) => {
      notify("error", message);
    },
  });
  const loginState = useStore((state) => state.login);
  const { auth } = useStore((state) => state);

  const navigate = useNavigate();
  useEffect(() => {
    if (auth?.accessToken) {
      navigate("/national", { replace: true });
    }
  }, [auth?.accessToken, navigate]);

  const loginUser = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    const payload: LoginRequest = { email, password };

    login(payload);
  };
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  return (
    <div className="min-h-screen bg-primary flex flex-col">
      <header className="bg-white p-4 flex justify-between items-center">
        <div className="flex items-center gap-3 mb-6">
          <img src={logo} alt="eCHIS logo" className="w-30 h-15" />
          <h2 className="text-2xl font-bold text-primary">eCHIS</h2>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-md">
          Contact Support
        </button>
      </header>

      {/* Main Section with Background Image */}
      <main
        className="flex-grow flex justify-center items-center p-4 relative bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md z-10">
          <h1 className="text-3xl font-semibold text-center text-[#3B4250] mb-4">
            Welcome back!
          </h1>
          <p className="text-center text-[#6A707F] mb-6 text-xs">
            Please enter details to sign in
          </p>

          <form onSubmit={loginUser}>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-[#141619] font-semibold mb-2"
              >
                Email address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full p-3 border border-gray-300 rounded outline-0"
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="password"
                className="block text-[#141619] font-semibold mb-2"
              >
                I.D Password <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center justify-between w-full p-3 gap-3 border border-gray-300 rounded">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="XXXX XXXX X4380"
                  className="flex-1 outline-none"
                />
                {showPassword ? (
                  <IoMdEye onClick={togglePasswordVisibility} />
                ) : (
                  <IoMdEyeOff onClick={togglePasswordVisibility} />
                )}
              </div>
            </div>

            <button
              disabled={logginIn}
              type="submit"
              className="cursor-pointer w-[380px] h-[53px] flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-lg hover:bg-green-800 transition-all"
            >
              {logginIn ? "Loggin In..." : "Login"}{" "}
              <MdKeyboardArrowRight size={24} />
            </button>
            <div className="text-center mt-4">
              <a href="#" className="text-primary hover:underline">
                Forgot Password
              </a>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default NationalLogin;
