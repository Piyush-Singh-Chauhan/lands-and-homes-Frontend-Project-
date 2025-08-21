// 'use client';
// import React, { useState } from "react";
// import Link from "next/link";

// export default function DashboardLayout() {
//   const [firstName, setFirstName] = useState("");
// const [lastName, setLastName] = useState("");
// const [phone, setPhone] = useState("+91");
// const [email, setEmail] = useState("");
// const [address1, setAddress1] = useState("");
// const [address2, setAddress2] = useState("");
// const [state, setState] = useState("");
// const [city, setCity] = useState("");
// const [profileImage, setProfileImage] = useState(null);

// const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setProfileImage(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };


//   return (
//     <div className="flex h-screen bg-[#026c5f]">
//       {/* Sidebar */}
//       <aside className="w-64 bg-[#026c5f] text-white flex flex-col justify-between">
//         <div>
//           <div className="p-4 inline-block rounded">
//           <Link href="/" className="flex items-center">
//             <img src="/image/Logo.jpg" alt="Lands & Homes" className="w-36 bg-green" />
//             </Link>
//           </div>
//           <nav className="mt-4">
//             {[
//               "Home",
//               "My Profile",
//               "Shortlisted Properties",
//               "Contacted Agents",
//               "Saved Searches",
//               "Recent Activity",
//               "Requested Properties"
//             ].map((item, index) => (
//               <div
//                 key={index}
//                 className={`px-6 py-3 flex items-center cursor-pointer hover:bg-[#014d45] ${
//                   item === "My Profile" ? "bg-[#014d45] rounded-md" : ""
//                 }`}
//               >
//                 <span>{item}</span>
//               </div>
//             ))}
//             <div className="px-6 py-3 flex items-center justify-between">
//               <span>Notifications</span>
//               </div>
//           </nav>
//         </div>
//         <div className="p-6">
//           <button className="w-full bg-[#e4ede9] text-black px-4 py-2 rounded-md">
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto bg-white rounded-xl m-4 shadow-lg">
//         <h1 className="text-2xl font-semibold mb-6 text-white">My Profile</h1>

//         {/* Profile Card */}
//         <section className="bg-white rounded-lg shadow-lg p-6 mb-6">
//           <h2 className="text-lg font-medium mb-4">My Profile</h2>
//           <div className="flex items-center gap-6">
//           <label className="cursor-pointer flex flex-col items-center">
//             <div className="w-30 h-30 border border-gray-300 rounded-full mb-4 flex items-center justify-center text-gray-400 shadow-md">
//               {/* <span className="text-2xl">👤</span> */}
          
//               {profileImage ? (
//                     <img
//                       src={profileImage}
//                       alt="Profile"
//                       className="w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="w-full h-full mb-2 flex items-center justify-center text-xs text-gray-500 text-center">
//                       Click to upload photo
//                     </div>
//                   )}
//                 </div>
//                 <p className="text-xs text-gray-500 mb-4">
//                   Supported formats: JPEG, PNG, JPG
//                 </p>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   className="hidden"
//                   onChange={handleImageUpload}
//                 />
//               </label>
//             </div>
//             <div className="flex-1 grid grid-cols-2 gap-4">
//               <input
//                 type="text"
//                 placeholder="First Name"
//                 className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
//                 value={firstName}
//                 onChange={(e) => setFirstName(e.target.value)}
//               />
//               <input
//                 type="text"
//                 value={lastName}
//                 onChange={(e) => setLastName(e.target.value)}
//                 placeholder="Enter your last name"
//                 className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
//               />
//             </div>
//         </section>

//         {/* Contact Details */}
//         <section className="bg-white rounded-lg shadow-lg p-6 mb-6">
//           <h2 className="text-lg font-medium mb-4">Contact Details</h2>
//           <div className="grid grid-cols-2 gap-4">
//             <input
//               type="text"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               placeholder="+91 12344-56789"
//               className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
//             />
//             <input type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="email"
//             className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800" />
//           </div>
          
//         </section>

//         {/* Address Details */}
//         <section className="bg-white rounded-lg shadow-lg p-6">
//           <h2 className="text-lg font-medium mb-4">Address Details</h2>
//           <div className="grid grid-cols-2 gap-4">
//             <input
//               type="text"
//               value={address1}
//               onChange={(e) => setAddress1(e.target.value)}
//               placeholder="Address Line 01"
//               className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
//             />
//             <input
//               type="text"
//               value={address2}
//               onChange={(e) => setAddress2(e.target.value)}
//               placeholder="Address Line 02"
//               className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
//             />
//             <input
//               type="text"
//               value={city}
//               onChange={(e) => setCity(e.target.value)}
//               placeholder="City"
//               className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
//             />
//             <input
//               type="text"
//               value={state}
//               onChange={(e) => setState(e.target.value)}
//               placeholder="State"
//               className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
//             />
//             <input
//               type="text"
//               placeholder="PIN Code"
//               className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
//             />
//             <input
//               type="text"
//               placeholder="Landmark"
//               className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
//             />
//           </div>
//         </section>

//         {/* Submit Button */}
//         <div className="mt-6 flex justify-center">
//           <button className="w-80 text-white bg-[#026c5f] px-4 py-2 rounded-md font-semibold shadow-lg hover:shadow-xl transition">
//             Submit
//           </button>
//         </div>
//       </main>
//     </div>
//   );
// }

