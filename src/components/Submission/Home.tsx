// import { useState, useEffect } from "react";
// import axios from "axios";
// import { StatsCard } from "./StatsCard";
// import { Table } from "./Table";
// import { SearchBar } from "./SearchBar";
// import { FilterDropdown } from "./FilterDropDown";
// import type { Submission } from "../../types";
// import { CiCircleMore } from "react-icons/ci";
// import { FaRegSadTear } from "react-icons/fa";
// import SubmissionDetail from "./SubmissionDetail";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export default function App() {
//   const [states, setStates] = useState<string[]>([]);
//   const [lgas, setLgas] = useState<string[]>([]);
//   const [houseNumbers, setHouseNumbers] = useState<string[]>([]);

//   const [selectedState, setSelectedState] = useState("");
//   const [selectedLGA, setSelectedLGA] = useState("");
//   const [selectedHouseNumber, setSelectedHouseNumber] = useState("");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedSubmission, setSelectedSubmission] =
//     useState<Submission | null>(null);

//   const [submissions, setSubmissions] = useState<Submission[]>([]); // Initialize as empty array

//   useEffect(() => {
//     fetchStates();
//   }, []);

//   useEffect(() => {
//     if (selectedState) {
//       fetchLGAs(selectedState);
//     }
//   }, [selectedState]);

//   useEffect(() => {
//     if (selectedLGA && selectedState) {
//       fetchHouseNumbers(selectedState, selectedLGA);
//     }
//   }, [selectedLGA, selectedState]);

//   const fetchStates = async () => {
//     try {
//       const response = await api.get("/api/National/states");
//       if (response.data.statusCode === 200) {
//         setStates(response.data.result);
//         setSelectedState(response.data.result[0]);
//       }
//     } catch (error) {
//       console.error("Error fetching states:", error);
//     }
//   };

//   const fetchLGAs = async (state: string) => {
//     try {
//       const response = await api.get(`/api/National/lgas?state=${state}`);
//       if (response.data.statusCode === 200) {
//         setLgas(response.data.result);
//         setSelectedLGA(response.data.result[0]);
//       }
//     } catch (error) {
//       console.error("Error fetching LGAs:", error);
//     }
//   };

//   const fetchHouseNumbers = async (state: string, lga: string) => {
//     try {
//       const response = await api.get("/api/Analytics/housenumbers", {
//         params: {
//           State: state,
//           Lga: lga,
//           pageNumber: 1,
//           pageSize: 20,
//         },
//       });

//       console.log("House Numbers API Response:", response.data);

//       if (response.data && Array.isArray(response.data.result)) {
//         setHouseNumbers(response.data.result);
//         if (response.data.result.length > 0) {
//           setSelectedHouseNumber(response.data.result[0]);
//         } else {
//           setSelectedHouseNumber("");
//         }
//       } else {
//         console.error("Invalid house numbers data format:", response.data);
//         toast.error("Failed to load house numbers: Invalid data format");
//       }
//     } catch (error) {
//       console.error("Error fetching house numbers:", error);
//       toast.error("Failed to load house numbers");
//     }
//   };

//   const filteredSubmissions = submissions.filter((submission) => {
//     const query = searchQuery.toLowerCase();
//     return (
//       submission.houseNumber.toLowerCase().includes(query) ||
//       submission.state.toLowerCase().includes(query) ||
//       submission.lga.toLowerCase().includes(query)
//     );
//   });

//   const tableColumns = [
//     {
//       header: "SN",
//       accessor: "sn" as keyof Submission,
//       className: "w-16",
//     },
//     {
//       header: "House Number",
//       accessor: "houseNumber" as keyof Submission,
//       className: "w-48",
//     },
//     {
//       header: "State",
//       accessor: "state" as keyof Submission,
//       className: "w-40",
//     },
//     {
//       header: "LGA",
//       accessor: "lga" as keyof Submission,
//       className: "w-40",
//     },
//     {
//       header: "Date Form",
//       accessor: "dateForm" as keyof Submission,
//       className: "w-32",
//     },
//     {
//       header: "Actions",
//       accessor: "sn" as keyof Submission,
//       className: "w-32 text-right",
//       render: (submission: Submission) => (
//         <div className="flex text-left gap-2">
//           <button
//             className="text-primary font-poppins hover:text-emerald-700 font-medium cursor-pointer"
//             onClick={() => setSelectedSubmission(submission)}
//           >
//             View Record
//           </button>
//           <CiCircleMore className="w-4 h-4 text-[#141619] cursor-pointer hover:text-gray-600" />
//         </div>
//       ),
//     },
//   ];

