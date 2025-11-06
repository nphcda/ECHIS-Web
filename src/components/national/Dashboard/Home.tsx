import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import type { Submission } from "../../../types";
import { CiCircleMore } from "react-icons/ci";
import SubmissionDetail from "./SubmissionDetail";
import toast, { Toaster } from "react-hot-toast";
import StatsWidget from "../../common/ui/StatsWidget";
import { SearchBar } from "@/components/common/ui/features/SearchBar";
import { FilterDropdown } from "@/components/common/ui/dropdowns/FilterDropDown";
import { DataTablePagination } from "@/components/common/ui/tables/TablePagination";
import { DataTable } from "@/components/common/ui/tables/DataTable";
import useIEVsubmissionColumns from "@/hooks/columns/useIEVsubmissionColumns";
import useSelectedTablesRows from "@/hooks/useSelectedTableRows";
import { useGetIEVsurveyRecords } from "@/queries/iev";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default function App() {
  const navigate = useNavigate();
  const [selectedState, setSelectedState] = useState("");
  const [selectedLGA, setSelectedLGA] = useState("");
  const [selectedHouseNumber, setSelectedHouseNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubmission, setSelectedSubmission] =
    useState<Submission | null>(null);

  const { data: states = [] } = useQuery({
    queryKey: ["states"],
    queryFn: async () => {
      const response = await api.get("/api/National/states");
      if (response.data.statusCode === 200) {
        setSelectedState(response.data.result[0]);
        return response.data.result;
      }
      throw new Error("Failed to fetch states");
    },
  });

  const { data: lgas = [] } = useQuery({
    queryKey: ["lgas", selectedState],
    queryFn: async () => {
      if (!selectedState) return [];
      const response = await api.get(
        `/api/National/lgas?state=${selectedState}`
      );
      if (response.data.statusCode === 200) {
        setSelectedLGA(response.data.result[0]);
        return response.data.result;
      }
      throw new Error("Failed to fetch LGAs");
    },
    enabled: !!selectedState,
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

  const { data: stats } = useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const response = await api.get("/api/Analytics/web/widget");
      if (response.data.statusCode === 200) {
        return response.data.result;
      }
      throw new Error("Failed to fetch stats");
    },
  });

  const [submissions] = useState<Submission[]>([
    {
      sn: "01",
      houseNumber: "CHIPS/260102/01/01",
      state: "Kano State",
      lga: "Garun Mallam",
      dateForm: "01-08-2023",
    },
    {
      sn: "02",
      houseNumber: "CHIPS/260102/01/02",
      state: "Kano State",
      lga: "Kano Municipal",
      dateForm: "22.03.2021",
    },
    {
      sn: "03",
      houseNumber: "CHIPS/260102/01/03",
      state: "Lagos State",
      lga: "Ikeja",
      dateForm: "23.03.2021",
    },
    {
      sn: "04",
      houseNumber: "CHIPS/260102/01/04",
      state: "Lagos State",
      lga: "Alimosho",
      dateForm: "24.03.2021",
    },
    {
      sn: "05",
      houseNumber: "CHIPS/260102/01/05",
      state: "Abuja FCT",
      lga: "Gwagwalada",
      dateForm: "25.03.2021",
    },
    {
      sn: "06",
      houseNumber: "CHIPS/260102/01/06",
      state: "Rivers State",
      lga: "Port Harcourt",
      dateForm: "26.03.2021",
    },
  ]);

  const filteredSubmissions = submissions.filter((submission) => {
    const query = searchQuery.toLowerCase();
    return (
      submission.houseNumber.toLowerCase().includes(query) ||
      submission.state.toLowerCase().includes(query) ||
      submission.lga.toLowerCase().includes(query)
    );
  });
  const { onSelectedRowsChange } = useSelectedTablesRows();
  const { ievViewColumns, onPageChange, pagination } =
    useIEVsubmissionColumns();

  const tableColumns = [
    {
      header: "SN",
      accessor: "sn" as keyof Submission,
      className: "w-16",
    },
    {
      header: "House Number",
      accessor: "houseNumber" as keyof Submission,
      className: "w-48",
    },
    {
      header: "State",
      accessor: "state" as keyof Submission,
      className: "w-40",
    },
    {
      header: "LGA",
      accessor: "lga" as keyof Submission,
      className: "w-40",
    },
    {
      header: "Date Form",
      accessor: "dateForm" as keyof Submission,
      className: "w-32",
    },
    {
      header: "Actions",
      accessor: "sn" as keyof Submission,
      className: "w-32 text-right",
      render: (submission: Submission) => (
        <div className="flex text-left gap-2">
          <button
            className="text-primary font-poppins hover:text-emerald-700 font-medium cursor-pointer"
            onClick={() => setSelectedSubmission(submission)}
          >
            View Record
          </button>
          <CiCircleMore className="w-4 h-4 text-[#141619] cursor-pointer hover:text-gray-600" />
        </div>
      ),
    },
  ];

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
  const { ievRecords, isLoadingIevRecords } = useGetIEVsurveyRecords({
    params: {
      State: "",
      Lga: "",
      HouseNumber: "",
      PageNumber: pagination.PageNumber + 1,
      PageSize: pagination.PageSize,
    },
  });
  console.log(ievRecords);
  return (
    <div className="bg-white container mx-auto p-6 mt-26 ml-[237px]">
      <StatsWidget />

      <div className="mt-8">
        <div className="mb-6 flex items-center justify-between">
          <SearchBar onSearch={setSearchQuery} />
          <button
            className="text-primary font-poppins hover:text-emerald-700 font-medium underline cursor-pointer"
            onClick={handleViewAllSubmissions}
          >
            View all Submissions
          </button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <FilterDropdown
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
          />

          <FilterDropdown
            label="Date Form"
            value={submissions[0].dateForm}
            options={submissions.map((submission) => submission.dateForm)}
            onChange={(value) => console.log("Selected date:", value)}
          />
        </div>

        <DataTable
          columns={ievViewColumns}
          data={ievRecords?.result || []}
          loading={isLoadingIevRecords}
          tClassName="border-none border-collapse"
          tHeaderTRowClassName="bg-[#BED3EA] hover:bg-[#BED3EA] h-4"
          tHeaderTHeadClassName="font-normal text-[10px] leading-[15px] tracking-[1.5%] text-[#1E83F0] py-2 px-1 uppercase"
          tCellClassName="font-normal text-[10px] leading-[15px] tracking-[1.5%] h-11 py-2 px-1"
          totalRecords={ievRecords?.pagination.totalRecords}
          onPageChange={onPageChange}
          onSelectedRowsChange={onSelectedRowsChange}
        />
      </div>
      <Toaster position="top-right" />
    </div>
  );
}
