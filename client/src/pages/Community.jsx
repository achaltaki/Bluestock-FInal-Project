import React from "react";
import { Link } from "react-router-dom";
import com from '../assets/logos/Website Assest/com.png'
import com2 from '../assets/logos/Website Assest/com2.png'

const Community = () => {
  return (
    <section data-aos="fade-up" className="bg-white py-20 px-6 md:px-20">
  {/* Breadcrumb route */}
  <div className="text-sm text-gray-500 mb-6">
    <Link to='/'>
    <span className="hover:underline cursor-pointer text-blue-600">Home</span></Link>
    <span className="mx-2">{'>'}</span>
    <span className="text-gray-700 font-medium">Community</span>
  </div>

  {/* Heading */}
  <div data-aos="fade-up" className="bg-white px-6 md:px-20 py-12 grid md:grid-cols-2 gap-12 items-center">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className=" text-sans text-3xl md:text-4xl font-bold text-gray-900 mb-4">
      The Most Active Community of <br />
      <span className="text-[#3B44F6]">Traders & Investors</span>
    </h2>

        {/* Subtext & CTA */}
        <p className="text-gray-600 max-w-xl mx-auto mb-6">
          Join now to interact with thousands of active traders and investors to exchange knowledge and build strong forums.
        </p>
        <button className="bg-[#3B44F6] text-white px-6 py-2 rounded-md shadow hover:bg-blue-700 transition">
          Join Our Community
        </button>
      </div>
      <div  data-aos="fade-up" className=" bg-white h-64 md:h-80 rounded-xl">
          <img
            src={com}
            alt="Hero"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </div>

      {/* Club Info Section */}
      <div data-aos="fade-up" className="mt-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800">
            Be a part of trading & investments club
          </h3>
          <ul className="text-gray-600 space-y-3">
            <li>✅ Rich environment for knowledge exchange</li>
            <li>✅ Stay connected about the latest stock moves</li>
            <li>✅ Access exclusive community events, webinars, and meet-ups</li>
          </ul>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gray-100 p-4 rounded-lg font-medium">Dynamic Discussions</div>
          <div className="bg-gray-100 p-4 rounded-lg font-medium">Expert Insights</div>
          <div className="bg-gray-100 p-4 rounded-lg font-medium">Real-Time Interaction</div>
        </div>
      </div>

      {/* Team Cares Section */}
      <div data-aos="fade-up" className="mt-20 text-center">
        <h3 className="text-3xl text-blue-900 font-bold text-gray-800 mb-2">Team Bluestock Cares</h3>
        <p className="text-gray-600 mb-6">Interact with our mentors to engage, clarify, and contribute.</p>
        <div className="flex flex-col md:flex-row justify-center items-start gap-6">
          <div className="bg-white shadow-md rounded-lg p-4 text-left max-w-sm">
            <p className="text-2xl font-bold text-gray-800 mb-2 ">📨 Interact With Our Experts</p>
            <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
              <li>Get real suggestions</li>
              <li>Raise issues or concerns</li>
              <li>Ask your questions</li>
            </ul>
          </div>
          <div className=" bg-white h-64 md:h-80 rounded-xl">
          <img
            src={com2}
            alt="Hero"
            className="w-50 h-full object-cover rounded-2xl"
          />
        </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
