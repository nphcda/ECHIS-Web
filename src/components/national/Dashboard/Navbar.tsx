import { FaRegBell } from "react-icons/fa";
import Avater from "@/assets/icons/navbar/Avatar.svg";
import { BsChatDots } from "react-icons/bs";
import hand from "@/assets/icons/handwave.svg";
import useStore from "@/lib/store";
import { getGreeting } from "@/utils/DateFormatter";

const Navbar = () => {
  const auth = useStore((state) => state.auth);
  return (
    <nav className="font-poppins fixed top-0 left-[237px] w-[calc(100%-237px)] bg-white shadow-md px-6 py-4 z-10">
      <div className="flex justify-between items-center">
        <div>
          <p className="flex items-center gap-[6px] text-2xl text-[#3B4250] tracking-[0.085px] font-bold">
            <span>{getGreeting()}</span>
            <img src={hand} />
          </p>
          <p className="text-sm text-[#6A707F] font-medium">
            {auth?.user?.firstName + " " + auth?.user?.lastName}, how are you
            doing?
          </p>
        </div>
        <div className="flex items-center gap-3">
          <BsChatDots className="text-gray-500 text-2xl cursor-pointer w-4" />
          <FaRegBell className="text-gray-500 text-2xl cursor-pointer w-4" />
          <div className="flex items-center gap-2 cursor-pointer">
            <img
              src={Avater}
              alt="User Avatar"
              className="w-8 h-8 rounded-full"
            />
            <span className="font-medium">
              {" "}
              {auth?.user?.firstName + " " + auth?.user?.lastName}
            </span>
            <span className="text-gray-500">▼</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
