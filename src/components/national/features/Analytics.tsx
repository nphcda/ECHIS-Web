import { useState, useEffect } from "react";
import axios from "axios";

import { CiCircleMore } from "react-icons/ci";
import { motion } from "framer-motion";
import PieCard from "@/components/common/ui/charts/cards/PieCard";
import Barchart from "@/components/common/ui/charts/BarChart";
import BarCard from "@/components/common/ui/charts/cards/BarCard";
import DosesPieCard from "@/components/common/ui/charts/cards/DosesPieCard";
import { useGetAnalytics } from "@/queries/analytics";
import toast from "react-hot-toast";
import StatsWidget from "@/components/common/ui/StatsWidget";
import { Submission } from "@/types";
import { SearchBar } from "@/components/common/ui/features/SearchBar";
import { FilterDropdown } from "@/components/common/ui/dropdowns/FilterDropDown";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default function Analytics() {
  const [states, setStates] = useState<string[]>([]);
  const [lgas, setLgas] = useState<string[]>([]);
  const [houseNumbers, setHouseNumbers] = useState<string[]>([]);

  const [stats, setStats] = useState({
    totalSubmissions: 0,
    totalPregnantWomen: 0,
    households: 0,
    totalEnumerators: 0,
  });

  const [selectedState, setSelectedState] = useState("");
  const [selectedLGA, setSelectedLGA] = useState("");
  const [selectedHouseNumber, setSelectedHouseNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubmission, setSelectedSubmission] =
    useState<Submission | null>(null);

  useEffect(() => {
    fetchStates();
  }, []);

  useEffect(() => {
    console.log("Selected State:", selectedState);
    if (selectedState) {
      fetchLGAs(selectedState);
    }
  }, [selectedState]);

  useEffect(() => {
    console.log("Selected State:", selectedState);
    console.log("Selected LGA:", selectedLGA);
    if (selectedLGA && selectedState) {
      fetchHouseNumbers(selectedState, selectedLGA);
    }
  }, [selectedLGA, selectedState]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/api/Analytics/web/widget");
        if (response.data.statusCode === 200) {
          setStats(response.data.result);
        }
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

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

  const fetchHouseNumbers = async (state: string, lga: string) => {
    try {
      const response = await api.get("/api/Analytics/housenumbers", {
        params: {
          State: state,
          Lga: lga,
          pageNumber: 1,
          pageSize: 20,
        },
      });

      console.log("House Numbers API Response:", response.data);

      if (response.data && Array.isArray(response.data.result)) {
        setHouseNumbers(response.data.result);
        if (response.data.result.length > 0) {
          setSelectedHouseNumber(response.data.result[0]);
        } else {
          setSelectedHouseNumber("");
        }
      } else {
        console.error("Invalid house numbers data format:", response.data);
        toast.error("Failed to load house numbers: Invalid data format");
      }
    } catch (error) {
      console.error("Error fetching house numbers:", error);
      toast.error("Failed to load house numbers");
    }
  };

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
      render: () => (
        <div className="flex items-center justify-center gap-2">
          <button className="text-emerald-600 font-poppins hover:text-emerald-700 font-medium">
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

  const generateHouseNumbers = () => {
    return submissions.map((submission) => submission.houseNumber);
  };

  const { fetchingAnalytics, analyticsData } = useGetAnalytics();
  console.log("analytics: " + analyticsData);

  return (
    <div className="bg-white p-6 mt-20">
      <div className="bg-white">
        <StatsWidget />
      </div>

      <div className="mt-8">
        <div className="bg-white p-6 rounded-lg mb-3">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 md:mb-0">
              Analytics
            </h2>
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
              value={submissions[0].dateForm}
              options={submissions.map((submission) => submission.dateForm)}
              onChange={(value) => console.log("Selected date:", value)}
            />
          </div>
        </div>
        {/* charts */}
        <div className="bg-white p-6">
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1.5,
            }}
            className="w-full"
          >
            <div className="grid grid-cols-4 gap-2">
              <PieCard
                labels={["Count", "Total"]}
                title={"Number Of Women Aged 15 to 49 In the Household"}
                option1={"Count"}
                option2={"Total"}
                datainfo={{
                  optionA:
                    analyticsData?.numberOfWomenAged15to49InHousehold?.count ||
                    0,
                  optionB:
                    analyticsData?.numberOfWomenAged15to49InHousehold?.total ||
                    0,
                }}
              />
              <PieCard
                labels={["Count", "Total"]}
                title={"Number Of Pregnant Women In the Household"}
                option1={"Count"}
                option2={"Total"}
                datainfo={{
                  optionA:
                    analyticsData?.numberOfPregnantWomenInHousehold.count || 0,
                  optionB:
                    analyticsData?.numberOfPregnantWomenInHousehold.total || 0,
                }}
              />
              <PieCard
                labels={["Count", "Total"]}
                title={"Number of Girls Aged 9 to 14 in the household? "}
                option1={"Count"}
                option2={"Total"}
                datainfo={{
                  optionA:
                    analyticsData?.numberOfGirlsAged9to14InTheHousehold.count ||
                    0,
                  optionB:
                    analyticsData?.numberOfGirlsAged9to14InTheHousehold.total ||
                    0,
                }}
              />
              <PieCard
                labels={["Count", "Total"]}
                title={"Are there children under 5 years in the household? "}
                option1={"Count"}
                option2={"Total"}
                datainfo={{
                  optionA:
                    analyticsData?.numberOfU5ChildrenInTheHousehold.count || 0,
                  optionB:
                    analyticsData?.numberOfU5ChildrenInTheHousehold.total || 0,
                }}
              />

              <PieCard
                labels={["Male", "Female"]}
                title={"Sex"}
                option1={"Male"}
                option2={"Female"}
                datainfo={{
                  optionA: analyticsData?.sexOfChild.male || 0,
                  optionB: analyticsData?.sexOfChild.female || 0,
                }}
              />
            </div>
            <div className="grid grid-cols-2 gap-2"></div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
