import React, { useEffect, useState } from 'react';
import axios from 'axios';
import logo from '../assets/logos/logo.png';
import UpcomingIpoCarousel from './carousel/UpcomingIpoCarousel';
import OngoingIPO from './carousel/OngoingIPO';
import NewListedIpo from './carousel/NewListedIPO';
import { Link } from 'react-router-dom';
import FaqAccordion from '../components/FaqAccordion';
import Breadcrumb from '../components/Breadcrumb';
import { fetchIPOs } from '@/api/ipoApi';

export default function IPOHomePage() {
  const [ipoList, setIpoList] = useState([]);

  useEffect(() => {
    fetchIPOs()
      .then(response => {
        setIpoList(response.data);
      })
      .catch(error => {
        console.error('Error fetching IPO list:', error);
      });
  }, []);

  return (
    <div data-aos="fade-up" className=" font-poppins bg-[#f8f9fd] min-h-screen p-6 m-10 max-w-8xl mx-auto text-lg">
      
      {/* Breadcrumbs */}
      <Breadcrumb paths={[{ label: "IPO" }]} />
     

      {/* IPO Header */}
     {/* IPO Header */}
     <div className="   grid md:grid-cols-2 gap-12 items-center">
        <div>
         
          <h1 className="text-4xl md:text-4xl font-bold mt-4 ">
            IPO <br />
        
          </h1>
          <p className="mt-4 text-sm text-gray-600">
          Following is the list of Companies for IPO as of today.
          </p>
        
        </div>
        {/* <div className=" h-64 md:h-50 rounded-xl">
          <img
            src="src/assets/logos/Website Assest/ipo.png"
            alt="Hero"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div> */}
      </div>
      <div className="bg-[#f8f9fd] min-h-screen p-6 m-10 max-w-8xl mx-auto text-lg">

      
      {/* Carousels */}
      <UpcomingIpoCarousel ipoList={ipoList} />
      <section data-aos="fade-up" className="mt-10 bg-white p-6 rounded shadow text-center max-w-4xl mx-auto">
        <div className="flex justify-center items-center gap-2 mb-2">
          <img src={logo} alt="Bluestock Logo" className="h-7" />
          <span className="text-xl font-bold text-gray-900">BLUESTOCK</span>
        </div>
        <h3 className="font-semibold text-xl mb-2 py-5">Applying for this IPO?</h3>
        <p className="text-gray-600 mb-4">
          The way you compare & invest in only the best IPO, let us help you get started by comparing and selecting the best Demat account. Open your Demat account now to apply for your favourite IPO.
        </p>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-2xl hover:bg-blue-700 transition">
          Open a Demat Account
        </button>
      </section>
      <OngoingIPO />
      <NewListedIpo />

      {/* Promo Section */}
     

      {/* News and Analysis */}
      <section data-aos="fade-up" className="font-poppins  mt-10 grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow hover:shadow-lg transition-shadow duration-300">
          <h3 className="font-bold text-xl mb-3">IPO News</h3>
          <ul className="space-y-2 text-md text-gray-700">
            <li>
              <strong>BrainsBio Solutions files DRHP with SEBI</strong><br />
              <span className="text-gray-500 text-xs">9 Apr, 2024</span>
            </li>
            <li>
              <strong>Orissa Share Broking files DRHP with SEBI</strong><br />
              <span className="text-gray-500 text-xs">22 Mar, 2024</span>
            </li>
          </ul>
        </div>

        <div className="bg-white p-4 rounded shadow hover:shadow-lg transition-shadow duration-300">
          <h3 className="font-bold text-xl mb-3">IPO Analysis</h3>
          <ul className="space-y-2 text-md text-gray-700">
            <li>
              <strong>EquiTech Infratech India coming with IPO to raise ₹9.50 crore</strong><br />
              <span className="text-gray-500 text-xs">10 Mar, 2024</span>
            </li>
            <li>
              <strong>BYNACZ Envirocare coming with IPO to raise ₹6.02 crore</strong><br />
              <span className="text-gray-500 text-xs">8 Mar, 2024</span>
            </li>
            <li>
              <strong>Qualitek Labs coming with IPO to raise ₹9.14 crore</strong><br />
              <span className="text-gray-500 text-xs">7 Mar, 2024</span>
            </li>
          </ul>
        </div>
        
      </section>
</div>

      {/* FAQ */}
      <FaqAccordion />

    </div>
  );
}
