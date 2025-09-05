import React from "react";
import angelone from '../../assets/logos/Website Assest/angelone-logo.png'
import zero from '../../assets/logos/Website Assest/zero.png'
import ipo from '../../assets/logos/Website Assest/ipo.png'



const CompareBrokers = () => {
  return (
    <section className="bg-[#EFFFFD] py-16 px-4 md:px-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left content */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Compare and choose</h3>
          <h2 className="text-3xl md:text-4xl font-bold text-[#3B44F6] mb-8">
            Best Stock Broker for you
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            {/* Broker 1 Dropdown */}
            <div className="bg-white rounded-xl border shadow px-4 py-3 flex items-center w-full sm:w-60">
              <img src={angelone} alt="Angel One" className="h-6 w-6 mr-3" />
              <span className="text-sm font-medium">Angel One</span>
              <span className="ml-auto text-gray-400">▼</span>
            </div>

            {/* Broker 2 Dropdown */}
            <div className="bg-white rounded-xl border shadow px-4 py-3 flex items-center w-full sm:w-60">
              <img src={zero} alt="Zerodha" className="h-6 w-6 mr-3" />
              <span className="text-sm font-medium">Zerodha</span>
              <span className="ml-auto text-gray-400">▼</span>
            </div>
          </div>

          {/* Compare Button */}
          <button className="bg-[#3B44F6] text-white px-8 py-2 rounded-md shadow hover:bg-blue-700 transition">
            Compare
          </button>
        </div>

        {/* Right image */}
        <div className="flex-1">
          <img
            src={ipo}
            alt="Compare Illustration"
            className="w-full max-w-md mx-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default CompareBrokers;
