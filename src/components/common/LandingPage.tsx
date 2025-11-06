import { Link } from "react-router-dom";
import logo from "@/assets/images/Logo.png";
import PhoneGroup from "@/assets/images/group.webp";
import WomenGroup from "@/assets/images/womengroup.webp";
import Apple from "@/assets/images/apple.png";
import PlayStore from "@/assets/images/playstore.png";

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen font-popp">
      {/* Navbar */}
      <div className="flex flex-row w-full items-center justify-between px-3 md:px-8 py-[28px]">
        <div className="flex flex-row items-center justify-center gap-2 md:gap-[21px]">
          <img src={logo} className="h-[30px] md:h-[100%]" />
        </div>
        <Link
          to={"/national/login"}
          className="bg-primary hidden md:flex rounded-[8px] font-medium text-white py-4 px-7"
        >
          Login to eCHIS
        </Link>
      </div>
      <div className="bg-[#EEFFF9] p-4 flex flex-col md:flex-row items-center justify-center gap-[80px]">
        <div className="flex flex-col gap-[46px] basis-1/2">
          <div>
            <h1 className="text-[25px] tracking-[-1.263px] md:text-[40px] font-[500] max-w-[544px] md:tracking-[-2px]">
              Electronic community health information system
              <span className="text-primary font-medium"> eCHIS</span>
            </h1>
            <h2 className="text-primary text-base md:text-2xl">
              Health system strengthening services
            </h2>
          </div>
          <div className="flex gap-4 md:gap-8 items-center justify-center md:justify-start">
            <Link
              to={"/national/login"}
              className="bg-primary text-[10px] md:text-base rounded-[8px] text-center min-w-[140px] md:min-w-[228px] font-medium text-white py-4 px-7"
            >
              Login
            </Link>
            <Link
              to={"/national/login"}
              className="bg-[#141619] text-[10px] md:text-base text-center rounded-[8px] min-w-[140px]  md:min-w-[228px] font-medium text-white py-4 px-7"
            >
              Download App
            </Link>
          </div>
          <div className="flex gap-4 md:gap-8 items-center justify-center md:justify-start">
            <img src={Apple} className="h-[30px] md:h-full" />
            <img src={PlayStore} className="h-[30px] md:h-full" />
          </div>
        </div>
        <div className="basis-1/2">
          <img src={PhoneGroup} className="h-auto w-[90%]" />
        </div>
      </div>
      <div className="flex items-center justify-center py-[90px] p-4">
        <div className="container mx-auto gap-[60px] flex flex-col md:flex-row items-center md:gap-[80px] xl:gap-[130px]">
          <img src={WomenGroup} />
          <div className="">
            <p className="text-[23px] md:text-[40px] font-[600] tracking-[-2px] text-[#141619] max-w-[567px]">
              Identify Enumerate and Vaccinate strategy
              <span className="text-primary"> (IEV) </span>
            </p>
            <h2 className="text-primary text-sm md:text-2xl max-w-[579px]">
              Providing comprehensive linelist and bio data of pregnant women,
              women of child bearing age and under 5 children.
            </h2>
          </div>
        </div>
      </div>
      <div className="h-[93px] bg-[#141619] mt-auto text-white flex items-center justify-center">
        <p className="text-center text-[13px] md:text-xl font-[500] tracking-[-1px]">
          NPHCDA – National Primary Health Care Development Agency
        </p>
      </div>
    </div>
  );
};

export default LandingPage;
