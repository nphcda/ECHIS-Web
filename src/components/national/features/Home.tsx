import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import { StatsCard } from "./StatsCard";
// import { Table } from "./Table";
// import { SearchBar } from "./SearchBar";
// import { FilterDropdown } from "./FilterDropDown";
// import type { Submission } from "../../types";
import { CiCircleMore } from "react-icons/ci";
// import SubmissionDetail from "./SubmissionDetail";
import toast, { Toaster } from "react-hot-toast";
import StatsWidget from "@/components/common/ui/StatsWidget";
import { Submission } from "@/types";
import SubmissionDetail from "@/components/national/Dashboard/SubmissionDetail";
import { SearchBar } from "@/components/common/ui/features/SearchBar";
import { FilterDropdown } from "@/components/common/ui/dropdowns/FilterDropDown";
import { Table } from "@/components/common/ui/tables/Table";
import useIEVsubmissionColumns from "@/hooks/columns/useIEVsubmissionColumns";
import { useGetIEVsurveyRecords } from "@/queries/iev";
import { DataTable } from "@/components/common/ui/tables/DataTable";
import useSelectedTablesRows from "@/hooks/useSelectedTableRows";
import { useGetLgas, useGetStates } from "@/queries/national";
import CustomDatePicker from "@/components/common/ui/Calendar";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default function Home() {
  const navigate = useNavigate();
  const [selectedState, setSelectedState] = useState("");
  const [selectedLGA, setSelectedLGA] = useState("");
  const [selectedHouseNumber, setSelectedHouseNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubmission, setSelectedSubmission] =
    useState<Submission | null>(null);

  const { states } = useGetStates();
  const { lgas } = useGetLgas({
    state: selectedState,
    isEnabled: !!selectedState,
  });

  const { data: houseNumbers = [] } = useQuery({
    queryKey: ["houseNumbers", selectedState, selectedLGA],
    queryFn: async () => {
      if (!selectedState || !selectedLGA) return [];
      const response = await api.get("/api/Analytics/housenumbers", {
        params: {
          State: selectedState,
          Lga: selectedLGA,
          pageNumber: 1,
          pageSize: 20,
        },
      });

      console.log("House Numbers API Response:", response.data);

      if (response.data && Array.isArray(response.data.result)) {
        setSelectedHouseNumber(response.data.result[0] || "");
        return response.data.result;
      }
      toast.error("Failed to load house numbers: Invalid data format");
      throw new Error("Invalid house numbers data format");
    },
    enabled: !!selectedState && !!selectedLGA,
  });

  const handleStateChange = (state: string) => {
    setSelectedState(state);
    setSelectedLGA("");
    setSelectedHouseNumber("");
  };

  const handleLGAChange = (lga: string) => {
    setSelectedLGA(lga);
    setSelectedHouseNumber("");
  };

  const handleViewAllSubmissions = () => {
    navigate("/submissions");
  };

  if (selectedSubmission) {
    return (
      <SubmissionDetail
        submission={selectedSubmission}
        onBack={() => setSelectedSubmission(null)}
      />
    );
  }
  const { ievViewColumns, onPageChange, pagination } =
    useIEVsubmissionColumns();
  const { onSelectedRowsChange } = useSelectedTablesRows();

  const { ievRecords, isLoadingIevRecords } = useGetIEVsurveyRecords({
    params: {
      State: selectedState,
      Lga: selectedLGA,
      HouseNumber: selectedHouseNumber,
      PageNumber: pagination.PageNumber + 1,
      PageSize: pagination.PageSize,
    },
  });
  console.log(ievRecords);
  return (
    <div className="bg-[#F8F9FA] p-6 mt-20">
      <div className="pt-8 bg-white px-[20px] py-6">
        <StatsWidget />
        <div className="">
          <div className="my-6 flex items-center justify-end">
            {/* <SearchBar onSearch={setSearchQuery} /> */}
            <button
              className="text-primary font-poppins hover:text-emerald-700 font-medium underline cursor-pointer"
              onClick={handleViewAllSubmissions}
            >
              View all Submissions
            </button>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* <FilterDropdown
              label="State"
              value={selectedState}
              options={states}
              onChange={handleStateChange}
            />

            <FilterDropdown
              label="LGA"
              value={selectedLGA}
              options={lgas}
              onChange={handleLGAChange}
            />

            <FilterDropdown
              label="House Number"
              value={selectedHouseNumber}
              options={
                houseNumbers.length > 0
                  ? houseNumbers
                  : ["No house numbers available"]
              }
              onChange={(value) => setSelectedHouseNumber(value)}
            /> */}

            <CustomDatePicker
              calendarClassName="bg-[red]"
              headerClassName="bg-primary"
              className="bg-[red]"
              popperClassName="bg-[yellow]"
            />
          </div>
        </div>
        <div className="bg-white px-[20px] py-6">
          <DataTable
            columns={ievViewColumns}
            data={ievRecords?.result || []}
            loading={isLoadingIevRecords}
            tClassName="border border-[#E6E6E6] rounded-2xl"
            tHeaderTRowClassName="h-4"
            tHeaderTHeadClassName="font-normal text-[10px] leading-[15px] tracking-[1.5%] text-[black] py-2 px-1 uppercase"
            tCellClassName="font-normal text-[10px] leading-[15px] tracking-[1.5%] h-11 py-2 px-1 text-[#636363]"
            totalRecords={ievRecords?.pagination.totalRecords}
            onPageChange={onPageChange}
            onSelectedRowsChange={onSelectedRowsChange}
          />
        </div>
      </div>
      <Toaster position="top-right" />
    </div>
  );
}
