import React from "react";

export default function Footer() {
  return (
    <footer className="fixed w-full bg-white mt-2 px-10 flex flex-col md:flex-row justify-between items-center  border-gray-200 bottom-0">
      {/* Left: Policy Links */}
      <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-2 text-sm text-[#003333] ">
        <a href="/privacy-policy">Privacy Policy</a>
        <span>|</span>
        <a href="/terms">Terms & Conditions</a>
        <span>|</span>
        <a href="/gdpr">GDPR</a>
        <span>|</span>
        <a href="/refund">Refund Policies</a>
        <span>|</span>
        <a href="/disclaimer">Disclaimer</a>
      </div>

      {/* Right: Social Icons */}
      {/* <div className="flex gap-3 mt-3 md:mt-0">
        <a
          href="#"
          className="w-9 h-9 rounded-full bg-[#004d4d] flex items-center justify-center text-white hover:bg-[#006666] transition"
        >
          <FaFacebookF />
        </a>
        <a
          href="#"
          className="w-9 h-9 rounded-full bg-[#004d4d] flex items-center justify-center text-white hover:bg-[#006666] transition"
        >
          <FaTwitter />
        </a>
        <a
          href="#"
          className="w-9 h-9 rounded-full bg-[#004d4d] flex items-center justify-center text-white hover:bg-[#006666] transition"
        >
          <FaLinkedinIn />
        </a>
        <a
          href="#"
          className="w-9 h-9 rounded-full bg-[#004d4d] flex items-center justify-center text-white hover:bg-[#006666] transition"
        >
          <FaInstagram />
        </a> */}
      {/* </div> */}
    </footer>
  );
}
