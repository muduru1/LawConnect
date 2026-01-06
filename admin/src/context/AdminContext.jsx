// /* eslint-disable no-unused-vars */
// import axios from "axios";
// import { createContext, useState } from "react";
// import { toast } from "react-toastify";

// export const AdminContext = createContext();



// const AdminContextProvider = (props) => {
//   const [aToken, setAToken] = useState(localStorage.getItem('aToken')? localStorage.getItem('aToken'):'');
//   const [lawyers, setLawyers] = useState([])
//   const [appointments, setAppointments] = useState([])
//   const [dashData, setDashData] = useState(false)


//   const backendUrl = import.meta.env.VITE_BACKEND_URL
//   // const getAllLawyers = async () => {
//   //   try {
//   //     const {data} = await axios.post(backendUrl + '/api/admin/all-lawyers' , {}, {headers: {aToken}} )
//   //     if (data.success) {
//   //       setLawyers(data.lawyers)
//   //       console.log(data.lawyers)
//   //     } else {
//   //       toast.error(data.message)
//   //     }
//   //   } catch (error) {
//   //     toast.error(error.message)
//   //   }
//   // }
//   // ===============================
//   // GET ALL LAWYERS ✅ FIXED
//   // ===============================
//   const getAllLawyers = async () => {
//     try {
//       const { data } = await axios.post(
//         backendUrl + "/api/admin/all-lawyers",
//         {},
//         {
//           headers: {
//             Authorization: `Bearer ${aToken}`, // 🔴 THIS WAS MISSING / WRONG
//           },
//         }
//       );

//       if (data.success) {
//         setLawyers(data.lawyers);
//       }
//     } catch (error) {
//       console.error("GET ALL LAWYERS ERROR:", error.response?.data || error.message);
//     }
//   };

//   const changeAvailability = async (lawId) => {
//     try {

//       const {data} = await axios.post(backendUrl + '/api/admin/change-availability' , {lawId}, {headers: {aToken}} )
//       if (data.success) {
//         toast.success(data.message)
//         getAllLawyers()
//       } else{
//         toast.error(data.message)
//       }
      
//     } catch (error) {
//       toast.error(error.message)
      
//     }
//   }

//   const getAllAppointments = async () => {
//     try {

//       const {data} = await axios.get(backendUrl + '/api/admin/appointments' , {headers: {aToken}} )
//       if (data.success) {
//         setAppointments(data.appointments)
//         console.log(data.appointments)
//       } else{
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   const cancelAppointment = async (appointmentId) => {
//     try {

//       const {data} = await axios.post(backendUrl + '/api/admin/cancel-appointment' , {appointmentId}, {headers: {aToken}} )
//       if (data.success) {
//         toast.success(data.message)
//         getAllAppointments()
//       } else{
//         toast.error(data.message)
//       }
      
//     } catch (error) {
//       toast.error(error.message)
//       console.log(error)
//     }
//   }


//   const getDashData = async () => {
//     try {

//       const {data} = await axios.get(backendUrl + '/api/admin/dashboard' , {headers: {aToken}} )
//       if (data.success) {
//         setDashData(data.dashData)
//         console.log(data.dashData)
//         } else{
//           toast.error(data.message)
//         }
      
//     } catch (error) {
//       toast.error(error.message)
//       console.log(error)
//     }
//   }



//   const value ={
//     aToken,setAToken, backendUrl, lawyers, getAllLawyers, changeAvailability, appointments,setAppointments, getAllAppointments, cancelAppointment, dashData, getDashData
//   }

//   return (
//     <AdminContext.Provider value={value}>
//       {props.children}
//     </AdminContext.Provider>
//   );

// };

// export default AdminContextProvider






















/* eslint-disable no-unused-vars */
import axios from "axios";
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const AdminContext = createContext();

const AdminContextProvider = (props) => {
  const [aToken, setAToken] = useState(
    localStorage.getItem("aToken") || ""
  );
  const [lawyers, setLawyers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [dashData, setDashData] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // ===============================
  // COMMON ADMIN HEADERS ✅
  // ===============================
  const adminHeaders = {
    headers: {
      Authorization: `Bearer ${aToken}`,
    },
  };

  // ===============================
  // GET ALL LAWYERS ✅ FIXED
  // ===============================
  const getAllLawyers = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/all-lawyers",
        {},
        adminHeaders
      );

      if (data.success) {
        setLawyers(data.lawyers);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(
        "GET ALL LAWYERS ERROR:",
        error.response?.data || error.message
      );
      toast.error("Failed to load lawyers");
    }
  };

  // ===============================
  // CHANGE AVAILABILITY ✅ FIXED
  // ===============================
 const changeAvailability = async (lawId) => {
   try {
     const { data } = await axios.post(
       backendUrl + "/api/admin/change-availability",
       { lawId },
       {
         headers: {
           Authorization: `Bearer ${aToken}`,
         },
       }
     );

     if (data.success) {
       toast.success(data.message);
       getAllLawyers();
     }
   } catch (error) {
     console.error(
       "CHANGE AVAILABILITY ERROR:",
       error.response?.data || error.message
     );
   }
 };


  // ===============================
  // GET ALL APPOINTMENTS ✅ FIXED
  // ===============================
  const getAllAppointments = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/admin/appointments",
        adminHeaders
      );

      if (data.success) {
        setAppointments(data.appointments);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to load appointments");
    }
  };

  // ===============================
  // CANCEL APPOINTMENT ✅ FIXED
  // ===============================
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/cancel-appointment",
        { appointmentId },
        adminHeaders
      );

      if (data.success) {
        toast.success(data.message);
        getAllAppointments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to cancel appointment");
    }
  };

  // ===============================
  // DASHBOARD DATA ✅ FIXED
  // ===============================
  const getDashData = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/admin/dashboard",
        adminHeaders
      );

      if (data.success) {
        setDashData(data.dashData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to load dashboard");
    }
  };

  const value = {
    aToken,
    setAToken,
    backendUrl,
    lawyers,
    getAllLawyers,
    changeAvailability,
    appointments,
    getAllAppointments,
    cancelAppointment,
    dashData,
    getDashData,
  };

  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
