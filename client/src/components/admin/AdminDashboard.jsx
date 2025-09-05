import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { FaArrowUp } from 'react-icons/fa';

const AdminDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/dashboard`)
      .then(response => {
        console.log("DASHBOARD RESPONSE:", response.data);
        setData(response.data);
      })
      .catch(error => console.error('Error fetching dashboard data', error));
  }, []);

  if (!data) {
    return <div className="p-8">Loading...</div>;
  }

  const { ipoDashboardIndia, quickLinks, mainBoardIpo } = data;

  return (
    <div className="p-5 min-h-screen bg-white">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">Dashboard</h1>

      <div className="py-5 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* IPO Dashboard India */}
       {/* IPO Dashboard India */}
{/* IPO Dashboard India */}
<div className="relative h-64">
  <h2 className="text-gray-800 font-semibold mb-4">IPO Dashboard India</h2>

  <div className="pt-16  flex items-end justify-start">
    <br/><br/><br/><br/><br/><br/><br/><br/> 
       <div className=" pt-16 relative w-full h-full flex items-center justify-start">
    {[
  { value: ipoDashboardIndia.inGain, color: 'bg-blue-300', label: 'IPO in Gain' },
  { value: ipoDashboardIndia.inLoss, color: 'bg-green-300', label: 'IPO in Loss' },
  { value: ipoDashboardIndia.total, color: 'bg-[#F05252]', label: 'Total IPO' },
]
  .sort((a, b) => a.value - b.value)
  .map((item, index, array) => {
    const max = Math.max(...array.map(i => i.value));
    const scale = 1 + (item.value / max) * 1.2;
    const size = `${6 * scale}rem`;
    const fontSize = `${1.1 + (item.value / max) * 0.7}rem`;

    const positions = [
      { bottom: '3rem', left: '0rem' },  // increased gap here
      { bottom: '8rem', left: '0rem' },  // more gap
      { bottom: '2rem', right: '0rem' }  // shifted right circle more right
    ];

    return (
      <div
        key={index}
        className={`absolute ${item.color} rounded-full shadow-md flex flex-col items-center justify-center text-white font-bold text-center px-2`}
        style={{
          width: size,
          height: size,
          fontSize,
          ...positions[index]
        }}
      >
        <div>{item.value}</div>
        <div className="text-xs font-medium">{item.label}</div>
      </div>
    );
  })}
  </div>

   
  


          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:border-l lg:border-r lg:border-gray-100 px-4 gap-30">
          <h2 className="text-gray-800 font-semibold mb-4">Quick Links</h2>
          
          <ul className="py-8 space-y-3 text-sm text-black-600 font-medium">
            {quickLinks.map((link, index) => (
              <li key={index} className="pb-4 border-b border-gray-300 lg:w-64 flex items-center space-x-2">
                <img src={link.logoUrl} alt={link.name} className="w-6 h-6 rounded" />
                <a href={link.url} className="hover:underline" target="_blank" rel="noopener noreferrer">
                  {link.name}
                </a>
                <span className="ml-auto text-xs text-blue-400">Visit Now</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Main Board IPO */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-gray-800 font-semibold">Main Board IPO</h2>
            <button className="text-sm text-blue-500 hover:underline">View Report</button>
          </div>

          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Upcoming', value: mainBoardIpo.upcoming },
                    { name: 'New Listed', value: mainBoardIpo.newListed },
                    { name: 'Ongoing', value: mainBoardIpo.ongoing }
                  ]}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={50}
                  paddingAngle={3}
                >
                  <Cell fill="#6366f1" />
                  <Cell fill="#a5b4fc" />
                  <Cell fill="#e0e7ff" />
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#4338ca',
                    color: 'white',
                    borderRadius: '6px',
                    border: 'none'
                  }}
                  formatter={(value, name) => [`${value}`, `IPO ${name}`]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

        <div className="flex justify-around items-center mt-4 text-xs text-gray-700">
  <div className="flex items-center space-x-1">
    <span className="w-3 h-3 rounded-full bg-indigo-600"></span>
    <span>Upcoming:</span>
    <span className="font-semibold">{mainBoardIpo.upcoming}</span>
  </div>

  <div className="flex items-center space-x-1">
    <span className="w-3 h-3 rounded-full bg-indigo-300"></span>
    <span>New Listed:</span>
    <span className="font-semibold">{mainBoardIpo.newListed}</span>
  </div>

  <div className="flex items-center space-x-1">
    <span className="w-3 h-3 rounded-full bg-indigo-100"></span>
    <span>Ongoing:</span>
    <span className="font-semibold">{mainBoardIpo.ongoing}</span>
  </div>
</div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
