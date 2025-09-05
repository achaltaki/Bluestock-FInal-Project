import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaStar, FaUser, FaFolderOpen } from 'react-icons/fa';
import { MdCheckCircle } from 'react-icons/md';

const AllBrokers = () => {
  const [brokers, setBrokers] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/brokers`)
    .then(res => setBrokers(res.data))
      .catch(err => console.error('Error fetching brokers:', err));
  }, []);

  return (
    <div  data-aos="fade-up" className="p-10 py-20 ">
      <h2 className="text-4xl font-bold mb-8 text-gray-800">
        Made <span className="text-green-500">toTrade</span>
      </h2>
      <div className="flex flex-col gap-6">
        {brokers.map((broker, index) => (
          <div data-aos="fade-up"
            key={index}
            className="rounded-xl shadow-lg p-6 flex justify-between items-start border gap-6"
            style={{
              backgroundColor: index % 2 === 1 ? '#fff4e6' : '#e8f0ff',
              borderColor: '#e0e0e0',
            }}
          >
            {/* Left Info Section */}
            <div className="flex flex-col gap-2 w-1/3">
              <h3 className="text-2xl font-bold text-gray-800">{broker.name}</h3>

              {/* Rating under name */}
              <div className="flex items-center text-yellow-400 text-base">
                {[...Array(Math.round(broker.rating || 0))].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Reviews & Accounts */}
              <div className="flex items-center gap-4 text-sm text-gray-700 mt-1">
                <span className="flex items-center gap-1">
                  <FaUser /> {broker.reviews} Reviews
                </span>
                <span className="flex items-center gap-1">
                  <FaFolderOpen /> {broker.accounts} Accounts
                </span>
              </div>

              {/* FREE Tag */}
              <div className="text-sm text-gray-600 mt-1 font-medium">
                Open Demat A/c for <span className="text-black font-bold">FREE</span>
              </div>

              {/* Buttons */}
              <div className="flex gap-2 mt-3">
                <a
                  href={broker.openAccountLink}
                  className="bg-black text-white text-xs px-4 py-2 rounded-md hover:bg-gray-900 transition"
                  target="_blank" rel="noopener noreferrer"
                >
                  Open A/C
                </a>
                <a
                  href={broker.learnMoreLink}
                  className="border border-gray-400 text-xs px-4 py-2 rounded-md hover:bg-gray-100 transition"
                  target="_blank" rel="noopener noreferrer"
                >
                  Learn More
                </a>
              </div>
            </div>

            {/* Middle Offerings & Charges */}
           {/* Middle Offerings & Charges */}
<div className="flex flex-col sm:flex-row gap-10 text-sm font-semibold text-gray-800 w-1/2">
  {/* Offerings */}
  <div className="flex py-5 flex-col gap-2">
    {broker.offerings.equity && (
      <div className="flex items-center gap-2 px-2 py-1  rounded-md">
        <MdCheckCircle className="text-green-600 text-lg" /> Equity
      </div>
    )}
    {broker.offerings.commodity && (
      <div className="flex items-center gap-2 px-2 py-1  rounded-md">
        <MdCheckCircle className="text-green-600 text-lg" /> Commodity
      </div>
    )}
    {broker.offerings.currency && (
      <div className="flex items-center gap-2 px-2 py-1  rounded-md">
        <MdCheckCircle className="text-green-600 text-lg" /> Currency
      </div>
    )}
    {broker.offerings.futures && (
      <div className="flex items-center gap-2 px-2 py-1  rounded-md">
        <MdCheckCircle className="text-green-600 text-lg" /> Futures
      </div>
    )}
    {broker.offerings.options && (
      <div className="flex items-center gap-2 px-2 py-1 rounded-md">
        <MdCheckCircle className="text-green-600 text-lg" /> Options
      </div>
    )}
  </div>

  {/* Charges */}
  <div className="flex flex-col gap-2">
    <div className="px-2 py-1  rounded-md">
      A/C Opening Charge: <br/>{broker.charges.accountOpening}
    </div>
    <div className="px-2 py-1  rounded-md">
      Maintenance Charge: <br/>{broker.charges.maintenance}
    </div>
    <div className="px-2 py-1  rounded-md">
      Delivery Brokerage: <br/>{broker.charges.deliveryBrokerage}
    </div>
    <div className="px-2 py-1  rounded-md">
      Intraday Brokerage: <br/>{broker.charges.intradayBrokerage}
    </div>
  </div>
</div>


            {/* Right Logo */}
            <div className="w-40 h-40">
              <img
                src={broker.logoUrl}
                alt={`${broker.name} logo`}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllBrokers;
