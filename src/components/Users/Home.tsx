import { useState, useEffect } from "react";
import axios from "axios";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Table } from "./Table";
import { SearchBar } from "./SearchBar";
import { FilterDropdown } from "./FilterDropDown";
import SubmissionDetail from "./SubmissionDetail";
import type { SubmissionUser } from "../../types";
import EnumeratorForm from "./EnumeratorForm";
import Credential from "./Credential";
import toast, { Toaster } from "react-hot-toast";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

interface Submission {
  sn: string;
  houseNumber: string;
  state: string;
  lga: string;
  dateForm: string;
}

export default function App() {
  const [selectedState, setSelectedState] = useState("");
  const [selectedLGA, setSelectedLGA] = useState("");
  const [selectedHouseNumber, setSelectedHouseNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubmission, setSelectedSubmission] =
    useState<SubmissionUser | null>(null);
  const [activeTab, setActiveTab] = useState("enumeratorList");
  const queryClient = useQueryClient();

  const {
    data: enumerators = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["enumerators"],
    queryFn: async () => {
      try {
        const response = await api.get("/api/Enumerator/all");
        if (response.data && Array.isArray(response.data.result)) {
          return response.data.result.map((item: any, index: number) => ({
            sn: String(index + 1).padStart(2, "0"),
            enumeratorName: `${item.firstName} ${item.lastName}`,
            phoneNumber: item.phone,
            gender: item.gender,
            userID: item.userId,
            id: item.id,
            password: item.password,
            dateCreated: "N/A",
          })) as SubmissionUser[];
        } else {
          console.error("Invalid API response format:", response.data);
          return [] as SubmissionUser[];
        }
      } catch (error) {
        toast.error("Error fetching enumerators:");
        throw error;
      }
    },
    refetchInterval: activeTab === "enumeratorList" ? 10000 : 30000,
    refetchOnWindowFocus: true,
  });

  const handleDeactivate = async (id: string) => {
    try {
      await api.put(`/api/Enumerator/update/${id}`);
      toast.success("Enumerator deactivated successfully");
      refetch();
    } catch (error) {
      toast.error("Error deactivating enumerator");
      console.log("Error deactivating enumerator:");
    }
  };

  const handleDelete = async (userId: string) => {
    try {
      await api.delete(`/api/Enumerator/${userId}`);
      toast.success("Enumerator deleted successfully");
      refetch();
    } catch (error) {
      toast.error("Error deleting enumerator");
    }
  };

  const tableColumns = [
    { header: "SN", accessor: "sn" as keyof SubmissionUser },
    {
      header: "Enumerator Name",
      accessor: "enumeratorName" as keyof SubmissionUser,
    },
    { header: "Phone Number", accessor: "phoneNumber" as keyof SubmissionUser },
    { header: "Gender", accessor: "gender" as keyof SubmissionUser },
    { header: "User ID", accessor: "userID" as keyof SubmissionUser },
    { header: "Password", accessor: "password" as keyof SubmissionUser },
    { header: "Date Created", accessor: "dateCreated" as keyof SubmissionUser },
    {
      header: "Action",
      accessor: "userID" as keyof SubmissionUser,
      render: (value: any, row: SubmissionUser) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleDeactivate(row.id)}
            className="text-[#B02A37] hover:text-red-700 cursor-pointer"
          >
            Deactivate
          </button>
          <button
            onClick={() => handleDelete(row.userID)}
            className="text-[#B02A37] hover:text-red-700 cursor-pointer"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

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
      if (!selectedState || !selectedLGA) return [] as string[];
      const response = await api.get("/api/Analytics/housenumbers", {
        params: {
          State: selectedState,
          Lga: selectedLGA,
          pageNumber: 1,
          pageSize: 20,
        },
      });

      if (response.data && Array.isArray(response.data.result)) {
        setSelectedHouseNumber(response.data.result[0] || "");
        return response.data.result;
      }
      toast.error("Failed to load house numbers: Invalid data format");
      throw new Error("Invalid house numbers data format");
    },
    enabled: !!selectedState && !!selectedLGA,
  });

  const mockSubmissions: Submission[] = [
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
  ];

  const filteredEnumerators = enumerators.filter((enumerator) => {
    const query = searchQuery.toLowerCase();
    return (
      enumerator.enumeratorName.toLowerCase().includes(query) ||
      enumerator.phoneNumber.toLowerCase().includes(query) ||
      enumerator.userID.toLowerCase().includes(query)
    );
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

  const generateHouseNumbers = () => {
    return mockSubmissions.map((submission) => submission.houseNumber);
  };

  if (selectedSubmission) {
    return (
      <SubmissionDetail
        submission={selectedSubmission}
        onBack={() => setSelectedSubmission(null)}
      />
    );
  }

  return (
    <div className="container mx-auto p-6 mt-20 ml-[237px]">
      <div className="p-6 rounded-lg bg-white border border-gray-100">
        <h2 className="text-2xl font-semibold text-[#3B4250] mb-4 text-left">
          Users
        </h2>
        <div className="flex justify-center gap-6 mb-4">
          {[
            { id: "enumeratorList", label: "Enumerator List" },
            { id: "createEnumerator", label: "Create Enumerator Account" },
            { id: "loginCredentials", label: "Login Credentials" },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`pb-2 text-[#636363] font-medium cursor-pointer ${
                activeTab === tab.id ? "border-b-4 border-primary" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        {activeTab === "enumeratorList" && (
          <>
            <div className="p-6 rounded-lg bg-white border border-gray-100">
              <div className="mb-1 flex items-center justify-end">
                <SearchBar onSearch={setSearchQuery} />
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
                  value={mockSubmissions[0]?.dateForm || ""}
                  options={mockSubmissions.map(
                    (submission) => submission.dateForm
                  )}
                  onChange={(value) => console.log("Selected date:", value)}
                />
              </div>
            </div>
          </>
        )}
      </div>

      <div className=" p-6 rounded-lg mt-1">
        {activeTab === "enumeratorList" && (
          <>
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : error ? (
              <div className="text-red-500 text-center py-4">
                Error loading enumerator data. Please try again.
              </div>
            ) : (
              <Table<SubmissionUser>
                data={filteredEnumerators}
                columns={tableColumns}
                totalPages={20}
              />
            )}
          </>
        )}
        {activeTab === "createEnumerator" && <EnumeratorForm />}
        {activeTab === "loginCredentials" && <Credential />}
      </div>
    </div>
  );
}