//   const handleStateChange = (state: string) => {
//     setSelectedState(state);
//     setSelectedLGA("");
//     setSelectedHouseNumber("");
//   };

//   const handleLGAChange = (lga: string) => {
//     setSelectedLGA(lga);
//     setSelectedHouseNumber("");
//   };

//   if (selectedSubmission) {
//     return (
//       <SubmissionDetail
//         submission={selectedSubmission}
//         onBack={() => setSelectedSubmission(null)}
//       />
//     );
//   }

//   return (
//     <div className="container mx-auto p-6 mt-26 ml-[237px]">
//       <div className="bg-white p-6 rounded-lg mb-3">
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
//           <h2 className="text-2xl font-semibold text-gray-800 mb-4 md:mb-0">
//             All Submissions
//           </h2>
//           <SearchBar onSearch={setSearchQuery} />
//         </div>
//         <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
//           <FilterDropdown
//             label="State"
//             value={selectedState}
//             options={states}
//             onChange={handleStateChange}
//           />

//           <FilterDropdown
//             label="LGA"
//             value={selectedLGA}
//             options={lgas}
//             onChange={handleLGAChange}
//           />

//           <FilterDropdown
//             label="House Number"
//             value={selectedHouseNumber}
//             options={
//               houseNumbers.length > 0
//                 ? houseNumbers
//                 : ["No house numbers available"]
//             }
//             onChange={(value) => setSelectedHouseNumber(value)}
//           />

//           <FilterDropdown
//             label="Date Form"
//             value={submissions[0]?.dateForm || ""}
//             options={submissions.map((submission) => submission.dateForm)}
//             onChange={(value) => console.log("Selected date:", value)}
//           />
//         </div>
//       </div>
//       <div className="my-4 flex justify-end">
//         <button className="bg-primary text-white font-poppins font-normal px-4 py-1 rounded-xl cursor-pointer">
//           Download PDF
//         </button>
//       </div>
//       {filteredSubmissions.length === 0 ? (
//         <div className="flex flex-col items-center justify-center h-64">
//           <FaRegSadTear className="w-16 h-16 text-gray-400 mb-4" />
//           <p className="text-gray-500 text-lg">No records found</p>
//         </div>
//       ) : (
//         <Table
//           data={filteredSubmissions}
//           columns={tableColumns}
//           totalPages={30}
//         />
//       )}
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import axios from "axios";
import { StatsCard } from "../common/ui/features/StatsCard";
import { Table } from "../common/ui/tables/Table";
import { SearchBar } from "../common/ui/features/SearchBar";
import { FilterDropdown } from "../common/ui/dropdowns/FilterDropDown";
import type { Submission } from "../../types";
import { CiCircleMore } from "react-icons/ci";
import SubmissionDetail from "./SubmissionDetail";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default function App() {
  const [states, setStates] = useState<string[]>([]);
  const [lgas, setLgas] = useState<string[]>([]);
  const [houseNumbers, setHouseNumbers] = useState<string[]>([]);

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
    if (selectedState) {
      fetchLGAs(selectedState);
    }
  }, [selectedState]);

  useEffect(() => {
    if (selectedLGA && selectedState) {
      fetchHouseNumbers(selectedState, selectedLGA);
    }
  }, [selectedLGA, selectedState]);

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

  const filteredSubmissions = submissions.filter((submission) => {
    const query = searchQuery.toLowerCase();
    return (
      submission.houseNumber.toLowerCase().includes(query) ||
      submission.state.toLowerCase().includes(query) ||
      submission.lga.toLowerCase().includes(query)
    );
  });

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

  if (selectedSubmission) {
    return (
      <SubmissionDetail
        submission={selectedSubmission}
        onBack={() => setSelectedSubmission(null)}
      />
    );
  }
  const generateHouseNumbers = () => {
    return submissions.map((submission) => submission.houseNumber);
  };

  return (
    <div className="container mx-auto p-6 mt-26 ml-[237px]">
      <div className="bg-white p-6 rounded-lg mb-3">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 md:mb-0">
            All Submissions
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
      <div className="my-4 flex justify-end">
        <button className="bg-primary text-white font-poppins font-normal px-4 py-1 rounded-xl cursor-pointer">
          Download PDF
        </button>
      </div>
      <Table
        data={filteredSubmissions}
        columns={tableColumns}
        totalPages={30}
      />
    </div>
  );
}
