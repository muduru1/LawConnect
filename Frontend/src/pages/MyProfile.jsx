// pls when i was click on my Profile will enter but shows empty space why see my MyProfile.jsx here "
// /* eslint-disable no-unused-vars */
// // eslint-disable-next-line no-unused-vars
// import React, {useContext, useState } from "react";
// import { AppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { data } from "react-router-dom";


// const MyProfile = () => {
  
//   const {userData,setUserData, token, backendUrl, loadUserProfileData} = useContext(AppContext);

//   const [isEdit, setIsEdit] = useState(false);
//   const [image, setImage] = useState(false);

//   const updateUserProfileData = async () => {
//     try {

//       const formData = new FormData();
//       formData.append('name', userData.name);
//       formData.append('phone', userData.phone);
//       formData.append('address', JSON.stringify(userData.address));
//       formData.append('dob', userData.dob);
//       formData.append('gender', userData.gender);

//       image && formData.append('image', image);

//       const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, { headers: { token } });
//       if (data.success) {
//         toast.success(data.message);
//         await loadUserProfileData();
//         setIsEdit(false);
//         setImage(false);
//       } else {
//         toast.error(data.message);
//       }
      
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   }

//   return userData && (
//     <div className="max-w-lg flex flex-col gap-2 text-sm">
//       {
//         isEdit
//         ? <label htmlFor="image">
//           <div className="inline-block relative cursor-pointer">
//             <img className="w-36 rounded opacity-75" src={image ? URL.createObjectURL(image) : userData.image} alt="" />
//             <img className="w-10 absolute bottom-12 right-12" src={image ? '' : assets.upload_icon} alt="" />
//           </div>
//           <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden/>
//         </label>
//         : <img className="w-36 rounded" src={userData.image} alt="" />
//       }


//       {
//         isEdit 
//           ? (<input className="bg-gray-50 text-3xl font-medium max-w-60 mt-4" type="text" value={userData.name} onChange={(e) => setUserData((prev) => ({ ...prev, name: e.target.value }))}/>) 
//           : (<p className="text-3xl font-medium text-neutral-800 mt-4">{userData.name}</p>)
//       }

//       <hr className="bg-zinc-400 h-[1px] border-none" />
//       <div>
//         <p className="text-neutral-500 underline mt-3">Contact Information</p>
//         <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
//           <p className="font-medium">Email:</p>
//           <p className="text-blue-500">{userData.email}</p>
//           <p className="font-medium">Phone:</p>
//           {
//             isEdit 
//               ? (<input className="bg-gray-100 max-w-52" type="text" value={userData.phone} onChange={(e) => setUserData((prev) => ({ ...prev, phone: e.target.value }))}/>) 
//               : (<p className="text-blue-400">{userData.phone}</p>)
//           }
//           <p className="font-medium">Address:</p>
//           {
//             isEdit 
//               ? ( <p><input className="bg-gray-50" onChange={(e) => setUserData((prev) => ({...prev, address: { ...prev.address, line1: e.target.value }}))} value={userData.address.line1} type="text"/>
//                     <br />
//                     <input className="bg-gray-50" onChange={(e) => setUserData((prev) => ({...prev, address: { ...prev.address, line2: e.target.value }}))} value={userData.address.line2} type="text"/>
//                   </p>
//                   ) 
//                   : (<p className="text-gray-500">
//                       {userData.address.line1}
//                       <br />
//                       {userData.address.line2}
//                     </p> 
//                     )
//             }
//         </div>
//       </div>
//       <div>
//         <p className="text-neutral-500 underline mt-3">Basic Information</p>
//         <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
//           <p className="font-medium">Gender:</p>
//           {
//             isEdit 
//               ? (
//                  <select className="max-w-20 bg-gray-100" onChange={(e) => setUserData((prev) => ({ ...prev, gender: e.target.value }))}value={userData.gender}>
//                   <option value="Male">Male</option>
//                   <option value="Female">Female</option>
//                 </select>) 
//               : (<p className="text-gray-400">{userData.gender}</p>)
//           }
//           <p className="font-medium">Birth Date:</p>
//           {
//             isEdit 
//               ? ( <input className="bg-gray-100 max-w-28" onChange={(e) => setUserData((prev) => ({ ...prev, dob: e.target.value }))} value={userData.dob} type="date"/>) 
//               : (<p className="text-gray-400">{userData.dob}</p>)
//           }
//         </div>
//       </div>
//       <div className="mt-10">
//         {
//           isEdit 
//             ? (<button className="border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all" onClick={updateUserProfileData}>Save</button>) 
//             : (<button className="border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all" onClick={() => setIsEdit(true)}>Edit</button>)
//         }
//       </div>
//     </div>
//   );
// };

