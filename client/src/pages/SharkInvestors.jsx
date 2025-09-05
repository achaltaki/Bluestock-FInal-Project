import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
const investors = [
  {
    name: 'Rakesh Jhunjhunwala',
    image: 'src/assets/logos/Website Assest/Super Investor/Rakesh Jhunjhunwala.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Anil Goel',
    image: 'src/assets/logos/Website Assest/Super Investor/Anil Goel.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Ashish Dhawan',
    image: 'src/assets/logos/Website Assest/Super Investor/Ashish Dhawan.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Ashish Kacholia',
    image: 'src/assets/logos/Website Assest/Super Investor/Ashish Kacholia.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Dolly Rajeev Khanna',
    image: 'src/assets/logos/Website Assest/Super Investor/Dolly Rajeev Khanna.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Hemendra Kothari',
    image: 'src/assets/logos/Website Assest/Super Investor/HemendraKothari-removebg-preview.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Nemish Shah',
    image: 'src/assets/logos/Website Assest/Super Investor/Nemish_Shah-removebg-preview.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Porinju Veliyath',
    image: 'src/assets/logos/Website Assest/Super Investor/Porinju Veliyath.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Radhakishan Damani',
    image: 'src/assets/logos/Website Assest/Super Investor/Radhakishan Damani.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Sunil Singhania',
    image: 'src/assets/logos/Website Assest/Super Investor/Sunil Singhania.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Vijay Kedia',
    image: 'src/assets/logos/Website Assest/Super Investor/Vijay Kedia.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
  {
    name: 'Anil Goel',
    image: 'src/assets/logos/Website Assest/Super Investor/Anil Goel.png',
    description: 'His exciting involvement in the 90’s has reinvented st...',
  },
];

const SharkInvestors = () => {
  return (
    <div className="bg-[#f5f7ff] min-h-screen p-6 md:p-20">
          <Breadcrumb paths={[{ label: "Shark Investors" }
    ]} /> 
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">Shark Investors</h2>
          <p className="text-sm text-gray-500">Look into the portfolios of these Super Investors to find out their favourite stocks.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {investors.map((investor, index) => (
            <div key={index} className="bg-white rounded-xl shadow-xl border border-gray-100 p-4 flex flex-col items-center text-center">
              <img
                src={investor.image}
                alt={investor.name}
                className="w-full h-48 object-contain mb-4 bg-[#f0f3ff] rounded-xl"

              />
              <h3 className="text-md font-bold text-gray-800">{investor.name}</h3>
              <p className="text-sm text-gray-500 mt-2">{investor.description}</p>
              <button className="mt-4 bg-[#3e66ff] text-white text-sm px-4 py-1.5 rounded-full hover:bg-[#2e50d4] transition">
                View Holdings
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SharkInvestors;
