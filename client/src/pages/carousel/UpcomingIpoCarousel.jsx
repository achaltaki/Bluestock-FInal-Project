import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import axios from 'axios';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';

const UpcomingIpoCarousel = () => {
  const [ipos, setIpos] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/ipos?status=Upcoming`)
    .then(res => setIpos(res.data))
      .catch(err => console.error(err));
  }, []);
  

  return (
    <div data-aos="fade-up" className="font-poppins p-6 bg-[#f9f9ff]">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-2xl font-bold text-gray-900 py-4">Upcoming IPOs</h3>
        <Link to='/upcomingipo' className="text-sm text-white bg-blue-600 px-4 py-1.5 rounded-2xl hover:bg-blue-700 transition" >
          View All
        </Link>
      </div>

      <p className="text-gray-500 text-sm max-w-xl mb-6">
        Companies that have filed for an IPO with SEBI. Few details might be disclosed by the companies later on.
      </p>

      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        navigation
      >
        {ipos.map((ipo, index) => (
          <SwiperSlide key={index}>
            <div data-aos="fade-up" className="bg-white rounded-2xl shadow p-6 w-full max-w-md mx-auto flex flex-col justify-between h-full hover:shadow-2xl transition-shadow duration-300">
              {/* Logo & Name */}
              <div className="flex  items-center mb-6">
                <img src={ipo.logo} alt={ipo.name} className="h-20 w-20 object-contain mb-2" />
                <h2 className="text-lg font-bold text-blue-600 text-center px-5">{ipo.name}</h2>
              </div>

              {/* IPO Info Blocks */}
              <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-center text-sm text-gray-800">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Price Band</div>
                  <div className="text-base font-semibold ">₹{ipo.priceBand}</div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">Open Date</div>
                  <div className="text-base font-semibold">{ipo.openDate}</div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">Close Date</div>
                  <div className="text-base font-semibold">{ipo.closeDate}</div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">Issue Size</div>
                  <div className="text-base font-semibold">{ipo.issueSize}</div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">Issue Type</div>
                  <div className="text-base font-semibold">{ipo.issueType}</div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">Listing Date</div>
                  <div className="text-base font-semibold">{ipo.listingDate}</div>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 flex justify-center gap-4">
                <button className="px-4 py-1.5 border border-blue-600 text-blue-600 font-medium rounded-full hover:bg-blue-50 transition">
                  RHP
                </button>
                <button className="px-4 py-1.5 bg-red-500 text-white font-medium rounded-full hover:bg-red-600 transition">
                  DRHP
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default UpcomingIpoCarousel;
