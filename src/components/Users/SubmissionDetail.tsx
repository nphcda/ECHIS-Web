import React from "react";
import { RiArrowGoBackLine } from "react-icons/ri";
interface Submission {
  sn: string;
  enumeratorName: string;
  phoneNumber: string;
  gender: string;
  userID: string;
  password: string;
  dateCreated: string;
  houseNumber?: string;
  state?: string;
  lga?: string;
  dateForm?: string;
}

interface EnumeratorDetails {
  name: string;
  phoneNumber: string;
  teamCode: string;
}

interface CaregiverProfile {
  headOfHouseholdName: string;
  headOfHouseholdPhone: string;
  mothersName: string;
  mothersPhone: string;
}

interface ChildProfile {
  hasChildrenUnderFive: boolean;
  dateOfBirth: string;
  ageCategory: string;
  gender: string;
}

interface WCBAProfile {
  hasPregnantWomen: boolean;
  numberOfPregnantWomen: number;
  firstName: string;
  surname: string;
  age: string;
  monthsPregnant: string;
  expectedDeliveryDate: string;
  ancVisits: number;
}

interface SubmissionDetailProps {
  submission: Submission;
  onBack: () => void;
}

const SubmissionDetail: React.FC<SubmissionDetailProps> = ({
  submission,
  onBack,
}) => {
  const enumeratorDetails: EnumeratorDetails = {
    name: "Angwar Hausa",
    phoneNumber: "08037867439",
    teamCode: "NDASC/12/09273",
  };

  const caregiverProfile: CaregiverProfile = {
    headOfHouseholdName: "Usman Fari",
    headOfHouseholdPhone: "+234 808 564 6549",
    mothersName: "Aisha Fari",
    mothersPhone: "+234 808 564 6549",
  };

  const childProfile: ChildProfile = {
    hasChildrenUnderFive: true,
    dateOfBirth: "January 12, 2021",
    ageCategory: "4years",
    gender: "Female",
  };

  const wcbaProfile: WCBAProfile = {
    hasPregnantWomen: true,
    numberOfPregnantWomen: 5,
    firstName: "Mariam",
    surname: "Fari",
    age: "27years",
    monthsPregnant: "4months",
    expectedDeliveryDate: "8/02/2025",
    ancVisits: 6,
  };
  const stats = [
    {
      title: "Recent Submissions",
      value: "006",
      bgColor: "bg-[#EEFFF9]",
      borderColor: "border-[#2FCF9733]",
    },
    {
      title: "Pending Sync",
      value: "005",
      bgColor: "bg-[#FFF7F2]",
      borderColor: "border-[#EE647133]",
    },
    {
      title: "Households",
      value: "5678",
      bgColor: "bg-[#FFF7F2]",
      borderColor: "border-[#EE647133]",
    },
    {
      title: "Total Pregnant Women",
      value: "11,298",
      bgColor: "bg-[#EEFFF9]",
      borderColor: "border-[#2FCF9733]",
    },
  ];

  return (
    <div className="container mx-auto p-6 ml-[237px] mt-20">
      <div className="bg-white p-6 rounded-lg">
        <div className="flex items-center mb-6">
          <p className="flex items-center text-xl text-[#141619] font-semibold font-poppins hover:text-gray-800">
            <RiArrowGoBackLine
              className="w-5 h-5 mr-2 cursor-pointer text-[#141619]"
              onClick={onBack}
            />
            CHIPS/260102/01/01
          </p>
          <button className="ml-auto bg-primary text-white px-4 py-1 rounded-xl hover:bg-emerald-700 flex items-center">
            Download PDF
          </button>
        </div>

        <div className="mb-2 border-t border-[#F5F5F5] flex items-center py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl text-left">
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                Name of Enumerator<span className="text-red-500"> *</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                Sodiq Tajudeen
              </p>
            </div>
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                08037867439
              </p>
            </div>
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                Gender <span className="text-red-500">*</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                Male
              </p>
            </div>
          </div>
        </div>

        <div className="mb-2 border-t border-[#F5F5F5] flex items-center py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl text-left">
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                User ID<span className="text-red-500"> *</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                Sodiq Tajudeen
              </p>
            </div>
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                State <span className="text-red-500">*</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                08037867439
              </p>
            </div>
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                LGA<span className="text-red-500">*</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                Male
              </p>
            </div>
          </div>
        </div>

        <div className="mb-2 border-t border-[#F5F5F5] flex items-center py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl text-left">
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                Ward<span className="text-red-500"> *</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                Sodiq Tajudeen
              </p>
            </div>
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                Settlement <span className="text-red-500">*</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                08037867439
              </p>
            </div>
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                Password <span className="text-red-500">*</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                Male
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white rounded-lg mt-3">
        <div className="bg-[#F9FAFB] p-2 my-3">
          <h2 className="text-lg leading-7 text-[#141619] font-semibold mb-2">
            Activity Log
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {stats.map((item, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg border ${item.bgColor} ${item.borderColor}`}
            >
              <p className="textsm text-[#141619] font-semibold font-poppins">
                {item.title}
              </p>
              <p className="text-4xl font-medium text-[#667185] leading-10 mt-2 font-poppins">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubmissionDetail;
