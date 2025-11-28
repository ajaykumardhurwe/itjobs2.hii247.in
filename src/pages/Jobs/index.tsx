// import React, { useState, useEffect } from 'react';
// import { FaMapMarkerAlt, FaWhatsapp, FaShare } from "react-icons/fa";

// export function Jobs() {
//   const [activeTab, setActiveTab] = useState("private");
//   const [jobsData, setJobsData] = useState([]);
//   const [filteredJobs, setFilteredJobs] = useState([]);

//   const [locationFilter, setLocationFilter] = useState("");
//   const [jobProfileFilter, setJobProfileFilter] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   const googleSheetUrls = {
//     private:
//       "https://docs.google.com/spreadsheets/d/e/2PACX-1vQJkk2fHpPYR15THYHWHsZR3BZNY1piEGdwhUSoZvd9SrNEsAgUz0Ny18j_HdaNz2me9XiWet5-5EjT/pub?gid=0&single=true&output=csv"
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       const url = googleSheetUrls[activeTab];
//       const response = await fetch(url);
//       const csvText = await response.text();
//       const rows = csvText.split("\n");
//       const headers = rows[0].split(",").map((h) => h.trim());

//       const data = rows.slice(1).map((row) => {
//         const values = row.split(",");
//         const job = {};
//         headers.forEach((header, index) => {
//           job[header] = values[index]?.trim() || "";
//         });
//         return job;
//       });

//       const validJobs = data
//         .filter((job) => job["Job Title"])
//         .sort(
//           (a, b) =>
//             new Date(b["Opening Date"]) - new Date(a["Opening Date"])
//         );

//       setJobsData(validJobs);
//       setFilteredJobs(validJobs);
//     };

//     fetchData();
//   }, [activeTab]);

//   const handleFilter = () => {
//     const filtered = jobsData.filter((job) => {
//       const jobStart = new Date(job["Opening Date"]);
//       const jobEnd = new Date(job["Closing Date"]);

//       const filterStart = startDate ? new Date(startDate) : null;
//       const filterEnd = endDate ? new Date(endDate) : null;

//       const matchesDate =
//         (!filterStart || jobStart >= filterStart) &&
//         (!filterEnd || jobEnd <= filterEnd);

//       const matchesLocation =
//         !locationFilter ||
//         job["Location"]
//           ?.toLowerCase()
//           .includes(locationFilter.toLowerCase());

//       const matchesJobProfile =
//         !jobProfileFilter ||
//         job["Job Profile"]
//           ?.toLowerCase()
//           .includes(jobProfileFilter.toLowerCase());

//       return matchesDate && matchesLocation && matchesJobProfile;
//     });

//     setFilteredJobs(filtered);
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-6">Jobs 📌</h1>

//       {/* Date Filter */}
//       <div className="flex gap-4 mb-4">
//         <label>
//           <span>Opening From:</span>
//           <input
//             type="date"
//             className="border p-1 rounded"
//             value={startDate}
//             onChange={(e) => setStartDate(e.target.value)}
//           />
//         </label>

//         <label>
//           <span>Closing Till:</span>
//           <input
//             type="date"
//             className="border p-1 rounded"
//             value={endDate}
//             onChange={(e) => setEndDate(e.target.value)}
//           />
//         </label>
//       </div>

//       {/* Location & Job Profile Filter */}
//       <div className="flex gap-4 mb-4">
//         <select
//           className="border rounded px-2 py-1"
//           value={locationFilter}
//           onChange={(e) => setLocationFilter(e.target.value)}
//         >
//           <option value="">All Locations</option>
//           {["Bengaluru", "Hyderabad", "Pune", "Mumbai", "Noida", "Bhopal"].map(
//             (loc) => (
//               <option key={loc}>{loc}</option>
//             )
//           )}
//         </select>

//         <select
//           className="border rounded px-2 py-1"
//           value={jobProfileFilter}
//           onChange={(e) => setJobProfileFilter(e.target.value)}
//         >
//           <option value="">All Profiles</option>
//           {[
//             "Frontend Developer",
//             "Full Stack Developer",
//             "Data Analyst",
//             "Mobile App Developer",
//           ].map((profile) => (
//             <option key={profile}>{profile}</option>
//           ))}
//         </select>

//         <button
//           className="bg-blue-500 text-white py-2 px-4 rounded"
//           onClick={handleFilter}
//         >
//           🔍 Apply Filter
//         </button>
//       </div>