'use client';
import React, { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import Link from "next/link";

export default function MyProfile() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
const [phone, setPhone] = useState("+91");
const [email, setEmail] = useState("");
const [address1, setAddress1] = useState("");
const [address2, setAddress2] = useState("");
const [state, setState] = useState("");
const [city, setCity] = useState("");
const [profileImage, setProfileImage] = useState(null);
const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleLogout = () => {
    alert("You have been logged out!");
    setShowLogoutPopup(false);
    // yaha apna logout logic add karo (cookies clear, redirect, etc.)
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccessPopup(true);
  };

  return (
    <div className="flex h-screen bg-[#004449]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#004449] text-white flex flex-col ">
        <div>
          <div className="p-4 inline-block rounded">
          <Link href="/" className="flex items-center">
            <img src="/image/profilelogo.svg" alt="Lands & Homes" className="w-36 " />
            </Link>
          </div>
          <nav className="mt-4 reletive">
            {[
              { name: "Home", icon: "/image/home.svg" },
              { name: "My Profile", icon: "/image/profile.svg" },
              { name: "Shortlisted Properties", icon: "/image/shortlist.svg" },
              { name: "Contacted Agents", icon: "/image/shortlist.svg" },
              { name: "Saved Searches", icon: "/image/saved.svg" },
              { name: "Recent Activity", icon: "/image/activity.svg" },
              { name: "Requested Properties", icon: "/image/property.svg" },
              { name: "Notifications", icon: "/image/Notification.svg" },
            ].map((item, index) => (
              <div
                key={index}
                className={`px-6 py-5 flex items-center gap-6 cursor-pointer hover:bg-[#014d45] ${
                  item.name === "My Profile" ? "bg-[#014d45] rounded-md" : ""
                }`}
              >
                {/* Icon */}
                <img src={item.icon} alt={item.name} className="w-5 h-5" />

                {/* Text */}
                <span>{item.name}</span>
              </div>
            ))}
          </nav>
        </div>
        <div className="p-6">
          <button
            onClick={() => setShowLogoutPopup(true)}
            className="top-60 w-full bg-[#e4ede9] text-black px-4 py-2 rounded-md flex items-center justify-center gap-2"
          >
            <img src="/image/Logout.svg" alt="Logout" className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto bg-white rounded-xl m-4 shadow-lg">
        <h1 className="text-2xl font-semibold mb-6 text-white">My Profile</h1>

        {/* Profile Card */}
        <section className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-lg font-medium mb-4">My Profile</h2>
          <div className="flex items-center gap-6">
            <div className="w-30 h-30 border border-gray-300 rounded-full flex items-center justify-center text-gray-400 shadow-md">
              <span className="text-2xl">👤</span>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Enter your last name"
                className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
              />
            </div>
          </div>
        </section>

        {/* Contact Details */}
        <section className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-lg font-medium mb-4">Contact Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="+91 12344-56789"
              className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
            />
            <input
              type="email"
              placeholder="abcd@example.com"
              className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
            />
          </div>
        </section>

        {/* Address Details */}
        <section className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-lg font-medium mb-4">Address Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Address Line 01"
              className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
            />
            <input
              type="text"
              placeholder="Address Line 02"
              className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
            />
            <input
              type="text"
              placeholder="Telangana"
              className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
            />
            <input
              type="text"
              placeholder="Hyderabad"
              className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
            />
            <input
              type="text"
              placeholder="PIN Code"
              className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
            />
            <input
              type="text"
              placeholder="Landmark"
              className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
            />
          </div>
        </section>

        {/* Submit Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleSubmit}
            className="w-80 text-white bg-[#026c5f] px-4 py-2 rounded-md font-semibold shadow-lg hover:shadow-xl transition"
          >
            Submit
          </button>
        </div>
      </main>

      {/* Logout Popup */}
      {showLogoutPopup && (
        <div className=" fixed inset-0 flex items-center justify-center bg-opacity-50 backdrop-blur-sm z-50">
          <div className="bg-[#004449] border-2 border-[#004449] text-white rounded-lg p-12 w-88 h-58 shadow-xl text-center">
            {/* Top Center Image */}
            <div className="flex justify-center mb-4">
              <img src="/image/Logout.svg" alt="Logout" className="w-8 h-8 filter invert brightness-0" />
            </div>

            <h2 className="font-semibold mb-7">
              Are you sure you want to logout?
            </h2>
            <div className="flex justify-center gap-3 border-white">
              <button
                onClick={handleLogout}
                className="border border-gray-400 bg-white text-[#004449] px-4 py-2 rounded-md hover:bg-[#004449] hover:text-white "
              >
                Logout
              </button>
              <button
                onClick={() => setShowLogoutPopup(false)}
                className="border border-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-200 hover:text-[#004449]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup (Submit) */}
      {showSuccessPopup && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-10 rounded-lg shadow-lg w-[450px] text-center">
            <FaCheckCircle className="text-green-500 text-4xl mx-auto mb-4" />
            <p className="text-gray-700 mb-4">
              Your profile has been updated successfully. All changes have been
              saved and are now reflected in your account.
            </p>
            <button
              onClick={() => setShowSuccessPopup(false)}
              className="bg-[#004449] text-white px-16 py-2 rounded-md font-semibold"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}