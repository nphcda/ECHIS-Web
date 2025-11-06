import { useState, useEffect } from "react";
import axios from "axios";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { SearchBar } from "./SearchBar";
import { FilterDropdown } from "./FilterDropDown";
import SubmissionDetail from "./SubmissionDetail";
import type { SubmissionCredential } from "../../types";
import { PiCopyLight } from "react-icons/pi";
import toast, { Toaster } from "react-hot-toast";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

interface Submission {
  sn: string;
  state: string;
  lga: string;
  enumerator: string;
  userId: string;
  password: string;
  dateForm: string;
}

export default function Credential() {
  const [states, setStates] = useState<string[]>([]);
  const [lgas, setLgas] = useState<string[]>([]);
  const [houseNumbers, setHouseNumbers] = useState<string[]>([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedLGA, setSelectedLGA] = useState("");
  const [selectedHouseNumber, setSelectedHouseNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubmission, setSelectedSubmission] =
    useState<SubmissionCredential | null>(null);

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
        console.log("API Response:", response.data);

        if (response.data && Array.isArray(response.data.result)) {
          return response.data.result.map((item: any, index: number) => ({
            sn: String(index + 1).padStart(2, "0"),
            enumeratorName: `${item.firstName} ${item.lastName}`,
            userID: item.userId,
            password: item.password,
            dateCreated: "N/A",
          })) as SubmissionCredential[];
        } else {
          console.error("Invalid API response format:", response.data);
          return [] as SubmissionCredential[];
        }
      } catch (error) {
        toast.error("Error fetching enumerators:");
        throw error;
      }
    },
    refetchInterval: 10000,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ["enumerators"] });
  }, [queryClient]);

  useEffect(() => {
    fetchStates();
  }, []);

  useEffect(() => {
    if (selectedState) {
      fetchLGAs(selectedState);
    }
  }, [selectedState]);

  const fetchStates = async () => {
    try {
      const response = await api.get("/api/National/states");
      if (response.data.statusCode === 200) {
        setStates(response.data.result);
        setSelectedState(response.data.result[0]);
      }
    } catch (error) {
      console.error("Error fetching states:", error);
    }
  };

  const fetchLGAs = async (state: string) => {
    try {
      const response = await api.get(`/api/National/lgas?state=${state}`);
      if (response.data.statusCode === 200) {
        setLgas(response.data.result);
        setSelectedLGA(response.data.result[0]);
      }
    } catch (error) {
      console.error("Error fetching LGAs:", error);
    }
  };

  const submissions: Submission[] = [
    {
      sn: "01",
      enumerator: "CHIPS/260102/01/01",
      userId: "ST0011Y23",
      password: "2354@45))(*",
      state: "Kano State",
      lga: "Garun Mallam",
      dateForm: "01-08-2023",
    },
    {
      sn: "02",
      enumerator: "CHIPS/260102/01/01",
      userId: "ST0011Y23",
      password: "2354@45))(*",
      state: "Kano State",
      lga: "Garun Mallam",
      dateForm: "01-08-2023",
    },
    {
      sn: "03",
      enumerator: "CHIPS/260102/01/01",
      userId: "ST0011Y23",
      password: "2354@45))(*",
      state: "Kano State",
      lga: "Garun Mallam",
      dateForm: "01-08-2023",
    },
    {
      sn: "04",
      enumerator: "CHIPS/260102/01/01",
      userId: "ST0011Y23",
      password: "2354@45))(*",
      state: "Kano State",
      lga: "Garun Mallam",
      dateForm: "01-08-2023",
    },
    {
      sn: "05",
      enumerator: "CHIPS/260102/01/01",
      userId: "ST0011Y23",
      password: "2354@45))(*",
      state: "Kano State",
      lga: "Garun Mallam",
      dateForm: "01-08-2023",
    },
    {
      sn: "06",
      enumerator: "CHIPS/260102/01/01",
      userId: "ST0011Y23",
      password: "2354@45))(*",
      state: "Kano State",
      lga: "Garun Mallam",
      dateForm: "01-08-2023",
    },
  ];

  const filteredSubmissions = enumerators.filter((submission) => {
    const query = searchQuery.toLowerCase();
    return (
      submission.enumeratorName.toLowerCase().includes(query) ||
      submission.phoneNumber.toLowerCase().includes(query) ||
      submission.userID.toLowerCase().includes(query)
    );
  });
  const handleCopy = (userId: string, password: string) => {
    const textToCopy = `User ID: ${userId}\nPassword: ${password}`;
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        toast.success("Login details copied!");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
        toast.error("Failed to copy login details.");
      });
  };

  const tableColumns = [
    {
      header: "SN",
      accessor: "sn" as keyof SubmissionCredential,
      className: "w-16",
    },
    {
      header: "Enumerator Name",
      accessor: "enumeratorName" as keyof SubmissionCredential,
      className: "w-48",
    },
    {
      header: "User ID",
      accessor: "userID" as keyof SubmissionCredential,
      className: "w-40",
    },
    {
      header: "Password",
      accessor: "password" as keyof SubmissionCredential,
      className: "w-40",
    },
    {
      header: "Actions",
      accessor: "sn" as keyof SubmissionCredential,
      className: "w-32 text-right",
      render: (row: SubmissionCredential) => (
        <div className="flex text-left gap-2">
          <PiCopyLight
            className="w-6 h-6 text-[#636363] cursor-pointer hover:text-primary"
            onClick={() => handleCopy(row.userId, row.password)}
          />
          <button
            className="text-[#636363] font-poppins hover:text-emerald-700 font-medium cursor-pointer"
            onClick={() => handleCopy(row.userId, row.password)}
          >
            Copy Login Details
          </button>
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

  return (
    <div className="container mx-auto">
      {/* inputs section */}
      <div className="bg-white p-6 rounded-lg border border-gray-100 mb-5">
        <div className="flex flex-col md:flex-row justify-end items-start md:items-center">
          <SearchBar onSearch={setSearchQuery} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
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
          <div>
            <label className="text-sm text-primary text-left font-poppins">
              Enumerator Name
            </label>
            <input
              type="text"
              value="Sodiq Tajudeen"
              onChange={(e) =>
                console.log("Entered house number:", e.target.value)
              }
              className="rounded-md text-sm text-[#899197] border border-gray-300 p-2 pr-10 appearance-none outline-primary w-full h-[53px]"
            />
          </div>
          <div>
            <label className="text-sm text-primary text-left font-poppins">
              User ID
            </label>
            <input
              type="text"
              value="ST0011Y23"
              onChange={(e) => console.log("Entered User ID:", e.target.value)}
              className="rounded-md text-sm text-[#899197] border border-gray-300 p-2 pr-10 appearance-none outline-primary w-full h-[53px]"
            />
          </div>
        </div>
      </div>

      {/* <Table
        data={filteredSubmissions}
        columns={tableColumns}
        totalPages={30}
      /> */}
    </div>
  );
}