//       {/* Job Cards */}
//       <ul className="space-y-2">
//         {filteredJobs.map((job, index) => (
//           <li key={index} className="bg-green-100 p-3 rounded shadow">
//             <p className="font-bold">{job["Job Title"]}</p>
//             <p>📍 {job["Location"]}</p>

//  {/* Company Name */}
//       {job["Organization/Company Name"] && (
//         <p className="text-sm text-gray-700 font-medium">
//           🏢 {job["Organization/Company Name"]}
//         </p>
//       )}

//             <p>
//               📅started {job["Opening Date"]} → Till {job["Closing Date"]}
//             </p>
//             <button
//               className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
//               onClick={() => window.open(job["Job Link"], "_blank")}
//             >
//               Apply Now
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }





























// import React, { useState, useEffect } from 'react';
// import { FaMapMarkerAlt } from "react-icons/fa";

// export function Jobs() {
//   const [jobsData, setJobsData] = useState([]);
//   const [filteredJobs, setFilteredJobs] = useState([]);

//   const [locationFilter, setLocationFilter] = useState("");
//   const [jobProfileFilter, setJobProfileFilter] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   const googleSheetUrl =
//     "https://docs.google.com/spreadsheets/d/e/2PACX-1vQJkk2fHpPYR15THYHWHsZR3BZNY1piEGdwhUSoZvd9SrNEsAgUz0Ny18j_HdaNz2me9XiWet5-5EjT/pub?gid=0&single=true&output=csv";

//   // Ad Component
//   const Ad = () => (
//     <div className="w-full flex justify-center my-3">
//       <script
//         type="text/javascript"
//         src="//pl26845957.effectivegatecpm.com/8b/43/58/8b4358898221501481e3f4a17941c967.js"
//       ></script>
//     </div>
//   );

//   useEffect(() => {
//     const fetchData = async () => {
//       const response = await fetch(googleSheetUrl);
//       const csvText = await response.text();
//       const rows = csvText.split("\n");
//       const headers = rows[0].split(",").map((h) => h.trim());

//       const data = rows.slice(1).map((row) => {
//         const values = row.split(",");
//         const job = {};
//         headers.forEach((header, index) => {
//           job[header] = values[index]?.trim() || "";
//         });
//         return job;
//       });

//       const validJobs = data
//         .filter((job) => job["Job Title"])
//         .sort(
//           (a, b) => new Date(b["Opening Date"]) - new Date(a["Opening Date"])
//         );

//       setJobsData(validJobs);
//       setFilteredJobs(validJobs);
//     };

//     fetchData();
//   }, []);

//   const handleFilter = () => {
//     const filtered = jobsData.filter((job) => {
//       const jobStart = new Date(job["Opening Date"]);
//       const jobEnd = new Date(job["Closing Date"]);
//       const filterStart = startDate ? new Date(startDate) : null;
//       const filterEnd = endDate ? new Date(endDate) : null;

//       const matchesDate =
//         (!filterStart || jobStart >= filterStart) &&
//         (!filterEnd || jobEnd <= filterEnd);

//       const matchesLocation =
//         !locationFilter ||
//         job["Location"].toLowerCase().includes(locationFilter.toLowerCase());

//       const matchesJobProfile =
//         !jobProfileFilter ||
//         job["Job Profile"]
//           .toLowerCase()
//           .includes(jobProfileFilter.toLowerCase());

//       return matchesDate && matchesLocation && matchesJobProfile;
//     });

//     setFilteredJobs(filtered);
//   };

//   return (
//     <div className="container mx-auto p-4 max-w-4xl">
//       <h1 className="text-3xl font-extrabold mb-6 text-center text-blue-700">
//         Latest Jobs 🔥
//       </h1>

//       {/* Filters */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
//         <input
//           type="date"
//           className="border p-2 rounded text-sm"
//           value={startDate}
//           onChange={(e) => setStartDate(e.target.value)}
//         />

//         <input
//           type="date"
//           className="border p-2 rounded text-sm"
//           value={endDate}
//           onChange={(e) => setEndDate(e.target.value)}
//         />

//         <select
//           className="border rounded p-2 text-sm"
//           value={locationFilter}
//           onChange={(e) => setLocationFilter(e.target.value)}
//         >
//           <option value="">Location</option>
//           {["Bengaluru", "Hyderabad", "Pune", "Mumbai", "Noida", "Bhopal"].map(
//             (loc) => (
//               <option key={loc}>{loc}</option>
//             )
//           )}
//         </select>

