import careers from '../assets/logos/Website Assest/careers.png'
import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
const Careers = () => {
    return (
      <section className="bg-white px-6 md:px-24 py-20">
        {/* Breadcrumb */}
        <Breadcrumb paths={[{ label: "Careers" }
    ]} />
  
        {/* Header grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
              Together, <br/>Let’s Build The Future Of Fintech !
            </h1>
            <p className="text-gray-600 text-lg mb-6">
              Join Bluestock Fintech to create disruptive fin-tech products, while working from anywhere!
            </p>
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-md font-medium hover:bg-indigo-700 transition">
              See Job Openings
            </button>
          </div>
  
          {/* Right Image (use your illustration) */}
          <div className="flex justify-center">
            <img
              src={careers}
              alt="Fintech Team Growth"
              className="w-full max-w-md"
            />
          </div>
        </div>
  
        {/* App Download Banner */}
        <div className="bg-blue-700 text-white mt-16 rounded-xl p-8 flex flex-col lg:flex-row items-center justify-between">
          {/* Left: Phone mockup */}
          <div className="flex items-center mb-6 lg:mb-0">
            <img
              src="src/assets/logos/Website Assest/footer-mockup.png"
              alt="App Preview"
              className="w-44  h-full mr-6"
            />
            <div className='px-20'>
              <p className="text-yellow-400 text-2xl font-bold mb-1">4.4 K+ </p>
              <p className="text-yellow-400 text-xl font-bold mb-1">DOWNLOADS</p>
             
            </div>
          
       
  
          <div className="flex flex-col   space-y-2">
          <p className="text-white text-3xl font-medium">Enjoy Free Learning, Analytics Club</p>
              <p className="text-white text-sm">Get the link to download the App</p>
          {/* QR code */}
          {/* <div className='flex'>
            <input type='text' className='rounded-xl '/>
          <button className="bg-white text-blue-700 font-semibold px-4 py-2 rounded-xl">
            Send App Link
          </button>
          </div> */}
          <div className='p-2 flex flex-row gap-20 '>
          <img
            src="src/assets/logos/Website Assest/app-qr.png"
            alt="QR Code"
            className="w-24 h-24"
          />

          {/* Store buttons */}
          <div className="flex flex-col  gap-4 p-5">
            <img src="src/assets/logos/Website Assest/google play download bar.png" alt="Google Play" className="w-29" />
            <img src="src/assets/logos/Website Assest/app store download bar.png" alt="App Store" className="w-29" />
          </div>

        </div>
         
        </div>
        </div>
      </div>
  
        {/* Footer note */}
        <p className="text-center text-gray-600 text-sm mt-10">
          All official communication with the HR team at Bluestock Fintech will be through hr@bluestock.in
        </p>
      </section>
    );
  };
  
  export default Careers;
  