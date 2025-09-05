import React from "react";

const products = [
    {
      title: "Bluestock IPO",
      desc: "Be the first to apply for IPOs and track bids across the NSE and BSE.",
    },
    {
      title: "Bluestock IPO",
      desc: "Be the first to sign up for IPOs and find tools to win the NSE and BSE.",
    },
    {
      title: "Bluestock IPO",
      desc: "The best way to apply for IPOs and track bids across NSE and BSE.",
    },
  ];
  
  const Products = () => {
    return (
      <section cdata-aos="fade-up"lassName=" bg-white">
        {/* Section Header */}
        <section className="bg-gray-200 py-24 px-6 md:px-24 w-full">
      <div data-aos="fade-up" className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left: Text Content */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-black font-sans mb-4">
            Best-in-class<br />Technology &<br />Platforms
          </h2>
          <p className="text-gray-700 text-base md:text-lg max-w-md">
            Our products & services aim to help active traders & investors in India gain a winning edge in the stock markets.
          </p>
        </div>

        {/* Right: Image/Illustration Placeholder */}
        <div data-aos="fade-up" className="w-full h-64 md:h-80 bg-[#FAD1D1] rounded-lg" />
      </div>
    </section>
  <div data-aos="fade-up" className="py-16 px-4 md:px-24">
        {/* Green Box */}
        <div className="py-5 bg-[#E2F5E9] rounded-xl p-6 md:p-10 mb-12">
          <h3 className="font-semibold text-2xl text-gray-900 mb-6">
            Diversify Your Portfolio Today!
          </h3>
          <div>
            <h2>Start your investment journey with our user-friendly and secure investment platforms.</h2>
          </div>
          </div>
          
          <div className="py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((_, i) => (
              <div key={i} data-aos="fade-up" className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="w-10 h-10 bg-pink-200 rounded mb-4" /> {/* Placeholder for icon */}
                <h4 className="text-lg font-medium text-bold text-gray-800 mb-2">Bluestock IPO</h4>
                <p className="text-sm text-gray-600">
                  Be the first to apply for IPOs and track bids across NSE and BSE.
                </p>
              </div>
            ))}
          </div>
        
  
        {/* Purple Box 1 */}
        <div data-aos="fade-up" className=" bg-[#E2E2FA] rounded-xl p-6 md:p-10 mb-12">
          <h3 className="font-semibold text-2xl text-gray-900 mb-6">
            Grow Your Network and Learn the Stock Market
          </h3>
          <div>
            <h2>Our community-based approach encourages you to learn from experts and peers while expanding your connections.</h2>
          </div>
          </div>
          <div className="py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((_, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="w-10 h-10 bg-green-200 rounded mb-4" />
                <h4 className="text-lg font-medium text-gray-800 mb-2">Bluestock IPO</h4>
                <p className="text-sm text-gray-600">
                  Learn from experts and expand your financial knowledge.
                </p>
              </div>
            ))}
          </div>
        
  
        {/* Purple Box 2 */}
        <div data-aos="fade-up" className="p-5 bg-[#E2E2FA] rounded-xl p-6 md:p-10">
          <h3 className="font-semibold text-2xl text-gray-900 mb-6">
            Make your platform more powerful
          </h3><div>
            <h2>Our community-based approach encourages you to learn from experts 
and peers while expanding your connections.</h2>
          </div>
          </div>
          <div className="py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1].map((_, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="w-10 h-10 bg-purple-200 rounded mb-4" />
                <h4 className="text-lg font-medium text-gray-800 mb-2">Bluestock API</h4>
                <p className="text-sm text-gray-600">
                  Integrate with our trading platform or build your own customized tools.
                </p>
              </div>
            ))}
          </div>
        </div>
        
      </section>
    );
  };
  
  export default Products;
  