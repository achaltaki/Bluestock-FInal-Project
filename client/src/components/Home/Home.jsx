import React ,{useState} from 'react';
import { FaChartBar, FaVideo, FaBlog, FaCheckCircle } from 'react-icons/fa';
import { MdOutlinePlayCircleFilled } from 'react-icons/md';
import { Link } from 'react-router-dom';
import HighlightsSection from './HighlightsSection';
import OnTheGoSection from './OnTheGoSection';
import MarketMovers from './MarketMovers';
import CompareBrokers from './CompareBrokers';
import { FiSend } from 'react-icons/fi';
import careers from '../../assets/logos/Website Assest/careers.png'

const Home = () => {
  const [phone, setPhone] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone.match(/^\d{10}$/)) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }

    // Replace with your logic (e.g., send to backend or Firebase)
    console.log('Phone number submitted:', phone);
  };
  return (
    <div data-aos="fade-up" className=" bg-white pt-20 text-gray-800">

      {/* Hero Section */}
      <section className="bg-white px-6 md:px-20 py-12 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">App 2.0</span>
          <h1 className="font-sans text-xl md:text-5xl font-bold mt-4 leading-tight">
            Free & Open <br />
            Stock Market Analytics <br />
            For GenZ
          </h1><div></div>
          <p className=" font-poppins mt-4 text-sm text-gray-600">
            Thousands of investors and learners use Bluestock for IPO research, analytics and mobile-ready tools—regularly.
          </p>
          <div className="mt-6 flex items-center space-x-3">
          <form
        onSubmit={handleSubmit}
        className="flex items-center bg-white shadow-md rounded-lg overflow-hidden w-full max-w-md"
      >
        <span className="px-4 text-gray-600 font-medium">+91</span>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter mobile number"
          className="font-poppins flex-1 px-2 py-3 text-sm border-none outline-none"
          maxLength={10}
          pattern="\d*"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3"
        >
          <FiSend className="text-xl" />
        </button>
      </form>
          </div>
        </div>
        <div className=" bg-white h-64 md:h-80 rounded-xl">
          <img
            src={careers}
            alt="Hero"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </section>

    {/* Bluestock Highlights */}
   <HighlightsSection data-aos="fade-up"/>
   <OnTheGoSection data-aos="fade-up"/>

{/* Testimonials */}
<section data-aos="fade-up" className="font-poppins py-16 bg-white px-6 md:px-20 text-center">
  <h2 className="text-2xl font-bold mb-10">What do our users say?</h2>
  <div className="grid md:grid-cols-3 gap-6 text-left">
    {[
      {
        name: 'Venkatesh',
        comment:
          'Excellent app with fantastic UI & simple UX. He gets into great detail to explain IPOs & market movements.'
      },
      {
        name: 'Sarthak',
        comment:
          'Bluestock app provides user-friendly interface for clean design and insightful information.'
      },
      {
        name: 'Sakshi',
        comment:
          'The stock chart learning & experience enhanced my knowledge of investing and trading.'
      }
    ].map((user, idx) => (
      <div key={idx} data-aos="fade-up" className="bg-gray-50 p-6 rounded-xl shadow">
        <p className="text-sm text-gray-700 mb-4">"{user.comment}"</p>
        <p className="font-semibold text-sm text-blue-700">- {user.name}</p>
      </div>
    ))}
  </div>
</section>

{/* Market Movers */}
<MarketMovers data-aos="fade-up"/>

{/* Broker Comparison */}
<CompareBrokers data-aos="fade-up"/>
    </div>
  );
};

export default Home;
