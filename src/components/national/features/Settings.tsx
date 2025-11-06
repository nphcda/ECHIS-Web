import { useState } from "react";
import { MdKeyboardArrowRight } from "react-icons/md";

const Settings = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
    } else {
      setError("");
      alert("Password reset successful!");
    }
  };

  return (
    <div className="bg-white p-6 mt-20">
      {/* Settings Heading */}
      <div className="p-6 rounded-lg bg-white border border-gray-100">
        <h2 className="text-2xl font-semibold text-[#3B4250] mb-4 text-left">
          Settings
        </h2>
      </div>

      {/* Reset Password Section */}
      <div className="p-6 rounded-lg bg-white border border-gray-100">
        <h3 className="text-2xl font-semibold leading-9 text-center mt-6 text-[#3B4250]">
          Reset Password
        </h3>
        <p className="text-sm text-center text-[#6A707F] mb-6">
          Add a password to make your account more secure
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 flex flex-col items-center"
        >
          <div className="w-[380px]">
            <label className="block text-gray-700 font-medium">
              Enter Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              className="w-[380px] h-[53px] rounded-md border border-gray-300 px-4 py-2 focus:ring focus:ring-green-300 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="w-[380px]">
            <label className="block text-gray-700 font-medium">
              Verify Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              className="w-[380px] h-[53px] rounded-md border border-gray-300 px-4 py-2 focus:ring focus:ring-green-300 outline-none"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-[380px] h-[53px] flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-lg hover:bg-green-800 transition-all"
          >
            Create Account <MdKeyboardArrowRight size={24} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Settings;
