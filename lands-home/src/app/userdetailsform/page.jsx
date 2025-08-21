"use client";
import React, { useState } from "react";
import HeaderLogo from "../authentication/HeaderLogo/page";
import ImageHero from "../authentication/ImageHero/page";
import { useRouter } from 'next/navigation'
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import HeroSection from "../component/HeroSection";

export default function UserDetailsForm({ onClose }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const router = useRouter();

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log({ fullName, email, phone, city });
  //   alert("Details submitted successfully!");
  //   router.push("/myprofile")
  //   onClose && onClose();
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await fetch("http://localhost:5000/user-details", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, phone, city }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to save user details");
      }

      alert("Details submitted successfully!");
      setFullName("");
      setEmail("");
      setPhone("");
      setCity("");
      onClose && onClose();
      router.push("/myprofile")
    } catch (err) {
      console.error("Error saving user:", err);
      alert(err.message || "Something went wrong, try again.");
    }
  };

  const handleClose = () => {
    router.push("/"); 
  };

  return (
    
    <>
        <Navbar />
        <HeroSection />
        <div  className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-md z-50 ">
    <div
      role="dialog"
      className="
 fixed left-1/2 top-1/2 z-[999] max-h-[90vh] overflow-y-auto
 -translate-x-1/2 -translate-y-1/2 p-4 sm:p-6 shadow-lg duration-200
 animate-in fade-in zoom-in slide-in-from-left-1/2 slide-in-from-top-[48%]
 rounded-xl md:rounded-3xl w-[90%] sm:w-[88%] h-[85%] sm:h-[92%]
 max-w-7xl bg-white
 "
    >
      {/* Close Button */}
      <button
        onClick={handleClose}
        className="absolute top-2 right-4 text-xl font-bold text-gray-500 hover:text-black z-50"
        aria-label="Close"
      >
        &times;
      </button>
      {/* Header with Logo */}
      <div className="h-[8%] min-h-[60px]">
        <HeaderLogo />
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-[6%] h-[90%] pt-4">
        {/* Left Panel - Form */}
        <div className="w-full lg:w-[45%] flex flex-col justify-center px-2 sm:px-4 lg:px-9 lg:pr-11">
          <div className="max-w-md mx-auto w-full space-y-6 sm:space-y-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#252828]">
              Enter your details
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm mb-1">Enter your name</label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#004449]"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm mb-1">
                  Enter your email address (optional)
                </label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#004449]"
                  />
                  <button
                    type="button"
                    className="border border-gray-300 rounded-md px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Verify
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm mb-1">Phone</label>
                <input
                  type="tel"
                  placeholder="+91 12345-67890"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#004449]"
                />
              </div>
              {/* City */}
              <div>
                <label className="block text-sm mb-1">City</label>
                <input
                  type="text"
                  placeholder="City, State"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#004449]"
                />
              </div>
              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#7a9b9b] text-white py-2 rounded-md hover:opacity-90"
              >
                Done
              </button>
            </form>
          </div>
        </div>

        {/* Right Panel */}
        <div className="hidden lg:block w-full lg:w-[55%] relative rounded-xl overflow-hidden">
          <ImageHero />
        </div>
      </div>
    </div>
    </div>
     <Footer />
        </>
  );
}