//         <select
//           className="border rounded p-2 text-sm"
//           value={jobProfileFilter}
//           onChange={(e) => setJobProfileFilter(e.target.value)}
//         >
//           <option value="">Job Profile</option>
//           {[
//             "Frontend Developer",
//             "Full Stack Developer",
//             "Data Analyst",
//             "Mobile App Developer",
//           ].map((profile) => (
//             <option key={profile}>{profile}</option>
//           ))}
//         </select>
//       </div>

//       <button
//         className="bg-blue-600 w-full text-white py-2 rounded-lg mb-6 font-medium"
//         onClick={handleFilter}
//       >
//         Apply Filter 🔍
//       </button>

//       {/* Job List */}
//       <ul className="space-y-4">
//         {filteredJobs.map((job, index) => (
//           <>
//             <li
//               key={index}
//               className="bg-white shadow-lg p-4 rounded-xl border border-gray-200 hover:shadow-xl transition duration-300"
//             >
//               <p className="font-bold text-lg text-gray-900">
//                 {job["Job Title"]}
//               </p>

//               <p className="text-gray-600 font-medium">
//                 🏢 {job["Organization/Company Name"]}
//               </p>

//               <p className="flex items-center text-gray-600">
//                 <FaMapMarkerAlt className="mr-1" />
//                 {job["Location"]}
//               </p>

//               <p className="text-sm text-gray-700 mt-1">
//                 📅 {job["Opening Date"]} → {job["Closing Date"]}
//               </p>

//               <button
//                 className="bg-green-600 text-white px-4 py-2 rounded-lg mt-3 w-full font-medium"
//                 onClick={() => window.open(job["Job Link"], "_blank")}
//               >
//                 Apply Now 🚀
//               </button>
//             </li>

//             {/* Insert Ad After Every 3 Jobs */}
//             {(index + 1) % 3 === 0 && <Ad key={`ad-${index}`} />}
//           </>
//         ))}
//       </ul>
//     </div>
//   );
// }






















// import React, { useState, useEffect } from "react";
// import { FaMapMarkerAlt } from "react-icons/fa";

// export function Jobs() {
//   const [activeTab] = useState("private");
//   const [jobsData, setJobsData] = useState([]);
//   const [filteredJobs, setFilteredJobs] = useState([]);

//   const [locationFilter, setLocationFilter] = useState("");
//   const [jobProfileFilter, setJobProfileFilter] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   const googleSheetUrls = {
//     private:
//       "https://docs.google.com/spreadsheets/d/e/2PACX-1vQJkk2fHpPYR15THYHWHsZR3BZNY1piEGdwhUSoZvd9SrNEsAgUz0Ny18j_HdaNz2me9XiWet5-5EjT/pub?gid=0&single=true&output=csv",
//   };

//   // 🔹 Fetch Jobs from Google Sheet
//   useEffect(() => {
//     const fetchData = async () => {
//       const url = googleSheetUrls[activeTab];
//       const response = await fetch(url);
//       const csvText = await response.text();
//       const rows = csvText.split("\n");
//       const headers = rows[0].split(",").map((h) => h.trim());

//       const data = rows.slice(1).map((row) => {
//         const values = row.split(",");
//         const job = {};
//         headers.forEach((header, index) => {
//           job[header] = values[index]?.trim() || "";
//         });
//         return job;
//       });

//       const validJobs = data
//         .filter((job) => job["Job Title"])
//         .sort(
//           (a, b) =>
//             new Date(b["Opening Date"]) - new Date(a["Opening Date"])
//         );

//       setJobsData(validJobs);
//       setFilteredJobs(validJobs);
//     };

//     fetchData();
//   }, [activeTab]);

//   // 🔹 Filter Logic
//   const handleFilter = () => {
//     const filtered = jobsData.filter((job) => {
//       const jobStart = new Date(job["Opening Date"]);
//       const jobEnd = new Date(job["Closing Date"]);

//       const filterStart = startDate ? new Date(startDate) : null;
//       const filterEnd = endDate ? new Date(endDate) : null;

//       const matchesDate =
//         (!filterStart || jobStart >= filterStart) &&
//         (!filterEnd || jobEnd <= filterEnd);

//       const matchesLocation =
//         !locationFilter ||
//         job["Location"]?.toLowerCase().includes(locationFilter.toLowerCase());

//       const matchesJobProfile =
//         !jobProfileFilter ||
//         job["Job Profile"]
//           ?.toLowerCase()
//           .includes(jobProfileFilter.toLowerCase());

