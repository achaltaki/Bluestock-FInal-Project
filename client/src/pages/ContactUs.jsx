import React from "react";
import Breadcrumb from "../components/Breadcrumb";
const ContactUs = () => {
  return (
    <div className="w-full flex flex-col  px-5 py-20 bg-white text-gray-800">
       <Breadcrumb paths={[{ label: "Contact" }
    ]} /> 
      {/* Header */}
      <h2 className="text-2xl md:text-3xl font-semibold mb-10 text-center">
        How Can We Help You ?
      </h2>

      {/* Contact Cards */}
      <div className="  justify-between items-center  w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        
        {/* Email Card */}
        <div className="border justify-center rounded-lg p-6 shadow hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">Email us</h3>
          <p className="mb-4 text-sm text-gray-600">
            One of our agents will respond at the earliest
          </p>
          <a
            href="mailto:hello@bluestock.in"
            className="flex items-center justify-between text-indigo-600 font-medium border border-indigo-100 p-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 transition"
          >
            hello@bluestock.in
            <span className="text-xl">→</span>
          </a>
        </div>

        {/* Chat Card */}
        <div className="border rounded-lg p-6 shadow hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">Chat us</h3>
          <p className="mb-4 text-sm text-gray-600">
            Available from 8:00AM to 5:00PM
          </p>
          <button className="flex items-center justify-between text-indigo-600 font-medium border border-indigo-100 p-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 transition">
            Open Chat
            <span className="text-xl">→</span>
          </button>
        </div>
      </div>

      {/* Community CTA */}
      <div className="w-full bg-indigo-500 text-white rounded-xl p-10 text-center mb-16">
        <h3 className="text-xl md:text-2xl font-bold mb-2">
          Interact With Us in Our Active Community
        </h3>
        <p className="text-sm mb-6 max-w-xl mx-auto">
          Ask questions or discuss anything related to investing or trading in the most active trading & investing community
        </p>
        <button className="bg-black text-white px-6 py-2 rounded-full hover:opacity-90">
          JOIN NOW
        </button>
      </div>

      {/* QR Code Section */}
      <div className="flex flex-col items-center space-y-2">
        <h4 className="text-sm font-semibold">Download Bluestock Mobile App</h4>
        {/* QR Image */}
        <img
          src="src/assets/logos/Website Assest/app-qr.png"
          alt="QR Code"
          className="w-32 h-32 object-contain"
        />
        {/* App Store Icons */}
        {/* <div className="flex space-x-2 mt-2">
          <img
            src="src/assets/logos/Website Assest/app store download bar.png"
            alt="Google Play"
            className="w-8 h-8"
          />
          <img
            src="/path/to/apple-store-icon.png"
            alt="Apple Store"
            className="w-8 h-8"
          />
        </div> */}
      </div>
    </div>
  );
};

export default ContactUs;
