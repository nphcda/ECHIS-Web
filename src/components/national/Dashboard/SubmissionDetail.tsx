import React from "react";
import { RiArrowGoBackLine } from "react-icons/ri";
interface Submission {
  sn: string;
  houseNumber: string;
  state: string;
  lga: string;
  dateForm: string;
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

  return (
    <div className="container mx-auto p-6 ml-[237px] mt-20">
      <div className="bg-white p-6 rounded-lg shadow-md">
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
                {enumeratorDetails.name}
              </p>
            </div>
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                {enumeratorDetails.phoneNumber}
              </p>
            </div>
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                Team Code <span className="text-red-500">*</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                {enumeratorDetails.teamCode}
              </p>
            </div>
          </div>
        </div>

        {/* Settlement Demographics */}
        <div className="mb-0 border-t border-[#F5F5F5] py-6">
          <div className="bg-[#F9FAFB] py-2 rounded-md mb-2">
            <h2 className="text-lg font-semibold mb-4 flex items-center text-[#141619] leading-7 font-poppins">
              Settlement Demographics
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                State <span className="text-red-500">*</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                Kano State
              </p>
            </div>
            <div>
              <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                State <span className="text-red-500">*</span>
              </label>
              <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                Garun Mallam
              </p>
            </div>

            {/* House Number & Ward Section */}
            <div className="col-span-2 border-t border-[#F5F5F5] py-1 grid grid-cols-2 gap-6">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Ward <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  Ward 10
                </p>
              </div>
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  House Number <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 text-sm text-[#899197]">
                  CHIPS/260102/01/01
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="">
          {/* Settlement Selection */}
          <div className="mb-4">
            <label className="block text-[#141619] font-semibold text-left mb-2">
              Settlement: <span className="text-red-500">*</span>
            </label>
            <div className="flex space-x-2">
              {[
                "Settlement 1",
                "Settlement 2",
                "Settlement 3",
                "Settlement 4",
              ].map((settlement, index) => (
                <button
                  key={index}
                  className="px-4 py-2 bg-[#F9FAFB] text-gray-700 rounded-md hover:bg-gray-300"
                >
                  {settlement}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4 p-2 bg-[#F9FAFB] rounded-md">
            <h2 className="text-lg font-semibold mb-4 flex items-center text-[#141619] leading-7 font-poppins">
              Enumerator Introduction:
            </h2>
          </div>
          <p className="text-[#7E7E7E] text-sm font-normal leading[21px] text-left font-poppins">
            Good day, my name is ......................... I am here on behalf
            of the National Primary Health Care Development Agency (NPHCDA) and
            State Primary Health Care to ask you questions about the
            immunization status of children and pregnant women in your
            household. The information gathered will be used to improve the
            immunization program. All information you provide will remain
            confidential.
          </p>

          {/* Consent Question */}
          <div className="my-4">
            <p className="font-semibold text-[#141619] text-left">
              At this time, do you want me to proceed?{" "}
              <span className="text-red-500">*</span>
            </p>
            <div className="mt-2 flex items-center">
              <label className="flex items-center">
                <span className="text-[#899197]">Yes</span>
              </label>
            </div>
          </div>
        </div>

        {/* Caregiver's Profile */}
        <div className="mb-8">
          <div className="bg-[#F9FAFB] py-2 rounded-md">
            <h2 className="text-lg font-semibold mb-4 flex items-center text-[#141619] leading-7 font-poppins">
              Caregiver's Profile
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-3">
            {/* First Row - Head of Household */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pb-3 border-b border-[#F5F5F5]">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Head of Household Name <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  Usman Fori
                </p>
              </div>
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Head of Household Phone Number{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  {caregiverProfile.headOfHouseholdPhone}
                </p>
              </div>
            </div>

            {/* Second Row - Mother's Information */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Mother's Name <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  {caregiverProfile.mothersName}
                </p>
              </div>
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Mother's Phone Number <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197] flex items-center">
                  {caregiverProfile.mothersPhone}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* U5 Child Profile */}
        <div className="mb-8">
          <div className="bg-[#F9FAFB] py-2 rounded-md">
            <h2 className="text-lg font-semibold mb-4 flex items-center text-[#141619] leading-7 font-poppins">
              U5 Child Profile and Immunization Status{" "}
              <span className="text-red-500">*</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-3">
            {/* First Row - Children Under 5 & Date of Birth */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pb-3 border-b border-[#F5F5F5]">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Are there children under 5 years in the household?{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  Yes
                </p>
              </div>
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] leading[21px] text-[#899197]">
                  January 12, 2021
                </p>
              </div>
            </div>

            {/* Second Row - Age Category & Gender */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pb-3 border-b border-[#F5F5F5]">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Age Category <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  2-3 Years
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

            {/* Third Row - Vaccination Card */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pb-3 border-b border-[#F5F5F5]">
              <div>
                <label className="block text-base text-[#141619] font-medium text-left mb-2">
                  Does the child have an RI vaccination card?{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="flex space-x-2 text-[#899197]">Yes</p>
              </div>

              <div className="">
                <label className="block text-base text-[#141619] font-medium text-left mb-2">
                  <span className="text-red-500">*</span> If Yes, select
                  received antigens: <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {["BCG", "OPV 0", "Meningitis (MEN A)", "Measles 2"].map(
                    (antigen, index) => (
                      <button
                        key={index}
                        className="px-4 py-2 bg-[#F9FAFB] text-[#141619] rounded-md hover:bg-gray-300"
                      >
                        {antigen}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
            {/* Fourth Row - Received Antigens */}

            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pb-1 border-b border-[#F5F5F5]">
              <div>
                <label className="block text-[#141619] font-medium text-base text-left mb-2">
                  Site of last vaccination:{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="flex space-x-2 text-[#899197]">Yes</p>
              </div>

              {/* Sixth Row - Left Thigh Injection */}
              <div className="pb-3 border-b border-[#F5F5F5]">
                <label className="block w-[543px] h-[48px] text-[#141619] font-medium text-base text-left mb-2">
                  <span className="text-red-500">*</span> If No, has the child
                  received any injectable <br /> vaccines on the left thigh?
                </label>
                <div className="flex space-x-2 text-[#899197]">Yes</div>
              </div>
            </div>
          </div>
        </div>

        {/* WCBA Profile */}
        <div>
          <div className="bg-[#F9FAFB] py-2 rounded-md">
            <h2 className="text-lg font-semibold mb-4 flex items-center text-[#141619] leading-7 font-poppins">
              Women of Childbearing Age (WCBA) Profile{" "}
              <span className="text-red-500">*</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-3">
            {/* First Row - Pregnant Women & Household Information */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pb-1 border-b border-[#F5F5F5]">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Pregnant Women in Household?{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  Yes
                </p>
              </div>
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Number of pregnant women in the household{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  5
                </p>
              </div>
            </div>

            {/* Second Row - Personal Information */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pb-1 border-b border-[#F5F5F5] pt-1">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  First Name <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  Mariam
                </p>
              </div>
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Surname <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  Fari
                </p>
              </div>
            </div>

            {/* Third Row - Pregnancy Details */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pb-1 border-b border-[#F5F5F5] pt-1">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Age <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197] flex items-center">
                  27 years
                </p>
              </div>
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Months Pregnant <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  4 months
                </p>
              </div>
            </div>

            {/* Fourth Row - Vaccination & ANC Details */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pb-1 border-b border-[#F5F5F5] pt-1">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Has the woman taken TT/Td vaccine?{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  Yes
                </p>
              </div>
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  If Yes, what doses were taken?{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  TTI
                </p>
              </div>
            </div>

            {/* Fifth Row - ANC Visits */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 pb-1 border-b border-[#F5F5F5] pt-1">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Has the woman commenced ANC visits?{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  Yes
                </p>
              </div>
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Number of ANC visits made to the health facility:{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  6
                </p>
              </div>
            </div>

            {/* Sixth Row - Expected Delivery & Other Women Trying */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-base font-poppins leading-6 font-medium text-[#141619]">
                  Expected Date of Delivery (EDD):{" "}
                  <span className="text-red-500">*</span>
                </label>
                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  8/02/2026
                </p>
              </div>
              <div>
                <label className="block w-[352px] h-[72px] text-base font-poppins leading-6 font-medium text-[#141619] break-words">
                  Are there other women in the household (aged between XX and
                  XX) who are trying or able to get pregnant?
                  <span className="text-red-500">*</span>
                </label>

                <p className="mt-1 font-normal text-sm leading[21px] text-[#899197]">
                  Yes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionDetail;