//       return matchesDate && matchesLocation && matchesJobProfile;
//     });

//     setFilteredJobs(filtered);
//   };


//   // 🔹 Ad Component - Dynamic Script Inject
//   const Ad = () => {
//     useEffect(() => {
//       const script = document.createElement("script");
//       script.src =
//         "//pl26845957.effectivegatecpm.com/8b/43/58/8b4358898221501481e3f4a17941c967.js";
//       script.async = true;
//       document.body.appendChild(script);

//       return () => {
//         document.body.removeChild(script);
//       };
//     }, []);

//     return (
//       <div className="w-full py-2 flex justify-center">
//         <span className="text-xs text-gray-500">Advertisement</span>
//       </div>
//     );
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-xl font-bold mb-6 text-center">Latest Jobs 🚀</h1>

//       {/* 🔹 Filters */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">

//         <input
//           type="date"
//           className="border p-2 rounded"
//           value={startDate}
//           onChange={(e) => setStartDate(e.target.value)}
//         />

//         <input
//           type="date"
//           className="border p-2 rounded"
//           value={endDate}
//           onChange={(e) => setEndDate(e.target.value)}
//         />

//         <select
//           className="border rounded p-2"
//           value={locationFilter}
//           onChange={(e) => setLocationFilter(e.target.value)}
//         >
//           <option value="">All Locations</option>
//           {["Bengaluru", "Hyderabad", "Pune", "Mumbai", "Noida", "Bhopal"].map(
//             (loc) => (
//               <option key={loc}>{loc}</option>
//             )
//           )}
//         </select>

//         <select
//           className="border rounded p-2"
//           value={jobProfileFilter}
//           onChange={(e) => setJobProfileFilter(e.target.value)}
//         >
//           <option value="">All Profiles</option>
//           {[
//             "Frontend Developer",
//             "Full Stack Developer",
//             "Data Analyst",
//             "Mobile App Developer",
//           ].map((profile) => (
//             <option key={profile}>{profile}</option>
//           ))}
//         </select>
//       </div>

//       <button
//         className="bg-blue-600 text-white px-4 py-2 rounded mb-5 w-full"
//         onClick={handleFilter}
//       >
//         🔍 Apply Filters
//       </button>

//       {/* 🔹 Job Cards + Ads after every 3 jobs */}
//       <ul className="space-y-3">
//         {filteredJobs.map((job, index) => (
//           <React.Fragment key={index}>
//             <li className="bg-green-100 border border-green-200 p-3 rounded shadow hover:shadow-md transition">
//               <p className="font-bold text-lg text-gray-900">
//                 {job["Job Title"]}
//               </p>

//               {job["Organization/Company Name"] && (
//                 <p className="font-semibold text-gray-700 text-md">
//                   🏢 {job["Organization/Company Name"]}
//                 </p>
//               )}

//               <p className="text-sm text-gray-700 flex items-center gap-1">
//                 <FaMapMarkerAlt /> {job["Location"]}
//               </p>

//               <p className="text-sm text-gray-800">
//                 📅 {job["Opening Date"]} → {job["Closing Date"]}
//               </p>

//               <button
//                 className="bg-blue-500 text-white px-4 py-1 rounded mt-3"
//                 onClick={() => window.open(job["Job Link"], "_blank")}
//               >
//                 Apply Now
//               </button>
//             </li>

//             {/* Insert Ad After Every 3 Jobs */}
//             {index % 3 === 2 && <Ad key={`ad-${index}`} />}
//           </React.Fragment>
//         ))}
//       </ul>
//     </div>
//   );
// }



















import React, { useState, useEffect } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

