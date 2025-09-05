import React from "react";
import SharkInvestor from "../../assets/logos/Website Assest/popper.png"// Update path as needed

const HighlightsSection = () => {
  return (
    <section data-aos="fade-up" className=" font-poppins relative bg-white py-20 px-4 md:px-20">
      {/* Section Heading */}
      <div data-aos="fade-up" className="text-center mb-16">
        <p className="text-sm text-gray-500 tracking-wide uppercase">
          Power-packed with everything you need
        </p>
        <h2 className="text-4xl font-extrabold text-gray-900 mt-2">
          Bluestock Highlights
        </h2>
        <p className="text-sm text-gray-500 mt-3">
          Simplified enough for beginners, Detailed enough for experts. <br />
          Track upcoming IPOs, Leverage advanced tools to make the best decisions.
        </p>
      </div>

      {/* Highlight Cards */}
      <div data-aos="fade-up" className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
        {/* Learn Chart */}
        <div className="bg-[#f1f0ff] p-6 rounded-xl shadow hover:shadow-lg transition">
          <h4 className="text-lg font-semibold text-[#5140e1] mb-4 flex items-center justify-between">
            Learn Chart <span className="text-md">✏️</span>
          </h4>
          <ul className="text-sm text-gray-800 space-y-2 list-decimal list-inside">
            <li>Technical, Fundamental</li>
            <li>Finology, Facts, Equity</li>
            <li>Trading Psychology</li>
            <li>Risk Assessment</li>
            <li>Option Trading</li>
          </ul>
        </div>

        {/* Analytics */}
        <div className="bg-[#fdeff1] p-6 rounded-xl shadow hover:shadow-lg transition">
          <h4 className="text-lg font-semibold text-[#d62561] mb-4 flex items-center justify-between">
            Analytics <span className="text-md">📊</span>
          </h4>
          <ul className="text-sm text-gray-800 space-y-2 list-decimal list-inside">
            <li>Live Sector Trend</li>
            <li>IPO DRHP</li>
            <li>Sectorial Distribution</li>
            <li>Stock Overview</li>
            <li>TradingView Chart</li>
            <li>Technical, Fundamental</li>
          </ul>
        </div>

        {/* Club */}
        <div className="bg-[#fff1cc] p-6 rounded-xl shadow hover:shadow-lg transition">
          <h4 className="text-lg font-semibold text-[#e3a500] mb-4 flex items-center justify-between">
            Club <span className="text-md">⚡</span>
          </h4>
          <ul className="text-sm text-gray-800 space-y-2 list-decimal list-inside">
            <li>Educational Resources</li>
            <li>Real-time Chat</li>
            <li>Forums</li>
          </ul>
        </div>
      </div>

      {/* Shark Investor Image */}
     
    </section>
  );
};

export default HighlightsSection;