// export default MyProfile;"
















/* eslint-disable no-unused-vars */
import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const MyProfile = () => {
  const {
    userData,
    setUserData,
    token,
    backendUrl,
    loadUserProfileData,
  } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(null);

  // 🔒 Not logged in
  if (!token) {
    return (
      <p className="text-center mt-20 text-gray-500">
        Please login to view your profile.
      </p>
    );
  }

  // ⏳ Loading profile
  if (!userData) {
    return (
      <p className="text-center mt-20 text-gray-500">
        Loading profile...
      </p>
    );
  }

  // ✅ Safe defaults
  const safeAddress = userData.address || { line1: "", line2: "" };

  // 🔄 Update profile
  const updateUserProfileData = async () => {
    try {
      const formData = new FormData();
      formData.append("name", userData.name || "");
      formData.append("phone", userData.phone || "");
      formData.append("address", JSON.stringify(safeAddress));
      formData.append("dob", userData.dob || "");
      formData.append("gender", userData.gender || "");

      if (image) {
        formData.append("image", image);
      }

      const { data } = await axios.post(
        `${backendUrl}/api/user/update-profile`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success(data.message || "Profile updated");
        await loadUserProfileData();
        setIsEdit(false);
        setImage(null);
      } else {
        toast.error(data.message || "Update failed");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while updating profile");
    }
  };

  return (
    <div className="max-w-lg flex flex-col gap-3 text-sm">

      {/* PROFILE IMAGE */}
      {isEdit ? (
        <label htmlFor="image">
          <div className="inline-block relative cursor-pointer">
            <img
              className="w-36 rounded opacity-80"
              src={
                image
                  ? URL.createObjectURL(image)
                  : userData.image || assets.profile_icon
              }
              alt="Profile"
            />
            <img
              className="w-10 absolute bottom-12 right-12"
              src={assets.upload_icon}
              alt="Upload"
            />
          </div>
          <input
            id="image"
            type="file"
            hidden
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </label>
      ) : (
        <img
          className="w-36 rounded"
          src={userData.image || assets.profile_icon}
          alt="Profile"
        />
      )}

      {/* NAME */}
      {isEdit ? (
        <input
          className="bg-gray-50 text-3xl font-medium max-w-60 mt-4"
          value={userData.name || ""}
          onChange={(e) =>
            setUserData((prev) => ({ ...prev, name: e.target.value }))
          }
        />
      ) : (
        <p className="text-3xl font-medium text-neutral-800 mt-4">
          {userData.name}
        </p>
      )}

      <hr className="bg-zinc-400 h-[1px] border-none" />

      {/* CONTACT INFO */}
      <div>
        <p className="text-neutral-500 underline mt-3">
          Contact Information
        </p>

        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3">
          <p>Email:</p>
          <p className="text-blue-500">{userData.email}</p>

          <p>Phone:</p>
          {isEdit ? (
            <input
              className="bg-gray-100 max-w-52"
              value={userData.phone || ""}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
          ) : (
            <p className="text-blue-400">{userData.phone}</p>
          )}

          <p>Address:</p>
          {isEdit ? (
            <div>
              <input
                className="bg-gray-50 mb-1"
                value={safeAddress.line1}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...safeAddress, line1: e.target.value },
                  }))
                }
              />
              <input
                className="bg-gray-50"
                value={safeAddress.line2}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...safeAddress, line2: e.target.value },
                  }))
                }
              />
            </div>
          ) : (
            <p className="text-gray-500">
              {safeAddress.line1}
              <br />
              {safeAddress.line2}
            </p>
          )}
        </div>
      </div>

      {/* BASIC INFO */}
      <div>
        <p className="text-neutral-500 underline mt-3">
          Basic Information
        </p>

        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3">
          <p>Gender:</p>
          {isEdit ? (
            <select
              className="bg-gray-100 max-w-24"
              value={userData.gender || ""}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, gender: e.target.value }))
              }
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          ) : (
            <p className="text-gray-400">{userData.gender}</p>
          )}

          <p>Birth Date:</p>
          {isEdit ? (
            <input
              type="date"
              className="bg-gray-100 max-w-32"
              value={userData.dob || ""}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, dob: e.target.value }))
              }
            />
          ) : (
            <p className="text-gray-400">{userData.dob}</p>
          )}
        </div>
      </div>

      {/* ACTION BUTTON */}
      <div className="mt-10">
        {isEdit ? (
          <button
            onClick={updateUserProfileData}
            className="border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEdit(true)}
            className="border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