export function Jobs() {
  const [jobsData, setJobsData] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);

  const [locationFilter, setLocationFilter] = useState("");
  const [jobProfileFilter, setJobProfileFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const googleSheetUrl =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQJkk2fHpPYR15THYHWHsZR3BZNY1piEGdwhUSoZvd9SrNEsAgUz0Ny18j_HdaNz2me9XiWet5-5EjT/pub?gid=0&single=true&output=csv";

  // Fetch Jobs
  useEffect(() => {
    const fetchJobs = async () => {
      const res = await fetch(googleSheetUrl);
      const text = await res.text();
      const rows = text.split("\n");
      const headers = rows[0].split(",").map((h) => h.trim());

      const data = rows.slice(1).map((row) => {
        const values = row.split(",");
        const job = {};
        headers.forEach((header, index) => {
          job[header] = values[index]?.trim() || "";
        });
        return job;
      });

      const sorted = data
        .filter((job) => job["Job Title"])
        .sort(
          (a, b) =>
            new Date(b["Opening Date"]) - new Date(a["Opening Date"])
        );

      setJobsData(sorted);
      setFilteredJobs(sorted);
    };

    fetchJobs();
  }, []);

  // Filter
  const handleFilter = () => {
    const filtered = jobsData.filter((job) => {
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;
      const open = new Date(job["Opening Date"]);
      const close = new Date(job["Closing Date"]);

      return (
        (!start || open >= start) &&
        (!end || close <= end) &&
        (!locationFilter ||
          job["Location"]?.toLowerCase().includes(locationFilter.toLowerCase())) &&
        (!jobProfileFilter ||
          job["Job Profile"]
            ?.toLowerCase()
            .includes(jobProfileFilter.toLowerCase()))
      );
    });

    setFilteredJobs(filtered);
  };

  // Ad After Every 3 Jobs
  const MiddleAd = () => {
    useEffect(() => {
      const script = document.createElement("script");
      script.src =
        "//pl26845957.effectivegatecpm.com/8b/43/58/8b4358898221501481e3f4a17941c967.js";
      script.async = true;
      document.body.appendChild(script);

      return () => document.body.removeChild(script);
    }, []);

    return (
      <div className="text-center my-3">
        <small>Advertisement</small>
      </div>
    );
  };

  // Top Ad
  const TopAd = () => {
    useEffect(() => {
      const configScript = document.createElement("script");
      configScript.innerHTML = `
        atOptions = {
          'key' : '8fb70845a5bb9c2efd020f00fb7a270b',
          'format' : 'iframe',
          'height' : 50,
          'width' : 320,
          'params' : {}
        };
      `;
      document.body.appendChild(configScript);

      const adScript = document.createElement("script");
      adScript.src =
        "//www.highperformanceformat.com/8fb70845a5bb9c2efd020f00fb7a270b/invoke.js";
      adScript.async = true;
      document.body.appendChild(adScript);

      return () => {
        document.body.removeChild(configScript);
        document.body.removeChild(adScript);
      };
    }, []);

    return (
      <div className="w-full text-center py-2">
        <small>Sponsored</small>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-4">
      <TopAd /> {/* 👈 New Top Ad Here */}

      <h1 className="text-xl font-bold text-center mb-4">Latest Jobs 🚀</h1>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">

        <input
          type="date"
          className="border p-2 rounded"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <input
          type="date"
          className="border p-2 rounded"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          <option value="">All Locations</option>
          {["Bengaluru", "Hyderabad", "Pune", "Delhi", "Bhopal", "Noida"].map(
            (loc) => (
              <option key={loc}>{loc}</option>
            )
          )}
        </select>

        <select
          className="border p-2 rounded"
          value={jobProfileFilter}
          onChange={(e) => setJobProfileFilter(e.target.value)}
        >
          <option value="">All Profiles</option>
          {[
            "Full Stack Developer",
            "Frontend Developer",
            "Mobile App Developer",
            "Data Analyst",
          ].map((role) => (
            <option key={role}>{role}</option>
          ))}
        </select>
      </div>

      <button
        className="w-full bg-blue-500 text-white py-2 rounded mb-4"
        onClick={handleFilter}
      >
        🔍 Apply Filters
      </button>

      {/* Job List */}
      <ul className="space-y-3">
        {filteredJobs.map((job, index) => (
          <React.Fragment key={index}>
            <li className="bg-green-100 p-4 rounded shadow">
              <p className="font-bold text-lg">{job["Job Title"]}</p>

              {job["Organization/Company Name"] && (
                <p className="text-sm text-gray-700">
                  🏢 {job["Organization/Company Name"]}
                </p>
              )}

              <p className="text-sm text-gray-700 flex items-center gap-1">
                <FaMapMarkerAlt /> {job["Location"]}
              </p>

              <p className="text-xs text-gray-600">
                📅 {job["Opening Date"]} → {job["Closing Date"]}
              </p>

              <button
                className="bg-blue-600 text-white px-4 py-1 rounded mt-2"
                onClick={() => window.open(job["Job Link"], "_blank")}
              >
                Apply Now
              </button>
            </li>

            {index % 3 === 2 && <MiddleAd key={`ad-${index}`} />}
          </React.Fragment>
        ))}
      </ul>
    </div>
  );
}
